<template>
	<view class="common-container">
		<Header :headerInfo="headerObj" @headerEvent="switchPage('/pages/mine/index')"></Header>
		<view class="edit-con">
			<view class="bg-#ffffff list-con-radius">
				<view class="list-con" v-for="(item,i) in groupList" :key="i" @click="jumpPage(item.type,item.page)">
					<view class="alone-list-con-text">
						{{ item.name }}
					</view>
					<view class="alone-list-con-icon">
						
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script setup>
import {ref} from 'vue'

const headerObj = ref({
	name: '通知设置',
	url: "/pages/mine/index",
	isEmit: true
})

const groupList = ref([
	{name: '头像', page: '/pages/mine/authentication',type:'url'},
	{name: '多语言',  page: '/pages/mine/authentication',type:'popup'},
	{name: '修改手机号',  page: '/pages/setting/editPhone',type:'url'},
	{name: '修改密码',  page: '/pages/setting/editPassword',type:'url'},
])

const jumpPage = (val) => {
	uni.navigateTo({
		url:val
	})
}
const switchPage = (url) => {
		console.log(url)
		uni.switchTab({
			url:url
		})
		// uni.navigateTo({
		// 	url: url
		// })
	}
</script>

<style scoped>
	.edit-con{
		margin-top: 80rpx;
		height: calc(100vh - 120rpx);
		/* padding: 0 30rpx; */
		background-color: #F5F5F5;
	}
	.tip-con{
		font-family: PingFang-SC-Regular;
		font-size: 26rpx;
		color: #333333;
	}
	.setting-con{
		margin-top: 80rpx;
		height: calc(100vh - 120rpx);
		background-color: #F5F5F5;
		padding: 0 30rpx;
	}
	.list-con-radius{
		border-radius: 12rpx;
		background-color: #FFFFFF;
		margin-top: 30rpx;
	}
	.alone-list-con-img{
		margin-right: 20rpx;
		margin-top: 14rpx;
	}
	.list-left-img{
		width:42rpx;
		height:42rpx;
	}
	.alone-list-con-text{
		font-family: PingFang-SC-Bold;
		font-size: 28rpx;
		color: #333333;
	}
	.alone-list-con-icon{
		/* width: 12rpx;
		height:100%;
		margin-left: auto; */
	}
	.list-right-icon{
		width: 12rpx;
		height: 24rpx;
	}
	.alone-list-con,.list-con{
		font-family: PingFang-SC-Bold;
		width: calc(100vw - 0rpx);
		height: 98rpx;
		padding: 0 30rpx;
		line-height: 98rpx;
		display: flex;
		position: relative;
	}
	
	.list-con:after {
		content: '';
		display: block;
		width: calc(100vw - 60rpx); /* 设置边框长度 */
		height: 1px; /* 设置边框高度 */
		background-color: #DDDDDD; /* 设置边框颜色 */
		position: absolute;
		left: 30rpx;
		bottom: 0;
	}
	.list-con:last-child:after{
		height: 0;
	}
	.alone-list-con{
		border-radius: 12rpx;
		margin-bottom: 24rpx;
		background-color: #FFFFFF;
	}
	.list-con-radius{
		border-radius: 12rpx;
		background-color: #FFFFFF;
	}
</style>