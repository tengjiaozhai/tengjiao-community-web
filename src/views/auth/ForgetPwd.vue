<template>
  <div  class=" py-6">
    <div class="column is-half is-offset-one-quarter  frame" v-show="show">
      <el-card shadow="never" class="among">
        <div class="has-text-weight-bold">
          <span class="forgetTitle">找回密码</span>
          <p class="forgetText">验证码会发送到你的邮箱</p>
          <br>

          <el-form :model="ruleForm" :rules="rules" ref="ruleForm" label-width="100px" class="demo-ruleForm"
                   status-icon
                   >
            <el-form-item  prop="email">
              <el-input v-model="ruleForm.email"
                        type="text"
                        autocomplete="off"
                        class="widthLimit"
                        placeholder="输入你的邮箱">

              </el-input>
            </el-form-item>
            <el-form-item>
              <el-button type="primary"
                         @click="sendCode">下一步</el-button>
            </el-form-item>
          </el-form>
        </div>
      </el-card>
    </div>
    <div class="column is-half is-offset-one-quarter "  v-show="!show">
      <el-card shadow="never" class="reset">
        <div slot="header"
             class="has-text-centered has-text-weight-bold">
          <span class="resetTitle">重置密码</span>
        </div>
        <div>
          <el-form v-loading="loading"
                   :model="ruleForm"
                   status-icon
                   :rules="rules"
                   ref="ruleForm"
                   label-width="100px"
                   class="demo-ruleForm">
            <el-form-item label="账号"
                          prop="name">
              <el-input v-model="ruleForm.name"></el-input>
            </el-form-item>

            <el-form-item label="新密码"
                          prop="pass">
              <el-input type="password"
                        v-model="ruleForm.pass"
                        autocomplete="off"></el-input>
            </el-form-item>

            <el-form-item label="确认新密码"
                          prop="checkPass">
              <el-input v-model="ruleForm.checkPass"
                        type="password"
                        autocomplete="off" />
            </el-form-item>

            <el-form-item label="验证码"
                          prop="code">
              <el-input v-model="ruleForm.code"
                        maxlength="8"
                        show-word-limit></el-input>
            </el-form-item>

            <el-form-item>
              <el-button type="primary"
                         @click="submitForm('ruleForm')">提交</el-button>
              <el-button @click="resetForm('ruleForm')">重置</el-button>
            </el-form-item>
          </el-form>
        </div>
      </el-card>
    </div>
  </div>
</template>

<script>
import {modifyPwd} from "@/api/auth/auth";
import {getCaptcha, sendMail, update} from "@/api/user";
import {mapGetters} from "vuex";

export default {
  name: "ForgetPwd",
  data(){
    const validatePass = (rule, value, callback) => {
      if (value === '') {
        callback(new Error('请再次输入密码'))
      } else if (value !== this.ruleForm.pass) {
        callback(new Error('两次输入密码不一致!'))
      } else {
        callback()
      }
    }
    return{
      show:true,
      loading:false,
      realCapt:'',
      rules: {
        name: [
          { required: true, message: '请输入账号', trigger: 'blur' },
          {
            min: 2,
            max: 15,
            message: '长度在 2 到 15 个字符',
            trigger: 'blur',
          },
        ],
        pass: [
          { required: true, message: '请输入密码', trigger: 'blur' },
          {
            min: 6,
            max: 20,
            message: '长度在 6 到 20 个字符',
            trigger: 'blur',
          },
        ],
        checkPass: [
          { required: true, message: '请再次输入密码', trigger: 'blur' },
          { validator: validatePass, trigger: 'blur' },
        ],
        code: [
          { required: true, message: '验证码', trigger: 'blur' },
        ],
        email: [
          { required: true, message: '请输入邮箱地址', trigger: 'blur' },
          { type: 'email', message: '请输入正确的邮箱地址', trigger: 'blur' }
        ],

      },
      ruleForm: {
        name: '',
        pass: '',
        checkPass: '',
        code: '',
        email: '',
      },

    }
  },
  computed: {
    ...mapGetters(['token', 'user']),
  },
  methods:{
    sendCode() {
      this.show= false
      getCaptcha().then((result) => {
        this.realCapt = result.data
        let to = this.ruleForm.email
        let subject = '重置密码邮件'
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
    submitForm(formName) {
      if (this.realCapt!=this.ruleForm.code){
        this.$message.error("验证码错误")
        return
      }
      this.show = false
      this.$refs[formName].validate((valid) => {
        if (valid) {
          this.loading = true
          modifyPwd(
              this.ruleForm.name,
              this.ruleForm.pass,
              this.ruleForm.pass
          )
              .then(() => {
                this.$message({
                  message: '恭喜你，修改成功',
                  type: 'success',
                  duration: 2000,
                })

                setTimeout(() => {
                  this.loading = false
                  this.$router.push({ path: this.redirect || '/login' })
                }, 0.1 * 1000)
              })
              .catch(() => {
                this.loading = false
              })
        } else {
          return false
        }
      })
    },
    resetForm(formName) {
      this.$refs[formName].resetFields()
    },
  }
}

</script>

<style scoped>
.widthLimit{
  width: 270px;
}
.frame{
  width: 450px;
  height: 380px;
  margin-left: 400px;
}
.forgetTitle{
  font-size: 25px;

}
.forgetText{
 color: gray;
  font-size: 15px;
  font-weight: normal;
  margin-top: 10px;
}
/* 利用穿透，设置input边框隐藏 */
.widthLimit>>>.el-input__inner {
  border: 0;
  border-bottom: 1px solid;
  border-radius: 0;
  padding-left: 0;
}
.demo-ruleForm{
  position: relative;
  left: -100px;
  margin-top: 10px;
}
.among{
  padding-left: 50px;
  padding-top: 10px;
}
.reset{
  padding-left: 120px;
}
.resetTitle{
  margin-left: -120px;
}
</style>