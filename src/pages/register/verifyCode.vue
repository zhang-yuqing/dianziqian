<route lang="json5" type="page">
	{
		layout: 'default',
		style: {
			navigationBarTitleText: '', 
		},
	}
</route>
<template>
  <view class="register-container"  :style="{ marginTop: safeAreaInsets?.top + 'px' }">
    <view class="register-title">{{ titleType }}</view>
	<view class="register-tip">
		验证码已发送至 + {{ accountInfo }}
	</view>
	<!-- 注册表单区域 -->
    <view class="register-form">
		<!-- 验证码输入框 --> 
		<VerificationCode 
		  :codeLength="6"
		  ref='resetVerificationCode'
		  @complete="onCodeComplete"
		/>
		<!-- 确认按钮 -->
		<btnComponent class="mt-60rpx" :btnInfo="{isdisabled:isCodeComplete,btnText:'确认'}" @click="onConfirm"></btnComponent>
		
		<!-- 倒计时提示 -->
		<view class="countdown" v-if="countdown > 0">
		  {{ countdown }} 秒后可重新获取验证码
		</view>
		<view class="resend" v-else @click="onResend">
		  重新获取验证码
		</view>
    </view>
  </view>
</template>

<script setup>
import { onLoad, onShow } from '@dcloudio/uni-app';
import { ref, computed, onMounted, watch, watchEffect } from 'vue';
import { useRouter } from 'vue-router';

import btnComponent from '../common/button.vue'
import VerificationCode from '../common/VerificationCode.vue';

// 获取屏幕边界到安全区域距离
const { safeAreaInsets } = uni.getSystemInfoSync();

const resetVerificationCode = ref(null)

//标题
const titleType = ref('验证手机号');
 
const accountInfo = ref('******');
 
// 导航返回
const navigateBack = () => {
	router.push({
	  path: '/pages/register/index',
	});
};
 
// 路由实例
const router = useRouter();

// 倒计时
const countdown = ref(5);

// 验证码是否填写完整
const isCodeComplete = ref(false);

//验证码
const codeValue = ref('')

// 监听验证码变化，判断是否填写完整
const onCodeComplete = (code,state) => {
	isCodeComplete.value = state;
	codeValue.value = code;
    console.log('验证码输入完成:', code);
}


// 返回上一页
const onBack = () => {
  uni.navigateTo({
  	url:'/pages/register/index'
  })
};

// 确认按钮点击
const onConfirm = () => {
  if (isCodeComplete.value) {
	  
    // 这里可以添加验证码验证逻辑
    console.log('验证码：', codeValue.value);
    // 验证成功后跳转到相应页面
    uni.navigateTo({
    	url:'/pages/register/setPassword'
    })
  }
};

// 重新获取验证码
const onResend = () => {
  // 重置验证码
  resetVerificationCode.value.resetCode();
  // codeArray.value = ['', '', '', '', '', '']; 
  // 重新开始倒计时
  countdown.value = 5;
  startCountdown();
  // 这里可以添加重新发送验证码的逻辑
  console.log('重新发送验证码');
};

// 开始倒计时
const startCountdown = () => {
  const timer = setInterval(() => {
    if (countdown.value > 0) {
      countdown.value--;
    } else {
      clearInterval(timer);
    }
  }, 1000);
};

// 页面挂载时开始倒计时
onMounted(() => {
  startCountdown();
});

onLoad((option) => {
	titleType.value = option.type == 'phone' ? '验证手机号' : '验证邮箱';
	accountInfo.value = option.account;
})


</script>

<style scoped lang="scss">

.container {
  display: flex;
  flex-direction: column;
  padding: 20rpx 30rpx;
  background-color: #ffffff;
  min-height: 100vh;
}
</style>
