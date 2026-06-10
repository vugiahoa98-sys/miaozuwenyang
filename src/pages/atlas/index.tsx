import React, { useMemo } from 'react'
import { Image, ScrollView, Text, View } from '@tarojs/components'
import Taro from '@tarojs/taro'
import HoloButton from '@/components/HoloButton'
import SectionCard from '@/components/SectionCard'
import { patternLibrary } from '@/data/patternLibrary'
import { usePatternStore } from '@/store/usePatternStore'
import styles from './index.module.scss'

const AtlasPage: React.FC = () => {
  const unlockedPatternIds = usePatternStore((state) => state.unlockedPatternIds)
  const unlockedPatterns = useMemo(() => patternLibrary.filter((item) => unlockedPatternIds.includes(item.id)), [unlockedPatternIds])

  return (
    <ScrollView scrollY className={styles.page}>
      <View className={styles.container}>
        <View className={styles.hero}>
          <View className={styles.heroOverlay} />
          <View className={styles.heroContent}>
            <Text className={styles.heroTitle}>纹样图鉴 / A3</Text>
            <Text className={styles.heroSubtitle}>查看已解锁传统纹样的来源页码、寓意说明、结构类型与真实裁片图。</Text>
          </View>
        </View>

        <SectionCard title='已解锁图鉴' subtitle={`当前共解锁 ${unlockedPatterns.length} 组纹样`}>
          <View className={styles.patternList}>
            {unlockedPatterns.map((item) => (
              <View key={item.id} className={styles.patternCard}>
                <Image className={styles.coverImage} src={item.originalImage} mode='aspectFill' />
                <View className={styles.detailRow}>
                  <Image className={styles.cropImage} src={item.cropImage} mode='aspectFill' />
                  <View className={styles.patternContent}>
                    <View className={styles.patternMeta}>
                      <Text className={styles.patternName}>{item.name}</Text>
                      <Text className={styles.patternSubtitle}>{item.subtitle}</Text>
                    </View>
                    <View className={styles.badgeRow}>
                      <Text className={styles.badge}>{item.type}</Text>
                      <Text className={styles.badge}>PDF 第 {item.sourcePage} 页</Text>
                    </View>
                    <Text className={styles.patternText}>{item.meaning}</Text>
                    <Text className={styles.patternText}>结构：{item.structure}</Text>
                    <Text className={styles.patternText}>裁片组：{item.cropGroup.join(' / ')}</Text>
                  </View>
                </View>
              </View>
            ))}
          </View>
        </SectionCard>

        <SectionCard title='下一步建议' subtitle='按照总策划文档的链路继续推进'>
          <View className={styles.actionRow}>
            <HoloButton
              label='前往工坊搭配'
              subLabel='进入 A4 未来服饰搭配工坊'
              onClick={() => Taro.switchTab({ url: '/pages/studio/index' })}
            />
            <HoloButton
              variant='secondary'
              label='继续答题解锁'
              subLabel='回到 A2 纹样猜猜猜'
              onClick={() => Taro.navigateTo({ url: '/pages/quiz/index' })}
            />
          </View>
        </SectionCard>
      </View>
    </ScrollView>
  )
}

export default AtlasPage
