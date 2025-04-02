<template>
  <div class="columns">
    <div class="column is-full">
      <el-card
        class="box-card"
        shadow="never"
      >
        <div
          slot="header"
          class="clearfix"
        >
          <span><i class="fa fa fa-book"> 主题 / 发布主题</i></span>
        </div>
        <div>
          <el-form
            ref="ruleForm"
            :model="ruleForm"
            :rules="rules"
            class="demo-ruleForm"
          >
            <el-form-item prop="title">
              <el-input
                v-model="ruleForm.title"
                placeholder="输入主题名称"
              />
            </el-form-item>

            <!--Markdown-->
            <div id="vditor" />

            <b-taginput
              v-model="ruleForm.tags"
              class="my-3"
              maxlength="15"
              maxtags="3"
              ellipsis
              placeholder="# 请输入主题标签，限制为 15 个字符和 3 个标签"
            />

            <el-form-item>
              <el-button
                type="primary"
                @click="submitForm('ruleForm',1)"
              >立即创建
              </el-button>
              <el-button @click="resetForm('ruleForm')">重置</el-button>
              <el-button
                  type="success"
                  @click="submitForm('ruleForm',0)"
              >暂存
              </el-button>
            </el-form-item>
          </el-form>
        </div>
      </el-card>
    </div>
  </div>
</template>

<script>
import { post } from '@/api/post'
import Vditor from 'vditor'
import 'vditor/dist/index.css'
import {getTempSave, tempSave} from "../../api/post";
import {mapGetters} from "vuex";
import {getToken} from "../../utils/auth";
import {da} from "date-fns/locale";


export default {
  name: 'TopicPost',

  data() {
    return {
      contentEditor: {},
      ruleForm: {
        title: '', // 标题
        tags: [], // 标签
        content: '', // 内容
        userId:'' // 用户id
      },
      rules: {
        title: [
          { required: true, message: '请输入话题名称', trigger: 'blur' },
          {
            min: 1,
            max: 25,
            message: '长度在 1 到 25 个字符',
            trigger: 'blur'
          }
        ]
      }
    }
  },
  computed:{
    ...mapGetters(['token', 'user']),
  },
  mounted() {
    this.contentEditor = new Vditor('vditor', {
      height: 500,
      placeholder: '此处为话题内容……',
      theme: 'classic',
      counter: {
        enable: true,
        type: 'markdown'
      },
      preview: {
        delay: 0,
        hljs: {
          style: 'monokai',
          lineNumber: true
        }
      },
      tab: '\t',
      typewriterMode: true,
      toolbarConfig: {
        pin: true
      },
      cache: {
        enable: false
      },
      mode: 'sv',
      upload: {
        url: 'http://1.12.251.160:9000/user/edit/image',
        fieldName: 'file',
        headers: {
          'Authorization': 'Bearer ' + getToken(),
        },
        format: function (files, responseText) {
          try {
            if (!responseText) {
              throw new Error('响应文本为空');
            }

            console.log("上传响应文本:", responseText);
            const response = JSON.parse(responseText);

            if (typeof response !== 'object' || response === null) {
              throw new Error('无效的响应格式');
            }

            console.log("上传响应对象:", response);

            if (response.code === 200 && response.data) {
              const data = response.data;
              data.errFiles = ["fileName1","fileName2"];
              console.log("结果：",data)
              data.succMap = {};
              data.succMap[data.data.filename] = data.data.filepath;
              console.log("结果：",data)
              response.data = data;
              console.log("响应response",response)
              console.log("前半部分",Object.keys(response.data.succMap))
              return JSON.stringify(response)
            } else {
              alert('图片上传失败');
            }
          } catch (e) {
            alert("解析上传响应出错: " + e.message);
            return JSON.stringify({
              errFiles: files.map(file => file.name),
              succMap: {}
            });
          }
        },
        linkToImgUrl: '',
        errFiles:[]
      }
    });

    this.getTempSave()
  },
  methods: {
    submitForm(formName,status) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          if (
            this.contentEditor.getValue().length === 1 ||
            this.contentEditor.getValue() == null ||
            this.contentEditor.getValue() === ''
          ) {
            alert('话题内容不可为空')
            return false
          }
          if (this.ruleForm.tags == null || this.ruleForm.tags.length === 0) {
            alert('标签不可以为空')
            return false
          }
          this.ruleForm.content = this.contentEditor.getValue()
          // 状态为1已经创建 0是暂存
          if (status === 1){
            post(this.ruleForm).then((response) => {
              const { data } = response
              setTimeout(() => {
                this.$router.push({
                  name: 'post-detail',
                  params: { id: data.id }
                })
              }, 800)
            })
          }else {
            this.ruleForm.userId = this.user.id
            tempSave(this.ruleForm).then(res => {
              // 返回主页
              this.$router.push({ path: this.redirect || '/' })
            })
          }
        } else {
          console.log('error submit!!')
          return false
        }
      })
    },
    resetForm(formName) {
      this.$refs[formName].resetFields()
      this.contentEditor.setValue('')
      this.ruleForm.tags = ''
    },
    // 获取暂存内容
    getTempSave(){
      getTempSave(this.user.id).then(res => {
        if (res.data !== null){
          this.contentEditor.setValue(res.data.content)
          this.ruleForm.title = res.data.title
          this.ruleForm.tags = res.data.tags
        }
      })
    }
  }
}
</script>

<style>
</style>
