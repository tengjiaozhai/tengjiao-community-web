<!-- 侧边栏-->
<template>
  <section>
    <!--是否登录-->
    <login-welcome />

    <!--今日赠言-->
    <tip-card />

    <!--资源推介-->
    <promotion-card />
  </section>
</template>

<script>
import tipCard from '@/views/card/Tip'
import promotionCard from '@/views/card/Promotion'
import loginWelcome from '@/views/card/LoginWelcome'

export default {
  name: 'CardBar',
  components: { loginWelcome, promotionCard, tipCard },
  data() {
    return {}
  },
  created() {},
  methods: {},
}
</script>

<style>
</style>