import request from '@/utils/request'

// 注册
export function userRegister(userDTO) {
  return request({
    url: '/user/register',
    method: 'post',
    data: userDTO
  })
}

// 前台用户登录
export function login(data) {
  return request({
    url: '/user/login',
    method: 'post',
    data
  })
}
// 用户修改密码
export function modifyPwd(username,oldPwd,newPwd) {
  return request({
    url: '/user/modifyPwd',
    method: 'get',
    params: {
      username:username,
      oldPwd:oldPwd,
      newPwd: newPwd
    }
  })
}

// 登录后获取前台用户信息
export function getUserInfo() {
  return request({
    url: '/user/info',
    method: 'get'
  })
}
// 前台用户注销
export function logout() {
  return request({
    url: '/user/logout'
  })
}