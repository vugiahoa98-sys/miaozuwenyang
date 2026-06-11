export type ApiMethod = 'GET' | 'POST'
export type ApiReserveStatus = 'mock-ready' | 'frontend-reserved' | 'backend-pending'

export interface ApiContractRecord {
  id: string
  name: string
  path: string
  method: ApiMethod
  description: string
  requestParams: string
  responseSchema: string
  reserveStatus: ApiReserveStatus
}

export const apiContracts: ApiContractRecord[] = [
  {
    id: 'health_check',
    name: '服务健康检查',
    path: '/api/health',
    method: 'GET',
    description: '用于上线后监测 API 网关和业务服务可用性。',
    requestParams: '无',
    responseSchema: '{ "code": 0, "data": { "status": "ok", "timestamp": "ISO8601" } }',
    reserveStatus: 'frontend-reserved'
  },
  {
    id: 'pattern_list',
    name: '纹样列表查询',
    path: '/api/patterns',
    method: 'GET',
    description: '分页查询纹样资料库，用于线上替换本地静态纹样数据。',
    requestParams: '{ "page": 1, "pageSize": 20, "keyword": "", "type": "" }',
    responseSchema: '{ "code": 0, "data": { "list": [{ "id": "", "name": "" }], "total": 0 } }',
    reserveStatus: 'mock-ready'
  },
  {
    id: 'pattern_detail',
    name: '纹样详情查询',
    path: '/api/patterns/:patternId',
    method: 'GET',
    description: '查询单个纹样的页码、寓意、结构与图片资源地址。',
    requestParams: '{ "patternId": "butterfly_001" }',
    responseSchema: '{ "code": 0, "data": { "id": "", "meaning": "", "thumbnailImage": "" } }',
    reserveStatus: 'mock-ready'
  },
  {
    id: 'quiz_submit',
    name: '答题结果提交',
    path: '/api/quiz/submit',
    method: 'POST',
    description: '提交答题结果，未来可用于记录学习进度与排行榜。',
    requestParams: '{ "quizId": "", "selectedAnswer": "", "isCorrect": true }',
    responseSchema: '{ "code": 0, "data": { "unlockPatternId": "", "progress": 3 } }',
    reserveStatus: 'frontend-reserved'
  },
  {
    id: 'recommend_generate',
    name: '搭配推荐生成',
    path: '/api/recommendations/generate',
    method: 'POST',
    description: '根据当前槽位与已选纹样生成推荐方案，备案后可无缝接入服务端规则引擎。',
    requestParams: '{ "selectedPatternIds": ["butterfly_001"], "scene": "exam-demo" }',
    responseSchema: '{ "code": 0, "data": { "plans": [{ "id": "", "cultureScore": 90, "futureScore": 88 }] } }',
    reserveStatus: 'frontend-reserved'
  },
  {
    id: 'poster_render',
    name: '海报生成任务',
    path: '/api/posters/render',
    method: 'POST',
    description: '提交海报组合参数，未来可接入服务端渲染或对象存储落盘。',
    requestParams: '{ "planId": "", "slots": { "chest": "combo_001" } }',
    responseSchema: '{ "code": 0, "data": { "imageUrl": "", "taskStatus": "done" } }',
    reserveStatus: 'backend-pending'
  }
]
