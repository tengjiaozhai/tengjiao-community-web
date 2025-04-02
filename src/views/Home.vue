<template>
  <div class="home">
    <div class="box">🔔 {{billboard.content}}</div>
    <!-- -->
    <div class="columns">
      <!-- 帖子列表 -->
      <div class="column is-three-quarters">
        <topic></topic>
      </div>
      <!-- 侧边栏 -->
      <div class="column">
        <card-bar></card-bar>
      </div>

    </div>

  </div>
</template>

<script>
// @ is an alias to /src
import { getBillBoard } from '@/api/BillBoard'
import cardBar from '@/views/card/CardBar'
import topic from '@/views/post/Topic'
export default {
  name: 'Home',
  components: {
    cardBar,
    topic,
  },
  data() {
    return {
      billboard: {
        content: '',
      },
    }
  },
  created() {
    this.fetchBillBoard()
  },
  methods: {
    async fetchBillBoard() {
      getBillBoard().then((value) => {
        const { data } = value
        this.billboard = data
      })
    },
  },
}
</script>
