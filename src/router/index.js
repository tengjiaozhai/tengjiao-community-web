import Vue from 'vue';
import VueRouter from 'vue-router';

Vue.use(VueRouter)


const routes = [
    {
        path: '/',
        name: 'Home',
        component: () => import('@/views/Home')
    },
    // { 
    //   path:'/Portrait',
    //   name:'Portrait',
    //   component: () => import('@/views/user/Portrait')

    // },
    // 注册
    {
        path: '/register',
        name: 'register',
        component:() => import('@/views/auth/Register'),
        meta:{title: '注册'}
    },
    // 登录
  {
    name: "login",
    path: "/login",
    component: () => import("@/views/auth/Login"),
    meta: { title: "登录" },
  },
  // 修改密码
  {
    name: "modifyPwd",
    path: "/member/:username/modifyPwd",
    component: () => import("@/views/auth/Modifypwd"),
    meta: { title: "修改密码" },
  },
    // 找回密码
    {
        name: "forgetPwd",
        path: "/member/:username/forgetPwd",
        component: () => import("@/views/auth/ForgetPwd"),
        meta: { title: "修改密码" },
    },
    {
        path: '/404',
        name: '404',
        component:() => import('@/views/error/404'),
        meta:{title: '404-NotFound'}
    },
    {
        path: '',
        redirect: '/404',
        hidden: true
        
    },
    // 发布
  {
    name: "post-create",
    path: "/post/create",
    component: () => import("@/views/post/Create"),
    meta: { title: "信息发布", requireAuth: true },
  },
    // 详情
    {
      name: "post-detail",
      path: "/post/:id",
      component: () => import("@/views/post/Detail"),
      meta: { title: "详情" },
    },
    //编辑
    {
      name: 'topic-edit',
      path: '/topic/edit/:id',
      component: () => import('@/views/post/Edit'),
      meta: {
        title: '编辑',
        requireAuth: true
      }
    },
    
    {
      name: 'tag',
      path: '/tag/:name',
      component: () => import('@/views/tag/Tag'),
      meta: { title: '主题列表' }
    },
     // 检索
  {
    name: 'search',
    path: '/search',
    component: () => import('@/views/Search'),
    meta: { title: '检索' }
  },
   // 用户主页
   {
    name: 'user',
    path: '/member/:username/home',
    component: () => import('@/views/user/Profile'),
    meta: { title: '用户主页' }
  },
   // 用户设置
   {
    name: 'user-setting',
    path: '/member/:username/setting',
    component: () => import('@/views/user/Setting'),
    meta: { title: '设置', requireAuth: true }
  },
    // 精华帖页面
    {
        name: 'essence',
        path: '/essence',
        component: () => import('@/views/user/Essence'),
        meta: { title: '精华帖' }
    },
    // 已发表文章页面
    {
        name: 'published',
        path: '/published',
        component: () => import('@/views/user/published'),
        meta: { title: '已发表文章' }
    },
    // 收藏夹页面
    {
        name: 'collect',
        path: '/collect',
        component: () => import('@/views/user/Collect'),
        meta: { title: '收藏夹' }
    },
    // 个人消息页面
    {
        name: 'message',
        path: '/message',
        component: () => import('../views/tag/Message'),
        meta: { title: '个人消息' }
    },
]


const originalPush = VueRouter.prototype.push;
VueRouter.prototype.push = function push(location) {
  return originalPush.call(this, location).catch(err => err)
}

const router = new VueRouter({
    routes
})


export default router
