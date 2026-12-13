// Libellés et couleurs de la carte, par carburant (hors du composant Leaflet, qui ne se charge que côté navigateur)
export type FuelLabels = { fuel: string; compare: string; color: string; border: string }

export const SP95_LABELS: FuelLabels = { fuel: 'SP95 (E5)', compare: 'SP98 (E5)', color: '#C81E1E', border: '#7f1212' }
export const E85_LABELS: FuelLabels = { fuel: 'E85', compare: 'SP95-E10', color: '#2E8B3E', border: '#1B5A26' }
