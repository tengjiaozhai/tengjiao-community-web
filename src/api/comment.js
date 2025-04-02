import request from '@/utils/request'

export function fetchCommentsByTopicId(topic_Id) {
  return request({
    url: '/comment/get_comments',
    method: 'get',
    params: {
      topicid: topic_Id
    }
  })
}

export function pushComment(data) {
  return request({
    url: '/comment/add_comment',
    method: 'post',
    data: data
  })
}


export function fetchRepliesByCommentId(commentId) {
  return request({
    url: '/comment/get_replies',
    method: 'get',
    params: {
      commentId: commentId
    }
  })
}

export function pushReply(data) {
  return request({
    url: '/comment/add_reply',
    method: 'post',
    data: data
  })
}

export function delComment(commentId){
  return request({
    url:'/comment/delete_comment',
    method: 'delete',
    params: {
      commentId: commentId
    }
  })
}

export function delReply(replyId){
  return request({
    url:'/comment/delete_reply',
    method: 'delete',
    params: {
      replyId: replyId
    }
  })
}

