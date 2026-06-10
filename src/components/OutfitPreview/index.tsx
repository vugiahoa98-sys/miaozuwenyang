import React from 'react'
import { Text, View } from '@tarojs/components'
import classNames from 'classnames'
import { outfitSlotLabelMap, patternLibrary } from '@/data/patternLibrary'
import { OutfitSlot } from '@/types/pattern'
import styles from './index.module.scss'

interface OutfitPreviewProps {
  slots: Record<OutfitSlot, string | null>
  activeSlot?: OutfitSlot
  onSlotClick?: (slot: OutfitSlot) => void
}

const slotOrder: OutfitSlot[] = ['shawl', 'chest', 'waist', 'cuff', 'skirt']

const OutfitPreview: React.FC<OutfitPreviewProps> = ({ slots, activeSlot, onSlotClick }) => {
  return (
    <View className={styles.preview}>
      <View className={styles.avatarShell}>
        <View className={styles.avatarGlow} />
        <View className={styles.avatarHead} />
        <View className={styles.avatarBody}><Text className={styles.avatarName}>晓霜</Text><Text className={styles.avatarDesc}>未来艺考装束实时预览</Text></View>
      </View>
      <View className={styles.slotList}>
        {slotOrder.map((slot) => {
          const pattern = patternLibrary.find((item) => item.id === slots[slot])
          return (
            <View key={slot} className={classNames(styles.slotItem, activeSlot === slot && styles.slotItemActive)} onClick={() => onSlotClick?.(slot)}>
              <Text className={styles.slotLabel}>{outfitSlotLabelMap[slot]}</Text>
              <Text className={styles.slotValue}>{pattern ? pattern.name : '待填充'}</Text>
            </View>
          )
        })}
      </View>
    </View>
  )
}

export default OutfitPreview
