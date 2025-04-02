<template>
  <el-card class="box-card" shadow="never">
    <div slot="header">
      <span>💐 发帖</span>
    </div>
    <div v-if="token != null && token !== '' " class="has-text-centered">
      <b-button type="is-danger" tag="router-link" :to="{path:'/post/create'}" outlined :disabled="!user.status">✍ 发表想法</b-button>
    </div>

    <div v-else class="has-text-centered">
      <b-button type="is-primary" tag="router-link" :to="{path:'/register'}" outlined>马上入驻</b-button>
      <b-button type="is-danger" tag="router-link" :to="{path:'/login'}" outlined class="ml-2"> 社区登入</b-button>
    </div>
  </el-card>
</template>

<script>
import { mapGetters } from 'vuex'
import {getUserInfo} from "../../api/auth/auth";

export default {
  name: 'LoginWelcome',
  data() {
    return {
      user: {}
    }
  },
  computed: {
    ...mapGetters([
      'token'
    ])
  },
  created() {
    getUserInfo().then(res =>{
      if(res.code === 200){
        this.user = res.data
      }else  if (res.code === 401){
        this.$message.info("请先登录")
      }
    })
  }
}
</script>

<style scoped>

</style>