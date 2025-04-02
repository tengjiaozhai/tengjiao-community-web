import request from '@/utils/request'

// 用户主页
export function getInfoByName(username, page, size) {
  return request({
    url: '/user/' + username,
    method: 'get',
    params: {
      pageNo: page,
      size: size
    }
  })
}
// 用户主页
export function getInfo() {
  return request({
    url: '/user/info',
    method: 'get'
  })
}
// 更新
export function update(user) {
  return request({
    url: '/user/update',
    method: 'post',
    data: user
  })
}

// 用户签到
export function sign(id) {
  return request(({
    url: `/user/sign/${id}`,
    method: 'get'
  }))
}

// 校验是否签到
export function isSign(id) {
  return request(({
    url: `/user/validate/${id}`,
    method: 'get'
  }))
}

// 获取验证码
export function getCaptcha() {
  return request(({
    url: `/getCaptcha`,
    method: 'get'
  }))
}

// 验证邮箱
export function sendMail(data) {
  return request(({
    url: `/mail/send`,
    method: 'post',
    data: data
  }))
}

// 上传头像
export function uploadAvatar(file,id) {
  console.log("文件",file)
  return request(({
    url: `/user/upload/image`,
    method: 'post',
    headers:{
      'head': {'head':'multipart/form-data'},
      'Content':'multipart/form-data'
    },
    file: file,
    data: {
      'file':file,
      'userId':id
    }
  }))
}

// 禁言
export function prohibit(userId) {
  return request(({
    url: `/user/prohibit/${userId}`,
    method: 'get'
  }))
}

// 解除禁言
export function permit(userId) {
  return request(({
    url: `/user/permit/${userId}`,
    method: 'get'
  }))
}

