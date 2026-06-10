export type PatternType = '蝴蝶纹' | '花鸟纹' | '铜鼓纹' | '几何纹' | '银饰纹' | '组合纹'
export type OutfitSlot = 'chest' | 'waist' | 'cuff' | 'skirt' | 'shawl'

export interface PatternRecord {
  id: string
  name: string
  subtitle: string
  type: PatternType
  sourcePage: number
  structure: string
  meaning: string
  description: string
  tags: string[]
  usage: OutfitSlot[]
  cropGroup: string[]
  originalImage: string
  thumbnailImage: string
  cropImage: string
}

export interface QuizQuestion {
  id: string
  patternId: string
  title: string
  clue: string
  hint: string
  sourcePage: number
  options: string[]
  answer: string
}

export interface RecommendationPlan {
  id: string
  title: string
  summary: string
  patternIds: string[]
  slots: Partial<Record<OutfitSlot, string>>
  cultureScore: number
  futureScore: number
}
