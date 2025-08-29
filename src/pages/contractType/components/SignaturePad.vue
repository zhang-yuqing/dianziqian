<template>
  <view class="signature-container">
    <!-- 签名画布 -->
    <canvas 
      type="2d"
      canvas-id="signatureCanvas"
      class="signature-canvas"
      @touchstart="startDrawing"
      @touchmove="draw"
      @touchend="endDrawing"
      :style="{ width: canvasWidth + 'px', height: canvasHeight + 'px' }"
    ></canvas>
    
    <!-- 操作按钮 -->
    <view class="signature-actions">
      <button 
        class="action-btn clear-btn"
        @click="clearCanvas"
      >
        <text class="iconfont icon-clear"></text> 清除
      </button>
      <button 
        class="action-btn save-btn"
        @click="saveSignature"
      >
        <text class="iconfont icon-save"></text> 保存
      </button>
    </view>
    
    <!-- 签名预览 -->
    <view v-if="signatureImage" class="signature-preview">
      <text class="preview-title">签名预览：</text>
      <image 
        :src="signatureImage" 
        mode="widthFix"
        class="preview-image"
        :style="{ width: canvasWidth + 'px' }"
        alt="签名预览图"
      ></image>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';
import { useWindowSize } from './useWindowSize';

// 获取窗口尺寸
const { windowWidth } = useWindowSize();

// 画布尺寸 (留出底部按钮空间)
const canvasWidth = computed(() => windowWidth.value - 40); // 减去边距
const canvasHeight = ref(300);

// 签名图像
const signatureImage = ref('');

// 绘图状态
const isDrawing = ref(false);
const lastX = ref(0);
const lastY = ref(0);
const context = ref(null);

// 初始化画布
onMounted(() => {
  // 获取2D上下文
  context.value = uni.createCanvasContext('signatureCanvas', this);
  
  // 设置画笔样式
  context.value.setLineWidth(3);
  context.value.setLineCap('round');
  context.value.setLineJoin('round');
  context.value.setStrokeStyle('#000000');
  
  // 初始化画布背景为白色
  context.value.setFillStyle('#ffffff');
  context.value.fillRect(0, 0, canvasWidth.value, canvasHeight.value);
  context.value.draw();
});

// 开始绘制
const startDrawing = (e) => {
  isDrawing.value = true;
  
  // 获取触摸点在画布上的坐标
  const { x, y } = getPositionInCanvas(e);
  lastX.value = x;
  lastY.value = y;
};

// 绘制中
const draw = (e) => {
  if (!isDrawing.value) return;
  
  // 阻止触摸滑动时页面滚动
  e.preventDefault();
  
  const { x, y } = getPositionInCanvas(e);
  
  // 绘制线条
  context.value.beginPath();
  context.value.moveTo(lastX.value, lastY.value);
  context.value.lineTo(x, y);
  context.value.stroke();
  context.value.draw(true); // 保留之前的绘制
  
  // 更新上一个点的坐标
  lastX.value = x;
  lastY.value = y;
};

// 结束绘制
const endDrawing = () => {
  isDrawing.value = false;
};

// 清除画布
const clearCanvas = () => {
  // 清除画布并填充白色背景
  context.value.setFillStyle('#ffffff');
  context.value.fillRect(0, 0, canvasWidth.value, canvasHeight.value);
  context.value.draw();
  
  // 清除预览图
  signatureImage.value = '';
};

// 保存签名
const saveSignature = () => {
  uni.canvasToTempFilePath({
    canvasId: 'signatureCanvas',
    success: (res) => {
      signatureImage.value = res.tempFilePath;
      
      // 可以在这里添加上传服务器的逻辑
      // uploadSignature(res.tempFilePath);
      
      uni.showToast({
        title: '签名保存成功',
        icon: 'success',
        duration: 2000
      });
    },
    fail: (err) => {
      console.error('保存签名失败:', err);
      uni.showToast({
        title: '保存失败',
        icon: 'none',
        duration: 2000
      });
    }
  }, this);
};

// 计算触摸点在画布上的相对坐标
const getPositionInCanvas = (e) => {
  // 获取画布位置信息
  const query = uni.createSelectorQuery().in(this);
  let rect = null;
  
  // 使用同步方式获取位置信息
  query.select('.signature-canvas')
    .boundingClientRect(data => {
      rect = data;
    })
    .exec();
  
  // 计算相对坐标
  const x = e.touches[0].clientX - rect.left;
  const y = e.touches[0].clientY - rect.top;
  
  return { x, y };
};

// 上传签名到服务器 (示例方法)
const uploadSignature = (tempFilePath) => {
  uni.uploadFile({
    url: 'https://your-server.com/upload-signature', // 替换为你的服务器地址
    filePath: tempFilePath,
    name: 'signature',
    formData: {
      'user': 'some-user-id' // 可以添加额外的表单数据
    },
    success: (uploadFileRes) => {
      console.log('上传成功:', uploadFileRes.data);
    },
    fail: (err) => {
      console.error('上传失败:', err);
    }
  });
};
</script>

<style scoped>
.signature-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20rpx;
}

.signature-canvas {
  border: 1px dashed #cccccc;
  background-color: #ffffff;
  margin-bottom: 30rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.1);
}

.signature-actions {
  display: flex;
  justify-content: center;
  gap: 40rpx;
  margin-bottom: 40rpx;
  width: 100%;
}

.action-btn {
  width: 200rpx;
  height: 80rpx;
  line-height: 80rpx;
  border-radius: 40rpx;
  font-size: 28rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
}

.action-btn .iconfont {
  margin-right: 10rpx;
  font-size: 32rpx;
}

.clear-btn {
  background-color: #f5f5f5;
  color: #333333;
  border: 1px solid #dddddd;
}

.save-btn {
  background-color: #007aff;
  color: #ffffff;
  border: none;
}

.signature-preview {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.preview-title {
  font-size: 28rpx;
  color: #666666;
  margin-bottom: 20rpx;
  align-self: flex-start;
}

.preview-image {
  border: 1px solid #eeeeee;
  border-radius: 8rpx;
}
</style>
