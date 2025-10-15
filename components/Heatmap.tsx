'use client'
import { useEffect } from 'react'
import L, { LatLngExpression } from 'leaflet'
import 'leaflet.heat'                       // plugin
import { useMap } from 'react-leaflet'

type Point = { lat: number; lng: number; intensity?: number }

export default function Heatmap({ points }: { points: Point[] }) {
  const map = useMap()

  useEffect(() => {
    if (!map) return
    const heat = (L as any).heatLayer(
      points.map(p => [p.lat, p.lng, p.intensity ?? 0.6]) as LatLngExpression[],
      { radius: 22, blur: 18, maxZoom: 17 }
    ).addTo(map)

    return () => { map.removeLayer(heat) }
  }, [map, points])

  return null
}
