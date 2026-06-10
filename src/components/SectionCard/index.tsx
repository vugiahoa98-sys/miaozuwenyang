import React from 'react'
import { Text, View } from '@tarojs/components'
import styles from './index.module.scss'

interface SectionCardProps { title: string; subtitle?: string; extra?: React.ReactNode; children: React.ReactNode }
const SectionCard: React.FC<SectionCardProps> = ({ title, subtitle, extra, children }) => (
  <View className={styles.card}>
    <View className={styles.header}>
      <View className={styles.titleBlock}><Text className={styles.title}>{title}</Text>{subtitle ? <Text className={styles.subtitle}>{subtitle}</Text> : null}</View>
      {extra ? <View className={styles.extra}>{extra}</View> : null}
    </View>
    <View className={styles.content}>{children}</View>
  </View>
)
export default SectionCard
