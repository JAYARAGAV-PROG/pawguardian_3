'use client'
import { MapContainer, TileLayer, CircleMarker, Tooltip } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import { useMemo } from 'react'

type Point = { lat: number, lng: number, severity: number, label: string }
const sample: Point[] = [
  { lat: 13.0827, lng: 80.2707, severity: 0.8, label: 'Chennai' },
  { lat: 12.9716, lng: 77.5946, severity: 0.5, label: 'Bengaluru' },
  { lat: 19.0760, lng: 72.8777, severity: 0.6, label: 'Mumbai' },
  { lat: 28.6139, lng: 77.2090, severity: 0.3, label: 'Delhi' },
  { lat: 22.5726, lng: 88.3639, severity: 0.4, label: 'Kolkata' }
]

export default function OutbreakMap() {
  const points = useMemo(() => sample, [])
  return (
    <div className="w-full aspect-[16/9] rounded-3xl overflow-hidden border border-white/10">
      <MapContainer center={[20.5937, 78.9629]} zoom={5} scrollWheelZoom={false}>
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />
        {points.map((p, i) => (
          <CircleMarker key={i} center={[p.lat, p.lng]} radius={8 + p.severity * 12}
            pathOptions={{ color: 'rgba(59,130,246,0.9)', fillColor: 'rgba(244,63,94,0.6)', fillOpacity: 0.6, weight: 2 }}>
            <Tooltip>{p.label}: severity {p.severity}</Tooltip>
          </CircleMarker>
        ))}
      </MapContainer>
    </div>
  )
}
