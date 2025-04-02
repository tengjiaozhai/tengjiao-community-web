<template>
  <section>
    <el-card shadow="never">
      <div slot="header">
        个人设置
      </div>
      <div class="columns">
        <div class="column is-full">
          <el-tabs v-model="activeName"
                   @tab-click="handleClick">
            <el-tab-pane label="基础信息"
                         name="first">
              <el-form :label-position="labelPosition"
                       label-width="100px"
                       :model="user">
                <el-form-item label="账号">
                  <el-input v-model="user.username"
                            class="widthLimit"
                            disabled />
                </el-form-item>
                <el-form-item label="昵称">
                  <el-input v-model="user.alias"
                  class="widthLimit"/>
                </el-form-item>
                <el-form-item label="简介">
                  <el-input v-model="user.bio"
                            class="widthLimit"/>
                </el-form-item>
                <el-form-item label="性别">
                  <el-input v-model="user.sex"
                            class="widthLimit"/>
                </el-form-item>
                <el-form-item label="所在院校">
                  <el-input v-model="user.school"
                            class="widthLimit"/>
                </el-form-item>
                <el-form-item label="个人签名">
                  <el-input v-model="user.sign"
                            class="widthLimit"/>
                </el-form-item>
                <el-form-item label="联系方式（QQ）">
                  <el-input v-model="user.tencent"
                            class="widthLimit"/>
                </el-form-item>
                <el-form-item label="联系方式 （微信）">
                  <el-input v-model="user.wechat"
                            class="widthLimit"/>
                </el-form-item>
                <el-form-item>
                  <el-button type="primary"
                             @click="submitForm('ruleForm')">提交</el-button>
                  <el-button @click="resetForm('ruleForm')">重置</el-button>
                </el-form-item>
              </el-form>
            </el-tab-pane>
            <el-tab-pane label="头像"
                         name="second">
<!--              <figure class="adatar">-->

<!--                <img :src="user.avatar"-->
<!--                    width="20%"-->
<!--                    height="20%">-->

<!--              </figure>-->
              <el-upload
                  class="avatar-uploader"
                  action=""
                  :show-file-list="false"
                  :before-upload="beforeAvatarUpload">
                <img v-if="user.avatar" :src="user.avatar" class="avatar" alt="">
                <i v-else class="el-icon-plus avatar-uploader-icon"></i>
              </el-upload>
            </el-tab-pane>
            <el-tab-pane label="电子邮箱"
                         name="third"
                          >
              <el-form ref="dynamicValidateForm"
                       :model="user"
                       label-width="100px"
                       class="demo-dynamic"
                        :rules="rules"
                      >
                <el-form-item prop="email"
                              label="邮箱"
                              >
                  <el-input v-model="user.email"
                            class="widthLimit"/>
                </el-form-item>
                <el-form-item prop="captcha"
                              label="验证码"
                             >
                  <el-input v-model="user.captcha"
                            maxlength="8"
                            show-word-limit
                            class="captchaLimit"/>
                  <span >
                  <el-button v-show="show"  @click="updateCaptcha" >获取验证码</el-button>
                    </span >
                  <span >
                  <el-button v-show="!show"  class="count" >{{count}}秒后重新获取</el-button>
                    </span>
                </el-form-item>

                <el-form-item>
                  <el-button type="primary"
                             @click="submitForm('checkMail')">提交</el-button>
                  <el-button @click="resetForm('dynamicValidateForm')">重置</el-button>
                </el-form-item>
              </el-form>
            </el-tab-pane>
            <el-tab-pane label="手机号"
                         name="fourth">
              <el-form ref="dynamicValidateForm"
                       :model="user"
                       label-width="100px"
                       class="demo-dynamic">
                <el-form-item
                               label="手机号">
                  <el-input v-model="user.mobile"
                            class="captchaLimit"/>
                </el-form-item>

                <el-form-item >
                  <el-button type="primary"
                             @click="submitForm('dynamicValidateForm')">提交</el-button>
                  <el-button @click="resetForm('dynamicValidateForm')">重置</el-button>
                </el-form-item>
              </el-form>
            </el-tab-pane>

          </el-tabs>
        </div>

      </div>
    </el-card>
  </section>
</template>

<!--<script src="https://code.jquery.com/jquery-3.3.1.min.js"></script>-->
<script>
import { getInfo, update, getCaptcha, sendMail, uploadAvatar } from '@/api/user'
import axios from "axios";
import { getToken } from '@/utils/auth'

