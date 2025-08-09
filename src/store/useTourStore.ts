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
