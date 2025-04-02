<template>
  <article class="media">
    <div class="media-content">
      <form @submit.prevent="onSubmit">
        <b-field>
          <el-popover
              placement="bottom"
              title="标题"
              width="200"
              trigger="manual"
              v-model="showSearch"
              ref="mySelect"
          >
              <el-select v-model="value" filterable
                         placeholder="请选择"
                         :loading="loading"
              >
                <el-option
                  v-for="item in options"
                  :key="item.label"
                  :label="item.value"
                  :value="item.value"
                  @click.native="checkValue(item.value,item.label)"
                >
                </el-option>
              </el-select>
            <b-input
                slot="reference"
                v-model.lazy="commentText"
                :disabled="isLoading || !user.status"
                maxlength="400"
                placeholder="请发布一条友善的评论"
                type="textarea"
                @input="handleKeyDown"
            >
            </b-input>
          </el-popover>
        </b-field>
        <nav class="level">
          <div class="level-left">
            <b-button
                type="is-info"
                native-type="submit"
                class="level-item"
                :disabled="isLoading || !user.status"
            >
              发布
            </b-button>
          </div>
        </nav>
      </form>
    </div>
  </article>
</template>

<script>
import {pushComment} from '@/api/comment'
import {getUserInfo} from "../../api/auth/auth";
import {th} from "date-fns/locale";
import {listByUserName} from "../../api/tag";

export default {
  name: 'LvCommentsForm',
  data() {
    return {
      commentText: '',
      isLoading: false,
      user: {},
      showSearch: false,
      options: [],
      value: '',
      loading: false,
      idList: [],
    }
  },
  props: {
    slug: {
      type: String,
      default: null
    }
  },
  // 初始化用户信息
  created() {
    getUserInfo().then(res => {
      this.user = res.data;
      console.log(this.user)
    })
  },
  methods: {
    async onSubmit() {
      this.isLoading = true
      try {
        let postData = {}
        postData['content'] = this.commentText
        postData['topic_id'] = this.slug
        postData['idList'] = this.idList
        await pushComment(postData)
        this.$emit('loadComments', this.slug)
        this.$message.success('留言成功')
        this.commentText = ''
      } catch (e) {
        this.$buefy.toast.open({
          message: `Cannot comment this story. ${e}`,
          type: 'is-danger'
        })
      } finally {
        this.isLoading = false
      }
    },
    handleKeyDown() {
      if (this.commentText.endsWith('@')) {
        // 包含@字符 展示搜索框
        this.showSearch = true
      } else {
        this.showSearch = false
      }
      this.loading = true
      listByUserName().then(res => {
        this.options = res.data.map(item => {
          return {value: `${item.alias}`, label: `${item.id}`};
        })
      })
      this.loading = false
    },
    // 失去焦点关闭下拉框
    // 选中值后触发 更新输入框值
    checkValue(value,label){
      this.commentText = this.commentText+' '+value+':'
      this.idList.push(label)
      this.showSearch = false
    }
  }
}
</script>
