import Vue from 'vue'
import Vuex from 'vuex'
import getters from './getters'
import user from './modules/user'

Vue.use(Vuex)

// 使用vuex作状态管理: 将vuex里面的数据同步更新到localStorage里面,改变vuex里的数据,便触发localStorage.setItem 方法，
function storeLocalStore (state) {
    window.localStorage.setItem("userMsg",JSON.stringify(state));
}

const store = new Vuex.Store({
    // state: {
    //     hasSign:false,
    //     signDate : new Date().getDate()
    // },
    modules: {
        user
    },
    getters,
    // mutations: {
    //     storeHashSign(state,name){
    //         state.hasSign = name
    //         storeLocalStore(state)
    //     },
    //     storeSignDate(state,name){
    //         state.hasSign = name
    //         storeLocalStore(state)
    //     }
    // }
})

export default store