<template>
	<view class="info-con">
		<view class="card-container">
			<view class="select-list flex">
				<view class="list-title list-font-style">
					请选择
				</view>
				<view class="list-tip list-font-style">
					有效身份证
				</view>
				<view class="list-icon">
					<wd-img class="imgs" src="../../static/images/righticon.png" mode=""></wd-img>
				</view>
			</view>
			
			<view class="card-tip-container">
				<view class="tip-title">
					请上传本人身份证正反面
				</view>
				<view class="tip-info">
					请上传清晰的身份证原件，系统将自动识别证件信息。<br/>照片仅限jpeg、jpg、png格式且大小不超过10M。  
				</view>
			</view>
			<view class="photo-user-info">
				<view class="upload-area" @click="chooseImage('front')">
					<!-- 已上传图片预览 -->
					<wd-img
					v-if="idCardFrontUrl" 
					:src="idCardFrontUrl" 
					class="preview-img"
					mode="aspectFill"
					/>
					<!-- 未上传状态 -->
					<view v-else class="upload-placeholder">
						<view class="camera-icon">
							<wd-img style="width: 94rpx;height:94rpx" round src="../../static/images/photo.png" />
						</view>
						<view class="upload-text">点击拍摄/上传人像面</view>
					</view>
				</view>
			</view>
			<view class="photo-user-info mt-30rpx">
				<view class="upload-area" @click="chooseImage('back')">
					<!-- 已上传图片预览 -->
					<wd-img
					v-if="idCardBackUrl" 
					:src="idCardBackUrl" 
					class="preview-img"
					mode="aspectFill"
					/>
					<!-- 未上传状态 -->
					<view v-else class="upload-placeholder">
						<view class="camera-icon">
							<wd-img style="width: 94rpx;height:94rpx" round src="../../static/images/photo.png" />
						</view>
						<view class="upload-text">点击拍摄/上传国徽面</view>
					</view>
				</view>
			</view>
		</view>
		<view class="submit-btn">
			<SubmitBtn :btnInfo="{isdisabled:true,btnText:'确认提交'}" @click="onConfirm" />
		</view>
		<view class="submit-tip">
			个人身份信息将用于申请数字证书
		</view>
	</view>
</template>

<script setup>
import { ref } from "vue"
import StepBar from './stepBar.vue';
import { onShow } from "@dcloudio/uni-app";
const emit = defineEmits(['headerEvent']);  
//下一步
const onConfirm = () => {
	emit("headerEvent",1)
}


// 身份证图片路径
const idCardFrontUrl = ref(''); // 人像面
const idCardBackUrl = ref('');  // 国徽面
const loading = ref(false);

/**
 * 选择图片（拍照或从相册选择）
 * @param {string} type 类型：front-人像面，back-国徽面
 */
const chooseImage = (type) => {
  // 显示操作菜单
  uni.showActionSheet({
    itemList: ['从相册选择', '拍照'],
    success: (res) => {
      if (res.tapIndex === 0) {
        // 从相册选择
        pickImageFromAlbum(type);
      } else if (res.tapIndex === 1) {
        // 拍照
        takePhoto(type);
      }
    }
  });
};

/**
 * 从相册选择图片
 * @param {string} type 类型：front-人像面，back-国徽面
 */
const pickImageFromAlbum = (type) => {
  uni.chooseImage({
    count: 1,
    sizeType: ['original', 'compressed'],
    sourceType: ['album'],
    success: (res) => {
      const tempFilePath = res.tempFilePaths[0];
      handleImageSelected(type, tempFilePath);
    },
    fail: (err) => {
      console.error('选择图片失败', err);
      showToast({
        title: '选择图片失败',
        icon: 'none'
      });
    }
  });
};

/**
 * 拍照
 * @param {string} type 类型：front-人像面，back-国徽面
 */
const takePhoto = (type) => {
  uni.chooseImage({
    count: 1,
    sizeType: ['original', 'compressed'],
    sourceType: ['camera'],
    success: (res) => {
      const tempFilePath = res.tempFilePaths[0];
      handleImageSelected(type, tempFilePath);
    },
    fail: (err) => {
      console.error('拍照失败', err);
      uni.showToast({
        title: '拍照失败',
        icon: 'none'
      });
    }
  });
};

/**
 * 处理选择的图片
 * @param {string} type 类型：front-人像面，back-国徽面
 * @param {string} tempFilePath 临时文件路径
 */
const handleImageSelected = (type, tempFilePath) => {
  // 先显示本地预览
  if (type === 'front') {
    idCardFrontUrl.value = tempFilePath;
  } else {
    idCardBackUrl.value = tempFilePath;
  }
  
  // 这里可以添加图片压缩处理
  
  // 上传到服务器（实际项目中调用）
  // uploadToServer(type, tempFilePath);
};

