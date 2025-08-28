<template>
<view class="container">
	<view class="top">
		<view class="back-icon" @click="jumpIndex"></view>
		<view class="page-name">
			合同详情
		</view>
	</view>
	<view class="detail-con">
		<!-- 合同内容区域 -->
		<scroll-view class="content" scroll-y style="padding-bottom: 80rpx;">
		  <!-- 合同名称 -->
		  <view class="section">
			<view class="section-title">合同名称</view>
			<view class="contract-name">展示合同名称</view>
		  </view>
	
		  <!-- 签署文件 -->
		  <view class="section p-relative">
			<view class="section-title">签署文件</view>
			<view class="file-info">
			  <view class="file-name">合同名称+后缀名</view>
			  <view class="contract-number">
				<text class="file-no">合同编号：6416546164az</text>
				<text class="copy-btn" @click="copyContractNumber">复制</text>
			  </view>
			</view>
			<view class="status-tag">进行中</view>
		  </view>
	
		  <!-- 合同信息 -->
		  <view class="section">
			<view class="section-title">合同信息</view>
			<view class="info-item">
			  <text class="info-label">签署状态</text>
			  <text class="info-value">待我签署</text>
			</view>
			<view class="info-item">
			  <text class="info-label">发起时间</text>
			  <text class="info-value">2025-08-13</text>
			</view>
			<view class="info-item">
			  <text class="info-label">截止时间</text>
			  <text class="info-value">2025-08-20</text>
			</view>
		  </view>
	
		  <!-- 合同备注 -->
		  <view class="section">
			<view class="section-title">合同备注</view>
			<view class="remark-content">备注信息展示</view>
			<view class="remark-actions">
			  <text class="edit-btn" @click="editRemark">编辑</text>
			  <text class="delete-btn" @click="deleteRemark">删除</text>
			</view>
		  </view>
	
		  <!-- 时间流程详情 -->
		  <view class="section">
			<view class="section-title">时间流程详情</view>
			
			<!-- 发起合同 -->
			<view class="timeline-item">
			  <view class="timeline-node">
				<uni-icons type="paperplane" size="16" color="#666"></uni-icons>
			  </view>
			  <view class="timeline-content">
				<view class="timeline-title">发起合同</view>
				<view class="timeline-desc">发起人</view>
			  </view>
			  <view class="timeline-time">2025-08-13</view>
			</view>
			<view class="timeline-line"></view>
			
			<!-- 签署 -->
			<view class="timeline-item">
			  <view class="timeline-node">
				<uni-icons type="person" size="16" color="#666"></uni-icons>
			  </view>
			  <view class="timeline-content">
				<view class="timeline-title">签署</view>
				<view class="timeline-desc">2人无序签</view>
				
				<!-- 签署人1 -->
				<view class="signer-item">
				  <view class="signer-info">
					<text class="signer-name">姓名</text>
					<text class="signer-status">签署状态</text>
				  </view>
				  <view class="signer-time">2025-08-13</view>
				</view>
				
				<!-- 签署人2 -->
				<view class="signer-item">
				  <view class="signer-info">
					<text class="signer-name">姓名</text>
					<text class="signer-status">签署状态</text>
				  </view>
				  <view class="signer-time">2025-08-13</view>
				</view>
			  </view>
			</view>
		  </view>
		</scroll-view>
	</view>
	<view class="flex-bottom-row">
		<view class="bottom-btn-item" v-for="(item,i) in tabList" :key="i" @click="operateFunc(item.type)">
			<view class="bottom-btn-item-icon">
				<wd-img class="images" :src="item.icon" mode=""></wd-img>
			</view>
			<view class="bottom-btn-item-name">
				{{ item.title }}
			</view>
		</view>
	</view>
</view>
</template>

<script setup>
import { ref,reactive } from 'vue'

const tab = ref(0);

const tabList = reactive([
	{title:'下载',icon:'../../static/tabbar/downIcon.png',type:'down'},
	{title:'分享',icon:'../../static/tabbar/shareIcon.png',type:'share'},
	{title:'拒签',icon:'../../static/tabbar/refuseIcon.png',type:'refuse'},
	{title:'签署',icon:'../../static/tabbar/signIcon.png',type:'sign'},
])
// 复制合同编号
const copyContractNumber = () => {
  uni.setClipboardData({
    data: '6416546164az',
    success: () => {
      showToast('复制成功');
    }
  });
};

const operateFunc = (type) => {
	console.log(type)
}

