import { Maximize2, Minimize2, ChevronLeft, ChevronRight, Images, Map, EyeOff } from 'lucide-react'
import { useState } from 'react'

type ControlBarProps = {
    onToggleFullscreen?: () => void
}

export default function ControlBar({ onToggleFullscreen }: ControlBarProps) {
    const [hidden, setHidden] = useState(false)
    const [isFullscreen, setIsFullscreen] = useState(false)

    if (hidden) {
        return (
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2">
                <button
                    className="px-3 py-2 rounded-md bg-black/60 text-white text-sm hover:bg-black/70"
                    onClick={() => setHidden(false)}
                >
                    Tampilkan Control
                </button>
            </div>
        )
    }

    return (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2">
            <div className="flex items-center gap-2 bg-black/60 text-white px-3 py-2 rounded-xl shadow-lg">
                <button className="p-2 hover:bg-white/10 rounded-lg" aria-label="Prev">
                    <ChevronLeft size={18} />
                </button>
                <button className="p-2 hover:bg-white/10 rounded-lg" aria-label="Next">
                    <ChevronRight size={18} />
                </button>
                <div className="w-px h-5 bg-white/20" />
                <button className="p-2 hover:bg-white/10 rounded-lg" aria-label="Gallery">
                    <Images size={18} />
                </button>
                <button className="p-2 hover:bg-white/10 rounded-lg" aria-label="Minimap">
                    <Map size={18} />
                </button>
                <button className="p-2 hover:bg-white/10 rounded-lg" aria-label="Hide" onClick={() => setHidden(true)}>
                    <EyeOff size={18} />
                </button>
                <div className="w-px h-5 bg-white/20" />
                <button
                    className="p-2 hover:bg-white/10 rounded-lg"
                    aria-label="Fullscreen"
                    onClick={() => {
                        setIsFullscreen((v) => !v)
                        onToggleFullscreen?.()
                    }}
                >
                    {isFullscreen ? <Minimize2 size={18} /> : <Maximize2 size={18} />}
                </button>
            </div>
        </div>
    )
}
