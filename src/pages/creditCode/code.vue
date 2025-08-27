<template>
  <view class="canvas-part skeleton" :style="style" >
    <image class="canvas-img" :src="canvasImg" ></image>
    <canvas class="canvas-code" id="qrcode" canvas-id="qrcode" :style="style" ></canvas>
  </view>
</template>

<script setup lang="ts">
import { computed, getCurrentInstance, ref } from 'vue';
import UQRCode from 'uqrcodejs';

const instance = getCurrentInstance();

const props = withDefaults(
  defineProps<{
    size: number; // 尺寸 rpx
    content: string | number;
    margin: number;
  }>(),
  { size: 200, margin: 10 }
);

// 样式
const style = computed(() => {
  const size = `${props.size}rpx`;
  return { width: size, height: size };
});

// Canvas图片地址
const canvasImg = ref('');

/**
 * 初始化二维码
 * @param content 二维码内容
 */
const initQrcode = async (content: string | number) => {
  // 转换尺寸
  const size = 530;
  // 获取uQRCode实例
  const qr = new UQRCode();
  qr.setOptions({
    // 设置二维码内容
    data: content || props.content,
    // 设置二维码大小，必须与canvas设置的宽高一致
    size: size,
    // 设置二维码边距
    margin: 0,
  });
  // 调用制作二维码方法
  qr.make();
  // 获取canvas上下文
  const canvasContext = uni.createCanvasContext('qrcode', instance?.proxy);
  // 设置uQRCode实例的canvas上下文
  qr.canvasContext = canvasContext;
  // 绘制图形
  qr.draw().then(() => {
    uni.canvasToTempFilePath(
      {
        width: size,
        height: size,
        destWidth: size,
        destHeight: size,
        canvasId: 'qrcode',
        success: function (res) {
          canvasImg.value = res.tempFilePath;
        },
        fail: function (err) {
          console.log(err);
        }
      },
      instance?.proxy // 这里很关键，不然拿不到canvas实例
    );
  });
};

// 导出初始化方法，使用ref方式调用组件
defineExpose({
  initQrcode
});
</script>

<style scoped lang="scss">
.canvas-part {
  width: 200rpx;
  height: 200rpx;
  margin: 0 auto;
  position: relative;
  .canvas-img {
    width: 100%;
    height: 100%;
  }
  .canvas-code {
    position: absolute;
    left: 999999px;
  }
}
.skeleton {
  background: linear-gradient(90deg, #f0f2f5 25%, #e6e8eb 37%, #f0f2f5 63%);
  background-size: 400% 100%;
  animation: el-skeleton-loading 1.4s ease infinite;
  border-radius: 8rpx;
}
@keyframes el-skeleton-loading {
  0% {
    background-position: 100% 50%;
  }
  to {
    background-position: 0 50%;
  }
}
</style>
