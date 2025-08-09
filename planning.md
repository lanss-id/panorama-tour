# VR Tour 360 — Project Rules & Technical Plan

## 1. Project Rules & Scope

### 1.1 Deskripsi Singkat
Web app untuk menampilkan panorama 360° dengan navigasi antar panorama menggunakan hotspot, dilengkapi minimap/floorplan, control bar, dan mode editor untuk membuat serta mengatur hotspot.

### 1.2 Fitur Utama
- Menampilkan panorama 360° dari gambar **equirectangular**.
- Hotspot antar panorama:
  - Pilih icon dari **Lucide React**.
  - Set label, ukuran, target panorama, dan arah view.
- Minimap / floorplan sebagai navigasi antar panorama.
- Control bar di bagian bawah tengah:
  - Prev panorama, Next panorama.
  - Gallery.
  - Toggle minimap.
  - Hide control bar.
  - Fullscreen.
- Menu panorama di sisi kanan tengah (nested kategori).
- Editor page khusus untuk:
  - Menambah & mengedit panorama.
  - Menambah & mengedit hotspot.
  - Menentukan posisi node di minimap.
  - Realtime save ke Supabase.

### 1.3 Platform Target
- Utama: Web desktop.
- Responsif: Mobile friendly (UI scaling).
- VR headset support via plugin bawaan Photo Sphere Viewer.

### 1.4 Penyimpanan Data
- Semua data disimpan di **Supabase**:
  - Table `panoramas`: id, name, image_url, minimap_x, minimap_y.
  - Table `hotspots`: id, panorama_id, target_panorama_id, icon, label, size, yaw, pitch.
  - Table `tours`: id, name, floorplan_url.

### 1.5 Ketentuan Editor
- Editor berada di halaman khusus (`/editor/:tourId`).
- Tidak ada navigasi langsung dari viewer ke editor.
- Editor mode mendukung drag-and-drop node di minimap.
- Hotspot editor mendukung icon picker, size slider, label, target panorama, target view.

### 1.6 Style & Theming
- Menggunakan **Tailwind CSS**.
- Theming awal: **light**.
- Modular: memanfaatkan plugin resmi Photo Sphere Viewer.

### 1.7 Future Features (Prioritas Rendah)
- Custom control tambahan.
- Pengaturan kategori panorama lebih lanjut.
- Advanced VR interaction.

---

## 2. Project Plan (Technical Version)

### Stage 1 — Basic Viewer Setup
#### 1.1 Setup Project
- [ ] Init Project: `pnpm create vite@latest vr-tour --template react-ts`
- [ ] Install dependencies:
  ```sh
  pnpm add photo-sphere-viewer zustand tailwindcss lucide-react supabase
  pnpm add @photo-sphere-viewer/markers-plugin @photo-sphere-viewer/map-plugin @photo-sphere-viewer/gallery-plugin @photo-sphere-viewer/webxr-plugin
 Setup Tailwind:

sh
Copy code
npx tailwindcss init -p
 Buat struktur folder: src/components, src/store, src/utils.

1.2 Integrasi PSV Basic
 Buat PanoramaViewer.tsx:

Render 1 panorama statis (hardcoded image).

Konfigurasi PSV minimum (container, panorama, navbar: false).

 Init PSV hanya sekali (useEffect).

 Fullscreen support.

1.3 UI Dasar ControlBar & MenuPanorama
 ControlBar.tsx: tombol Prev, Next, Gallery, Minimap, Hide, Fullscreen.

 MenuPanorama.tsx: list panorama statis.

 Styling dengan Tailwind.

Stage 2 — Navigasi & Hotspot
2.1 Load Data dari Supabase
 useTourStore.ts: simpan panoramas, hotspots, currentPanorama.

 supabaseClient.ts: setup Supabase.

 Query panoramas & hotspots per tourId.

2.2 Implementasi Hotspot Navigasi
 Integrasi MarkersPlugin.

 Konversi data hotspot ke marker:

ts
Copy code
{
  id: hotspot.id,
  longitude: convertYawToLong(hotspot.yaw),
  latitude: convertPitchToLat(hotspot.pitch),
  image: getLucideIconUrl(hotspot.icon),
  size: hotspot.size,
  tooltip: hotspot.label,
  data: { targetPanoramaId: hotspot.target_panorama_id }
}
 Klik marker → load panorama target + update minimap highlight.

Stage 3 — Minimap / Floorplan
3.1 Integrasi MapPlugin
 Pasang plugin:

ts
Copy code
new MapPlugin(psv, {
  imageUrl: tour.floorplan_url,
  nodes: panoramas.map(p => ({
    id: p.id,
    x: p.minimap_x,
    y: p.minimap_y,
    tooltip: p.name
  }))
})
 Klik node → pindah panorama.

3.2 Highlight Node Aktif
 MapPlugin.setActiveNode(currentPanorama.id) saat panorama berubah.

Stage 4 — Editor Mode
4.1 Routing & Akses
 Tambah halaman /editor/:tourId.

 Tidak ada link dari viewer ke editor.

4.2 Editor Panel
 EditorPanel.tsx: list panorama + tombol tambah panorama.

 HotspotEditor.tsx: form edit icon (Lucide), label, size, target panorama, target view.

 MinimapEditor.tsx: draggable node untuk edit minimap_x & minimap_y.

4.3 Realtime Save
 Update hotspot → supabase.from('hotspots').update().

 Update node minimap → supabase.from('panoramas').update().

 Sync antar client pakai supabase.channel().

Stage 5 — VR, Mobile & Polishing
5.1 Mobile Mode
 Tailwind responsive UI scaling.

 Hide label tombol jika width < 640px.

5.2 VR Mode
 Integrasi WebXRPlugin.

 Tombol VR di control bar.

5.3 Optimasi
 Lazy load panorama.

 Preload panorama target saat hover hotspot.

Helper Functions
convertYawToLong(yaw: number): number

convertPitchToLat(pitch: number): number

getLucideIconUrl(iconName: string): string (SVG → base64).

debounce(func, delay) untuk realtime save.

Deliverables per Stage
Stage 1 → Viewer load panorama statis + UI basic.

Stage 2 → Hotspot navigasi full + data Supabase.

Stage 3 → Minimap + node highlight.

Stage 4 → Full editor mode + realtime save.

Stage 5 → Mobile + VR mode + optimasi.
