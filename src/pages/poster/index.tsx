import React, { useMemo } from 'react'
import { Image, ScrollView, Text, View } from '@tarojs/components'
import Taro from '@tarojs/taro'
import HoloButton from '@/components/HoloButton'
import { patternLibrary } from '@/data/patternLibrary'
import { usePatternStore } from '@/store/usePatternStore'
import styles from './index.module.scss'

const PosterPage: React.FC = () => {
  const outfitSlots = usePatternStore((state) => state.outfitSlots)
  const selectedPatterns = useMemo(() => patternLibrary.filter((item) => Object.values(outfitSlots).includes(item.id)), [outfitSlots])

  return (
    <ScrollView scrollY className={styles.page}>
      <View className={styles.container}>
        <View className={styles.posterShell}>
          <View className={styles.posterMask} />
          <View className={styles.posterContent}>
            <Text className={styles.kicker}>FINAL POSTER / A6</Text>
            <Text className={styles.title}>《霜归衣》成品展示</Text>
            <Text className={styles.subtitle}>本次结果基于真实苗绣图像数据库调用与重组完成，不依赖外部 API 生成。</Text>
            {selectedPatterns[0] && <Image className={styles.heroImage} src={selectedPatterns[0].originalImage} mode='aspectFill' />}
            <View className={styles.patternSummary}>
              {selectedPatterns.map((item) => (
                <View key={item.id} className={styles.summaryItem}>
                  <Image className={styles.thumbImage} src={item.thumbnailImage} mode='aspectFill' />
                  <View className={styles.summaryContent}>
                    <Text className={styles.summaryName}>{item.name}</Text>
                    <Text className={styles.summaryText}>来源：PDF 第 {item.sourcePage} 页</Text>
                    <Text className={styles.summaryText}>{item.meaning}</Text>
                  </View>
                </View>
              ))}
            </View>
          </View>
        </View>

        <View className={styles.actionRow}>
          <HoloButton label='完成并返回首页' subLabel='回到 A1 剧情入口' onClick={() => Taro.switchTab({ url: '/pages/home/index' })} />
          <HoloButton variant='secondary' label='回到工坊微调' subLabel='继续优化服饰搭配' onClick={() => Taro.switchTab({ url: '/pages/studio/index' })} />
        </View>
      </View>
    </ScrollView>
  )
}

export default PosterPage
