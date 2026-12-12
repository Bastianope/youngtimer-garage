'use client'

import dynamic from 'next/dynamic'
import { useState } from 'react'
import type { FuelStation } from '@/lib/fuel/sp95-stations'
import { SP95_LABELS, type FuelLabels } from '@/lib/fuel/labels'

const Sp95Map = dynamic(() => import('@/components/fuel/sp95-map').then((mod) => mod.Sp95Map), {
  ssr: false,
  loading: () => <div className="h-[520px] w-full animate-pulse rounded-lg bg-black/5" />,
})

function distanceKm(a: [number, number], b: [number, number]) {
  const rad = Math.PI / 180
  const dLat = (b[0] - a[0]) * rad
  const dLon = (b[1] - a[1]) * rad
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a[0] * rad) * Math.cos(b[0] * rad) * Math.sin(dLon / 2) ** 2
  return 12742 * Math.asin(Math.sqrt(h))
}

const price = (value: number) => `${value.toFixed(3).replace('.', ',')} €`

export function Sp95Finder({ stations, labels = SP95_LABELS }: { stations: FuelStation[]; labels?: FuelLabels }) {
  const [position, setPosition] = useState<[number, number] | null>(null)
  const [status, setStatus] = useState<'idle' | 'loading' | 'error'>('idle')

  function locate() {
    if (!navigator.geolocation) {
      setStatus('error')
      return
    }
    setStatus('loading')
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setPosition([pos.coords.latitude, pos.coords.longitude])
        setStatus('idle')
      },
      () => setStatus('error'),
      { enableHighAccuracy: false, timeout: 10000 },
    )
  }

  const nearest = position
    ? stations
        .map((station) => ({ station, km: distanceKm(position, [station[0], station[1]]) }))
        .sort((a, b) => a.km - b.km)
        .slice(0, 5)
    : []

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={locate}
          className="rounded bg-black px-4 py-2 text-sm text-white disabled:opacity-60"
          disabled={status === 'loading'}
        >
          {status === 'loading' ? 'Localisation…' : 'Stations autour de moi'}
        </button>
        <p className="text-sm text-black/60">{stations.length.toLocaleString('fr-FR')} stations vendent du {labels.fuel} en France</p>
      </div>
      {status === 'error' && (
        <p className="mb-3 text-sm text-[#C81E1E]">
          Impossible d&apos;obtenir ta position. Autorise la localisation dans ton navigateur, ou zoome directement sur la carte.
        </p>
      )}

      <Sp95Map stations={stations} target={position} labels={labels} />

      {nearest.length > 0 && (
        <div className="mt-4">
          <h3 className="font-semibold">Les 5 stations {labels.fuel} les plus proches</h3>
          <ul className="mt-2 divide-y divide-black/10 rounded-md border border-black/10">
            {nearest.map(({ station, km }) => {
              const [lat, lon, sp95, sp98, city, cp, address] = station
              return (
                <li key={`${lat},${lon},${address}`} className="flex flex-wrap items-baseline justify-between gap-2 p-3 text-sm">
                  <span>
                    <strong>{address}</strong>, {cp} {city}
                    <span className="text-black/50"> · {km < 10 ? km.toFixed(1).replace('.', ',') : Math.round(km)} km</span>
                  </span>
                  <span className="flex items-baseline gap-3">
                    <span>
                      {labels.fuel} <strong>{price(sp95)}</strong>
                      {sp98 > 0 && <span className="text-black/50"> · {labels.compare} {price(sp98)}</span>}
                    </span>
                    <a
                      href={`https://www.google.com/maps/dir/?api=1&destination=${lat},${lon}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline underline-offset-2"
                    >
                      Itinéraire
                    </a>
                  </span>
                </li>
              )
            })}
          </ul>
        </div>
      )}
    </div>
  )
}
