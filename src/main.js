import '@/assets/app.css'
// Buefy
import Buefy from 'buefy'
import 'buefy/dist/buefy.css'
// element ui
import ElementUI from 'element-ui'
import 'element-ui/lib/theme-chalk/index.css'
import Vue from 'vue'
import App from './App.vue'
import router from './router'
import store from './store'
import format from 'date-fns/format'
import '@/permission'

// 国际化
import  relativeTime  from 'dayjs/plugin/relativeTime'
import 'dayjs/locale/zh-cn'
const dayjs = require('dayjs')

//相对应的时间插件
dayjs.extend(relativeTime)

dayjs.locale('zh-cn') //use locole globally
dayjs().locale('zh-cn').format() //use locole in a specific instance

Vue.prototype.dayjs = dayjs; //可以全局使用js

Vue.filter('date', (date) => {
    return format(new Date(date), 'yyyy-MM-dd HH:mm')
  })

Vue.config.productionTip = false

Vue.use(Buefy)
Vue.use(ElementUI)

Vue.config.productionTip = false

new Vue({
    router,
    store,
    render: h => h(App)
}).$mount('#app')
