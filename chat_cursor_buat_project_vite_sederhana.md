# Buat project vite sederhana
_Exported on 8/9/2025 at 15:59:55 GMT+7 from Cursor (1.2.4)_

---

**User**

buatin project vite sederhana sesuai @planning.md 

---

**Cursor**

Saya akan mulai dengan inisialisasi proyek Vite React TypeScript di folder saat ini, install dependensi yang dibutuhkan, setup Tailwind, lalu membuat komponen awal sesuai Stage 1 (`PanoramaViewer`, `ControlBar`, `MenuPanorama`). Setelah itu saya akan edit file konfigurasi dan kode sumber yang diperlukan. Saya akan menjalankan perintah sekarang.

Saya akan menjalankan instalasi dependencies, setup Tailwind, lalu membuat komponen awal (`PanoramaViewer`, `ControlBar`, `MenuPanorama`) sesuai Stage 1. Setelah itu saya pastikan build sukses.

Saya akan memasang semua dependency dari Stage 1 dan menginisialisasi Tailwind, kemudian saya akan edit file konfigurasi dan membuat komponen sesuai rencana. Lanjut saya baca file template untuk memastikan edit yang tepat dan aman.

Saya akan pasang paket yang benar untuk Photo Sphere Viewer v5, Zustand, Lucide, Supabase JS, serta dev-deps Tailwind. Lalu saya inisialisasi Tailwind via pnpm dlx, konfigurasi `tailwind.config.js` dan `src/index.css`, dan membuat komponen `PanoramaViewer`, `ControlBar`, `MenuPanorama`, serta mengedit `App.tsx` agar merender UI Stage 1.

Saya akan menambahkan konfigurasi PostCSS untuk Tailwind, mengganti `src/index.css` agar menggunakan direktif Tailwind, membuat komponen `PanoramaViewer`, `ControlBar`, `MenuPanorama`, dan mengedit `src/App.tsx` untuk merender UI Stage 1. Setelah itu saya akan jalankan build untuk memastikan semuanya berjalan.

```javascript
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}

```

```javascript
/ /** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}

```

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

html, body, #root {
  height: 100%;
}

body {
  @apply bg-white text-neutral-900 antialiased;
}

```

```typescriptreact
import { useEffect, useRef } from 'react'
import { Viewer } from '@photo-sphere-viewer/core'
import '@photo-sphere-viewer/core/index.css'

// Sementara gunakan gambar demo dari PSV docs
const DEMO_PANORAMA = 'https://photo-sphere-viewer-data.netlify.app/assets/spheremap.jpg'

export default function PanoramaViewer() {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const viewerRef = useRef<Viewer | null>(null)

  useEffect(() => {
    if (!containerRef.current) return

    const viewer = new Viewer({
      container: containerRef.current,
      panorama: DEMO_PANORAMA,
      navbar: false,
      defaultZoomLvl: 0,
      mousewheel: true,
      touchmoveTwoFingers: true,
      requestFullscreen: true,
    })

    viewerRef.current = viewer

    return () => {
      viewer.destroy()
      viewerRef.current = null
    }
  }, [])

  return (
    <div className="relative w-full h-full">
      <div ref={containerRef} className="absolute inset-0" />
    </div>
  )
}

```

```typescriptreact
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

```

```typescriptreact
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

```

```typescriptreact
import './index.css'
import PanoramaViewer from './components/PanoramaViewer'
import ControlBar from './components/ControlBar'
import MenuPanorama from './components/MenuPanorama'

function App() {
  const handleToggleFullscreen = () => {
    const root = document.documentElement
    if (!document.fullscreenElement) {
      root.requestFullscreen?.()
    } else {
      document.exitFullscreen?.()
    }
  }

  return (
    <div className="h-screen w-screen relative">
      <PanoramaViewer />
      <ControlBar onToggleFullscreen={handleToggleFullscreen} />
      <MenuPanorama />
    </div>
  )
}

export default App

```

Saya akan memperbaiki error TypeScript dengan menghapus properti `requestFullscreen` yang tidak ada pada konfigurasi PSV v5, lalu menjalankan build ulang untuk memastikan berhasil.

```typescriptreact
    const viewer = new Viewer({
      container: containerRef.current,
      panorama: DEMO_PANORAMA,
      navbar: false,
      defaultZoomLvl: 0,
      mousewheel: true,
      touchmoveTwoFingers: true,
      requestFullscreen: true,
    })

