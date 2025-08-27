<route lang="json5" type="page">
	{
	layout: 'default',
	style: {
	navigationBarTitleText: '我的历史信用分',
	},
	}
</route>
<template>
  <view class="container">
	  <view class="top">
	  	<view class="back-icon" @click="clickJump('/pages/credit/index')"></view>
	  	<view class="page-name">
	  		我的历史信用分
	  	</view>
	  </view>
    <!-- 时间轴步骤展示 -->
    <view class="timeline-container">
      <view class="timeline" v-for="(items, index) in timelineData" :key="index">
        <!-- 时间节点 -->
		<view class="time-date">
			{{ items.date }}
		</view>
		<view class="time-con" v-for="(item,i) in items.data" :key="i">
			<view class="timeline-node">
			  <view class="node-dot" :class="index === 0 ? 'active' : 'active'"></view>
			  <!-- 连接线，最后一个节点没有连接线 -->
			  <view class="node-line" v-if="index < timelineData.length - 1"></view>
			</view>
			<!-- 内容区域 -->
			<view class="timeline-content">
			  <view class="content-header">
			    <text class="score">{{ item.score }}分</text>
			  </view>
			  <view class="content-body">
			    <text class="status">{{ item.status }}</text>
			  </view>
			  <view class="time-list">
			  	{{ item.time }}
			  </view>
			</view>
		</view>
        
      </view>
    </view>
  </view>
</template>

<script setup>
import {ref} from 'vue'
const timelineData = ref([
	{
	  date: '2025-08',
	  data:[
		  {
			score: 785,
			status: '评估完成 上涨10分',
			time:'08/04'
		  },
		  {
			score: 785,
			status: '评估完成 上涨10分',
			time:'08/04'
		  },
	  ]
	},
	{
	  date: '2025-07',
	  data:[
		{
			score: 785,
			status: '评估完成 上涨10分',
			time:'07/04'
		},
		{
			score: 785,
			status: '评估完成 上涨10分',
			time:'07/04'
		},
		{
			score: 785,
			status: '评估完成 上涨10分',
			time:'07/04'
		},
		{
			score: 785,
			status: '评估完成 上涨10分',
			time:'07/04'
		},
	  ]
	},
	{
	  date: '2025-06',
	  data:[
			{
				score: 785,
				status: '评估完成 上涨10分',
			time:'06/04'
			},
	  ]
	},
  ])
	  
  const currentScore = () =>{
	return this.timelineData.length > 0 ? this.timelineData[0].score : 0;
  }
  // 计算近期变化趋势
  const changeTrend = () =>{
	if (this.timelineData.length >= 2) {
	  return this.timelineData[0].score - this.timelineData[1].score;
	}
	return 0;
  }
  // 模拟加载数据
  const loadTimelineData = () => {
	// 实际项目中这里会发起网络请求
	// 这里仅做示例
	setTimeout(() => {
	  // 数据已经在data中初始化，这里可以模拟更新数据
	  console.log('时间轴数据加载完成');
	}, 500);
  }
  
const clickJump = (url) => {
	uni.navigateTo({
		url:url,//"/pages/credit/progress"
	})
}
 
</script>

<style scoped>
.container {
  background-color: #f5f5f5;
  min-height: 100vh;
  display: flex;
  padding-top: 50rpx;
}
.top{
	height: 50rpx;
	display: flex;
	line-height: 50rpx;
	text-align: center;
	position:fixed;
	width: 100%;
	background-color: #f5f5f5;
	z-index: 999;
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
.page-title {
  font-size: 26rpx;
  font-family: PingFang-SC-Bold;
  color: #333;
  margio-top: -15rpx;
  margin-bottom: 15rpx;
  text-align: center;
}
.time-date{
	font-size: 30rpx;
	color:#333333;
	font-family: PingFang-SC-Bold;
	margin-right: 20rpx;
	position: absolute;
	top: -4px;
	margin-left: -150rpx;
}

.timeline-container {
  display: flex;
  flex-direction: column;
  /* gap: 30rpx; */
  margin: 0 auto;
  width: 100%;
  margin-left: 24%;
  margin-top: 80rpx;
}

.timeline {
  /* display: flex; */
  position: relative;
}
.time-con{
	display: flex;
}
.timeline-node {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-right: 30rpx;
}

.node-dot {
  width: 30rpx;
  height: 30rpx;
  border-radius: 50%;
  background-color: #ccc;
  z-index: 2;
}

.node-dot.active {
  background-image: url('../../static/images/point.png');
  background-repeat: no-repeat;
  background-size: 100% 100%;
  /* box-shadow: 0 0 0 10rpx rgba(54, 211, 153, 0.2); */
}

.node-line {
  width: 1rpx;
  flex: 1;
  background-color: #000000;
  option: 0.1;
  margin-top: 10rpx;
}

.timeline-content {
  /* flex: 1;
  background-color: #fff;
  border-radius: 16rpx;
  padding: 25rpx 30rpx;
  box-shadow: 0 4rpx 10rpx rgba(0, 0, 0, 0.05); */
  position: relative;
  margin-bottom: 50rpx;
  width: 85%;
}

/* 内容区域左侧小三角 */
.timeline-content::before {
  content: '';
  position: absolute;
  left: -10rpx;
  top: 30rpx;
  width: 0;
  height: 0;
  border-top: 10rpx solid transparent;
  border-bottom: 10rpx solid transparent;
  border-right: 10rpx solid #fff;
}

.content-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: -5px;
}
.time-list{
	position: absolute;
	right: 0;
	top: -5px;
	color:#999999;
	font-family: PingFang-SC-Regular;
	font-size: 26rpx;
}
.date {
  font-size: 30rpx;
  font-weight: 500;
  color: #333;
}

.score {
  font-family: PingFang-SC-Bold;
  font-size: 26rpx;
  color: #333333;
}

.status {
  font-family: PingFang-SC-Regular;
  font-size: 24rpx;
  color: #999999;
  line-height: 1.5;
}
</style>
