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