const clickJump = (url) => {
	uni.navigateTo({
		url:url,//"/pages/credit/progress"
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

.detail-con{
	margin-top: 80rpx;
	padding: 0;
	background-color: #f5f5f5;
	min-height: 90vh;
	margin-bottom: 180rpx;
}
.flex-bottom-row{
	height: 120rpx;
	width: 100%;
	background-color: #fff;
	position: fixed;
	bottom: 0;
	display: flex;
}
.bottom-btn-item{
	width: 25%;
}
.bottom-btn-item-icon{
	width: 100%;
	text-align: center;
	padding-top: 24rpx;
}
.images{
	margin: auto;
	width: 36rpx;
	height: 36rpx;
}
.bottom-btn-item-name{
	text-align: center;
	font-family: PingFang-SC-Bold;
	font-size: 28rpx;
	color: #333333;
}

/* 内容区域样式 */
.content {
  flex: 1;
  margin-bottom: 180rpx !important; /* 为底部操作栏留出空间 */
}

.section {
  margin-bottom: 30rpx;
  padding: 30rpx;
  background-color: #fff;
}
.section:first-child {
	margin-top: 30rpx;
}

>>> .uni-scroll-view-content{
	padding-bottom: 180rpx !important;
}
.section-title {
  /* font-size: 14px;
  color: #999;
  margin-bottom: 12px; */
  font-family: PingFang-SC-Regular;
  font-size: 28rpx;
  color: #666666;
  line-height: 36rpx;
  margin-bottom: 20px;
}

/* 合同名称样式 */
.contract-name {
  font-size: 28rpx;
  font-family: PingFang-SC-Medium;
  color: #333333;
}

/* 文件信息样式 */
.file-info {
  position: relative;
}

.file-name {
  font-size: 28rpx;
  font-family: PingFang-SC-Medium;
  color: #333333;
}
.file-no{
	font-family: PingFang-SC-Regular;
	font-size: 22rpx;
	color: #666666;
	margin-top: 15rpx;
}
.contract-number {
  font-size: 14px;
  color: #666;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.copy-btn {
  font-family: PingFang-SC-Regular;
  font-size: 26rpx;
  color: #666666;
}

.status-tag {
	width: 134rpx;
	height: 60rpx;
	background: rgba(51,85,255,0.1);
	border-radius: 30rpx 0rpx 0rpx 30rpx;
	position: absolute;
	top: 24rpx;
	right: 0;
	border-top-left-radius: 24rpx;
	border-bottom-left-radius: 24rpx;
	font-size: 26rpx;
	color: #3355FF;
	text-align: center;
	line-height: 60rpx;
}

/* 信息项样式 */
.info-item {
  display: flex;
  justify-content: space-between;
  padding: 10px 0;
  border-bottom: 1px solid #f5f5f5;
}

.info-item:last-child {
  border-bottom: none;
}

.info-label {
  font-size: 15px;
  color: #666;
}

.info-value {
  font-size: 15px;
  color: #333;
  text-align: right;
}

/* 备注样式 */
.remark-content {
  font-size: 15px;
  color: #333;
  line-height: 1.5;
  margin-bottom: 12px;
  min-height: 22px;
}

.remark-actions {
  display: flex;
  justify-content: flex-end;
  gap: 16px;
}

.edit-btn {
  color: #007aff;
  font-size: 14px;
}

.delete-btn {
  color: #ff3b30;
  font-size: 14px;
}

/* 时间线样式 */
.timeline-item {
  display: flex;
  position: relative;
  padding-bottom: 16px;
}

.timeline-node {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background-color: #f0f0f0;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 12px;
  flex-shrink: 0;
}

.timeline-content {
  flex: 1;
}

.timeline-title {
  font-size: 15px;
  color: #333;
  margin-bottom: 4px;
}

.timeline-desc {
  font-size: 14px;
  color: #666;
  margin-bottom: 8px;
}

.timeline-time {
  font-size: 14px;
  color: #999;
  flex-shrink: 0;
  margin-left: 12px;
}

.timeline-line {
  position: absolute;
  left: 13px;
  top: 28px;
  bottom: -16px;
  width: 1px;
  background-color: #eee;
}

/* 签署人样式 */
.signer-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 12px;
  background-color: #f9f9f9;
  border-radius: 6px;
  margin-bottom: 8px;
}

.signer-item:last-child {
  margin-bottom: 0;
}

.signer-info {
  display: flex;
  gap: 12px;
}

.signer-name {
  font-size: 14px;
  color: #333;
}

.signer-status {
  font-size: 14px;
  color: #007aff;
}

.signer-time {
  font-size: 14px;
  color: #999;
}
</style>