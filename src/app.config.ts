export default defineAppConfig({
  pages: [
    'pages/home/index',
    'pages/atlas/index',
    'pages/studio/index',
    'pages/mine/index',
    'pages/quiz/index',
    'pages/poster/index'
  ],
  window: {
    backgroundTextStyle: 'light',
    navigationBarBackgroundColor: '#080c1a',
    navigationBarTitleText: '赛博苗族',
    navigationBarTextStyle: 'white',
    backgroundColor: '#080c1a'
  },
  tabBar: {
    color: '#8e97c6',
    selectedColor: '#ffffff',
    backgroundColor: '#0b1124',
    borderStyle: 'black',
    list: [
      { pagePath: 'pages/home/index', text: '首页' },
      { pagePath: 'pages/atlas/index', text: '图鉴' },
      { pagePath: 'pages/studio/index', text: '工坊' },
      { pagePath: 'pages/mine/index', text: '我的' }
    ]
  }
})
