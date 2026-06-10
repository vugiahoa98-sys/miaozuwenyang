import React from 'react'
import { ScrollView, Text, View } from '@tarojs/components'
import Taro from '@tarojs/taro'
import HoloButton from '@/components/HoloButton'
import SectionCard from '@/components/SectionCard'
import { usePatternStore } from '@/store/usePatternStore'
import styles from './index.module.scss'

const MinePage: React.FC = () => {
  const unlockedPatternIds = usePatternStore((state) => state.unlockedPatternIds)
  const completedQuizIds = usePatternStore((state) => state.completedQuizIds)
  return (
    <ScrollView scrollY className={styles.page}><View className={styles.container}><View className={styles.hero}><Text className={styles.heroTitle}>我的创作进度</Text><Text className={styles.heroSubtitle}>这里汇总当前解锁进度、已完成答题数和作品海报入口，作为汇报答辩时的个人工作台。</Text></View><SectionCard title='进度总览' subtitle='汇报时可直接展示'><View className={styles.overviewRow}><View className={styles.overviewCard}><Text className={styles.overviewValue}>{unlockedPatternIds.length}</Text><Text className={styles.overviewLabel}>解锁纹样</Text></View><View className={styles.overviewCard}><Text className={styles.overviewValue}>{completedQuizIds.length}</Text><Text className={styles.overviewLabel}>答题完成</Text></View></View></SectionCard><SectionCard title='快捷操作' subtitle='跳转到关键演示页面'><View className={styles.actionRow}><HoloButton label='查看最终海报' subLabel='进入 A6 成品展示页' onClick={() => Taro.navigateTo({ url: '/pages/poster/index' })} /><HoloButton variant='secondary' label='回到工坊' subLabel='继续进行未来服饰搭配' onClick={() => Taro.switchTab({ url: '/pages/studio/index' })} /></View></SectionCard></View></ScrollView>
  )
}
export default MinePage
