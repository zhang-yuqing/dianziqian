<template>
	<view class="container">
		<view class="top">
			<view class="back-icon" @click="jumpIndex"></view>
			<view class="page-name">
				姓名
			</view>
		</view>
		<view class="header-con tabs">
			
		</view>
	</view>
</template>

<script>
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
</style>