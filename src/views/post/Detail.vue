<template>
  <div class="columns">
    <!--文章详情-->
    <div class="column is-three-quarters">
      <!--主题-->
      <el-card class="box-card"
               shadow="never">
        <div slot="header"
             class="has-text-centered">
          <p class="is-size-5 has-text-weight-bold">{{ topic.title }}</p>
          <div class="has-text-grey is-size-7 mt-3">
            <span>{{ dayjs(topic.createTime).format('YYYY/MM/DD HH:mm:ss') }}</span>
            <el-divider direction="vertical" />
            <span>发布者：{{ topicUser.alias }}</span>
            <el-divider direction="vertical" />
            <span>查看：{{ topic.view }}</span>
<!--            有权限才可加精和置顶-->
            <div v-if="user.roleId === 1"
                 class="level-right">

              <el-button v-show="!topic.essence" type="success" plain @click="setRefined(user.roleId,topic.id)">加精该贴</el-button>

              <el-button v-show="!topic.top" type="primary" plain @click="setTop(topic.id)">置顶该贴</el-button>&nbsp;&nbsp;

              <el-button v-show="topic.essence" type="warning" plain @click="cancelSetRefined(user.roleId,topic.id)">取消加精</el-button>

              <el-button v-show="topic.top" type="danger" plain @click="cancelSetTop(topic.id)">取消置顶</el-button>&nbsp;&nbsp;

            </div>
          </div>
        </div>

        <!--Markdown-->
        <div id="preview" />

        <!--标签-->
        <nav class="level has-text-grey is-size-7 mt-6">
          <div class="level-left">
            <p class="level-item">
              <b-taglist>
                <router-link v-for="(tag, index) in tags"
                             :key="index"
                             :to="{ name: 'tag', params: { name: tag.name } }">
                  <b-tag type="is-info is-light mr-1">
                    {{ "#" + tag.name }}
                  </b-tag>
                </router-link>
              </b-taglist>
            </p>&nbsp;&nbsp;
            <el-tooltip
                content="点赞" placement="top">
              <i v-if="!hasLikes"  class="iconfont icon-dianzan_kuai like" @click="likeTips(topic.id,user.id)"></i>
              <i v-else  class="iconfont icon-dianzan_kuai-copy" @click="cancelLikeTips(topic.id,user.id) " ></i>
            </el-tooltip >&nbsp;&nbsp;
            <span class="number">{{ likeNumber }}</span>
            <el-tooltip
                content="收藏" placement="top">
              <i v-if="!hasCollect"  class="iconfont icon-shoucang1 like"  @click="collectTips(user.id,topic.id)"></i>
              <i v-else  class="iconfont icon-shoucang1-copy like" @click="cancelCollectTips(user.id,topic.id)"></i>
            </el-tooltip > &nbsp;
            <span class="number">{{ collectNumber }}</span>
          </div>
          <div v-if="token && (user.id === topicUser.id || user.roleId === 1)"
               class="level-right">
            <router-link class="level-item"
                         :to="{name:'topic-edit',params: {id:topic.id}}">
              <span class="tag" >编辑</span>
            </router-link>
            <a class="level-item">
              <span class="tag"
                    @click="handleDelete(topic.id)">删除</span>
            </a>
          </div>
        </nav>

      </el-card>

      <lv-comments :slug="topic.id" />
    </div>

    <div class="column">
      <!--作者-->
      <Author v-if="flag"
              :user="topicUser" />
      <!--推荐-->
      <recommend v-if="flag"
                 :topic-id="topic.id" />
    </div>
  </div>
</template>

<script>
import { deleteTopic, getTopic } from '@/api/post'
import { mapGetters } from 'vuex'
import Author from '@/views/post/Author'
import Recommend from '@/views/post/Recommend'
import LvComments from '@/components/Comment/Comments'
import Vditor from 'vditor'
import 'vditor/dist/index.css'
import {refined, collect,showCollectNumbers,showLikeNumbers,like,top,
  cancelRefined,cancelTop,isCollect,cancelCollect,isLikes,cancelLike} from '@/api/setup'

