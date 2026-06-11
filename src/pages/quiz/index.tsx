import React, { useMemo, useState } from 'react'
import { Image, ScrollView, Text, View } from '@tarojs/components'
import Taro from '@tarojs/taro'
import HoloButton from '@/components/HoloButton'
import SectionCard from '@/components/SectionCard'
import { patternLibrary } from '@/data/patternLibrary'
import { quizQuestions } from '@/data/quiz'
import { usePatternStore } from '@/store/usePatternStore'
import styles from './index.module.scss'

const QuizPage: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null)
  const [finished, setFinished] = useState(false)
  const unlockPattern = usePatternStore((state) => state.unlockPattern)
  const markQuizComplete = usePatternStore((state) => state.markQuizComplete)
  const currentQuestion = quizQuestions[currentIndex]
  const pattern = useMemo(() => patternLibrary.find((item) => item.id === currentQuestion?.patternId), [currentQuestion])
  const isAnswerCorrect = selectedAnswer === currentQuestion?.answer

  const handleAnswer = (option: string) => {
    if (!currentQuestion || selectedAnswer) return

    setSelectedAnswer(option)
    const correct = option === currentQuestion.answer
    console.info('[Quiz] answer', { option, correct, quizId: currentQuestion.id })
    unlockPattern(currentQuestion.patternId)
    markQuizComplete(currentQuestion.id)
    Taro.showToast({ title: correct ? '解锁成功' : '已记录知识点', icon: 'none' })
  }

  const handleNext = () => {
    if (currentIndex === quizQuestions.length - 1) {
      setFinished(true)
      return
    }

    setCurrentIndex((value) => value + 1)
    setSelectedAnswer(null)
  }

  if (!currentQuestion || finished) {
    return (
      <ScrollView scrollY className={styles.page}>
        <View className={styles.container}>
          <SectionCard title='答题完成' subtitle='A2 关卡已全部通过，可继续进入图鉴与工坊'>
            <Text className={styles.text}>你已完成基础纹样识别，新的纹样素材组已经加入资料库。下一步可前往图鉴查看来源页码，或直接进入工坊做服饰搭配。</Text>
            <View className={styles.actionRow}>
              <HoloButton label='查看图鉴' subLabel='进入 A3 知识卡页' onClick={() => Taro.switchTab({ url: '/pages/atlas/index' })} />
              <HoloButton variant='secondary' label='进入工坊' subLabel='开始 A4 / A5 服饰设计' onClick={() => Taro.switchTab({ url: '/pages/studio/index' })} />
            </View>
          </SectionCard>
        </View>
      </ScrollView>
    )
  }

  return (
    <ScrollView scrollY className={styles.page}>
      <View className={styles.container}>
        <View className={styles.hero}>
          <View className={styles.heroContent}>
            <Text className={styles.heroTitle}>纹样猜猜猜</Text>
            <Text className={styles.heroSubtitle}>第 {currentIndex + 1} / {quizQuestions.length} 题 · 先识别传统，再进入未来搭配。</Text>
          </View>
        </View>

        <SectionCard title={currentQuestion.title} subtitle={`来源参考：PDF 第 ${currentQuestion.sourcePage} 页`}>
          {pattern && (
            <View className={styles.previewCard}>
              <Image
                className={styles.previewImage}
                src={pattern.cropImage}
                mode='aspectFill'
                onError={(error) => console.error('[Quiz] crop image load failed', error)}
              />
              <View className={styles.previewMeta}>
                <Text className={styles.previewTitle}>{pattern.name}</Text>
                <Text className={styles.text}>结构：{pattern.structure}</Text>
              </View>
            </View>
          )}

          <Text className={styles.text}>线索：{currentQuestion.clue}</Text>
          <Text className={styles.text}>提示：{currentQuestion.hint}</Text>

          <View className={styles.optionList}>
            {currentQuestion.options.map((option) => {
              const isSelected = selectedAnswer === option
              const isCorrect = !!selectedAnswer && option === currentQuestion.answer
              const isWrongSelection = isSelected && !isAnswerCorrect

              return (
                <View
                  key={option}
                  className={`${styles.optionItem} ${isCorrect ? styles.optionCorrect : ''} ${isWrongSelection ? styles.optionWrong : ''}`}
                  onClick={() => handleAnswer(option)}
                >
                  <Text className={styles.optionText}>{option}</Text>
                  <Text className={styles.optionState}>{isCorrect ? '正确答案' : isSelected ? '已选择' : '点击作答'}</Text>
                </View>
              )
            })}
          </View>

          {selectedAnswer ? (
            <View className={styles.feedbackBox}>
              <Text className={styles.feedbackTitle}>{isAnswerCorrect ? `回答正确：${pattern?.name}` : `知识卡解锁：${pattern?.name}`}</Text>
              <Text className={styles.text}>{pattern?.meaning}</Text>
              <View className={styles.actionRow}>
                <HoloButton label={currentIndex === quizQuestions.length - 1 ? '完成答题' : '下一题'} subLabel='继续推进关卡' onClick={handleNext} />
              </View>
            </View>
          ) : null}
        </SectionCard>
      </View>
    </ScrollView>
  )
}

export default QuizPage
