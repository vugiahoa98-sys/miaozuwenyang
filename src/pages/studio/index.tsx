import React, { useMemo, useState } from 'react'
import { Image, ScrollView, Text, View } from '@tarojs/components'
import Taro from '@tarojs/taro'
import classNames from 'classnames'
import HoloButton from '@/components/HoloButton'
import OutfitPreview from '@/components/OutfitPreview'
import SectionCard from '@/components/SectionCard'
import { outfitSlotLabelMap, patternLibrary } from '@/data/patternLibrary'
import { recommendationPlans } from '@/data/recommendations'
import { usePatternStore } from '@/store/usePatternStore'
import { OutfitSlot } from '@/types/pattern'
import styles from './index.module.scss'

const slotOrder: OutfitSlot[] = ['chest', 'waist', 'cuff', 'skirt', 'shawl']

const StudioPage: React.FC = () => {
  const [mode, setMode] = useState<'manual' | 'recommend'>('manual')
  const [activeSlot, setActiveSlot] = useState<OutfitSlot>('chest')
  const unlockedPatternIds = usePatternStore((state) => state.unlockedPatternIds)
  const outfitSlots = usePatternStore((state) => state.outfitSlots)
  const selectedPlanId = usePatternStore((state) => state.selectedPlanId)
  const applyPatternToSlot = usePatternStore((state) => state.applyPatternToSlot)
  const applyRecommendation = usePatternStore((state) => state.applyRecommendation)
  const resetOutfit = usePatternStore((state) => state.resetOutfit)

  const availablePatterns = useMemo(
    () => patternLibrary.filter((item) => unlockedPatternIds.includes(item.id) && item.usage.includes(activeSlot)),
    [activeSlot, unlockedPatternIds]
  )
  const selectedPlan = useMemo(
    () => recommendationPlans.find((item) => item.id === selectedPlanId) || recommendationPlans[0],
    [selectedPlanId]
  )

  return (
    <ScrollView scrollY className={styles.page}>
      <View className={styles.container}>
        <View className={classNames(styles.hero, mode === 'recommend' && styles.heroRecommend)}>
          <View className={styles.heroContent}>
            <Text className={styles.heroTitle}>未来服饰搭配工坊</Text>
            <Text className={styles.heroSubtitle}>A4 与 A5 的核心交互已经整合为双模式页面：手动拼配 / 规则推荐。</Text>
            <View className={styles.modeSwitch}>
              <View className={classNames(styles.modeButton, mode === 'manual' && styles.modeButtonActive)} onClick={() => setMode('manual')}>
                <Text className={styles.modeText}>拼配工坊</Text>
              </View>
              <View className={classNames(styles.modeButton, mode === 'recommend' && styles.modeButtonActive)} onClick={() => setMode('recommend')}>
                <Text className={styles.modeText}>规则推荐</Text>
              </View>
            </View>
          </View>
        </View>

        <SectionCard title='服饰预览' subtitle='点击部位后从数据库裁片中选择纹样'>
          <OutfitPreview slots={outfitSlots} activeSlot={activeSlot} onSlotClick={setActiveSlot} />
        </SectionCard>

        {mode === 'manual' ? (
          <SectionCard title='数据库选图拼配' subtitle={`当前操作部位：${outfitSlotLabelMap[activeSlot]}`}>
            <ScrollView scrollX className={styles.slotScroll}>
              <View className={styles.slotTabs}>
                {slotOrder.map((slot) => (
                  <View key={slot} className={classNames(styles.slotTab, activeSlot === slot && styles.slotTabActive)} onClick={() => setActiveSlot(slot)}>
                    <Text className={styles.slotTabText}>{outfitSlotLabelMap[slot]}</Text>
                  </View>
                ))}
              </View>
            </ScrollView>

            <View className={styles.patternGrid}>
              {availablePatterns.map((item) => (
                <View
                  key={item.id}
                  className={styles.patternCard}
                  onClick={() => {
                    console.info('[Studio] apply pattern', activeSlot, item.id)
                    applyPatternToSlot(activeSlot, item.id)
                  }}
                >
                  <Image className={styles.patternImage} src={item.cropImage} mode='aspectFill' />
                  <View className={styles.patternBody}>
                    <Text className={styles.patternName}>{item.name}</Text>
                    <Text className={styles.patternSource}>PDF 第 {item.sourcePage} 页</Text>
                    <Text className={styles.patternDesc}>{item.description}</Text>
                  </View>
                </View>
              ))}
            </View>

            <View className={styles.actionRow}>
              <HoloButton label='生成成品海报' subLabel='进入 A6 收尾页' onClick={() => Taro.navigateTo({ url: '/pages/poster/index' })} />
              <HoloButton variant='ghost' label='重置当前搭配' subLabel='恢复默认纹样组合' onClick={resetOutfit} />
            </View>
          </SectionCard>
        ) : (
          <SectionCard title='规则融合推荐' subtitle='根据结构、文化寓意和部位适配自动给出组合方案'>
            <View className={styles.planList}>
              {recommendationPlans.map((plan) => {
                const coverPattern = patternLibrary.find((item) => item.id === plan.patternIds[0])

                return (
                  <View
                    key={plan.id}
                    className={classNames(styles.planCard, selectedPlanId === plan.id && styles.planCardActive)}
                    onClick={() => {
                      console.info('[Studio] apply recommendation', plan.id)
                      applyRecommendation(plan.id)
                    }}
                  >
                    {coverPattern && <Image className={styles.patternImage} src={coverPattern.originalImage} mode='aspectFill' />}
                    <View className={styles.patternBody}>
                      <Text className={styles.patternName}>{plan.title}</Text>
                      <Text className={styles.patternDesc}>{plan.summary}</Text>
                      <View className={styles.scoreRow}>
                        <Text className={styles.score}>文化准确度 {plan.cultureScore}</Text>
                        <Text className={styles.score}>未来表达 {plan.futureScore}</Text>
                      </View>
                    </View>
                  </View>
                )
              })}
            </View>

            <View className={styles.planSummary}>
              <Text className={styles.planTitle}>当前方案：{selectedPlan.title}</Text>
              <Text className={styles.patternDesc}>{selectedPlan.summary}</Text>
            </View>

            <View className={styles.actionRow}>
              <HoloButton label='应用推荐并看海报' subLabel='将当前方案同步到 A6' onClick={() => Taro.navigateTo({ url: '/pages/poster/index' })} />
            </View>
          </SectionCard>
        )}
      </View>
    </ScrollView>
  )
}

export default StudioPage
