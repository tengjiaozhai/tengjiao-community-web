<template>
  <div>
    <div class="md5">
      <Header></Header>
    </div>

    <div class="container">
      <router-view />
    </div>

    <div>
      <Footer></Footer>
    </div>
  </div>


</template>

<script>
import Header from '@/components/Layout/Header'
import Footer from '@/components/Layout/Footer'
import '@/assets/ifront/iconfont.css'

export default {
  name: 'App',

  data() {
    return{
              //控制视图是否显示的变量
    }
  },

  components: { Header,Footer },

  methods: {

  },

}
</script>

<style>
</style>
