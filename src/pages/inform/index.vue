<template>
	<view class="common-container">
		<Header :headerInfo="headerObj" @headerEvent="switchPage('/pages/mine/index')"></Header>
		<view class="edit-con">
			<view class="bg-#ffffff list-con-radius">
				<view class="list-con" v-for="(item,i) in groupList" :key="i">
					<view class="alone-list alone-list-con-text">
						{{ item.name }}
					</view>
					<view class="alone-list alone-list-con-icon">
						<view class="signer-tabs  signer-tabs-list">
						  <view class="tab-item" :class="{ active: item.active === false }" @click="stateChange(item)"></view>
						  <view class="tab-item" :class="{ active: item.active === true }" @click="stateChange(item)"></view>
						</view>
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script setup>
import {ref} from 'vue'
const popupSigningType = ref('personal')
const headerObj = ref({
	name: '通知设置',
	url: "/pages/mine/index",
	isEmit: true
})

const groupList = ref([
	{name: '头像', page: '/pages/mine/authentication',type:'url',active:true},
	{name: '多语言',  page: '/pages/mine/authentication',type:'popup',active:false},
	{name: '修改手机号',  page: '/pages/setting/editPhone',type:'url',active:false},
	{name: '修改密码',  page: '/pages/setting/editPassword',type:'url',active:false},
])

const stateChange = (obj) => {
	groupList.value = groupList.value.map(item => {
		if(item.name == obj.name){
			item.active = !obj.active
		}
		return item
	})
}

const jumpPage = (val) => {
	uni.navigateTo({
		url:val
	})
}
const switchPage = (url) => {
	uni.switchTab({
		url:url
	})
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
		position:relative;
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
	.alone-list{
		width: 50%;
	}
	.signer-tabs {
	  display: flex;
	  /* border: 1px solid #e5e6eb; */
	  border-radius: 50rpx;
	  margin-bottom: 16px;
	  overflow: hidden;
	  width: 88rpx;
	  height: 48rpx;
	  line-height: 48rpx;
	  position:absolute;
	  right: 30rpx;
	  top: 30rpx;
	  background-color: #3355FF;
	}
	.signer-tabs-list {
	  top: 25rpx;
	  right: 0;
	}
	
	.tab-item {
	  flex: 1;
	  text-align: center;
	  /* padding: 10px 0; */
	  font-size: 22rpx;
	  font-family: PingFang-SC-Regular;
	  color: #666666;
	}
	
	.tab-item.active {
	  background-color: #ffffff;
	  border-radius: 50rpx;
	}
	
</style>