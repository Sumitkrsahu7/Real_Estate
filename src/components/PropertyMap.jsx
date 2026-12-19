import { useEffect, useRef } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

const PropertyMap = ({ properties, onSelectProperty }) => {
  const containerRef = useRef(null)
  const mapRef = useRef(null)
  const layerGroupRef = useRef(null)

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return

    const map = L.map(containerRef.current, {
      center: [37.0902, -95.7129],
      zoom: 4,
      scrollWheelZoom: false,
    })

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 18,
    }).addTo(map)

    layerGroupRef.current = L.layerGroup().addTo(map)
    mapRef.current = map

    const timer = setTimeout(() => map.invalidateSize(), 100)
    const handleResize = () => map.invalidateSize()
    window.addEventListener('resize', handleResize)

    return () => {
      clearTimeout(timer)
      window.removeEventListener('resize', handleResize)
      map.remove()
      mapRef.current = null
      layerGroupRef.current = null
    }
  }, [])

  useEffect(() => {
    const map = mapRef.current
    const group = layerGroupRef.current
    if (!map || !group) return

    group.clearLayers()

    const coords = []
    properties.forEach((property) => {
      if (typeof property.lat !== 'number' || typeof property.lng !== 'number') return
      coords.push([property.lat, property.lng])

      const icon = L.divIcon({
        className: 'estate-map-pin',
        html: `<div style="background:#2563eb;color:#fff;font-weight:700;font-size:11px;padding:4px 8px;border-radius:9999px;border:2px solid #fff;box-shadow:0 4px 10px rgba(15,23,42,0.28);white-space:nowrap;">${property.price}</div>`,
        iconSize: [86, 26],
        iconAnchor: [43, 13],
      })

      const marker = L.marker([property.lat, property.lng], { icon })
      const popupEl = document.createElement('div')
      popupEl.style.minWidth = '180px'
      popupEl.style.fontFamily = 'system-ui, sans-serif'

      const titleEl = document.createElement('p')
      titleEl.textContent = property.title
      titleEl.style.cssText = 'font-weight:700;font-size:14px;margin:0 0 2px;color:#0f172a;'

      const locEl = document.createElement('p')
      locEl.textContent = property.location
      locEl.style.cssText = 'font-size:12px;margin:0 0 6px;color:#64748b;'

      const metaEl = document.createElement('p')
      metaEl.textContent = `${property.price} · ${property.beds} bd · ${property.baths} ba`
      metaEl.style.cssText = 'font-weight:700;font-size:13px;margin:0 0 8px;color:#2563eb;'

      const btnEl = document.createElement('button')
      btnEl.type = 'button'
      btnEl.textContent = 'View Details'
      btnEl.style.cssText =
        'width:100%;background:#0f172a;color:#fff;border:none;border-radius:8px;padding:7px 10px;font-size:12px;font-weight:600;cursor:pointer;'
      btnEl.addEventListener('click', () => onSelectProperty(property))

      popupEl.append(titleEl, locEl, metaEl, btnEl)
      marker.bindPopup(popupEl)
      marker.addTo(group)
    })

    if (coords.length > 0) {
      map.fitBounds(L.latLngBounds(coords), { padding: [40, 40], maxZoom: 12 })
    }
  }, [properties, onSelectProperty])

  return (
    <div className="space-y-2">
      <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-sm bg-slate-100">
        <div
          ref={containerRef}
          aria-label="Interactive property locations map"
          className="w-full h-[380px] sm:h-[480px] z-0"
        />
      </div>
      <p className="text-[11px] text-slate-500">
        Illustrative demo property coordinates · Map tiles provided by OpenStreetMap contributors (subject to OSM tile usage policy).
      </p>
    </div>
  )
}

export default PropertyMap
