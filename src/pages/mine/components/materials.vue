<template>
	<view class="materials-con">
		<!-- 任务列表 -->
		<view class="from-info">
			<view class="setting-item">
				<view class="section-title section-popup-title setting-label">
				 紧急联系人姓名
				</view>
				<input
				  class="contract-input contract-popup-input" 
				  v-model="contractName" 
				  placeholder="请输入"
				  placeholder-class="placeholder-style"
				/>
			  </view>
			  <view class="setting-item">
				<view class="section-title section-popup-title setting-label">
				 紧急联系人手机号码
				</view>
				<input
				  class="contract-input contract-popup-input" 
				  v-model="contractNo" 
				  placeholder="请输入"
				  placeholder-class="placeholder-style"
				/>
			  </view>
		</view>
		
		<view class="task-list">
		  <!-- 任务项 - 已完成 -->
		  <view class="task-item" v-for="(task, index) in tasks" :key="index">
		    <!-- 任务图标 -->
		    <view class="task-icon">
			<wd-img :src="task.iconSrc" mode="图片" style="width:100%;height:100%;"></wd-img> 
		      <!-- <text class="iconfont" :class="task.iconClass"></text> -->
		    </view>
		    
		    <!-- 任务信息 -->
		    <view class="task-info">
		      <view class="task-title">{{ task.title }}</view>
		    </view>
		    
		    <!-- 任务状态/操作按钮 
		        :class="{ 'completed-btn': task.completed, 'todo-btn': !task.completed }"-->
		    <view class="task-action">
		      <button 
		        class="task-btn todo-btn" 
		        @click="handleTaskClick(task)">
		       去授权
		      </button>
		    </view>
		  </view>
		</view>
		
		<view class="footer-submit-btn">
			<SubmitBtn :btnInfo="{isdisabled:isdisabled,btnText:'确认提交'}" @click="onConfirm" />
		</view>
	</view>
</template>

<script setup>
import {ref} from 'vue'
const emit = defineEmits(['headerEvent']);  
const isdisabled = ref(true)
const tasks = ref([
  {
	title: '通讯录',
	iconClass: 'icon-renzheng',
	iconBgColor: '#e8f3ff',
	iconSrc: '../../static/images/communicate.png',
  },
  {
	title: '通话详录',
	iconClass: 'icon-zhima',
	iconBgColor: '#f0f9ff',
	iconSrc: '../../static/images/call.png',
  },
  {
	title: '短信记录',
	iconClass: 'icon-zichan',
	iconBgColor: '#f0f9ff',
	iconSrc: '../../static/images/note.png',
  },
  {
	title: '信用卡账单',
	iconClass: 'icon-xinxi',
	iconBgColor: '#f0f9ff',
	iconSrc: '../../static/images/creditCard.png',
  },
  {
	title: '房产证明',
	iconClass: 'icon-gengxin',
	iconBgColor: '#f0f9ff',
	iconSrc: '../../static/images/houseProperty.png',
  },
  {
	title: '车辆信息',
	iconClass: 'icon-gengxin',
	iconBgColor: '#f0f9ff',
	iconSrc: '../../static/images/carInfo.png',
  }
]);

const onConfirm = () => {
	emit("headerEvent",2)
	isdisabled.value = false;
}
</script>

<style scoped>
	.materials-con{
		/* background-color: #ffffff; */
		margin-top: 30rpx;
	}
	.credit-growth-container,.from-info {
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
	  gap: 42rpx;
	  background-color: #ffffff;
	  padding: 30rpx;
	  margin-top: 30rpx;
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
	  width: 42rpx;
	  height: 42rpx;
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
	  margin-left:auto;
	  
	}
	
	.task-btn {
		width: 120rpx;
		height: 56rpx;
		line-height: 56rpx;
		border-radius: 28rpx;
		font-size:24rpx;
		font-family: PingFang-SC-Regular;
		padding: 0;
		margin: 0;
		margin-left: auto;
	}
	
	.completed-btn {
	  /* background-color: #3355FF; */
	  background: linear-gradient(90deg, #3355FF, #5A75FF);
	  color: #ffffff;
	  border: none;
	}
	
	.todo-btn {
	  background-color: #ffffff;
	  color: #3355FF;
	  border: 2rpx solid #3355FF;
	}
	
	/* 解决按钮点击样式问题 */
	.task-btn::after {
	  border: none;
	}
	
	
	.setting-item {
	  display: flex;
	  justify-content: space-between;
	  align-items: center;
	  padding: 30rpx 0;
	  border-bottom: 1px solid #f5f5f5;
	}
	.p-relative{
		position: relative;
	}
	.setting-item:last-child {
	  border-bottom: none;
	}
	.setting-label {
		
	 font-family: PingFang-SC-Bold;
	 font-size: 28rpx;
	 color: #333333;
	 line-height: 36rpx;
	}
	
	.picker-view {
	  font-size: 14px;
	  color: #666;
	}
	
	.submit-btn {
	  width: 100%;
	  height: 48px;
	  background-color: #3355FF;
	  color: #fff;
	  border-radius: 6px;
	  font-size: 16px;
	  font-weight: 500;
	  margin-top: 24px;
	}
	
	.contract-input {
	  width: 100%;
	  height: 44px;
	  /* border: 1px solid #e5e6eb; */
	  font-family: PingFang-SC-Regular;
	  font-size: 28rpx;
	  color: #666666;
	}
	.contract-popup-input{
		width:50%;
		text-align: right;
		height: 0;
	}
	.footer-submit-btn{
		padding: 60rpx 30rpx;
	}
</style>