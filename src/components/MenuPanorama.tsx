type MenuPanoramaProps = {
    items?: { id: string; name: string }[]
    onSelect?: (id: string) => void
}

const DEFAULT_ITEMS = [
    { id: 'p1', name: 'Panorama 1' },
    { id: 'p2', name: 'Panorama 2' },
    { id: 'p3', name: 'Panorama 3' },
]

export default function MenuPanorama({ items = DEFAULT_ITEMS, onSelect }: MenuPanoramaProps) {
    return (
        <div className="absolute right-4 top-1/2 -translate-y-1/2 w-48 max-h-[60vh] overflow-auto">
            <div className="bg-black/60 text-white rounded-xl p-2 space-y-1">
                {items.map((it) => (
                    <button
                        key={it.id}
                        className="w-full text-left px-3 py-2 rounded-lg hover:bg-white/10"
                        onClick={() => onSelect?.(it.id)}
                    >
                        {it.name}
                    </button>
                ))}
            </div>
        </div>
    )
}
