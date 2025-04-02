<template>
  <article class="replyAll">
      <figure class="media-left image is-48x48 replyIcon">
        <!-- `https://cn.gravatar.com/avatar/${comment.userId}?s=164&d=monsterid` -->
        <img :src="reply.avatar">
      </figure>
      <div class="media-content replyOther">
        <div class="content">
          <p>
            <router-link
                         :to="{ path: `/member/${reply.username}/home` }">
              <strong>{{ reply.alias }}</strong>
            </router-link>
            <small class="ml-2">{{ reply.createTime | date }}</small>&nbsp;

            <br />
            {{ reply.content }}
          </p>
        </div>
      </div>

  </article>
</template>

<script>
export default {
  name: "CommentsReply",
  data(){
    return{

   }
  },
  props: {
    reply: {
      type: Object,
      required: true,
    },
  },
  methods:{

  }
}
</script>

<style scoped>
.replyOther{
  position: relative;
  left: 100px;
  top: -80px;
}
.replyAll{
  height: 70px;
  margin-left: -35px;
}
</style>