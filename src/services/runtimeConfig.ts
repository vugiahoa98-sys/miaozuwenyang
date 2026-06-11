import { apiContracts } from '@/services/apiContracts'

export type DeployStage = 'local' | 'staging' | 'production'

export interface RuntimeConfig {
  stage: DeployStage
  apiBaseUrl: string
  siteUrl: string
  cdnBaseUrl: string
  basePath: string
  enableAnalytics: boolean
}

const defaultConfig: RuntimeConfig = {
  stage: (process.env.TARO_APP_STAGE as DeployStage) || 'local',
  apiBaseUrl: process.env.TARO_APP_API_BASE_URL || 'http://127.0.0.1:10086',
  siteUrl: process.env.TARO_APP_SITE_URL || 'http://127.0.0.1:8080',
  cdnBaseUrl: process.env.TARO_APP_CDN_BASE_URL || '',
  basePath: process.env.TARO_APP_BASE_PATH || '/',
  enableAnalytics: process.env.TARO_APP_ENABLE_ANALYTICS === 'true'
}

function readWindowConfig(): Partial<RuntimeConfig> {
  if (typeof window === 'undefined' || !window.__CYBER_MIAO_RUNTIME_CONFIG__) {
    return {}
  }

  return window.__CYBER_MIAO_RUNTIME_CONFIG__
}

export function getRuntimeConfig(): RuntimeConfig {
  return {
    ...defaultConfig,
    ...readWindowConfig()
  }
}

export function buildReservedApiUrl(path: string) {
  const { apiBaseUrl } = getRuntimeConfig()
  return `${apiBaseUrl.replace(/\/$/, '')}${path}`
}

export function getReservedApiDocs() {
  return apiContracts.map((item) => ({
    ...item,
    fullUrl: buildReservedApiUrl(item.path.replace(':patternId', '{patternId}'))
  }))
}

export function logRuntimeConfig() {
  const runtimeConfig = getRuntimeConfig()
  console.info('[RuntimeConfig]', runtimeConfig)
}
