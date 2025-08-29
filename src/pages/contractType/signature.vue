<template>
  <view class="signature-page">
    <view class="page-title">签名示例</view>
    <SignaturePad />
  </view>
</template>

<script setup>
import SignaturePad from './components/SignaturePad.vue';
</script>

<style scoped>
.signature-page {
  padding: 20rpx;
  background-color: #f9f9f9;
  min-height: 100vh;
}

.page-title {
  font-size: 36rpx;
  font-weight: bold;
  color: #333333;
  text-align: center;
  margin: 30rpx 0 50rpx;
}
</style>
