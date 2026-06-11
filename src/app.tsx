import React from 'react'
import { useDidHide, useDidShow } from '@tarojs/taro'
import { logRuntimeConfig } from '@/services/runtimeConfig'
import './app.scss'

function App(props: React.PropsWithChildren) {
  useDidShow(() => {
    console.info('[App] visible')
    logRuntimeConfig()
  })

  useDidHide(() => {
    console.info('[App] hidden')
  })

  return props.children
}

export default App
