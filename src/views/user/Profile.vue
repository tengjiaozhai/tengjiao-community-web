<template>
  <div class="member">
    <div class="columns">
      <div class="column is-one-quarter">
        <el-card shadow="never">
          <div slot="header"
               class="has-text-centered">
            <!--            <Protrait></Protrait>-->
            <el-avatar :size="64"
                       :src="topicUser.avatar"


                       v-show="false"
            />

            <p class="mt-3">{{ topicUser.alias || topicUser.username }}</p><br>
            <img :src="topicUser.avatar"
                 width="70%"
                 height="70%"
                 style="border-radius: 5px;">
            <div><br>
              <button
                  v-if="user.hasSign"
                  class="button is-success button-center sign"
                  disabled
              >
                已签到
              </button>

              <button v-else class="button is-link button-center sign"
                      @click="handleSign(user.id)">
                签到
              </button>
            </div>
          </div>
          <div>
            <p class="content">积分：<code>{{ topicUser.score }}</code></p>
            <p class="content">入驻：{{ dayjs(topicUser.createTime).format("YYYY/MM/DD HH:MM:ss") }}</p>
            <p class="content">简介：{{ topicUser.bio }}</p>
            <p class="content">性别：{{ topicUser.sex }}</p>
            <p class="content">个性签名：{{ topicUser.sign }}</p>
            <p class="content">所属院校：{{ topicUser.school }}</p>
            <p class="content">qq：{{ topicUser.tencent }}</p>
            <p class="content">微信：{{ topicUser.wechat }}</p>
          </div>
          <br>
          <div v-show="user.roleId === 1">
            <el-button
                v-if="topicUser.status"
                type="info" round
                style="text-align: center; margin-left: 15px"
                @click="getProhibit(topicUser.id)"
            >
              禁言
            </el-button>
            <el-button
                v-else
                type="info" round
                style="text-align: center; margin-left: 15px"
                @click="getPermit(topicUser.id)"
            >
              解除禁言
            </el-button>
          </div>
        </el-card>
      </div>

      <div class="column">
        <!--用户发布的话题-->
        <el-card class="box-card content"
                 shadow="never">
          <div slot="header"
               class="has-text-weight-bold">
            <span>话题</span>
          </div>

          <div v-if="topics.length===0">
            暂无话题
          </div>

          <div v-else
               class="topicUser-info">
            <article v-for="(item, index) in topics"
                     :key="index"
                     class="media">
              <div class="media-content">
                <div class="content ellipsis is-ellipsis-1">
                  <el-tooltip class="item"
                              effect="dark"
                              :content="item.title"
                              placement="top">
                    <router-link :to="{ name: 'post-detail', params: { id: item.id } }">
                      {{ item.title }}
                    </router-link>
                  </el-tooltip>
                </div>
                <nav class="level has-text-grey is-size-7">
                  <div class="level-left">
                    <span class="mr-1">
                      发布于:{{ dayjs(item.createTime).format("YYYY/MM/DD HH:mm:ss") }}
                    </span>
                  </div>
                </nav>
              </div>
              <div v-if="token"
                   class="media-right">
                <div v-if="topicUser.username === user.username"
                     class="level">
                  <div class="level-item mr-1">
                    <router-link :to="{name:'topic-edit',params: {id:item.id}}">
                      <span class="tag is-warning">编辑</span>
                    </router-link>
                  </div>
                  <div class="level-item">
                    <a @click="handleDelete(item.id)">
                      <span class="tag is-danger">删除</span>
                    </a>
                  </div>
                </div>
              </div>
            </article>
          </div>

          <!--分页-->
          <pagination v-show="page.total > 0"
                      class="mt-5"
                      :total="page.total"
                      :page.sync="page.current"
                      :limit.sync="page.size"
                      @pagination="fetchUserById"/>
        </el-card>
      </div>
    </div>
  </div>
</template>

<script>
import {getInfoByName, sign, isSign, prohibit, permit} from '@/api/user'
import Protrait from '@/views/user/icon'
import pagination from '@/components/Pagination/index'
import {mapGetters} from 'vuex'
import {deleteTopic} from '@/api/post'
import Icon from './icon.vue'
import dayjs from "dayjs";

export default {
  name: 'Profile',
  components: {pagination, Icon, Protrait},
  data() {
    return {
      // hasSign:false,
      // nowDate: new Date().getDate(),
      topicUser: {},
      topics: {},
      page: {
        current: 1,
        size: 5,
        total: 0,
      },
    }
  },
  computed: {
    ...mapGetters(['token', 'user']),
  },
  created() {
    //判断时间
    this.handleIsSign()

    //在页面加载时读取localStorage里的状态信息
    // localStorage.getItem("userMsg") && this.$store.replaceState
    // (Object.assign(this.$store.state,JSON.parse(localStorage.getItem("userMsg"))));
    //
    // //在页面刷新时将vuex里的信息保存到localStorage里
    // window.addEventListener("beforeunload",()=>{
    //   localStorage.setItem("userMsg",JSON.stringify(this.$store.state))
    // })
    this.fetchUserById()
  },
  methods: {
    dayjs,
    fetchUserById() {
      getInfoByName(
          this.$route.params.username,
          this.page.current,
          this.page.size
      ).then((res) => {
        const {data} = res
        this.topicUser = data.user
        this.page.current = data.topics.current
        this.page.size = data.topics.size
        this.page.total = data.topics.total
        this.topics = data.topics.records

        console.log("文章主人",this.topicUser)
      })

    },
    handleDelete(id) {
      deleteTopic(id).then((value) => {
        const {code, message} = value
        alert(message)

        if (code === 200) {
          setTimeout(() => {
            this.$router.push({path: '/'})
          }, 500)
        }
      })
    },
    handleSign: function (id) {
      if (this.token != null && this.token !== '') {
        sign(id).then(result => {
          const {code, message} = result
          if (code === 200) {
            this.$message.success(message)
            this.user.hasSign = true
            this.topicUser.score += 1

          } else {
            this.$message.error(message)
          }
        })
      }
    },
    handleIsSign: function () {
      isSign(this.user.id).then(result => {
        this.user.hasSign = result.data
      })
    },

    getProhibit: function (userId) {
      prohibit(userId).then(result => {
        this.topicUser.status = result.data
      })
    },
    getPermit: function (userId) {
      permit(userId).then(result => {
        this.topicUser.status = result.data
      })
    }

  },
}
</script>

<style>
.sign {
  width: 200px;
}
</style>