export default {
  name: 'Setting',
  data() {
    return {
      activeName: 'first',
      labelPosition: 'right',
      user: {
        id: '',
        username: '',
        alias: '',
        bio: '',
        email: '',
        mobile: '',
        avatar: '',
        adatar: '',
        captcha:'',
        sex: '',
        school: '',
        sign: '',
        wechat: '',
        tencent: '',
      },
      // 验证码倒计时
      show: true,
      count: '',
      timer: null,
      realCapt:'',

      // 校验
      rules:{
        email: [
          { required: true, message: '请输入邮箱地址', trigger: 'blur' },
          { type: 'email', message: '请输入正确的邮箱地址', trigger: ['blur', 'change'] }
        ],
        captcha: [
          { required: true, message: '请输入8位验证码', trigger: 'blur' }
        ]
      }
    }
  },
  created() {
    this.fetchInfo()
  },
  methods: {
    handleAvatarSuccess(res, file) {
      this.imageUrl = URL.createObjectURL(file.raw);
      console.log(res,file);
    },
    beforeAvatarUpload(file) {
      console.log("参数:",file);
      // const isJPG = file.type === 'image/jpeg';
      // const isLt2M = file.size / 1024 / 1024 < 2;
      //
      // if (!isJPG) {
      //   this.$message.error('上传头像图片只能是 JPG 格式!');
      // }
      // if (!isLt2M) {
      //   this.$message.error('上传头像图片大小不能超过 2MB!');
      // }
      // uploadAvatar(file).then(res =>{
      //   const {code , message, data} = res
      //   if (code === 200){
      //     this.user.avatar = data
      //     this.$message.success(message)
      //   }
      //   else {
      //     this.$message.error(message)
      //   }
      // })
      // return isJPG && isLt2M;

      const headers = {
        'Content-Type': 'multipart/form-data'+';'+'boundary=<calculated when request is sent>',
        'Authorization': 'Bearer '+getToken(),
      };
      let format = new FormData();
      format.append("file",file)
      format.append("userId",this.user.id)
      try {
        axios.post(`http://1.12.251.160:9000/user/upload/image`, format, { headers }).then(res =>{
          if (res.data.code === 200){
            this.user.avatar = res.data.data
          }
        });

      } catch (error) {
        console.error('Error uploading image:', error);
      }
    },
    updateCaptcha() {
      // 验证码倒计时
      const TIME_COUNT = 60;
      if (!this.timer) {
        this.count = TIME_COUNT;
        this.show = false;
        this.timer = setInterval(() => {
          if (this.count > 0 && this.count <= TIME_COUNT) {
            this.count--;
          } else {
            this.show = true;
            clearInterval(this.timer);
            this.timer = null;
          }
        }, 1000)
      }

      getCaptcha().then((result) => {
        this.realCapt = result.data
        let to = this.user.email
        let subject = '欢迎加入藤椒社区'
        let text = this.realCapt
        let param = {
          to:to,
          subject:subject,
          text:text
        }
        sendMail(param).then(res =>{
          const {code , message} = res
          if (code === 200){
            this.$message.success(message)
          }
          else {
            this.$message.error(message)
          }
        })
      })

    },
    fetchInfo() {
      getInfo(this.$route.params.username).then((res) => {
        const { data } = res
        this.user = data
      })
    },
    handleClick(tab, event) {
      console.log(tab, event)
    },
    submitForm(formName) {
      if (formName === "checkMail"){
        if (this.user.captcha != this.realCapt){
          this.$message.error("验证码错误")
          return
        }
      }
      update(this.user).then((res) => {
        this.$message.success('信息修改成功')
        this.fetchInfo()
      })
    },
    resetForm(formName) {
      this.$refs[formName].resetFields()
    },
  },
  fileChange(e) {
    var that = this
    var file = e.target.files[0]
    var reader = new FileReader()
    reader.onload = function (e) {
      that.adatar = e.target.result
    }
    reader.readAsDataURL(file)
  },
  submit() {
    var data = new FormData()
    data.appendTo('file', this.adatar)
    $ajax({
      type: 'POST',
      data: data,
      processData: false, //processData 默认为false，当设置为true的时候,jquery ajax 提交的时候不会序列化 data，而是直接使用data
      contentType: false,
      success: function (res) {},
      error: function (err) {},
    })
  },
}
</script>

<style lang="less">
.widthLimit{
  width: 270px;
}
.captchaLimit{
  width: 150px;
  margin-right: 10px;
}
.count{
  padding-left: 5px;
  padding-right: 5px;
}
.avatar-uploader .el-upload {
  border: 1px dashed #d9d9d9;
  border-radius: 6px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
}
.avatar-uploader .el-upload:hover {
  border-color: #409EFF;
}
.avatar-uploader-icon {
  font-size: 28px;
  color: #8c939d;
  width: 178px;
  height: 178px;
  line-height: 178px;
  text-align: center;
}
.avatar {
  width: 178px;
  height: 178px;
  display: block;
}
</style>
