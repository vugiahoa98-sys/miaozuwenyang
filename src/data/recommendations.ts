import { RecommendationPlan } from '@/types/pattern'

export const recommendationPlans: RecommendationPlan[] = [
  { id: 'plan_aurora', title: '银蓝流光方案', summary: '以蝴蝶纹作为主纹，辅以银饰流苏和几何边饰，形成夜景苗寨中的未来高定感。', patternIds: ['butterfly_001', 'silver_001', 'geo_001'], slots: { chest: 'butterfly_001', cuff: 'silver_001', skirt: 'geo_001' }, cultureScore: 92, futureScore: 88 },
  { id: 'plan_drum', title: '鼓星共振方案', summary: '以铜鼓环形结构作为腰封核心，叠加花鸟纹与组合纹，突出节律和礼仪感。', patternIds: ['drum_001', 'flower_001', 'combo_001'], slots: { waist: 'drum_001', shawl: 'flower_001', chest: 'combo_001' }, cultureScore: 95, futureScore: 84 }
]
