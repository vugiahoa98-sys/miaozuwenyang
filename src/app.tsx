import React from 'react'
import { useDidHide, useDidShow } from '@tarojs/taro'
import './app.scss'

function App(props: React.PropsWithChildren) {
  useDidShow(() => {
    console.info('[App] visible')
  })

  useDidHide(() => {
    console.info('[App] hidden')
  })

  return props.children
}

export default App
