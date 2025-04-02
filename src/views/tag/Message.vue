<template>
  <el-collapse accordion class="collapse">
    <el-collapse-item v-for="(item,index) in tjMessage"
                      :key="index"
                      :title="item.title"
                      :name="index">
      <div>{{item.content}}</div>
    </el-collapse-item>
  </el-collapse>

</template>

<script>

import {message} from "../../api/tag";
import {mapGetters} from "vuex";
import {getUserInfo} from "../../api/auth/auth";
import {th} from "date-fns/locale";

export default {
  name: 'Tag',
  data() {
    return {
      tjMessage:[],
    }
  },
  computed: {
    ...mapGetters(['token', 'user']),
  },
  created() {
    this.getMessage();
  },
  methods: {
    getMessage:function (){
      message(this.user.id).then(res => {
        this.tjMessage = res.data
        console.log(this.tjMessage)
      })
    },
  }
}
</script>

<style scoped>

</style>