export default {
  name: 'TopicDetail',
  components: { Author, Recommend, LvComments },
  computed: {
    ...mapGetters(['token', 'user']),
  },
  data() {
    return {
      collectNumber:0,
      likeNumber:0,
      flag: false,
      topic: {
        content: '',
        id: this.$route.params.id,
      },
      tags: [],
      topicUser: {},
      hasCollect:false,
      hasLikes:false,
    }
  },
  mounted() {
    this.fetchTopic()
    this.fetchCollectNumbers()
    this.fetchLikeNumbers()
    this.isCollectTips()
    this.isLikeTips()
  },
  watch:{
    $route(to,from){
      this.$router.go(0)
    }
  },
  methods: {
    renderMarkdown(md) {
      Vditor.preview(document.getElementById('preview'), md, {
        hljs: { style: 'github' },
      })
    },
    // 初始化
    async fetchTopic() {
      getTopic(this.$route.params.id).then((response) => {
        const { data } = response
        document.title = data.topic.title

        this.topic = data.topic
        this.tags = data.tags
        this.topicUser = data.user
        // this.comments = data.comments
        this.renderMarkdown(this.topic.content)
        this.flag = true
      })
    },
    fetchCollectNumbers(){
      showCollectNumbers(this.topic.id).then((value) => {
        this.collectNumber = value.data
      })
    },
    fetchLikeNumbers(){
      showLikeNumbers(this.topic.id).then((value) => {
        this.likeNumber = value.data
      })
    },
    handleDelete(id) {
      deleteTopic(id).then((value) => {
        const { code, message } = value
        alert(message)

        if (code === 200) {
          setTimeout(() => {
            this.$router.push({ path: '/' })
          }, 500)
        }
      })
    },
    setRefined(roleId,id){
    let param ={
      roleId: roleId ,
      id: id
      }
      refined(param).then((value) => {
        const {code , message} = value
        if (code === 200) {
          this.$message.success(message)
        }
        else {
          this.$message.error(message)
        }
      })
      location.reload()
    },
    cancelSetRefined(roleId,id){
      let param ={
        roleId: roleId ,
        id: id
      }
      cancelRefined(param).then((value) => {
        const {code , message} = value
        if (code === 200) {
          this.$message.success(message)
        }
        else {
          this.$message.error(message)
        }
      })
      location.reload()
    },
    setTop(topicId){
      top(topicId).then((value) => {
        const {code , message} = value
        if (code === 200) {
          this.$message.success(message)
        }
        else {
          this.$message.error(message)
        }
      })
      location.reload()
    },
    cancelSetTop(topicId){
      cancelTop(topicId).then((value) => {
        const {code , message} = value
        if (code === 200) {
          this.$message.success(message)
        }
        else {
          this.$message.error(message)
        }
      })
      location.reload()
    },
    /**
     * 收藏帖子
     */
    collectTips(userId,topicId){
      let param ={
        userId: userId ,
        topicId: topicId
      }
      collect(param).then((value) => {
        const {code , message} = value
        if (code === 200) {
          this.$message.success(message)
        }
        else {
          this.$message.error(message)
        }
      })
      this.collectNumber += 1
      this.hasCollect = true
    },
    /**
     * 取消收藏帖子
     */
    cancelCollectTips(userId,topicId){
      this.$confirm('是否取消收藏?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        let param ={
          userId: userId ,
          topicId: topicId
        }
        cancelCollect(param).then((value) => {
          const {code , message} = value
          if (code === 200) {
            this.$message.success(message)
          }
          else {
            this.$message.error(message)
          }
        })
        this.collectNumber -= 1
        this.hasCollect = false
      }).catch(() => {
        this.$message({
          type: 'info',
          message: '已取消'
        });
      });

    },
    /**
     * 点赞帖子
     */
    likeTips(topicId,userId){
      like(topicId,userId).then((value) => {
        const {code , message} = value
        if (code === 200) {
          this.$message.success(message)
        }
        else {
          this.$message.error(message)
        }
      })
      this.likeNumber += 1
      this.hasLikes = true
    } ,

    /**
     * 取消点赞帖子
     */
    cancelLikeTips(topicId,userId){
      cancelLike(topicId,userId).then((value) => {
        const {code , message} = value
        if (code === 200) {
          this.$message.success(message)
        }
        else {
          this.$message.error(message)
        }
      })
      this.likeNumber -= 1
      this.hasLikes = false
    } ,

    isCollectTips()   {
      isCollect(this.user.id,this.topic.id).then((value) => {
          this.hasCollect = value.data

      })
    },
    isLikeTips()   {
      isLikes(this.user.id,this.topic.id).then((value) => {
        this.hasLikes = value.data
        console.log(this.hasLikes)
      })
    }
  },
}
</script>

<style>
#preview {
  min-height: 300px;
}
.like{
  cursor: pointer;
}
</style>
