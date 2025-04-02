<template>
  <div class="columns py-6">
    <div class="column is-half is-offset-one-quarter">
      <el-card shadow="never">
        <div slot="header"
             class="has-text-centered has-text-weight-bold">
          修改密码
        </div>
        <div>
          <el-form ref="ruleForm"
                   v-loading="loading"
                   :model="ruleForm"
                   status-icon
                   :rules="rules"
                   label-width="100px"
                   class="demo-ruleForm">
            <el-form-item label="旧密码"
                          prop="oldPwd">
              <el-input v-model="ruleForm.oldPwd"
                        type="password"
                        autocomplete="off" />
            </el-form-item>

            <el-form-item label="新密码"
                          prop="newPwd">
              <el-input v-model="ruleForm.newPwd"
                        type="password"
                        autocomplete="off" />
            </el-form-item>

            <el-form-item label="确认新密码"
                          prop="checkPass">
              <el-input v-model="ruleForm.checkPass"
                        type="password"
                        autocomplete="off" />
            </el-form-item>

            <el-form-item>
              <el-button type="primary"
                         @click="submitForm('ruleForm')">修改</el-button>
              <el-button @click="resetForm('ruleForm')">重置</el-button>
            </el-form-item>
          </el-form>
        </div>
      </el-card>
    </div>
  </div>
</template>

<script>
import { modifyPwd } from '@/api/auth/auth'
import {mapGetters} from "vuex";

export default {
  name: 'modifyPwd',
  data() {
    const validatePass = (rule, value, callback) => {
      if (value === '') {
        callback(new Error('请再次输入密码'))
      } else if (value !== this.ruleForm.newPwd) {
        callback(new Error('两次输入密码不一致!'))
      } else {
        callback()
      }
    }
    return {
      loading: false,
      ruleForm: {
        oldPwd: '',
        newPwd: '',
        checkPass: '',
      },
      rules: {
        oldPwd: [
          { required: true, message: '请输入旧密码', trigger: 'blur' },
          {
            min: 6,
            max: 20,
            message: '长度在 6 到 20 个字符',
            trigger: 'blur',
          },
        ],
        newPwd: [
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
      },
    }
  },
  methods: {
    submitForm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          this.loading = true
          modifyPwd(
            this.$route.params.username,
            this.ruleForm.oldPwd,
            this.ruleForm.newPwd
          )
            .then((value) => {
              const { code, message } = value
              if (code === 200) {
                this.$message({
                  message: '修改密码成功',
                  type: 'success',
                })
                setTimeout(() => {
                  this.loading = false
                  this.$router.push({ path: this.redirect || '/' })
                }, 0.1 * 1000)
              } else {
                this.$message.error('修改失败，' + message)
              }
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
  },
}
</script>

<style scoped>
</style>