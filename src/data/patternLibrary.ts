import { patternAssets } from '@/data/patternAssets'
import { PatternRecord } from '@/types/pattern'

export const patternLibrary: PatternRecord[] = [
  {
    id: 'butterfly_001',
    name: '蝴蝶纹',
    subtitle: '生命起源母题',
    type: '蝴蝶纹',
    sourcePage: 12,
    structure: '对称式',
    meaning: '象征生命起源、守护与繁衍，是苗族文化中极具代表性的神话纹样。',
    description: '适合用于胸前或裙摆的主视觉位置，形成庄重而富有仪式感的中心图案。',
    tags: ['生命', '对称', '主纹样'],
    usage: ['chest', 'skirt'],
    cropGroup: ['蝶翼', '触角', '生命纹核'],
    originalImage: patternAssets.butterfly_001.original,
    thumbnailImage: patternAssets.butterfly_001.thumbnail,
    cropImage: patternAssets.butterfly_001.crop
  },
  {
    id: 'drum_001',
    name: '铜鼓纹',
    subtitle: '节律与祭祀符号',
    type: '铜鼓纹',
    sourcePage: 21,
    structure: '环状式',
    meaning: '对应古老节律、集体仪式与族群记忆，具有强烈的秩序和能量感。',
    description: '适合转换为腰封、披肩或能量环形结构，强化未来感外轮廓。',
    tags: ['仪式', '节律', '环形'],
    usage: ['waist', 'shawl'],
    cropGroup: ['鼓心', '放射星芒', '外圈节律纹'],
    originalImage: patternAssets.drum_001.original,
    thumbnailImage: patternAssets.drum_001.thumbnail,
    cropImage: patternAssets.drum_001.crop
  },
  {
    id: 'flower_001',
    name: '花鸟纹',
    subtitle: '自然繁盛意象',
    type: '花鸟纹',
    sourcePage: 27,
    structure: '中心式',
    meaning: '代表自然生机、祝福与女性柔美气质，适合与人物叙事关联。',
    description: '适合袖口和披肩位置，构成灵动的边缘装饰。',
    tags: ['自然', '柔美', '花心'],
    usage: ['cuff', 'shawl'],
    cropGroup: ['花心', '花叶', '鸟羽'],
    originalImage: patternAssets.flower_001.original,
    thumbnailImage: patternAssets.flower_001.thumbnail,
    cropImage: patternAssets.flower_001.crop
  },
  {
    id: 'geo_001',
    name: '几何纹',
    subtitle: '秩序骨架模块',
    type: '几何纹',
    sourcePage: 35,
    structure: '连续边饰式',
    meaning: '呈现苗绣中高度抽象的秩序美，可作为未来服饰的结构骨架。',
    description: '适合用作裙摆、腰封和袖口的连续边饰，增强未来工装感。',
    tags: ['骨架', '秩序', '边饰'],
    usage: ['waist', 'cuff', 'skirt'],
    cropGroup: ['折线', '菱形骨架', '重复边饰'],
    originalImage: patternAssets.geo_001.original,
    thumbnailImage: patternAssets.geo_001.thumbnail,
    cropImage: patternAssets.geo_001.crop
  },
  {
    id: 'silver_001',
    name: '银饰纹',
    subtitle: '高光边缘装饰',
    type: '银饰纹',
    sourcePage: 41,
    structure: '散点装饰式',
    meaning: '借鉴银饰垂坠与高光视觉，形成带有未来光效的次级装饰。',
    description: '适合作为局部高亮元素，强化赛博苗族的银蓝光效。',
    tags: ['银饰', '高光', '点缀'],
    usage: ['cuff', 'shawl', 'chest'],
    cropGroup: ['垂链', '月牙片', '流苏点'],
    originalImage: patternAssets.silver_001.original,
    thumbnailImage: patternAssets.silver_001.thumbnail,
    cropImage: patternAssets.silver_001.crop
  },
  {
    id: 'combo_001',
    name: '复合纹',
    subtitle: '传统拼接母版',
    type: '组合纹',
    sourcePage: 48,
    structure: '中心式',
    meaning: '由蝴蝶、花心与边饰共同构成的复合纹样，可作为作品收尾的完整母版。',
    description: '适合作为海报或最终成品的主纹样来源，便于课程汇报时展示。',
    tags: ['复合', '收尾', '完整构图'],
    usage: ['chest', 'skirt', 'shawl'],
    cropGroup: ['中心母版', '边框', '吊饰'],
    originalImage: patternAssets.combo_001.original,
    thumbnailImage: patternAssets.combo_001.thumbnail,
    cropImage: patternAssets.combo_001.crop
  }
]

export const outfitSlotLabelMap = { chest: '胸前主纹', waist: '腰封能量环', cuff: '袖口边饰', skirt: '裙摆延展纹', shawl: '披肩流光纹' } as const
