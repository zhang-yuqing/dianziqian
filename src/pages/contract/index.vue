<template>
<view class="container">
	<view class="top">
		<view class="back-icon" @click="jumpIndex"></view>
		<view class="page-name">
			姓名
		</view>
	</view>
	<view class="header-con tabs">
		<wd-tabs v-model="tab">
		  <block v-for="(item,index) in tabList" :key="index">
		    <wd-tab :title="item.title">
				<view class="tab-content">
					<createComponent v-if="index == 0"></createComponent>
					<templateComponent v-if="index == 1"></templateComponent>
					<draftComponent v-if="index == 2"></draftComponent>
				</view>
			</wd-tab>
		  </block>
		</wd-tabs>
	</view>
	
	
	
	<view class="px-30x">
		<view class="bottom-con">
			<view class="left-con">
				<view class="draft-btn">
					<image class="images" src="../../static/images/draft.png" mode=""></image>
				</view>
				保存草稿
			</view>
			<view class="code-btn">
				<btnComponent :btnInfo="{isdisabled:true,btnText:' 发起签署'}" @click="onConfirm"></btnComponent>
			</view>
		</view>
	</view>
	
</view>
</template>

<script setup>
import { ref,reactive } from 'vue'
import btnComponent from '../common/button.vue'
import createComponent from './components/create.vue'
import templateComponent from './components/template.vue'
import draftComponent from './components/draft.vue'

const tab = ref(0);

const tabList = reactive([
	{title:'新建发起'},
	{title:'模板发起'},
	{title:'草稿发起'},
])


const onConfirm = () => {
	uni.showToast({
		title:"保存成功",
		icon: 'success',
		image: '../../static/images/success.png',
		duration: 2000,
		mask: false
	})
}  
const clickJump = (url) => {
	uni.navigateTo({
		url:url,//"/pages/credit/progress"
	})
}

const jumpIndex = (url) => {
	uni.switchTab({   
		url:'../home/index'
	})
}
</script>

<style scoped>
.container {
	padding-top: 80rpx;
	display: flex;
	flex-direction: column;
	height: calc(100vh - 80rpx);
	/* min-height: 100vh; */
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
	width: 30rpx;
	height: 16rpx;
	background-size: 100%;
	margin-top: 5px;
	background-repeat: no-repeat;
	background-image: url('../../static/images/icon.png');
	transform: rotate(90deg); /* 设置旋转角度 */
}
.page-name{
	margin: auto;
	/* margin-left: 33%; */
	font-family: PingFang-SC-Bold;
	font-size: 32rpx;
}
.tab-content{
	height: 90vh;
	overflow-y: auto;
}
.header-con{
	margin-top: 80rpx;
}
.bottom-con{
	background-color: #fff;
	display: flex;
	padding: 0 30rpx;
}
.px-30x{
	width: 100%;
	paddin: 0 0rpx;
	position: fixed;
	bottom: 0;
}
.left-con{
	width: 20%;
	text-align: center;
}
.draft-btn{
	width: 35rpx;
	height: 36rpx;
	text-align: center;
	margin: auto;
	margin-top: 60rpx;
	margin-bottom: 10rpx;
}
.images{
	width: 100%;
	height: 100%;
}
.code-btn{
	width: 80%;
}
.tabs {
  height: 50rpx;
  font-size: 28rpx !important;
  line-height: 50rpx;
  margin-bottom: 70rpx;
  ::v-deep .wd-tab {
    --wd-tab-active-color: #3355FF !important;
    --wd-tab-inactive-color: #666666;
    --wd-tab-font-size: 32rpx;
    --wd-tab-active-line-height: 6rpx;
    --wd-tab-active-line-color: #3355FF !important;
  }
  ::v-deep .is-active{
	  font-family: PingFang-SC-Bold;
	  color: #3355FF !important;
  }
  ::v-deep .wd-tabs__nav-item-text{
	  font-size: 30rpx;
  }
  ::v-deep .wd-tabs__line{
	  width: 40rpx !important;
	  margin-top: 24rpx !important;
	  background-color: #3355FF !important;
	  bottom: 0 !important;
  }
}
</style>