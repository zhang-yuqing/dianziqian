<!-- <route lang="json5" type="page">
	{
	style: {
	navigationBarTitleText: '通知消息',
	},
	}
</route> -->

<template>
	<PageContainer class="home flex flex-col" min-height="calc(100vh - 200rpx)" :padding="false" :statusBar="true" :tabbar="false">
		<template #header>
			<view class="container">
				<Header :headerInfo="headerObj" @headerEvent="switchPage('/pages/mine/index')"></Header>
			</view>
			<!-- <wd-input class="px-24rpx pa-12rpx" v-model="searchValue" clearable placeholder="搜索消息..."
				@input="debouncedFn" @clear="debouncedFn">
			</wd-input> -->
		</template>

		<z-paging ref="paging" v-model="dataList" safe-area-inset-bottom back-to-top-bottom="80rpx"
			:auto-show-back-to-top="true" show-refresher-when-reload :auto="false" :concat="false" :fixed="false"
			height="calc(100vh - 80rpx)" :loading-more-title-custom-style="{
        'font-size': '0rpx',
      }" @query="queryList">
			<template #top>
				<wd-gap height="12"></wd-gap>
			</template>
			<wd-card class="!mx-24rpx !pb-24rpx" v-for="(item, index) in dataList" :key="index">
				<view class="info-list-con">
					<view class="flex">
						<view class="info-list-item info-list-title">
							{{ item.title }}
						</view>
						<view class="info-list-item info-list-time">
							{{ item.time }}
						</view>
					</view>
					<view class="info-list-content">
						{{ item.content }}
					</view>
				</view>
			</wd-card>
		</z-paging>
	</PageContainer>
</template>

<script lang="ts" setup>
	import { ref } from 'vue';
	const headerObj = ref({
		name: '消息中心',
		url: "/pages/mine/index",
		isEmit:true
	})
	
	const dataList = ref([
		{title:"消息类型名称",time:"2025-08-13 11:30",content:'描述介绍信息描述介绍，信息描述介绍信息，描述介绍信息 描述介绍信息描述介绍信息描述介绍信息描述介绍信息'},
	])
	
	const switchPage = (url) => {
		console.log(url)
		uni.switchTab({
			url:url
		})
		// uni.navigateTo({
		// 	url: url
		// })
	}
	const queryList = () => {}
</script>

<style lang="scss" scoped>
	.container{
		padding-top: 80rpx;
		display: flex;
		flex-direction: column;
		/* min-height: 100vh; */
		overflow: hidden;
		background-color: #ffffff;
		z-index: 999;
	}
	.header-top{
		background-color: #ffffff;
		padding-bottom: 30rpx;
	}
	:deep(.custom-button) {
		box-sizing: border-box;
		width: 32px !important;
		min-width: auto !important;
		height: 32px !important;
		margin: 8rpx;
		border-radius: 16px !important;
	}
	:deep(.zp-custom-refresher-view){
		margin-top: 0;
	}
	.info-list-con{
		margin-top: 100rpx;
		padding: 45rpx 0 30rpx 0;
	}
	.info-list-item{
		width: 50%;
		margin-bottom: 34rpx;
		font-family: PingFang-SC-Regular;
		font-size: 22rpx;
	}
	.info-list-title{
		font-family: PingFang-SC-Regular;
		font-size: 28rpx;
		color: #333333;
	}
	.info-list-time{
		color: #666666;
		text-align:right;
	}
	.info-list-content{
		font-family: PingFang-SC-Regular;
		font-size: 24rpx;
		color: #666666;
		line-height: 38rpx;
	}
</style>