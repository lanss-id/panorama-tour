import { useEffect, useRef } from 'react'
import { Viewer } from '@photo-sphere-viewer/core'
import '@photo-sphere-viewer/core/index.css'
import { MarkersPlugin } from '@photo-sphere-viewer/markers-plugin'
import '@photo-sphere-viewer/markers-plugin/index.css'

// Fallback demo panorama
const DEMO_PANORAMA = 'https://photo-sphere-viewer-data.netlify.app/assets/spheremap.jpg'

export type SimpleMarker = {
    id: string
    longitude: number
    latitude: number
    image?: string
    size?: number
    tooltip?: string
    data?: any
}

type PanoramaViewerProps = {
    panoramaUrl?: string | null
    markers?: SimpleMarker[]
    onMarkerClick?: (targetPanoramaId: string) => void
}

export default function PanoramaViewer({ panoramaUrl, markers = [], onMarkerClick }: PanoramaViewerProps) {
    const containerRef = useRef<HTMLDivElement | null>(null)
    const viewerRef = useRef<Viewer | null>(null)
    const markersPluginRef = useRef<MarkersPlugin | null>(null)

    // Init once
    useEffect(() => {
        if (!containerRef.current) return

        const viewer = new Viewer({
            container: containerRef.current,
            panorama: panoramaUrl || DEMO_PANORAMA,
            navbar: false,
            defaultZoomLvl: 0,
            mousewheel: true,
            touchmoveTwoFingers: true,
            plugins: [
                [MarkersPlugin, { markers: [] }],
            ],
        })

        viewerRef.current = viewer
        markersPluginRef.current = viewer.getPlugin(MarkersPlugin) as MarkersPlugin

        const plugin = markersPluginRef.current
        const onSelect = (_: any, marker: any) => {
            const data = marker?.config?.data ?? marker?.data
            const target = data?.targetPanoramaId
            if (target && typeof target === 'string') {
                onMarkerClick?.(target)
            }
        }
        plugin?.addEventListener('select-marker', onSelect as any)

        return () => {
            plugin?.removeEventListener('select-marker', onSelect as any)
            viewer.destroy()
            markersPluginRef.current = null
            viewerRef.current = null
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    // Update panorama ketika props berubah
    useEffect(() => {
        if (viewerRef.current && panoramaUrl) {
            viewerRef.current.setPanorama(panoramaUrl)
        }
    }, [panoramaUrl])

    // Update markers ketika props berubah
    useEffect(() => {
        if (markersPluginRef.current) {
            markersPluginRef.current.setMarkers(markers as any)
        }
    }, [markers])

    return (
        <div className="relative w-full h-full">
            <div ref={containerRef} className="absolute inset-0" />
        </div>
    )
}
