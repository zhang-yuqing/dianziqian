<template>
  <!-- 页面容器 -->
  <view class="credit-score-page">
    <!-- 头部信用分展示区域 -->
    <view class="credit-header">
      <view class="header-title">提升信用</view>
      <view class="back-icon" @click="jumpIndex('../home/index')"><</view>
      <view class="radar-chart">
        <view class="">
          <view class="chart-num">785</view>
          <view class="chart-text">同行业/地区排名展示</view>
        </view>
        <!-- <view class="tip-name"> -->
        <view v-for="(item, i) in chartTip" :class="item.style">
          {{ item.name + item.num }}
        </view>
        <!-- </view>  -->
        <!-- <wd-img :src="chartImg" class="chart-img" mode=""></wd-img> -->
      </view>
      <view class="history" @click="clickJump('/pages/credit/progress')">信用分历史</view>
    </view>

    <!-- 信用成长锦囊区域 -->
    <view class="credit-growth-container">
      <!-- 页面标题 -->
      <view class="page-title">信用成长锦囊</view>

      <!-- 任务列表 -->
      <view class="task-list">
        <!-- 任务项 - 已完成 -->
        <view class="task-item" v-for="(task, index) in tasks" :key="index">
          <!-- 任务图标 -->
          <view class="task-icon">
            <wd-img :src="task.iconSrc" mode="图片" style="width: 100%; height: 100%"></wd-img>
            <!-- <text class="iconfont" :class="task.iconClass"></text> -->
          </view>

          <!-- 任务信息 -->
          <view class="task-info">
            <view class="task-title">{{ task.title }}</view>
            <view class="task-desc">完成任务可领取{{ task.points }}分</view>
          </view>

          <!-- 任务状态/操作按钮 -->
          <view class="task-action">
            <button
              class="task-btn"
              :class="{ 'completed-btn': task.completed, 'todo-btn': !task.completed }"
              @click="handleTaskClick(task)"
            >
              {{ task.completed ? '已完成' : '去完成' }}
            </button>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router' // UniApp 路由 hooks

// 模拟信用分数据
const creditScore = ref(785)
const chartImg = ref('../../static/images/radarChart.png')
const chartData = ref({})
const chartTip = ref([
  { name: '维度', num: 200, style: 'tip tip1' },
  { name: '维度', num: 200, style: 'tip tip2' },
  { name: '维度', num: 200, style: 'tip tip3' },
  { name: '维度', num: 200, style: 'tip tip4' },
  { name: '维度', num: 200, style: 'tip tip5' },
  { name: '维度', num: 200, style: 'tip tip6' },
])
// 模拟成长任务数据（实际可从接口获取）
// 任务数据
const tasks = ref([
  {
    title: '完成实名认证',
    points: '10',
    completed: true,
    iconClass: 'icon-renzheng',
    iconBgColor: '#e8f3ff',
    iconSrc: '../../static/images/authentication.png',
    url: '/pages/mine/authentication',
  },
  {
    title: '绑定芝麻信用',
    points: '15',
    completed: false,
    iconClass: 'icon-zhima',
    iconBgColor: '#f0f9ff',
    iconSrc: '../../static/images/sesameCredit.png',
    url: '',
  },
  {
    title: '提交资产证明',
    points: '20',
    completed: false,
    iconClass: 'icon-zichan',
    iconBgColor: '#f0f9ff',
    iconSrc: '../../static/images/assetCertificate.png',
    url: '',
  },
  {
    title: '完善个人信息',
    points: '5',
    completed: false,
    iconClass: 'icon-xinxi',
    iconBgColor: '#f0f9ff',
    iconSrc: '../../static/images/personalInfo.png',
    url: '',
  },
  {
    title: '定期更新维护',
    points: '3/月',
    completed: false,
    iconClass: 'icon-gengxin',
    iconBgColor: '#f0f9ff',
    iconSrc: '../../static/images/maintain.png',
    url: '',
  },
])

// 处理任务点击事件
const handleTaskClick = (task) => {
  if (task.completed) {
    uni.showToast({
      title: '该任务已完成',
      duration: 2000,
    })
  } else {
    // 这里可以添加跳转至任务详情页的逻辑
    uni.showToast({
      title: `前往完成${task.title}`,
      duration: 2000,
    })
    // 示例导航：uni.navigateTo({ url: `/pages/task-detail/task-detail?id=${task.id}` });
  }
  uni.navigateTo({
  	url: task.url,
  })
}