->

    const viewer = new Viewer({
      container: containerRef.current,
      panorama: DEMO_PANORAMA,
      navbar: false,
      defaultZoomLvl: 0,
      mousewheel: true,
      touchmoveTwoFingers: true,
    })
```

### Beres: Stage 1 (Basic Viewer Setup)

- Proyek Vite React TS sudah diinisialisasi di `vr-tour`.
- Dependensi utama terpasang: `@photo-sphere-viewer/core`, `@photo-sphere-viewer/{markers-plugin,map-plugin,gallery-plugin}`, `zustand`, `lucide-react`, `@supabase/supabase-js`.
- Tailwind CSS sudah dikonfigurasi: `tailwindcss`, `postcss`, `autoprefixer`, `tailwind.config.js`, dan direktif di `src/index.css`.
- Komponen Stage 1 dibuat:
  - `src/components/PanoramaViewer.tsx`: menampilkan satu panorama statis (navbar: false), init sekali, clean-up on unmount.
  - `src/components/ControlBar.tsx`: tombol Prev, Next, Gallery, Minimap, Hide, Fullscreen (dummy actions).
  - `src/components/MenuPanorama.tsx`: menu panorama statis di sisi kanan tengah.
- `src/App.tsx` diubah untuk merender layout: panorama full, control bar, dan menu panorama.
- Build sukses.

Cara jalanin dev server:
- Jalankan: `pnpm run dev`
- Buka: `http://localhost:5173`

Catatan:
- Plugin `webxr-plugin` tidak tersedia di npm sebagai `@photo-sphere-viewer/webxr-plugin`, jadi belum dipasang. Nanti untuk Stage 5 VR kita sesuaikan implementasi WebXR berdasarkan paket yang benar.
- Saya hapus `src/App.css` karena sudah pakai Tailwind.

Jika mau lanjut ke Stage 2 (data Supabase + hotspot), saya bisa lanjutkan setup `supabaseClient`, `useTourStore`, dan integrasi `MarkersPlugin`.

---

**User**

lanjut ke stage 2

---

**Cursor**

Saya akan membuat klien Supabase, tipe data, store Zustand untuk memuat panoramas/hotspots, util konversi koordinat dan ikon, lalu mengintegrasikan MarkersPlugin ke `PanoramaViewer` serta menghubungkannya dengan `App.tsx` dan `MenuPanorama`. Setelah semua edit, saya akan menjalankan build untuk memastikan sukses.

```typescript
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  // Tidak melempar error agar app tetap build; akses Supabase akan gagal jika dipakai tanpa env
  // console.warn('SUPABASE env tidak terkonfigurasi. Set VITE_SUPABASE_URL dan VITE_SUPABASE_ANON_KEY')
}

export const supabase = createClient(supabaseUrl ?? '', supabaseAnonKey ?? '')

```

```typescript
export interface Panorama {
  id: string
  name: string
  image_url: string
  minimap_x?: number | null
  minimap_y?: number | null
}

export interface Hotspot {
  id: string
  panorama_id: string
  target_panorama_id: string
  icon: string
  label: string | null
  size: number
  yaw: number
  pitch: number
}

```

```typescript
export function convertYawToLong(yawDeg: number): number {
  return (yawDeg * Math.PI) / 180
}

export function convertPitchToLat(pitchDeg: number): number {
  return (pitchDeg * Math.PI) / 180
}

// Placeholder: menghasilkan marker bulat sederhana. Nanti bisa diganti render ikon Lucide -> data URI
export function getLucideIconUrl(iconName: string, color: string = '#ffffff'): string {
  const svg = `<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns='http://www.w3.org/2000/svg' width='32' height='32' viewBox='0 0 32 32'>\n  <circle cx='16' cy='16' r='10' fill='${color}' fill-opacity='0.9' />\n</svg>`
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`
}

```

```typescript
import { create } from 'zustand'
import { supabase } from '../lib/supabaseClient'
import type { Panorama, Hotspot } from '../types/tour'

interface TourState {
  panoramas: Panorama[]
  hotspots: Hotspot[]
  currentPanoramaId: string | null
  loading: boolean
  error: string | null
  loadTour: (tourId?: string) => Promise<void>
  setCurrentPanoramaId: (id: string) => void
}

