import React from 'react'
import { ScrollView, Text, View } from '@tarojs/components'
import Taro from '@tarojs/taro'
import HoloButton from '@/components/HoloButton'
import SectionCard from '@/components/SectionCard'
import { usePatternStore } from '@/store/usePatternStore'
import styles from './index.module.scss'

const HomePage: React.FC = () => {
  const unlockedCount = usePatternStore((state) => state.unlockedPatternIds.length)
  return (
    <ScrollView scrollY className={styles.page}>
      <View className={styles.container}>
        <View className={styles.hero}><View className={styles.heroMask} /><View className={styles.heroContent}><Text className={styles.kicker}>MIAO FUTURE HUD</Text><Text className={styles.title}>晓霜的创作室</Text><Text className={styles.subtitle}>从真实苗绣资料库中识别纹样、解锁图鉴，并完成未来艺考服饰搭配。</Text><View className={styles.heroStats}><View className={styles.statChip}><Text className={styles.statValue}>{unlockedCount}</Text><Text className={styles.statLabel}>已解锁纹样</Text></View><View className={styles.statChip}><Text className={styles.statValue}>6</Text><Text className={styles.statLabel}>策划版面</Text></View><View className={styles.statChip}><Text className={styles.statValue}>PDF</Text><Text className={styles.statLabel}>本地数据库</Text></View></View></View></View>
        <SectionCard title='今日任务' subtitle='按照总策划文档的主流程开始体验'><View className={styles.taskList}><View className={styles.taskItem}><Text className={styles.taskIndex}>01</Text><Text className={styles.taskText}>点击进入纹样猜猜猜，完成 3 道基础识别题</Text></View><View className={styles.taskItem}><Text className={styles.taskIndex}>02</Text><Text className={styles.taskText}>在图鉴中查看来源页码、寓意与裁片分组</Text></View><View className={styles.taskItem}><Text className={styles.taskIndex}>03</Text><Text className={styles.taskText}>进入工坊完成服饰拼配或规则推荐</Text></View></View><View className={styles.actionRow}><HoloButton label='开始助考' subLabel='进入 A2 猜纹样关卡' onClick={() => Taro.navigateTo({ url: '/pages/quiz/index' })} /><HoloButton variant='secondary' label='查看图鉴' subLabel='进入 A3 知识卡页' onClick={() => Taro.switchTab({ url: '/pages/atlas/index' })} /></View></SectionCard>
        <SectionCard title='作品亮点' subtitle='预告片 + 小程序联动叙事'><View className={styles.featureGrid}><View className={styles.featureCard}><Text className={styles.featureTitle}>资料可追溯</Text><Text className={styles.featureText}>所有核心纹样都回溯到 PDF 图像资料与页码信息。</Text></View><View className={styles.featureCard}><Text className={styles.featureTitle}>视觉一体化</Text><Text className={styles.featureText}>统一延续暗色苗绣创作室、蓝紫全息屏与银饰高光语言。</Text></View><View className={styles.featureCard}><Text className={styles.featureTitle}>轻交互闭环</Text><Text className={styles.featureText}>识别、解锁、搭配、预览、海报输出全部在移动端完成。</Text></View></View></SectionCard>
        <SectionCard title='剧情入口' subtitle='A1 设计稿的功能映射'><Text className={styles.storyText}>晓霜正为艺考作品《霜归衣》寻找最终纹样方案。你将作为她的助考搭档，从资料库中调取传统纹样，帮助她完成未来服饰的最终呈现。</Text><View className={styles.singleAction}><HoloButton variant='ghost' label='直接进入工坊' subLabel='A4 / A5 搭配与推荐页' onClick={() => Taro.switchTab({ url: '/pages/studio/index' })} /></View></SectionCard>
      </View>
    </ScrollView>
  )
}
export default HomePage
