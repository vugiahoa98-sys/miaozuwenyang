import { create } from 'zustand'
import { recommendationPlans } from '@/data/recommendations'

interface PatternStore {
  unlockedPatternIds: string[]
  outfitSlots: Record<'chest' | 'waist' | 'cuff' | 'skirt' | 'shawl', string | null>
  completedQuizIds: string[]
  selectedPlanId: string
  unlockPattern: (patternId: string) => void
  markQuizComplete: (quizId: string) => void
  applyPatternToSlot: (slot: 'chest' | 'waist' | 'cuff' | 'skirt' | 'shawl', patternId: string) => void
  applyRecommendation: (planId: string) => void
  resetOutfit: () => void
}

export const usePatternStore = create<PatternStore>((set) => ({
  unlockedPatternIds: ['butterfly_001', 'drum_001'],
  outfitSlots: { chest: 'butterfly_001', waist: 'drum_001', cuff: null, skirt: null, shawl: null },
  completedQuizIds: [],
  selectedPlanId: recommendationPlans[0].id,
  unlockPattern: (patternId) => set((state) => ({ unlockedPatternIds: state.unlockedPatternIds.includes(patternId) ? state.unlockedPatternIds : [...state.unlockedPatternIds, patternId] })),
  markQuizComplete: (quizId) => set((state) => ({ completedQuizIds: state.completedQuizIds.includes(quizId) ? state.completedQuizIds : [...state.completedQuizIds, quizId] })),
  applyPatternToSlot: (slot, patternId) => set((state) => ({ outfitSlots: { ...state.outfitSlots, [slot]: patternId } })),
  applyRecommendation: (planId) => set(() => {
    const plan = recommendationPlans.find((item) => item.id === planId) || recommendationPlans[0]
    return { selectedPlanId: plan.id, outfitSlots: { chest: plan.slots.chest || null, waist: plan.slots.waist || null, cuff: plan.slots.cuff || null, skirt: plan.slots.skirt || null, shawl: plan.slots.shawl || null } }
  }),
  resetOutfit: () => set(() => ({ outfitSlots: { chest: 'butterfly_001', waist: 'drum_001', cuff: null, skirt: null, shawl: null } }))
}))