export const useTourStore = create<TourState>((set, get) => ({
  panoramas: [],
  hotspots: [],
  currentPanoramaId: null,
  loading: false,
  error: null,
  setCurrentPanoramaId: (id) => set({ currentPanoramaId: id }),
  loadTour: async (_tourId) => {
    set({ loading: true, error: null })
    try {
      // Muat semua panoramas & hotspots (tanpa filter tour sementara)
      const [{ data: panoramas, error: pError }, { data: hotspots, error: hError }] = await Promise.all([
        supabase.from('panoramas').select('*'),
        supabase.from('hotspots').select('*'),
      ])

      if (pError) throw pError
      if (hError) throw hError

      const panos = (panoramas ?? []) as Panorama[]
      const hs = (hotspots ?? []) as Hotspot[]

      set({ panoramas: panos, hotspots: hs })

      const current = get().currentPanoramaId ?? panos[0]?.id ?? null
      set({ currentPanoramaId: current })
    } catch (e: any) {
      set({ error: e?.message ?? 'Gagal memuat data' })
    } finally {
      set({ loading: false })
    }
  },
}))

```

Saya akan menghubungkan Stage 2: membuat client Supabase, tipe data, store Zustand, util konversi; lalu mengintegrasikan MarkersPlugin ke `PanoramaViewer` dan menghubungkan dengan `App.tsx` dan `MenuPanorama`. Setelah itu saya akan build untuk memastikan semua kompilasi berhasil.

```typescriptreact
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
    plugin?.on('select-marker', onSelect as any)

    return () => {
      plugin?.off('select-marker', onSelect as any)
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

```

```typescriptreact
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

```

Saya akan memperbaiki error TypeScript: ganti pemanggilan event `on/off` ke `addEventListener/removeEventListener` pada `MarkersPlugin`, serta menyesuaikan parameter `iconName` agar tidak memicu warning. Lalu saya jalankan build ulang.

```typescriptreact
    const plugin = markersPluginRef.current
    const onSelect = (_: any, marker: any) => {
      const data = marker?.config?.data ?? marker?.data
      const target = data?.targetPanoramaId
      if (target && typeof target === 'string') {
        onMarkerClick?.(target)
      }
    }
    plugin?.on('select-marker', onSelect as any)

    return () => {
      plugin?.off('select-marker', onSelect as any)
      viewer.destroy()
      markersPluginRef.current = null
      viewerRef.current = null
    }

->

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
```

```typescript
export function getLucideIconUrl(iconName: string, color: string = '#ffffff'): string {
  const svg = `<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns='http://www.w3.org/2000/svg' width='32' height='32' viewBox='0 0 32 32'>\n  <circle cx='16' cy='16' r='10' fill='${color}' fill-opacity='0.9' />\n</svg>`
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`
}


->

export function getLucideIconUrl(_iconName: string, color: string = '#ffffff'): string {
  const svg = `<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns='http://www.w3.org/2000/svg' width='32' height='32' viewBox='0 0 32 32'>\n  <circle cx='16' cy='16' r='10' fill='${color}' fill-opacity='0.9' />\n</svg>`
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`
}

```

### Stage 2 selesai: Navigasi & Hotspot (data Supabase + Markers)

- Tambahan file/konfigurasi:
  - `src/lib/supabaseClient.ts`: inisialisasi client Supabase menggunakan `VITE_SUPABASE_URL` dan `VITE_SUPABASE_ANON_KEY` (lihat panduan Supabase React untuk env vars).
  - `src/types/tour.ts`: tipe `Panorama` dan `Hotspot`.
  - `src/store/useTourStore.ts`: Zustand store untuk memuat `panoramas`, `hotspots`, mengelola `currentPanoramaId`.
  - `src/utils/pano.ts`: `convertYawToLong`, `convertPitchToLat`, `getLucideIconUrl` (sementara bulatan SVG).
  - `.env.local.example`: contoh env vars Supabase.
- Integrasi Markers:
  - `src/components/PanoramaViewer.tsx` kini menerima `panoramaUrl`, `markers`, dan `onMarkerClick`, menginisialisasi `MarkersPlugin`, update panorama/markers saat props berubah, dan emit navigasi saat marker diklik.
- Integrasi Store ke UI:
  - `src/App.tsx` memanggil `loadTour()`, memilih panorama aktif, memetakan hotspots → markers, handle klik marker/menu untuk berpindah panorama.
- Build sukses.

Langkah konfigurasi Supabase (ikuti panduan resmi):
- Buat project Supabase dan tabel `panoramas` dan `hotspots` sesuai skema di `planning.md`.
- Tambahkan RLS policy agar read publik sesuai kebutuhan.
- Isi `.env.local`:
  ```
  VITE_SUPABASE_URL=...
  VITE_SUPABASE_ANON_KEY=...
  ```
- Referensi: Quickstart React Supabase dan Auth (env dan client) [Use Supabase with React](https://supabase.com/docs/guides/getting-started/quickstarts/reactjs), [Use Supabase Auth with React](https://supabase.com/docs/guides/auth/quickstarts/react)

Jalankan:
- `pnpm run dev` lalu buka `http://localhost:5173`

Ingin saya buat skrip SQL contoh untuk tabel `panoramas` dan `hotspots` plus RLS policy, dan seed minimal 2 panorama + 2 hotspot?

```plaintext
  VITE_SUPABASE_URL=...
  VITE_SUPABASE_ANON_KEY=...
```

---

**User**

ya

---

**Cursor**

Saya akan membuat file `supabase.sql` berisi skema tabel (`tours`, `panoramas`, `hotspots`), mengaktifkan RLS, kebijakan SELECT publik, dan seed contoh 1 tour + 2 panorama + 2 hotspot. Setelah itu saya ringkas cara menjalankannya di Supabase SQL Editor.

```sql
-- Enable extension for UUID generation (usually available on Supabase)
create extension if not exists pgcrypto;

-- Schema: Tours
create table if not exists public.tours (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  floorplan_url text
);

alter table public.tours enable row level security;

-- Allow public read (anon) for tours
create policy if not exists "public can read tours"
  on public.tours
  for select
  to anon
  using (true);

-- Schema: Panoramas
create table if not exists public.panoramas (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  image_url text not null,
  minimap_x numeric,
  minimap_y numeric,
  tour_id uuid references public.tours(id) on delete cascade
);

alter table public.panoramas enable row level security;

-- Allow public read (anon) for panoramas
create policy if not exists "public can read panoramas"
  on public.panoramas
  for select
  to anon
  using (true);

-- Schema: Hotspots
create table if not exists public.hotspots (
  id uuid primary key default gen_random_uuid(),
  panorama_id uuid not null references public.panoramas(id) on delete cascade,
  target_panorama_id uuid not null references public.panoramas(id) on delete cascade,
  icon text not null default 'map-pin',
  label text,
  size integer not null default 32,
  yaw double precision not null default 0,
  pitch double precision not null default 0
);

alter table public.hotspots enable row level security;

-- Allow public read (anon) for hotspots
create policy if not exists "public can read hotspots"
  on public.hotspots
  for select
  to anon
  using (true);

-- Seed data ---------------------------------------------------------------
-- Note: update image urls if needed

-- Create a tour
insert into public.tours (name, floorplan_url)
values ('Demo Tour', null)
returning id into strict _tour_id;

-- Fallback when DO statement not available in SQL editor: emulate variables
-- If your SQL editor does not support variables, run the inserts by copying
-- the generated UUIDs manually.

-- For Supabase SQL Editor compatibility, use DO block
do $$
declare
  tour_id uuid;
  p1 uuid;
  p2 uuid;
begin
  -- Ensure a tour exists or create one
  select id into tour_id from public.tours order by created_at nulls last limit 1;
  if tour_id is null then
    insert into public.tours (name, floorplan_url) values ('Demo Tour', null) returning id into tour_id;
  end if;

  -- Create two panoramas
  insert into public.panoramas (name, image_url, tour_id)
  values
    ('Panorama 1', 'https://photo-sphere-viewer-data.netlify.app/assets/spheremap.jpg', tour_id),
    ('Panorama 2', 'https://photo-sphere-viewer-data.netlify.app/assets/spheremap.jpg', tour_id)
  returning id into p1;

  -- Get the second panorama id
  select id into p2 from public.panoramas where tour_id = tour_id and id <> p1 limit 1;

  -- Create two hotspots linking each other
  if p1 is not null and p2 is not null then
    insert into public.hotspots (panorama_id, target_panorama_id, icon, label, size, yaw, pitch)
    values
      (p1, p2, 'map-pin', 'Ke Panorama 2', 32, 0, 0),
      (p2, p1, 'map-pin', 'Ke Panorama 1', 32, 180, 0);
  end if;
end $$;

```

Saya baru saja membuat file `supabase.sql`, namun saya akan memperbaikinya agar kompatibel dengan Supabase SQL Editor: hilangkan statement yang tidak valid di luar DO block, tambahkan kolom `created_at`, gunakan `DROP POLICY IF EXISTS` sebelum `CREATE POLICY`, dan seed menggunakan DO block yang jelas untuk dua panorama (masing-masing `RETURNING` id ke variabel berbeda). Setelah itu saya tidak perlu build ulang karena hanya menambah file SQL.

```sql
-- Enable extension for UUID generation (usually available on Supabase)
create extension if not exists pgcrypto;

-- Schema: Tours
create table if not exists public.tours (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  floorplan_url text,
  created_at timestamptz not null default now()
);

alter table public.tours enable row level security;

drop policy if exists "public can read tours" on public.tours;
create policy "public can read tours"
  on public.tours
  for select
  to anon
  using (true);

-- Schema: Panoramas
create table if not exists public.panoramas (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  image_url text not null,
  minimap_x numeric,
  minimap_y numeric,
  tour_id uuid references public.tours(id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.panoramas enable row level security;

drop policy if exists "public can read panoramas" on public.panoramas;
create policy "public can read panoramas"
  on public.panoramas
  for select
  to anon
  using (true);

-- Schema: Hotspots
create table if not exists public.hotspots (
  id uuid primary key default gen_random_uuid(),
  panorama_id uuid not null references public.panoramas(id) on delete cascade,
  target_panorama_id uuid not null references public.panoramas(id) on delete cascade,
  icon text not null default 'map-pin',
  label text,
  size integer not null default 32,
  yaw double precision not null default 0,
  pitch double precision not null default 0,
  created_at timestamptz not null default now()
);

alter table public.hotspots enable row level security;

drop policy if exists "public can read hotspots" on public.hotspots;
create policy "public can read hotspots"
  on public.hotspots
  for select
  to anon
  using (true);

-- Seed data ---------------------------------------------------------------
-- Use a DO block for variables and conditional inserts

do $$
declare
  v_tour_id uuid;
  v_p1 uuid;
  v_p2 uuid;
begin
  -- Ensure a tour exists or create one
  select id into v_tour_id from public.tours order by created_at desc limit 1;
  if v_tour_id is null then
    insert into public.tours (name, floorplan_url) values ('Demo Tour', null) returning id into v_tour_id;
  end if;

  -- Create two panoramas if none exists for this tour
  if not exists (select 1 from public.panoramas where tour_id = v_tour_id) then
    insert into public.panoramas (name, image_url, tour_id)
    values ('Panorama 1', 'https://photo-sphere-viewer-data.netlify.app/assets/spheremap.jpg', v_tour_id)
    returning id into v_p1;

    insert into public.panoramas (name, image_url, tour_id)
    values ('Panorama 2', 'https://photo-sphere-viewer-data.netlify.app/assets/spheremap.jpg', v_tour_id)
    returning id into v_p2;

    -- Create two hotspots linking each other
    if v_p1 is not null and v_p2 is not null then
      insert into public.hotspots (panorama_id, target_panorama_id, icon, label, size, yaw, pitch)
      values
        (v_p1, v_p2, 'map-pin', 'Ke Panorama 2', 32, 0, 0),
        (v_p2, v_p1, 'map-pin', 'Ke Panorama 1', 32, 180, 0);
    end if;
  end if;
end $$;

```

- File `supabase.sql` dibuat dan sudah diperbaiki agar kompatibel dengan Supabase SQL Editor:
  - Skema: `tours`, `panoramas`, `hotspots` (dengan `created_at`).
  - RLS aktif, policy SELECT publik untuk `anon`.
  - Seed: 1 tour, 2 panorama, 2 hotspot saling terhubung (dalam DO block).
- File pendukung Stage 2 sudah ada: `supabaseClient`, `types`, `store`, `utils`, integrasi `MarkersPlugin` di `PanoramaViewer`, dan wiring di `App.tsx`.
- Rujukan env dan setup Supabase: [Use Supabase with React](https://supabase.com/docs/guides/getting-started/quickstarts/reactjs), [Use Supabase Auth with React](https://supabase.com/docs/guides/auth/quickstarts/react)

Cara pakai `supabase.sql`:
- Buka Supabase Dashboard → SQL Editor.
- Paste seluruh isi `supabase.sql`, jalankan.
- Isi `.env.local` dengan kredensial Project URL dan Anon Key.
- Jalankan app: `pnpm run dev`.

Siap lanjut ke Stage 3 (Minimap/MapPlugin)?

---

**User**

bisakah nanti upload & save panorama, image minimap itu di bucket supabase?

---

**Cursor**

Ya, bisa. Alur simpelnya:
- Buat bucket di Supabase Storage, mis. `panoramas` (untuk gambar equirectangular) dan `floorplans` (untuk minimap).
- Atur kebijakan akses: public read, authenticated insert/update sesuai kebutuhan.
- Upload file via supabase-js, ambil public URL, lalu simpan URL itu ke kolom `panoramas.image_url` atau `tours.floorplan_url`.

Contoh kebijakan (opsional, jika tidak pakai “Public bucket”):
- Public read:
  ```
  create policy "public read" on storage.objects
  for select to public
  using (bucket_id in ('panoramas','floorplans'));
  ```
- Authenticated upload:
  ```
  create policy "auth insert" on storage.objects
  for insert to authenticated
  with check (bucket_id in ('panoramas','floorplans'));
  ```
- Authenticated update (opsional):
  ```
  create policy "auth update" on storage.objects
  for update to authenticated
  using (bucket_id in ('panoramas','floorplans'))
  with check (bucket_id in ('panoramas','floorplans'));
  ```

Contoh util upload (JS, standard upload):
```ts
import { supabase } from '@/lib/supabaseClient'

export async function uploadPanorama(file: File) {
  const filePath = `panos/${crypto.randomUUID()}-${file.name}`
  const { error } = await supabase
    .storage.from('panoramas')
    .upload(filePath, file, { contentType: file.type, upsert: true })
  if (error) throw error

  const { data } = supabase.storage.from('panoramas').getPublicUrl(filePath)
  return data.publicUrl
}

export async function uploadFloorplan(file: File) {
  const filePath = `floorplans/${crypto.randomUUID()}-${file.name}`
  const { error } = await supabase
    .storage.from('floorplans')
    .upload(filePath, file, { contentType: file.type, upsert: true })
  if (error) throw error

  const { data } = supabase.storage.from('floorplans').getPublicUrl(filePath)
  return data.publicUrl
}
```

Setelah dapat URL:
- Simpan ke DB:
  - Panorama: update `panoramas.image_url`.
  - Minimap/floorplan: update `tours.floorplan_url`.

Catatan:
- Untuk file kecil (≤6MB) pakai standard upload; untuk >6MB pertimbangkan resumable TUS upload demi reliabilitas.
- Atur `contentType` dan `upsert` sesuai kebutuhan.

Referensi:
- Upload standar dan opsi upsert/contentType: [Standard Uploads](https://supabase.com/docs/guides/storage/uploads/standard-uploads), [storage.from.upload (JS)](https://supabase.com/docs/reference/javascript/v1/storage-from-upload)
- Konsep & quickstart Storage: [Storage Quickstart](https://supabase.com/docs/guides/storage/quickstart), [Storage Overview](https://supabase.com/docs/guides/storage)

Mau saya tambahkan helper `storage.ts`, buat dua bucket, dan wiring upload di Editor (Stage 4) sekarang?

```plaintext
  create policy "public read" on storage.objects
  for select to public
  using (bucket_id in ('panoramas','floorplans'));
```

```plaintext
  create policy "auth insert" on storage.objects
  for insert to authenticated
  with check (bucket_id in ('panoramas','floorplans'));
```

```plaintext
  create policy "auth update" on storage.objects
  for update to authenticated
  using (bucket_id in ('panoramas','floorplans'))
  with check (bucket_id in ('panoramas','floorplans'));
```

```typescript
import { supabase } from '@/lib/supabaseClient'

export async function uploadPanorama(file: File) {
  const filePath = `panos/${crypto.randomUUID()}-${file.name}`
  const { error } = await supabase
    .storage.from('panoramas')
    .upload(filePath, file, { contentType: file.type, upsert: true })
  if (error) throw error

  const { data } = supabase.storage.from('panoramas').getPublicUrl(filePath)
  return data.publicUrl
}

export async function uploadFloorplan(file: File) {
  const filePath = `floorplans/${crypto.randomUUID()}-${file.name}`
  const { error } = await supabase
    .storage.from('floorplans')
    .upload(filePath, file, { contentType: file.type, upsert: true })
  if (error) throw error

  const { data } = supabase.storage.from('floorplans').getPublicUrl(filePath)
  return data.publicUrl
}
```

---

**User**

ya tambahin

