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
	  	
	  </view>
	</view>
</template>

<script setup>
	
</script>

<style scoped>
	.container {
	  display: flex;
	  flex-direction: column;
	  min-height: 100vh;
	  /* padding: 30rpx; */
	  background-color: #3355FF;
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
		width: 90%;
		height: 90vh;
		margin: auto;
		margin-top: 5vh;
		background: #FFFFFF;
		box-shadow: 0rpx 6rpx 30rpx 0rpx rgba(0,0,0,0.1);
		border-radius: 16rpx;
	}
</style>