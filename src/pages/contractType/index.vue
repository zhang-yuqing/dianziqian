<template>
<view class="container">
	<view class="top">
		<!-- <view class="back-icon" @click="jumpIndex"></view> -->
		<view class="page-name">
			姓名
			<view class="name-icon">
				<wd-img class="icon-img" src="../../static/images/icon.png" mode=""></wd-img>
			</view>
		</view>
	</view>
	<view class="header-con tabs">
		<wd-tabs v-model="tab">
		  <block v-for="(item,index) in tabList" :key="index">
		    <wd-tab :title="item.title">
			</wd-tab>
		  </block>
		</wd-tabs>
	</view>
	<view class="tab-content">
		<view class="draft-con">
			<view class="draft-list" v-for="(item,i) in list" :key="i">
				<view class="draft-list-item">
					<view class="draft-list-item-name">
						{{ item.name }}
					</view>
					<view class="draft-list-item-time">
						{{ item.time }} {{ item.status }} {{ item.group }}
					</view>
					<view class="draft-list-item-state">
						{{ item.state }}
					</view>
				</view>
				<view class="draft-list-btn">
					<view class="delete-btn" @click="moreInfo(item.id)">
						更多
					</view>
				</view>
			</view>
		</view>
	</view>
</view>
</template>

<script setup>
import { ref,reactive } from 'vue'
import btnComponent from '../common/button.vue'

const tab = ref(0);

const tabList = reactive([
	{title:'全部文件'},
	{title:'待我签署'},
	{title:'我发起的'},
	{title:'我收到的'},
	{title:'合同存证'}, 
])

const list = ref([
	{
		id: 1,
		name: '合同名称',
		time: '2025-08-10',
		status: '待我签署',
		group: '参与人',
		state: '进行中',
	},
	{
		id: 2,
		name: '合同名称',
		time: '2025-08-10',
		status: '待我签署',
		group: '参与人',
		state: '进行中',
	},
	{
		id: 3,
		name: '合同名称',
		time: '2025-08-10',
		status: '待我签署',
		group: '参与人',
		state: '进行中',
	},
	{
		id: 4,
		name: '合同名称',
		time: '2025-08-10',
		status: '待我签署',
		group: '参与人',
		state: '进行中',
	},
	{
		id: 5,
		name: '合同名称',
		time: '2025-08-10',
		status: '待我签署',
		group: '参与人',
		state: '进行中',
	},
	{
		id: 6,
		name: '合同名称',
		time: '2025-08-10',
		status: '待我签署',
		group: '参与人',
		state: '进行中',
	},
	{
		id: 7,
		name: '合同名称',
		time: '2025-08-10',
		status: '待我签署',
		group: '参与人',
		state: '进行中',
	},
	{
		id: 8,
		name: '合同名称',
		time: '2025-08-10',
		status: '待我签署',
		group: '参与人',
		state: '进行中',
	},
	{
		id: 9,
		name: '合同名称',
		time: '2025-08-10',
		status: '待我签署',
		group: '参与人',
		state: '进行中',
	},
	{
		id: 10,
		name: '合同名称',
		time: '2025-08-10',
		status: '待我签署',
		group: '参与人',
		state: '进行中',
	},
	{
		id: 11,
		name: '合同名称',
		time: '2025-08-10',
		status: '待我签署',
		group: '参与人',
		state: '进行中',
	},
	{
		id: 12,
		name: '合同名称',
		time: '2025-08-10',
		status: '待我签署',
		group: '参与人',
		state: '进行中',
	},
	{
		id: 13,
		name: '合同名称',
		time: '2025-08-10',
		status: '待我签署',
		group: '参与人',
		state: '进行中',
	},
	{
		id: 14,
		name: '合同名称',
		time: '2025-08-10',
		status: '待我签署',
		group: '参与人',
		state: '进行中',
	},
])

const moreInfo = (url) => {
	uni.navigateTo({
		url:"/pages/contractType/detail"
	})
}

const jumpIndex = (url) => {
	uni.switchTab({   
		url:'../home/index'
	})
}
onLoad((query) => {
	if(query.type){
		console.log(query.type)
		tab.value = Number(query.type)
	}
})
</script>

<style scoped>
.container {
	padding-top: 80rpx;
	display: flex;
	flex-direction: column;
	height: calc(100vh - 200rpx);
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
	padding: 0 30rpx;
}
.page-name{
	/* margin: auto; */
	/* margin-left: 33%; */
	font-family: PingFang-SC-Bold;
	font-size: 32rpx;
}
.name-icon{
	display: inline-block;
	position: relative;
}
.icon-img{
	width:16rpx;
	height:9rpx;
	position: absolute;
	top: -15rpx;
}
.tab-content{
	width: 100%;
	height: 90vh;
	overflow-y: auto;
}
.header-con{
	margin-top: 80rpx;
}

.tabs {
  height: 50rpx;
  font-size: 26rpx !important;
  line-height: 50rpx;
  padding: 0 10rpx;
  margin-bottom: 70rpx;
  ::v-deep .wd-tab {
    --wd-tab-active-color: #3355FF !important;
    --wd-tab-inactive-color: #666666;
    --wd-tab-font-size: 26rpx;
    --wd-tab-active-line-height: 6rpx;
    --wd-tab-active-line-color: #3355FF !important;
  }
  ::v-deep .is-active{
	  font-family: PingFang-SC-Bold;
	  color: #3355FF !important;
  }
  ::v-deep .wd-tabs__nav-item-text{
	  font-size: 26rpx;
	  font-family: PingFang-SC-Regular;
  }
  ::v-deep .wd-tabs__line{
	  width: 40rpx !important;
	  margin-top: 24rpx !important;
	  background-color: #3355FF !important;
	  bottom: 0 !important;
  }
}
.draft-con {
  padding: 30rpx;
  background-color: #f5f5f5;
  min-height: 71.7vh;
}
.draft-list{
	display: flex;
	width: cacl(100% - 48rpx);
	background: #FFFFFF;
	border-radius: 16rpx;
	padding: 32rpx 24rpx;
	margin-bottom: 24rpx;
}
.draft-list-item-name{
	font-family: PingFang-SC-Bold;
	font-size: 30rpx;
	color: #333333;
}
.draft-list-item-time{
	font-family: PingFang-SC-Regular;
	font-size: 22rpx;
	color: #666666;
	line-height: 38rpx;
}
.draft-list-item-state{
	font-family: PingFang-SC-Regular;
	font-size: 22rpx;
	color: #3355FF;
	line-height: 38rpx;
}
.draft-list-btn{
	width: cacl(100% - 48rpx);
	margin-left: auto;
	padding-top: 30rpx;
	/* align-items: center; */
}
.delete-btn{
	width: 136rpx;
	height: 56rpx;
	line-height: 200rpx;
	border-radius: 28rpx;
	font-family: PingFang-SC-Regular;
	background: #FFFFFF;
	font-size: 26rpx;
	color: #666666;
	border: 1px solid #DDDDDD;
	text-align: center;
	margin-left: auto;
	line-height: 56rpx;
}
</style>