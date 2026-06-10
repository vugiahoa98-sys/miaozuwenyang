import { QuizQuestion } from '@/types/pattern'

export const quizQuestions: QuizQuestion[] = [
  { id: 'quiz_01', patternId: 'butterfly_001', title: '哪一种纹样最常被用来指向苗族神话中的生命起源?', clue: '画面呈强对称结构，中心像蝶身，两翼外展。', hint: '它常作为服饰主位纹样出现。', sourcePage: 12, options: ['蝴蝶纹', '铜鼓纹', '几何纹', '银饰纹'], answer: '蝴蝶纹' },
  { id: 'quiz_02', patternId: 'drum_001', title: '哪类纹样更适合表现节律、祭祀和集体仪式感?', clue: '图案常呈放射、环形或鼓心结构。', hint: '它和古老乐舞记忆有关。', sourcePage: 21, options: ['花鸟纹', '铜鼓纹', '组合纹', '银饰纹'], answer: '铜鼓纹' },
  { id: 'quiz_03', patternId: 'geo_001', title: '哪类纹样最适合作为未来服饰中的结构骨架?', clue: '它强调重复、秩序和边饰延展。', hint: '在腰封和裙摆边缘表现力很强。', sourcePage: 35, options: ['蝴蝶纹', '花鸟纹', '几何纹', '银饰纹'], answer: '几何纹' }
]