// 查看历史
const clickJump = (url) => {
  uni.navigateTo({
    url, // "/pages/credit/progress"
  })
}
const jumpIndex = (url) => {
  uni.switchTab({
    url: '../home/index',
  })
}

onLoad(() => {})
</script>

<style scoped>
.header-title {
  text-align: center;
  font-family: PingFang-SC-Bold;
  font-size: 32rpx;
  color: #ffffff;
}
.back-icon {
  width: 16rpx;
  height: 30rpx;
  color: #ffffff;
  transform: scaleY(2);
}
.history {
  position: absolute;
  right: 0;
  top: 40px;
  /* width: 178rpx;
	height: 60rpx; */
  padding: 10rpx 15rpx;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 30rpx 0rpx 0rpx 30rpx;
  text-align: center;
  font-size: 24rpx;
  font-family: PingFang-SC-Regular;
}
.radar-chart {
  position: relative;
  width: 365rpx;
  height: 422rpx;
  margin: 100rpx auto;
  background-image: url('../../static/images/radarChart.png');
  background-repeat: no-repeat;
  background-size: 100% 100%;
  text-align: center;
}
.chart-num {
  padding-top: 120rpx;
  font-size: 98rpx;
  color: #ffffff;
  font-family: PingFang-SC-Bold;
}
.tip {
  color: #fff;
  font-size: 24rpx;
  font-family: PingFang-SC-Regular;
}
.tip1 {
  position: absolute;
  top: -25px;
  left: 33.5%;
}
.tip2 {
  position: absolute;
  top: 20%;
  left: -70px;
}
.tip3 {
  position: absolute;
  top: 20%;
  right: -70px;
}
.tip4 {
  position: absolute;
  bottom: 20%;
  left: -70px;
}
.tip5 {
  position: absolute;
  bottom: 20%;
  right: -70px;
}
.tip6 {
  position: absolute;
  bottom: -25px;
  left: 33%;
}
.chart-text {
  font-size: 24rpx;
  color: #ffffff;
  text-shadow: 0rpx 9rpx 18rpx rgba(79, 79, 79, 0.25);
  font-family: PingFang-SC-Regular;
}
.chart-img {
  width: 100%;
  height: 100%;
}
.credit-header {
  min-height: 45vh;
  background-color: #00062f;
  padding: 30rpx;
  padding-top: 0;
  color: #ffffff;
}
.credit-growth-container {
  background-color: #ffffff;
  padding: 0 30rpx;
}

.page-title {
  font-size: 30rpx;
  font-family: PingFang-SC-Bold;
  color: #333333;
  margin: 39rpx 0;
}

.task-list {
  display: flex;
  flex-direction: column;
  gap: 35rpx;
}

.task-item {
  display: flex;
  align-items: center;
  /* padding: 30rpx 0; */
  background-color: #ffffff;
  /* border-radius: 16rpx; */
  /* box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05); */
}

.task-icon {
  width: 80rpx;
  height: 80rpx;
  border-radius: 16rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 30rpx;
}

.iconfont {
  font-size: 40rpx;
  color: #2c83f8;
}

.task-info {
  flex: 1;
}

.task-title {
  font-size: 28rpx;
  color: #333333;
  /* margin-bottom: 8rpx; */
}

.task-desc {
  font-size: 24rpx;
  color: #999999;
}

.task-action {
  min-width: 160rpx;
}

.task-btn {
  width: 120rpx;
  height: 56rpx;
  line-height: 56rpx;
  border-radius: 28rpx;
  font-size: 24rpx;
  font-family: PingFang-SC-Regular;
  padding: 0;
}

.completed-btn {
  /* background-color: #3355FF; */
  background: linear-gradient(90deg, #3355ff, #5a75ff);
  color: #ffffff;
  border: none;
}

.todo-btn {
  background-color: #ffffff;
  color: #3355ff;
  border: 2rpx solid #3355ff;
}

/* 解决按钮点击样式问题 */
.task-btn::after {
  border: none;
}
</style>
