<template>
  <article :class="{ media:true , bottom:isPadding }"
           style="margin-top: 0">

      <figure class="media-left image is-48x48">
        <!-- `https://cn.gravatar.com/avatar/${comment.userId}?s=164&d=monsterid` -->
        <img :src="comment.avatar">
      </figure>
      <div class="media-content">
        <div class="content">
          <p style="
    margin-bottom: 0">
<!--            <strong>{{ comment.alias }}</strong>-->
            <router-link
                         :to="{ path: `/member/${comment.username}/home` }">
              <strong>{{ comment.alias }}</strong>
            </router-link>
            <small class="ml-2">{{ comment.createTime | date }}</small>&nbsp;
            <small class="ml-2 reply"
                   @click="reply"
            >回复</small>&nbsp;
            <small class="ml-2 del"
                   @click="delComment(comment.id)"
                   v-if="user.roleId==1 || comment.userId == user.id"
            >删除</small>
            <br />
            {{ comment.content }}
          </p>
          <form @submit.prevent="onSubmit"
                v-show="isReply"
                class="replyRun item"
                :rules="rules"
                style="margin-top: 10px">
            <b-field :rules="[{required:true,message:'请输入友善的评论',trigger:'blur'}]">
              <b-input
                  id="inputText"
                  class="replyText"
                  v-model.lazy="replyText"
                  type="text"
                  :placeholder="'回复 @'+names+'：'"
                  >
              </b-input>&nbsp;&nbsp;
              <b-button
                  type="is-info"
                  native-type="submit"
                  class="level-item replyButton"
              >
                发布
              </b-button>
            </b-field>
          </form> <br>
          <div class="one">
            <lv-comments-reply class="item"
                               v-for="reply in replies"
                               :key="` reply-${reply.id}`"
                               :reply="reply"
                               >

            </lv-comments-reply>
          </div>
          <div class="two">
            <small class="ml-2 replyAnd"
                   v-for="(reply,index) in replies"
                   @click="replyAnd(index)"
            >
              <span class="reply">回复</span>&nbsp;&nbsp;&nbsp;&nbsp;<span v-if="user.roleId==1 || reply.userId == user.id"
                class="del"
            @click="delReply(reply.id,reply.commentId)">删除</span><br><br><br>
            </small>
        </div>



        </div>
      </div>
  </article>
</template>

<script>
import { fetchRepliesByCommentId, pushReply, delComment, delReply} from '@/api/comment'
import {mapGetters} from "vuex";
import LvCommentsReply from  './CommentsReply'
export default {
  name: 'LvCommentsItem',
  components:{
    LvCommentsReply
  },
  data() {
    return{
      isPadding:false,
      isReply:false,
      replies: [],
      replyText: '',
      rules:{
        replyText:[{ required: true, message: '你还没有评论', trigger: 'blur' },]
      },
      names:''
    }
  },
  computed: {
    ...mapGetters(['token', 'user']),
  },
  props: {
    comment: {
      type: Object,
      required: true,
    },
  },
  async mounted() {
    await this.fetchReplies(this.comment.id)

  },
  methods:{
    delComment(commentId){
      this.$confirm('是否要删除整条评论?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        delComment(commentId)
        this.$message({
          type: 'success',
          message: '删除成功!'
        });
        location.reload()
      }).catch(() => {
        this.$message({
          type: 'info',
          message: '已取消删除'
        });
      });

    },
    delReply(replyId,commentId){
      console.log(commentId)
      this.$confirm('是否要删除这一条回复?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        delReply(replyId)
        this.$message({
          type: 'success',
          message: '删除成功!'
        });
      location.reload()
      }).catch(() => {
        this.$message({
          type: 'info',
          message: '已取消删除'
        });
      });
    },
    replyAnd(index){
      this.names = this.replies[index].alias
      this.isPadding = true;
      this.isReply = true
    },
    reply(){
      this.names = this.comment.alias
      this.isPadding = true;
      this.isReply = true
    },
    async onSubmit() {
      this.isPadding = false;
      this.isReply = false
      try {
        let postData = {}
        console.log(this.replyText)
        postData['userName'] = this.user.username
        postData['content'] = this.replyText
        postData['topicId'] = this.comment.topicId
        postData['commentId'] = this.comment.id
        await pushReply(postData)
        this.$message.success('回复成功')
        this.replyText = ''
      } catch (e) {
        this.$buefy.toast.open({
          message: `内容不能为空. ${e}`,
          type: 'is-danger'
        })
      } finally {
        this.isLoading = false
      }
      this.fetchReplies(this.comment.id)
    },
    async fetchReplies(commentId) {
      fetchRepliesByCommentId(commentId).then(response => {
        const { data } = response
        this.replies = data
      })
    },

  }
}
</script>
<style>
.reply:hover{
  color: #5dc2ff;
  cursor: pointer;
}
.del:hover{
  cursor: pointer;
  color: crimson;
}
.replyText{
  width: 400px;
}
#inputText{
  border-radius: 5px;
}
.item{
  position: relative;
  vertical-align: center;

}
.replyAnd{
  position: relative;
  left: 110px;
  top:-2px;
  /*top:0;*/
}

.one{
  display: inline-block;
  vertical-align: top;
}
.two{
  display: inline-block;
  vertical-align: top;
}

</style>


