<template>
  <view class="step-bar">
    <!-- 步骤导航 -->
    <view class="steps-container">
      <template v-for="(step, index) in steps" :key="index">
        <!-- 步骤节点 -->
        <view class="step-item" :class="{ active: currentStep > index, completed: currentStep > index + 1 }">
          <view class="step-number" :style="index == 2 ? 'margin-top:3rpx;' : 'margin-top:5rpx'">
            <!--  v-else <text v-if="currentStep > index + 1" class="icon-check">{{index + 1}}</text> -->
            <text>{{ index + 1 }}</text>
          </view>
          <text class="step-text" @click="emitEvent(index)">
		  {{ step.text }} <view class="step-icon" v-if="index < steps.length - 1"> > </view>
		  </text>
		  
        </view>
        
        <!-- 连接线（最后一步不需要） -->
        <!-- <view v-if="index < steps.length - 1" class="step-line" :class="{ completed: currentStep > index + 1 }"></view> -->
      </template>
    </view>
  </view>
</template>

<script setup>
import { defineProps, ref } from 'vue';
const emit = defineEmits(['headerEvent']);  
// 定义组件属性
const props = defineProps({
  // 当前步骤，从1开始
  currentStep: {
    type: Number,
    default: 1,
    validator: (value) => {
      return value >= 1 && value <= 3;
    }
  },
  // 步骤配置，默认使用提供的三个步骤
  steps: {
    type: Array,
    default: () => [
      { text: '提交基本信息' },
      { text: '提交认证材料' },
      { text: '认证完成' }
    ]
  }
});

const emitEvent = (val) => {
	emit("headerEvent",val)
}
</script>

<style scoped>
.step-bar {
  /* padding: 30rpx 0; */
  width: 100%;
  box-sizing: border-box;
}

.steps-container {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  padding: 0 30rpx;
  box-sizing: border-box;
}

.step-item {
  display: flex;
  /* flex-direction: column;
  align-items: center; */
  z-index: 10;
  font-family: PingFang-SC-Regular; 
  font-size: 26rpx;
  color: #666666;
}

.step-number {
  width: 26rpx;
  height: 26rpx;
  border-radius: 50%;
  /* background-color: #E5E7EB; */
  border: 1px solid #666666;
  font-family: PingFang-SC-Regular;
  font-size: 26rpx;
  color: #666666;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 10rpx;
  margin-top: 10rpx;
  /* margin-bottom: 15rpx; */
}

.step-text {
  font-size: 26rpx;
  color: #666666;
  display: flex;
}

.step-line {
  flex: 1;
  height: 4rpx;
  background-color: #666666;
  margin: 0 10rpx;
}

/* 激活状态样式 */
.step-item.active .step-number {
  border-color: #3355FF;
  color: #3355FF;
}

.step-item.active .step-text {
  color: #3B82F6;
  font-weight: 500;
}

/* 完成状态样式 */
.step-item.completed .step-number {
  border-color: #3355FF;
  color: #3355FF;
}

.step-item.completed .step-text {
  color: #3355FF;
}

.step-line.completed {
	background-color: #3355FF;
  /* background-color: #3B82F6; */
}

.icon-check {
  font-size: 32rpx;
}
.step-icon{
	width: 24rpx;
	text-align: center;
	font-size: 32rpx;
	display: inline-block;
	line-height: 30rpx;
}
</style>
