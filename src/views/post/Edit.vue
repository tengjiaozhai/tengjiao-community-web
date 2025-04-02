<template>
  <section>
    <div class="columns">
      <div class="column is-full">
        <el-card class="box-card" shadow="never">
          <div slot="header" class="clearfix">
            <span><i class="fa fa fa-book"> 主题 / 更新主题</i></span>
          </div>
          <div>
            <el-form :model="topic" ref="topic" class="demo-topic">
              <el-form-item prop="title">
                <el-input
                  v-model="topic.title"
                  placeholder="输入新的主题名称"
                ></el-input>
              </el-form-item>

              <!--Markdown-->
              <div id="vditor"></div>

              <b-taginput
                v-model="tags"
                class="my-3"
                maxlength="15"
                maxtags="3"
                ellipsis
                placeholder="请输入主题标签，限制为 15 个字符和 3 个标签"
              />
              <el-form-item class="mt-3">
                <el-button type="primary" @click="handleUpdate()"
                  >更新
                </el-button>
                <el-button @click="resetForm('topic')">重置</el-button>
              </el-form-item>
            </el-form>
          </div>
        </el-card>
      </div>
    </div>
  </section>
</template>

<script>
import {getTempSave, getTopic, update} from "@/api/post";
import Vditor from "vditor";
import "vditor/dist/index.css";
import {getToken} from "@/utils/auth";

export default {
  name: "TopicEdit",
  components: {},
  data() {
    return {
      topic: {},
      tags: [],
    };
  },
  created() {
    this.fetchTopic();
    this.getTempSave()
  },
  methods: {
    renderMarkdown(md) {
      this.contentEditor = new Vditor("vditor", {
        height: 460,
        placeholder: "输入要更新的内容",
        preview: {
          hljs: { style: "monokai" },
        },
        mode: "sv",
        after: () => {
          this.contentEditor.setValue(md);
        },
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
    },
    fetchTopic() {
      getTopic(this.$route.params.id).then((value) => {
        this.topic = value.data.topic;
        this.tags = value.data.tags.map(tag => tag.name);
        this.renderMarkdown(this.topic.content);
      });
    },
    handleUpdate: function () {
      this.topic.content = this.contentEditor.getValue();
      update(this.topic).then((response) => {
        const { data } = response;
        console.log(data);
        setTimeout(() => {
          this.$router.push({
            name: "post-detail",
            params: { id: data.id },
          });
        }, 800);
      });
    },

    resetForm(formName) {
      this.$refs[formName].resetFields();
      this.contentEditor.setValue("");
      this.tags = "";
    },
  },
};
</script>

<style>
.vditor-reset pre > code {
  font-size: 100%;
}
</style>
