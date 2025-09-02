<template>
  <view class="common-container">
    <view class="header-con flex">
      <view class="header-con-item flex">
        <view class="back-icon" @click="switchPage">
          <wd-img class="icon-img" src="../../static/images/icon.png" mode=""></wd-img>
        </view>
        <view class="user-icon"></view>
        <view class="user-name">发布人</view>
      </view>
      <view class="header-con-item flex">
        <view class="share-icon">
          <wd-img class="share-icon-img" src="../../static/images/share.png" mode=""></wd-img>
        </view>
        <view class="share-collect">
          <wd-img
            class="share-icon-img"
            src="../../static/images/collectActive.png"
            mode=""
          ></wd-img>
        </view>
      </view>
    </view>
    <view class="demand-con">
      <view class="flex p-relative">
        <view class="demand-list-item-type demand-style">
          <view class="type-style">供应</view>
        </view>
        <view class="demand-list-item-title">标题内容</view>
      </view>
      <view class="price-con">5000-8000 元</view>
      <view class="demand-list-item-label">
        <view class="list-item-label">标签</view>
      </view>
      <view class="demand-list-item-img"></view>
      <view class="demand-list-item-desc">
        描述内容描述内容描述内容描述内容，描述内容描述内容描述内
        容，描述内容描述内容描述内容描述内容描述内容描述内容描述 内容描述内
      </view>
    </view>
    <view class="footer-btn">
      <SubmitBtn :btnInfo="{ isdisabled: true, btnText: '申请联系' }" @click="onConfirm" />
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'
const popupSigningType = ref('personal')
const headerObj = ref({
  name: '发起需求',
  url: '/pages/home/index',
  isEmit: true,
})

const labelList = ref([
  { label: '标签' },
  { label: '标签标签' },
  { label: '标签标签' },
  { label: '标签标' },
  { label: '标签标签' },
  { label: '标签标' },
  { label: '标签标' },
  { label: '标签标' },
  { label: '标签标' },
  { label: '标签' },
  { label: '标签' },
  { label: '标签' },
])

const onConfirm = () => {}

const switchPage = () => {
  uni.switchTab({
    url: '/pages/home/index',
  })
}
</script>

<style scoped>
.demand-list-item-desc {
  font-family: PingFang-SC-Regular;
  font-size: 24rpx;
  color: #666666;
  line-height: 36rpx;
}
.demand-list-item-img {
  width: calc(100vw - 60rpx);
  height: 200rpx;
  background: #eee;
  border-radius: 16rpx;
  margin-bottom: 40rpx;
}
.list-item-label {
  display: inline-block;
  border-radius: 4rpx;
  font-family: PingFang-SC-Regular;
  font-size: 22rpx;
  color: #333333;
  text-align: center;
  align-items: center;
  padding: 6rpx 20rpx;
  margin-top: 18rpx;
  background-color: RGBA(51, 85, 255, 0.1);
  margin: 40rpx 0;
}
.price-con {
  font-family: PingFang-SC-Medium;
  font-weight: 500;
  font-size: 40rpx;
  color: #3355ff;
  margin-top: 28rpx;
}
.demand-list-item-type {
  padding: 20rpx 0rpx;
  position: relative;
  width: 80rpx;
}
.demand-style {
  float: left;
  position: absolute;
  top: 20rpx;
}
.type-style {
  width: 90rpx;
  font-family: PingFang-SC-Medium;
  font-size: 42rpx;
  color: #333333;
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0rpx;
  z-index: 5;
}
.demand-list-item-type::after {
  content: '';
  position: absolute;
  width: 80rpx;
  left: 0;
  right: 0;
  bottom: 0rpx;
  height: 20rpx;
  background-color: #ffb900;
}
.demand-list-item-title {
  /* width: calc(100% - 80rpx); */
  text-indent: 2.5em;
  font-size: 42rpx;
  color: #333333;
  font-family: PingFang-SC-Regular;
}
.header-con {
  padding: 0 30rpx;
}
.demand-con {
  margin-top: 100rpx;
  padding: 0 30rpx;
}
.header-con {
  width: calc(100vw - 60rpx);
}
.header-con-item {
  width: 50%;
}
.icon-img {
  transform: rotate(90deg); /* 设置旋转角度 */
  width: 30rpx;
  height: 16rpx;
}
.user-icon {
  width: 50rpx;
  height: 50rpx;
  border-radius: 50%;
  background-color: #eee;
  margin-left: 20rpx;
}
.user-name {
  line-height: 50rpx;
  font-family: PingFang-SC-Regular;
  font-size: 26rpx;
  color: #333333;
  margin-left: 24rpx;
}
.share-icon {
  margin-left: auto;
}
.share-icon-img {
  width: 32rpx;
  height: 32rpx;
}
.share-collect {
  margin-left: 20rpx;
}
.footer-btn {
  width: calc(100% - 60rpx);
  padding: 0 30rpx;
  position: fixed;
  bottom: 48rpx;
}
</style>
