<template>
	<view class="common-container">
		<Header :headerInfo="headerObj" @headerEvent="switchPage('/pages/home/index')"></Header>
		<view class="demand-con">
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
							+
						</view>
					</view>
				</view>
			</view>
			<view class="title-con">
				<view class="title-style">
					填写标题
				</view>
				<wd-textarea v-model="title" placeholder="添加描述" class="textarea"/>
			</view>
			<view class="label-con">
				<view class="label-list-con" v-for="(item,index) in labelList" :key="index">
					{{ item.label }}
				</view>
			</view>
			<view class="bg-#ffffff list-con-radius">
				<view class="list-con" v-for="(item,i) in groupList" :key="i" @click="jumpPage(item.type,item.page)">
					<view class="alone-list-con-text">
						{{ item.name }}
					</view>
					<view class="alone-list-con-icon">
						<wd-img src="../../static/images/righticon.png" mode="图片" class="list-right-icon"></wd-img> 
					</view>
				</view>
			</view>
		</view>	
		<view class="footer-btn">
			<SubmitBtn :btnInfo="{isdisabled:true,btnText:'提交审核'}" @click="onConfirm" />
		</view>
	</view>
</template>

<script setup>
import {ref} from 'vue'
const popupSigningType = ref('personal')
const headerObj = ref({
	name: '发起需求',
	url: "/pages/home/index",
	isEmit: true
})

const labelList = ref([
	{label:'标签'},
	{label:'标签标签'},
	{label:'标签标签'},
	{label:'标签标'},
	{label:'标签标签'},
	{label:'标签标'},
	{label:'标签标'},
	{label:'标签标'},
	{label:'标签标'},
	{label:'标签'},
	{label:'标签'},
	{label:'标签'},
])

const groupList = ref([
	{name: '选择类型', page: '/pages/mine/authentication',type:'url'},
	{name: '金额范围',  page: '/pages/mine/authentication',type:'popup'},
	{name: '可见范围',  page: '/pages/setting/editPhone',type:'url'},
	{name: '联系方式',  page: '/pages/setting/editPassword',type:'url'},
])

const onConfirm = () => {
	
}
// 身份证图片路径
const idCardFrontUrl = ref(''); // 人像面
const attachmentList = ref([])
const title = ref('')


function handleUploadChange({ fileList }) {
  console.log('fileList', fileList)
  attachmentList.value = fileList.map((item) => ({
    ...item,
    picName: item.name,
    picUrl: '',//`${getEnvBaseUrl()}/${JSON.parse(item.response).message}`,
  }))
  console.log('attachmentList', attachmentList)
}


const switchPage = (url) => {
	uni.switchTab({
		url:url
	})
}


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
	.demand-con{
		margin-top: 100rpx;
		padding: 0 30rpx;
	}
	.photo-user-info{
		width: 128rpx;
		height: 128rpx;
		border-radius: 8rpx;
	}
	.upload-area {
		width: 100%;
		height: 100%;
		background: rgba(51,85,255,0.1);
		border-radius: 8rpx;
		display: flex;
		justify-content: center;
		align-items: center;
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
		text-align: center;
		line-height: 94rpx;
		font-size: 60rpx;
		color: #BBBBBB;
		font-family: PingFang-SC-Regular;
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
	.title-style{
		margin-top: 30rpx;
		font-family: PingFang-SC-Regular;
		font-size: 28rpx;
		color: #333333;
		line-height: 36rpx;
		padding-bottom: 20rpx;
		border-bottom: 1rpx solid rgba(0, 0, 0, 0.1);
	}
	.textarea{
		padding: 30rpx 0;
		font-family: PingFang-SC-Regular;
		font-size: 24rpx;
		color: #666666;
		line-height: 36rpx;;
	}
	.label-con{
		overflow: scroll;
		display: flex;
		padding-bottom: 22rpx;
		border-bottom: 1rpx solid rgba(0, 0, 0, 0.1);
	}
	.label-con::-webkit-scrollbar{
		display: none; /* 隐藏滚动条 */
	}
	.label-list-con{
		flex: 1;
		white-space: nowrap;
		text-overflow: ellipsis;
		text-align: center;
		padding: 10rpx 15rpx;
		background: #F5F5F5;
		border-radius: 8rpx;
		margin-right: 16rpx;
		font-family: PingFang-SC-Regular;
		font-size: 22rpx;
		color: #333333;
	}
	.list-con-radius{
		background-color: #FFFFFF;
		margin-top: 30rpx;
	}
	.alone-list-con-img{
		margin-right: 20rpx;
		margin-top: 14rpx;
	}
	.list-left-img{
		width:42rpx;
		height:42rpx;
	}
	.alone-list-con-text{
		font-family: PingFang-SC-Regular;
		font-size: 28rpx;
		color: #333333;
	}
	.alone-list-con-icon{
		width: 12rpx;
		height:100%;
		margin-left: auto;
	}
	.list-right-icon{
		width: 12rpx;
		height: 24rpx;
	}
	.alone-list-con,.list-con{
		font-family: PingFang-SC-Regular;
		width: calc(100vw - 60rpx);
		height: 98rpx;
		line-height: 98rpx;
		display: flex;
		position: relative;
	}
	
	.list-con:after {
		content: '';
		display: block;
		width: calc(100vw - 60rpx); /* 设置边框长度 */
		height: 1px; /* 设置边框高度 */
		background-color: #DDDDDD; /* 设置边框颜色 */
		position: absolute;
		left: 0rpx;
		bottom: 0;
	}
	
	.alone-list-con{
		border-radius: 12rpx;
		margin-bottom: 24rpx;
		background-color: #FFFFFF;
	}
	.list-con-radius{
		border-radius: 12rpx;
		background-color: #FFFFFF;
	}
	.footer-btn{
		width: calc(100% - 60rpx);
		padding: 0 30rpx;
		position: fixed;
		bottom: 48rpx;
	}
</style>