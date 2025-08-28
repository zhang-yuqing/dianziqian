<template>
	<view class="container">
		<view class="top">
			<view class="back-icon" @click="jumpIndex"></view>
			<view class="page-name">
				姓名
			</view>
		</view>
		<view class="content-body">
			<view v-if="pdfURL" class="w-full" style="height: calc(100vh - 44px);">
				<!-- 条件编译处理不同平台 -->
				<!-- #ifdef H5 -->
				<iframe width="100%" height="100%"
					:src="`static/pdf/web/viewer.html?file=${encodeURIComponent(pdfURL)}`"></iframe>
				<!-- #endif -->
				<!-- #ifdef APP-PLUS -->
				<iframe width="100%" height="100%"
					:src="`static/pdf/web/viewer.html?file=${encodeURIComponent('file://' + pdfURL)}`"></iframe>
				<!-- #endif -->
			</view>
			<view v-else class="flex flex-col">
				<wd-img width="100vw" mode="widthFix" :src="imgRUL" :enable-preview="true" />
			</view>
		</view>
		<view class="fixed-bottom-btn">
			<view class="btn-style">
				<btnComponent :btnInfo="{isdisabled:true,btnText:'创建合同'}" @click="onConfirm"></btnComponent>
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
		uni.navigateTo({
			url:'/pages/contract/index?type=1'
		})
	}
	const onConfirm = () =>{
		
	}
	onLoad((query) => {
		// if (!query.url) return
		// const url = "https://www.pwithe.com/Public/Upload/download/20170211/589ebf8e5bb13.pdf";
		// const arrUrl = url?.split('.')
		// console.log(arrUrl)
		// const type = arrUrl[arrUrl.length - 1]
		// if (type === 'pdf') {
		// 	toast.loading({
		// 		msg: '正在加载...',
		// 		loadingType: 'ring',
		// 		position: 'middle-top'
		// 	})
		// 	uni.downloadFile({
		// 		url: query.url,
		// 		success: (res) => {
		// 			if (res.statusCode === 200) {
		// 				// 关键修改：处理APP端本地路径
		// 				let localPath = res.tempFilePath;
		// 				// #ifdef APP-PLUS
		// 				localPath = plus.io.convertLocalFileSystemURL(localPath);
		// 				// #endif
		// 				pdfURL.value = localPath;
		// 				console.log('最终路径:', pdfURL.value);
		// 			}
		// 		},
		// 		complete: () => toast.close()
		// 	});
		// } else if (type === 'jpg' || type === 'png') {
		// 	imgRUL.value = query.url
		// }
	})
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
	.page-name{
		margin: auto;
		/* margin-left: 33%; */
		font-family: PingFang-SC-Bold;
		font-size: 32rpx;
	}
	.content-body{
		padding: 30rpx;
		background-color: #f5f5f5;
		min-height: 92vh;
		margin-bottom: 200rpx;
	}
	.fixed-bottom-btn{
		background-color: #fff;
		width: 100%;
		height: 150rpx;
		position: fixed;
		bottom: 0;
	} 
	.btn-style{
		width: calc(100% - 60rpx);
		padding: 30rpx;
	}
</style>