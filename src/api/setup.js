import request from '@/utils/request'

/**
 * 设置加精
 * 角色id，帖子id
 */
export function refined(param){
    let qs = require('querystring')
    return request({
        url:'/setup/refined',
        method: 'post',
        // param:{ roleId: roleId ,
        //     id: id
        // }

        data: qs.stringify(param)
    })
}

/**
 * 取消设置加精
 * 角色id，帖子id
 */
export function cancelRefined(param){
    let qs = require('querystring')
    return request({
        url:'/setup/cancel/refined',
        method: 'post',
        // param:{ roleId: roleId ,
        //     id: id
        // }

        data: qs.stringify(param)
    })
}

/**
 * 查找精华帖
 */
export function showRefined(query){
    return request({
        url:`/setup/get/refined`,
        method:'get',
        params: {
            pageNum: query.pageNum,
            pageSize: query.pageSize
        }
    })
}

/**
 * 查看已发表文章
 */
export function published(param){
    return request({
        url:`/setup/published`,
        method:'post',
        data : param
    })
}

/**
 * 收藏帖子
 */
export function collect(param){
    return request({
        url:`/setup/collect`,
        method:'put',
        data : param
    })
}

/**
 * 取消收藏帖子
 */
export function cancelCollect(param){
    return request({
        url:`/setup/cancel/collect`,
        method:'put',
        data : param
    })
}

/**
 * 是否收藏
 */
export function isCollect(userId,topicId){
    return request({
        url:`/setup/is/collect`,
        method:'get',
        params: {
            userId: userId,
            topicId: topicId
    }
    })
}

/**
 * 查看收藏夹
 */
export function showCollect(query){
    return request({
        url:`/setup/get/collect`,
        method:'get',
        params: {
            userId:query.userId,
            pageNum: query.pageNum,
            pageSize: query.pageSize
        }
    })
}

/**
 * 查看收藏数
 */
export function showCollectNumbers(topicId){

    return request({
        url:`/setup/get/collect/numbers`,
        method:'get',
        params: {
            topicId : topicId
        }
    })
}

/**
 * 点赞
 */
export function like(topicId,userId){

    return request({
        url:`/setup/like`,
        method:'put',
        params: {
            topicId : topicId,
            userId : userId
        }
    })
}

/**
 * 点赞
 */
export function cancelLike(topicId,userId){

    return request({
        url:`/setup/cancel/like`,
        method:'put',
        params: {
            topicId : topicId,
            userId : userId
        }
    })
}

/**
 * 点赞是否隔天
 */
export function isLikes(userId,topicId){
    return request({
        url:`/setup/is/like`,
        method:'get',
        params: {
            userId: userId,
            topicId: topicId
        }
    })
}

/**
 * 查看点赞数
 */
export function showLikeNumbers(topicId){

    return request({
        url:`/setup/get/like/numbers`,
        method:'get',
        params: {
            topicId : topicId
        }
    })
}

/**
 * 置顶
 */
export function top(topicId){

    return request({
        url:`/setup/top`,
        method:'put',
        params: {
            topicId : topicId
        }
    })
}

/**
 * 取消置顶
 */
export function cancelTop(topicId){

    return request({
        url:`/setup/cancel/top`,
        method:'put',
        params: {
            topicId : topicId
        }
    })
}

