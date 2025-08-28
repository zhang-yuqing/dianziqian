<template>
	<view class="container">
		<view class="top">
			<view class="back-icon" @click="jumpIndex"></view>
		</view>
		<view class="content-body">
			<view class="img-items demand-img mt-60rpx">
				<wd-img class="images" src="../../static/images/demandImg.png" mode=""></wd-img>
			</view>
			<view class="btn-style">
				发起需求
			</view>
			<view class="or-line">
				<view class="or-divider">
				    <view class="line"></view>
				    <view class="text">或者</view>
				    <view class="line"></view>
				</view>
			</view>
			<view class="img-items contract-img">
				<wd-img class="images" src="../../static/images/contractImg.png" mode=""></wd-img>
			</view>
			<view class="btn-style">
				新建合同
			</view>
		</view>
	</view>
</template>


<script lang="ts" setup>
	import { onLoad } from '@dcloudio/uni-app';
	import { ref } from 'vue';
	import { useToast } from 'wot-design-uni';
	
	import btnComponent from '../common/button.vue'

	const toast = useToast()
	const pdfURL = ref('')
	const imgRUL = ref('')
	
	const jumpIndex = () => {
		const backPage =getCurrentPages() ;
		let page =  backPage[backPage.length - 1];
		console.log(page)
		// uni.navigateBack({
		// 	delta: 1,
		// })
	}
	
	// 在H5平台上调用上一个页面的方法
	// #ifdef H5
		// backPage.submitAct();
	// #endif
	
	// 在App和微信小程序平台上调用上一个页面的方法
	// #ifndef H5
		// backPage.$vm.submitAct();
	// #endif
	const onConfirm = () =>{
		
	}
	 
</script>

<style scoped>
	.container {
		padding-top: 80rpx;
		display: flex;
		flex-direction: column;
		height: calc(100vh - 180rpx);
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
		background-color: #fff;
		padding-bottom: 20rpx;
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
	.content-body{
		padding: 30rpx;
		min-height: 92vh;
		margin-bottom: 200rpx;
	}
	.or-divider {
	  display: flex;
	  align-items: center;
	  justify-content: center;
	  width: 100%;
	}
	.line {
	  flex: 1;
	  height: 1px;
	  background-color: #e5e7eb;
	}
	
	.text {
		font-family: PingFang-SC-Regular;
		margin: 0 42rpx;
		font-size: 24rpx;
		color: #666666;
		line-height: 38rpx;
	}
	.img-items{
		margin: auto;
		text-align: center;
		margin: 30rpx auto;
		margin-top: 80rpx;
	}
	.images{
		width: 280rpx;
		height: 280rpx;
	}
	.btn-style{
		width: 280rpx;
		height: 72rpx;
		background: #3355FF;
		border-radius: 36rpx;
		font-family: PingFang-SC-Bold;
		font-size: 32rpx;
		color: #FFFFFF;
		line-height: 38rpx;
		text-align: center;
		line-height: 72rpx;
		margin: auto;
		margin-bottom: 80rpx;
	}
</style>