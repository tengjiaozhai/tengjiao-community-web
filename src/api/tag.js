import request from '@/utils/request'

export function getTopicsByTag(paramMap) {
  console.log(paramMap)
  return request({
    url: '/tag/' + paramMap.name,
    method: 'get',
    params: {
      page: paramMap.page,
      size: paramMap.size
    }
  })
}

export function message(userId) {
  return request({
    url: `/user/message/${userId}`,
    method: 'get',
  })
}

export function listByUserName(userName) {
  return request({
    url: `/user/list/username`,
    method: 'get',
  })
}
