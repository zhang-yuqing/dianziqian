<route lang="json5" type="page">
{
  style: {
    navigationStyle: 'custom',
    navigationBarTitleText: '登录',
  },
}
</route>

<template>
  <view class="flex justify-center bg-#f2f7fd">
    <view class="max-w-500px flex flex-col justify-center m-auto pl-40rpx pr-40rpx h-100vh">
      <header class="mb-80rpx">
        <view class="font-size-38rpx text-#333333">
          欢迎
          <!-- Welcome to -->
        </view>
        <view class="font-size-48rpx font-bold mt-10rpx mb-10rpx">
          <text class="font-bold text-#1a2d7d">龙成</text>
          <text class="font-bold text-#337667">MES</text>
        </view>
        <view class="font-size-26rpx text-#333333 w-80%">
          高效、优雅企业级MES移动端平台...
          <!-- An efficient and elegant enterprise MES mobile terminal... -->
        </view>
      </header>

      <main>
        <wd-input
          v-model="model.username"
          custom-class="h-86rpx pl-20rpx pr-20rpx box-border rounded-lg mb-40rpx"
          custom-input-class="!h-86rpx"
          clear-trigger="focus"
          placeholder="输入用户名"
          no-border
          clearable
        />

        <wd-input
          v-model="model.password"
          custom-class="h-86rpx pl-20rpx pr-20rpx box-border rounded-lg mb-40rpx"
          custom-input-class="!h-86rpx"
          clear-trigger="focus"
          placeholder="输入密码"
          show-password
          no-border
          clearable
          :maxlength="16"
        />

        <wd-button
          custom-class="!h-86rpx !rounded-lg"
          block
          :round="false"
          :loading="loading"
          @click="handleSubmit"
        >
          登录
        </wd-button>

        <wd-checkbox
          v-model="model.isAgree"
          shape="square"
          custom-label-class="flex items-center"
          class="mt-20rpx !flex items-center"
          :class="{ 'animation-shake': isShake }"
        >
          <!-- <wd-text text="已阅读并同意"></wd-text>
		    <wd-button type="text">《服务条款》</wd-button>
		    <wd-text text="和"></wd-text>
		    <wd-button type="text">《隐私协议》</wd-button> -->
          <wd-text text="已阅读并同意《服务条款》和《隐私协议》" class="flex flex-wrap" />
        </wd-checkbox>

        <wd-gap height="20px" />
        <view class="font-size-14px color-#999">调试信息:</view>
        <view class="font-size-12px color-#999">系统环境: {{ system }}</view>
        <view class="font-size-12px color-#999">屏幕方向: {{ orientation }}</view>
        <view class="font-size-12px color-#999">当前应用版本: {{ version }}</view>
        <view class="font-size-12px color-#999">
          屏幕宽高: {{ screenWidth }}px × {{ screenHeight }}px
        </view>
      </main>
    </view>
  </view>
</template>

<script lang="ts" setup>
import { getUserPermission } from '@/service/index'
import { useAuthStore } from '@/store/auth'
import { useMenuStore } from '@/store/menu'
import { useUserStore } from '@/store/user'
import { httpPost } from '@/utils/http'
import { useToast } from 'wot-design-uni'
import appUpdate from '@/utils/add-update'

defineOptions({
  name: 'Login',
})

// 获取屏幕宽度 > 960
const { system, screenWidth, screenHeight } = uni.getSystemInfoSync()
console.log('系统环境：', system)
console.log('屏幕宽度：', screenWidth)
console.log('屏幕高度：', screenHeight)

const version = ref('')
const orientation = ref()

const authStore = useAuthStore()
const userStore = useUserStore()
const menuStore = useMenuStore()
const toast = useToast()

type FormModel = {
  username: string
  password: string
  isAgree: boolean
}

const model = ref<FormModel>({
  username: '',
  password: '',
  isAgree: false,
})

const isShake = ref(false) // 是否强调动画

/** 检查是否同意服务条款 */
function isCheckArgee() {
  if (!model.value.isAgree) {
    isShake.value = true
    const t = setTimeout(() => {
      isShake.value = false
      clearTimeout(t)
    }, 400)
    return false
  }
  return true
}

interface LoginData {
  token: string
  sysAllDictItems: any[]
  userInfo: {
    userId: string
    username: string
    realname: string
    phone: string
    orgCode: string
    workNo: string
    avatar: string
  }
}

const {
  loading,
  data,
  run: login,
} = useRequest<LoginData>(() => httpPost('/sys/mLogin', model.value))

async function handleSubmit() {
  console.log('表单值', model.value)
  if (!isCheckArgee()) return

  await login()
  console.log('登录信息', data.value)
  if (!data.value) {
    console.log('登录失败')
    toast.show('登录失败, 请联系管理员处理')
  }
  authStore.setToken(data.value.token)
  authStore.setDicts(data.value.sysAllDictItems)
  userStore.setUserInfo(data.value.userInfo)

  const { success, result } = await getUserPermission()
  console.log('权限信息', result)
  if (!success) {
    toast.show('获取权菜单失败, 请联系管理员处理')
    return
  }
  authStore.setPermissions(result.codeList)
  const mobileMenu = result.menu.find((item: any) => item.name === 'mobile')?.children || []
  menuStore.setMenus(mobileMenu)

  if (screenWidth > 960) {
    uni.switchTab({
      url: '/pages/index/index',
      success: () => {
        getApp().globalData.flag = true
      },
    })
  } else {
    uni.switchTab({ url: '/pages/index/index' })
  }
}

function getVersion() {
  plus.runtime.getProperty(plus.runtime.appid, (wgtinfo: any) => {
    const clientVersion = wgtinfo.version
    console.log('wgtinfo', wgtinfo)
    version.value = clientVersion
  })
}

function getOrientation() {
  orientation.value = plus.navigator.getOrientation()
}

onShow(() => {
  // #ifdef APP-PLUS
  getVersion()
  getOrientation()
  // #endif

  // #ifdef APP-PLUS
  // appUpdate()
  // #endif
})
</script>

<style lang="scss" scoped>
//
</style>

<style lang="scss">
.login-form {
  background-color: #fff;
  border-radius: 40px;
}

.input-wrapper {
  padding: 12px;
  font-size: 48px;

  .label {
    margin-bottom: 30px;
    font-size: 64px;
  }

  .input {
    padding: 24px 0;
    border-bottom: 1px solid #eee;
  }
}
</style>
