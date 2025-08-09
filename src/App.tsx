import './index.css'
import PanoramaViewer from './components/PanoramaViewer'
import ControlBar from './components/ControlBar'
import MenuPanorama from './components/MenuPanorama'
import { useEffect, useMemo } from 'react'
import { useTourStore } from './store/useTourStore'
import { convertYawToLong, convertPitchToLat, getLucideIconUrl } from './utils/pano'

function App() {
    const { loadTour, panoramas, hotspots, currentPanoramaId, setCurrentPanoramaId } = useTourStore()

    useEffect(() => {
        loadTour()
    }, [loadTour])

    const currentPanorama = useMemo(() => panoramas.find(p => p.id === currentPanoramaId) ?? null, [panoramas, currentPanoramaId])

    const markers = useMemo(() => {
        return hotspots
            .filter(h => h.panorama_id === currentPanoramaId)
            .map(h => ({
                id: h.id,
                longitude: convertYawToLong(h.yaw),
                latitude: convertPitchToLat(h.pitch),
                image: getLucideIconUrl(h.icon),
                size: h.size,
                tooltip: h.label ?? undefined,
                data: { targetPanoramaId: h.target_panorama_id },
            }))
    }, [hotspots, currentPanoramaId])

    const handleToggleFullscreen = () => {
        const root = document.documentElement
        if (!document.fullscreenElement) {
            root.requestFullscreen?.()
        } else {
            document.exitFullscreen?.()
        }
    }

    const handleNavigateTo = (targetPanoramaId: string) => {
        setCurrentPanoramaId(targetPanoramaId)
    }

    return (
        <div className="h-screen w-screen relative">
            <PanoramaViewer
                panoramaUrl={currentPanorama?.image_url}
                markers={markers}
                onMarkerClick={handleNavigateTo}
            />
            <ControlBar onToggleFullscreen={handleToggleFullscreen} />
            <MenuPanorama items={panoramas.map(p => ({ id: p.id, name: p.name }))} onSelect={handleNavigateTo} />
        </div>
    )
}

export default App
