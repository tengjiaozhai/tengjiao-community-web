import request from '@/utils/request'

// 获取推广
export function getPromotion(){
  return request({
    url: '/promotion/all',
    method: 'get'
  })
}

// 获取推荐
export function getSuggest(){
  return request({
    url: '/post/suggest',
    method: 'get'
  })
}