/**
 * 重新上传
 * @param {string} type 类型：front-人像面，back-国徽面
 */
const reupload = (type) => {
  if (type === 'front') {
    idCardFrontUrl.value = '';
  } else {
    idCardBackUrl.value = '';
  }
  uni.chooseImage(type);
};

/**
 * 上传到服务器
 * @param {string} type 类型：front-人像面，back-国徽面
 * @param {string} tempFilePath 临时文件路径
 */
const uploadToServer = (type, tempFilePath) => {
  loading.value = true;
  
  // 实际项目中替换为你的上传接口
  const uploadUrl = 'https://your-server.com/upload/id-card';
  
  uni.uploadFile({
    url: uploadUrl,
    filePath: tempFilePath,
    name: 'file',
    formData: {
      type: type // 区分正反面
    },
    success: (uploadRes) => {
      loading.value = false;
      const data = JSON.parse(uploadRes.data);
      
      if (data.code === 0) {
        uni.showToast({
          title: type === 'front' ? '人像面上传成功' : '国徽面上传成功',
          icon: 'success'
        });
        // 可以在这里保存服务器返回的图片URL
      } else {
        uni.showToast({
          title: data.message || '上传失败',
          icon: 'none'
        });
        // 上传失败，清除预览
        if (type === 'front') {
          idCardFrontUrl.value = '';
        } else {
          idCardBackUrl.value = '';
        }
      }
    },
    fail: (err) => {
      loading.value = false;
      console.error('上传失败', err);
      uni.showToast({
        title: '上传失败，请重试',
        icon: 'none'
      });
      // 上传失败，清除预览
      if (type === 'front') {
        idCardFrontUrl.value = '';
      } else {
        idCardBackUrl.value = '';
      }
    }
  });
};
</script>

<style scoped>
	.card-container{
		background-color: #ffffff;
		margin-top: 30rpx;
		padding: 30rpx;
	}
	.list-font-style,.tip-title{
		width: 48%;
		font-family: PingFang-SC-Medium;
		font-size: 28rpx;
		color: #333333;
	}
	.list-tip{
		text-align: right;
		/* margin-left: auto; */
	}
	.list-icon{
		margin-top: 5rpx;
		margin-left: 30rpx;
		
	}
	.imgs{
		width: 12rpx;
		height: 24rpx;
	}
	.card-tip-container{
		margin-top: 24rpx;
		border-top:1rpx solid #DDDDDD;
		padding: 30rpx 0;
	}
	.tip-info{
		margin-top: 24rpx;
		font-family: PingFang-SC-Regular;
		font-size: 22rpx;
		color: #666666;
		line-height: 33rpx;
	}
	.photo-user-info{
		width: 350rpx;
		height: 230rpx;
		border-radius: 8rpx;
		border: 1px solid #999999;
		margin: auto;
	}
	.upload-area {
		width: 328rpx;
		height: 208rpx;
		background: rgba(51,85,255,0.1);
		border-radius: 8rpx;
		display: flex;
		justify-content: center;
		align-items: center;
		margin: 11rpx auto;
		position: relative;
		overflow: hidden;
	}
	
	.upload-placeholder {
	  width: 100%;
	  height: 100%;
	  border: 2rpx dashed #ddd;
	  border-radius: 12rpx;
	  display: flex;
	  flex-direction: column;
	  justify-content: center;
	  align-items: center;
	  transition: all 0.3s;
	}
	
	.upload-placeholder:active {
	  background-color: #f9f9f9;
	}
	
	.camera-icon {
		width: 94rpx;
		height: 94rpx;
		margin: 30rpx auto;
		margin-bottom: 24rpx;
	}
	
	.upload-text {
	  font-family: PingFang-SC-Regular;
	  font-size: 26rpx;
	  color: #333333;
	  margin-bottom: 32rpx;
	}
	
	.preview-img {
	  width: 100%;
	  height: 100%;
	  object-fit: cover;
	  border-radius: 12rpx;
	}
	
	.success-mark {
	  position: absolute;
	  top: 15rpx;
	  right: 15rpx;
	  width: 48rpx;
	  height: 48rpx;
	  border-radius: 50%;
	  background-color: rgba(255, 255, 255, 0.8);
	  display: flex;
	  justify-content: center;
	  align-items: center;
	}
	
	.reupload-btn {
	  margin-top: 15rpx;
	  background-color: transparent;
	  color: #007aff;
	  font-size: 26rpx;
	  padding: 0;
	  height: auto;
	  line-height: normal;
	}
	.submit-btn{
		padding: 60rpx 30rpx 30rpx 30rpx;
	}
	.submit-tip{
		padding: 0 30rpx;
		font-family: PingFang-SC-Regular;
		font-size: 24rpx;
		color: #666666;
	}
</style>