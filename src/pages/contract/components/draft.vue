<template>
	<view class="draft-con">
		<view class="draft-list" v-for="(item,i) in list" :key="i">
			<view class="draft-list-item">
				<view class="draft-list-item-name">
					{{ item.name + i }}
				</view>
				<view class="draft-list-item-time">
					更新时间：{{ item.time }}
				</view>
			</view>
			<view class="draft-list-btn">
				<view class="delete-btn" @click="dealInfo(item.id)">
					删除草稿
				</view>
			</view>
		</view>
	</view>
</template>

<script setup>
import { ref,reactive, computed } from 'vue';
	
const list = ref([
	{
		id: 1,
		name: '合同名称',
		time: '2025-08-13 11:30',
	},
	{
		id: 2,
		name: '合同名称',
		time: '2025-08-13 11:30',
	},
	{
		id: 3,
		name: '合同名称',
		time: '2025-08-13 11:31',
	},
	{
		id: 4,
		name: '合同名称',
		time: '2025-08-13 11:32',
	},
	{
		id: 5,
		name: '合同名称',
		time: '2025-08-13 11:33',
	},
	{
		id: 6,
		name: '合同名称',
		time: '2025-08-13 11:34',
	},
	{
		id: 7,
		name: '合同名称',
		time: '2025-08-13 11:35',
	},
	{
		id: 8,
		name: '合同名称',
		time: '2025-08-13 11:36',
	},
	{
		id: 9,
		name: '合同名称',
		time: '2025-08-13 11:37',
	},
	{
		id: 10,
		name: '合同名称',
		time: '2025-08-13 11:38',
	},
	{
		id: 11,
		name: '合同名称',
		time: '2025-08-13 11:39',
	},
	{
		id: 12,
		name: '合同名称',
		time: '2025-08-13 11:37',
	},
	{
		id: 13,
		name: '合同名称',
		time: '2025-08-13 11:38',
	},
	{
		id: 14,
		name: '合同名称',
		time: '2025-08-13 11:39',
	},
])

const dealInfo = (id) => {
	list.value = list.value.filter((item) => {return item.id != id})
}
</script>

<style scoped>
	.draft-con {
	  padding: 30rpx;
	  background-color: #f5f5f5;
	  min-height: 85vh;
	  margin-bottom: 50rpx;
	}
	.draft-list{
		width: cacl(100% - 48rpx);
		background: #FFFFFF;
		border-radius: 16rpx;
		padding: 32rpx 24rpx;
		margin-bottom: 24rpx;
	}
	.draft-list-item-name{
		font-family: PingFang-SC-Bold;
		font-size: 28rpx;
		color: #333333;
	}
	.draft-list-item-time{
		font-family: PingFang-SC-Regular;
		font-size: 22rpx;
		color: #666666;
	}
	.draft-list-btn{
		width: cacl(100% - 48rpx);
	}
	.delete-btn{
		width: 124rpx;
		height: 56rpx;
		font-family: PingFang-SC-Regular;
		background: #FFFFFF;
		font-size: 24rpx;
		border-radius: 28rpx;
		color: #666666;
		border: 1px solid #DDDDDD;
		text-align: center;
		margin-left: auto;
	}
</style>