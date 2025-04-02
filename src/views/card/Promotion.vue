<template>
  <el-card class="box-card"
           shadow="never">
    <div slot="header">
      <span>🥂 推广</span>
    </div>
    <div>
      <p v-for="(item, index) in list"
         :key="index"
         class="block">
        <router-link :to="{name:'post-detail',params:{id:item.id}}">
          {{ item.title }}
        </router-link>
      </p>
    </div>
  </el-card>
</template>

<script>
import { getPromotion,getSuggest } from '@/api/promotion'

export default {
  name: 'Promotion',
  data() {
    return {
      list: [],
    }
  },
  created() {
    this.getSuggest()
  },
  methods: {
    fetchPromotiont() {
      getPromotion().then((response) => {
        const { data } = response
        this.list = data
      })
    },
    getSuggest(){
      getSuggest().then(res =>{
        const { data } = res
        this.list = data
      })
    }
  },
}
</script>

<style scoped>
</style>
