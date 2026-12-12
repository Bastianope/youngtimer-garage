'use client'

import { useEffect } from 'react'
import { MapContainer, TileLayer, CircleMarker, Popup, useMap } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import type { FuelStation } from '@/lib/fuel/sp95-stations'
import { SP95_LABELS, type FuelLabels } from '@/lib/fuel/labels'

const price = (value: number) => `${value.toFixed(3).replace('.', ',')} €/l`

function FlyTo({ target }: { target: [number, number] | null }) {
  const map = useMap()
  useEffect(() => {
    if (target) map.flyTo(target, 11)
  }, [map, target])
  return null
}

export function Sp95Map({
  stations,
  target,
  labels = SP95_LABELS,
}: {
  stations: FuelStation[]
  target: [number, number] | null
  labels?: FuelLabels
}) {
  return (
    <MapContainer
      center={[46.6, 2.4]}
      zoom={6}
      preferCanvas
      style={{ height: '520px', width: '100%', borderRadius: '0.5rem' }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <FlyTo target={target} />
      {stations.map(([lat, lon, sp95, sp98, city, cp, address, updatedAt]) => (
        <CircleMarker
          key={`${lat},${lon},${address}`}
          center={[lat, lon]}
          radius={5}
          pathOptions={{ color: labels.border, weight: 1, fillColor: labels.color, fillOpacity: 0.8 }}
        >
          <Popup>
            <strong>{address}</strong>
            <br />
            {cp} {city}
            <br />
            {labels.fuel} : <strong>{price(sp95)}</strong>
            {sp98 > 0 && (
              <>
                <br />
                {labels.compare} : {price(sp98)}
              </>
            )}
            <br />
            <span style={{ color: '#666' }}>
              Prix {labels.fuel} du {new Date(updatedAt).toLocaleDateString('fr-FR')}
            </span>
            <br />
            <a
              href={`https://www.google.com/maps/dir/?api=1&destination=${lat},${lon}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Itinéraire
            </a>
          </Popup>
        </CircleMarker>
      ))}
    </MapContainer>
  )
}
