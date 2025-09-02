<template>
	<PageContainer class="home flex flex-col" min-height="calc(100vh - 200rpx)" :padding="false" :statusBar="true" :tabbar="false">
		<template #header>
			<view class="container">
				<Header :headerInfo="headerObj" @headerEvent="switchPage('/pages/home/index')"></Header>
			</view>
		</template>
	
		<z-paging ref="paging" v-model="dataList" safe-area-inset-bottom back-to-top-bottom="80rpx"
			:auto-show-back-to-top="true" show-refresher-when-reload :auto="false" :concat="false" :fixed="false"
			height="calc(100vh - 80rpx)" :loading-more-title-custom-style="{
	    'font-size': '0rpx',
	  }" @query="queryList">
			<template #top>
				<wd-gap height="12"></wd-gap>
			</template>
			<view class="card-list">
				<view class="info-list-con" v-for="(item, index) in dataList" :key="index">
					<view class="flex">
						<view class="info-list-item info-list-active" v-if="isHandle">
							<wd-checkbox
							  v-model="item.state" 
							  shape="circle"
							  class="agreement-checkbox"
							  custom-class="agreement-checkbox"
							  checked-color="#3355FF"
							   size="32"
							></wd-checkbox>
						</view>
						<view class="info-list-item info-list-img">
						</view>
						<view class="info-list-item">
							<view class="info-list-label">
								{{ item.title }}
							</view>
							<view class="info-list-desc">
								{{ item.time }}
							</view>
						</view>
					</view>
				</view>
			</view>
		</z-paging>
	</PageContainer>
</template>

<script setup>
import { ref,reactive } from 'vue'
const headerObj = ref({
	name: '市场动态',
	url: "/pages/home/index",
	isEmit: true
})

var dataList = ref([
	{state:false,img:"",title:'标题内容标题内容标题内容标题内容标题内容标题内容标题内容标题内容标题内容标题内容标题内容标题内容标题内容标题内容标题内容标题内容',time:'2025-08-12'},
	{state:false,img:"",title:'标题内容标题内容标题内容标题内容标题内容标题内容标题内容标题内容标题内容标题内容标题内容标题内容标题内容标题内容标题内容标题内容 标题内容',time:'2025-08-12'},
	{state:false,img:"",title:'标题内容标题内容标题内容标题内容标题内容标题内容标题内容标题内容标题内容标题内容标题内容标题内容标题内容标题内容标题内容标题内容 标题内容',time:'2025-08-12'},
	{state:false,img:"",title:'标题内容标题内容标题内容标题内容标题内容标题内容标题内容标题内容标题内容标题内容标题内容标题内容标题内容标题内容标题内容标题内容 标题内容',time:'2025-08-12'},
	{state:false,img:"",title:'标题内容标题内容标题内容标题内容标题内容标题内容标题内容标题内容标题内容标题内容标题内容标题内容标题内容标题内容标题内容标题内容 标题内容',time:'2025-08-12'},
	{state:false,img:"",title:'标题内容标题内容标题内容标题内容标题内容标题内容标题内容标题内容标题内容标题内容标题内容标题内容标题内容标题内容标题内容标题内容 标题内容',time:'2025-08-12'},
	{state:false,img:"",title:'标题内容标题内容标题内容标题内容标题内容标题内容标题内容标题内容标题内容标题内容标题内容标题内容标题内容标题内容标题内容标题内容 标题内容',time:'2025-08-12'},
	{state:false,img:"",title:'标题内容标题内容标题内容标题内容标题内容标题内容标题内容标题内容标题内容标题内容标题内容标题内容标题内容标题内容标题内容标题内容 标题内容',time:'2025-08-12'},
])


const switchPage = (url) => {
	uni.switchTab({
		url:url
	})
}
</script>

<style scoped lang="scss">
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
	:deep(.zp-custom-refresher-view){
		margin-top: 0;
	}
	.card-list{
		padding: 30rpx;
	}
	.info-list-con:nth-child(1) {
		margin-top: 70rpx;
	}
	.info-list-con{
		margin-top: 24rpx;
		padding: 30rpx;
		background-color: #ffffff;
		border-radius: 16rpx;
	}
	.info-list-item{
		width: calc(100% - 23rpx);
		// margin-bottom: 34rpx;
		font-family: PingFang-SC-Regular;
		font-size: 22rpx;
	}
	.info-list-img{
		width: 174rpx;
		height: 130rpx;
		background-color: #eee;
		border-radius: 8rpx;
		margin-right: 16rpx;
	}
	.info-list-label{
		margin: 10rpx 0 5rpx 0;
		font-family: PingFang-SC-Medium;
		font-size: 28rpx;
		color: #333333;
		word-break: break-all;
		text-overflow: ellipsis;
		display: -webkit-box;
		-webkit-box-orient: vertical;
		-webkit-line-clamp: 2; /* 控制显示的行数 */
		overflow: hidden;
	}
	.info-list-desc{
		font-family: PingFang-SC-Regular;
		font-size: 22rpx;
		color: #666666;
	}
	.info-list-label-item{
		padding: 8rpx 13rpx;
		font-family: PingFang-SC-Regular;
		font-size: 22rpx;
		color: #666666;
		background-color: rgba(51,85,255,0.1);
		border-radius: 8rpx;
		margin-right: 12rpx;
		margin-top: 10rpx;
	}
</style>