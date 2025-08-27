<route lang="json5" type="page">
{
	layout: 'default',
	style: {
		navigationBarTitleText: '生成信用码',
	},
}
</route>
<template>
	<view class="container">
	  <view class="top">
	  	<view class="back-icon"></view>
		<view class="page-name">
			生成信用码
		</view>
	  </view>
	  <view class="con-body">
	  	<!-- 信息设置项 -->
		<view class="setting-con" v-for="(item,index) in navList" :key="index">
			<view class="setting-item" @click="navigateTo(item.type)">
				<text class="setting-text">{{ item.name }}</text>
				<view class="right-icon">
					<!-- <img :src="item.icon" style="width:12rpx;height:24rpx" alt="" srcset="" /> -->
				</view>
				<!-- <uni-icons type="right" size="18" color="#999999"></uni-icons> -->
			</view>
			<view class="divider"></view>
		</view>
		<view class="code-con">
			<!-- <image 
				:src="qrImgUrl" 
				mode="widthFix" 
				class="code-img"
				:show-menu-by-longpress="true"
			  ></image> -->
			
			  <uqrcode ref="uqrcode" size="250" class="code-img" canvas-id="qrcode" value="https://uqrcode.cn/doc" ></uqrcode>
		</view>
		<view class="code-text">
			扫一扫上面的二维码图案，查看信用
		</view>
		<view class="code-btn">
			<btnComponent :btnInfo="{isdisabled:true,btnText:'一键分享'}" @click="onConfirm"></btnComponent>
		</view>
		 <!-- 操作选项 -->
		  <view class="operation-btns">
			<view class="op-btn" @click="scanCode">扫一扫</view>
			<view class="op-btn" @click="changeStyle">换个样式</view>
			<view class="op-btn" @click="saveQrCode">保存图片</view>
		  </view>
	  </view>
	</view>
</template>

<script setup>
import { ref } from 'vue'
import btnComponent from '../common/button.vue'

import UQRCode from 'uqrcodejs'; 
import { showToast, showLoading, hideLoading, saveImageToPhotosAlbum, share } from '@/utils/uni-api';
// 加载状态
const loading = ref(false);
// 加载提示文字
const loadingText = ref('');
// 二维码内容
const qrContent = ref('二维码内容');
// 二维码图片地址
const qrImgUrl = ref('');

const navList = ref([
	{name:"展示信息",type:"info",icon:"../../static/images/righticon.png"},
	{name:"有效期限",type:"expire",icon:"../../static/images/righticon.png"},
	{name:"访问权限",type:"permission",icon:"../../static/images/righticon.png"},
])
// 保存二维码
const saveQrCode = async () => {
 try {
     showLoading('正在保存...');
     
     // 保存图片到相册
     const result = await saveImageToPhotosAlbum(qrImgUrl.value);
     
     if (result.success) {
       showToast('保存成功');
     }
   } catch (error) {
     console.error('保存失败:', error);
     // 如果是因为权限问题
     if (error.errMsg.includes('deny')) {
       showToast('请开启相册权限');
       // 引导用户打开设置页面
       setTimeout(() => {
         uni.openSetting({
           success: (res) => {
             console.log('设置页面返回:', res);
           }
         });
       }, 1000);
     } else {
       showToast('保存失败，请重试');
     }
   } finally {
     hideLoading();
   }
};

onMounted(() => {
	// generateQrCode()
})
</script>

<style scoped>
.container {
	padding-top: 80rpx;
	display: flex;
	flex-direction: column;
	height: calc(100vh - 80rpx);
	/* min-height: 100vh; */
	background-color: #3355FF;
	overflow: hidden;
}
.top{
	height: 50rpx;
	display: flex;
	line-height: 50rpx;
	text-align: center;
	position:fixed;
	width: 100%;
}
.back-icon{
	margin-left: 30rpx;
	position: absolute;
	width: 16rpx;
	height: 30rpx;
	background-size: 100%;
	margin-top: 5px;
	background-repeat: no-repeat;
	background-image: url('../../static/images/backBtn.png');
}
.page-name{
	margin: auto;
	/* margin-left: 33%; */
	font-family: PingFang-SC-Bold;
	font-size: 32rpx;
	color: #FFFFFF;
}
.con-body{
	width: 82%;
	height: 77vh;
	margin: auto;
	margin-top: 150rpx;
	background: #FFFFFF;
	box-shadow: 0rpx 6rpx 30rpx 0rpx rgba(0,0,0,0.1);
	border-radius: 16rpx;
	padding: 30rpx;
}


/* 设置项样式 */
.setting-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding:32rpx  0;
  background-color: #ffffff;
  position: relative;
}
.right-icon{
	width: 12rpx;
	height: 24rpx;
	/* float:right; */
	/* position: absolute;
	right: 0 */;
	background-image: url('../../static/images/righticon.png');
	background-repeat: no-repeat;
	background-size: 100% 100%;
}
.setting-text {
	font-size: 28rpx;
	color: #333333;
}

.divider {
  height: 1px;
  /* margin: 0 16px; */
  background-color: rgba(0,0,0,0.1);
}
.code-con{
	width: 530rpx;
	height: 530rpx; 
	border-radius: 12rpx;
	margin: 80rpx auto 48rpx;
}
.code-text{
	text-align: center;
	font-family: PingFang-SC-Regular;
	font-size: 24rpx;
	color: #666666;
	line-height: 36rpx;
}
.code-btn{
	width: 530rpx;
	margin: auto;
}
.code-img{
	width: 530rpx !important;
	height: 530rpx !important;
}
.operation-btns {
	width: 530rpx;
	margin: auto;
	display: flex;
	justify-content: space-around;
}

.op-btn {
	margin-top: 30rpx;
	padding: 0 16px;
	text-align: center;
	font-size: 26rpx;
	color: #333333;
	font-family: PingFang-SC-Regular;
	background-color: transparent;
	border-right: 1px solid rgba(0,0,0, 0.1) ;
}
.op-btn:nth-child(3){
	border-right: none;
}
::deep #qrcode{
	width: 530rpx !important;
	height: 530rpx !important;
}
</style>