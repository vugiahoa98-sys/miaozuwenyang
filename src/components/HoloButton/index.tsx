import React from 'react'
import { Button, Text, View } from '@tarojs/components'
import classNames from 'classnames'
import styles from './index.module.scss'

interface HoloButtonProps {
  label: string
  subLabel?: string
  variant?: 'primary' | 'secondary' | 'ghost'
  onClick?: () => void
}

const HoloButton: React.FC<HoloButtonProps> = ({ label, subLabel, variant = 'primary', onClick }) => {
  return (
    <Button className={classNames(styles.button, styles[variant])} onClick={onClick}>
      <View className={styles.textGroup}>
        <Text className={styles.label}>{label}</Text>
        {subLabel ? <Text className={styles.subLabel}>{subLabel}</Text> : null}
      </View>
    </Button>
  )
}

export default HoloButton
