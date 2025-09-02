<template>
	<PageContainer class="home flex flex-col" min-height="calc(100vh - 200rpx)" :padding="false" :statusBar="true" :tabbar="false">
		<template #header>
			<view class="container">
				<Header :headerInfo="headerObj" @headerEvent="switchPage('/pages/mine/index')"></Header>
				<view class="header-btn-con" @click="handleList">
					{{ isHandle == false ? '管理' : '取消' }}
				</view>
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
								{{ item.desc }}
							</view>
							<view class="flex">
								<view class="info-list-label-item" v-for="(obj, o) in item.data" :key="o">{{obj.label}}</view>
							</view>
						</view>
					</view>
				</view>
			</view>
			<view class="footer-con" v-if="isHandle">
				<view class="flex">
					<view class="flex-btn" @click="handleAll">
						{{ isAll == true ? '全选' : '取消全选' }}
					</view>
					<view class="flex-btn delete-btn-style" @click="delSelect">
						删除
					</view>
				</view>
			</view>
		</z-paging>
	</PageContainer>
	<!-- <view class="common-container">
		<view class="p-relative">
			<Header :headerInfo="headerObj" @headerEvent="switchPage('/pages/mine/index')"></Header>
			<view class="header-btn-con">
				{{ isHandle == false ? '管理' : '取消' }}
			</view>
		</view>
		<view class="">
			
		</view>
	</view> -->
</template>

<script setup>
import { ref,reactive } from 'vue'
const isHandle = ref(false)
const isAll = ref(true)
const headerObj = ref({
	name: '我的收藏',
	url: "/pages/mine/index",
	isEmit: true
})

var dataList = ref([
	{state:false,img:"",title:'标题名称',desc:'描述介绍信息',data:[
		{label:'标签'},{label:'标签名'},{label:'标签名称'},
	]},
	{state:false,img:"",title:'标题名称',desc:'描述介绍信息',data:[
		{label:'标签'},{label:'标签名'},{label:'标签名称'},
	]},
	{state:false,img:"",title:'标题名称',desc:'描述介绍信息',data:[
		{label:'标签'},{label:'标签名'},{label:'标签名称'},
	]},
	{state:false,img:"",title:'标题名称',desc:'描述介绍信息',data:[
		{label:'标签'},{label:'标签名'},{label:'标签名称'},
	]},
	{state:false,img:"",title:'标题名称',desc:'描述介绍信息',data:[
		{label:'标签'},{label:'标签名'},{label:'标签名称'},
	]},
	{state:false,img:"",title:'标题名称',desc:'描述介绍信息',data:[
		{label:'标签'},{label:'标签名'},{label:'标签名称'},
	]},
	{state:false,img:"",title:'标题名称',desc:'描述介绍信息',data:[
		{label:'标签'},{label:'标签名'},{label:'标签名称'},
	]},
	{state:false,img:"",title:'标题名称',desc:'描述介绍信息',data:[
		{label:'标签'},{label:'标签名'},{label:'标签名称'},
	]},
	{state:false,img:"",title:'标题名称',desc:'描述介绍信息',data:[
		{label:'标签'},{label:'标签名'},{label:'标签名称'},
	]},
])


//处理全选
const handleAll = () => {
	if(isAll.value){
		dataList.value.map(item => item.state = true);
		isAll.value = false;
		return;
	}
	dataList.value.map(item => item.state = false);
	isAll.value = true;
}

//删除
const delSelect = () => {
	let data = dataList.value.filter(item => {return item.state == false})
	dataList.value = data;
	
	console.log(data)
}

const handleList = () => {
	isHandle.value = !isHandle.value;
	isAll.value = true;
}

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
	
	.header-btn-con{
		width: 100rpx;
		position: fixed;
		top: 85rpx;
		right: 0rpx;
		z-index:999999;
		font-family: PingFang-SC-Regular;
		font-size: 30rpx;
		color: #333333;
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
		// width: 50%;
		// margin-bottom: 34rpx;
		font-family: PingFang-SC-Regular;
		font-size: 22rpx;
	}
	.agreement-checkbox{
		 height: 100%;          /* 父容器高度 */
		 display: flex;
		 align-items: center;    /* 垂直居中 */
		
	}
	.info-list-img{
		width: 160rpx;
		height: 160rpx;
		background-color: #eee;
		margin-right: 16rpx;
	}
	.info-list-label{
		margin: 10rpx 0;
		font-family: PingFang-SC-Medium;
		font-size: 28rpx;
		color: #333333;
	}
	.info-list-desc{
		font-family: PingFang-SC-Regular;
		font-size: 24rpx;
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
	.footer-con{
		position: fixed;
		bottom:0;
		width:100%;
		background-color: #ffffff;
	}
	.flex-btn{
		width: 50%;
		height: 99rpx;
		text-align: center;
		line-height: 99rpx;
		font-family: PingFang-SC-Regular;
		font-weight: 500;
		font-size: 32rpx;
		color: #666666;
	}
	.flex-btn:nth-child(1){
		color: #333333;
		border-right: 1px solid #DDDDDD;
	}
	.delete-btn-style{
		font-family: PingFang-SC-Regular;
		font-size: 30rpx;
		color: #FF334B;
	}
</style>