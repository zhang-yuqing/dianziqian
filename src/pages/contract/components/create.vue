<template>
  <view class="con">
    <!-- 合同文件区域 -->
    <view class="form-section">
      <view class="section-title">
        <text class="required">*</text>合同文件
      </view>
      
      <view class="add-file-btn" @click="chooseFile">
		<view class="file-btn">
			<text class="icon-plus">+</text>
			<text class="btn-text">添加合同文件</text>
		</view>
      </view>
      
      <view class="file-hint">支持拍照、相册、手机文件、微信导入</view>
      
      <!-- 已选择的文件列表 -->
      <view class="file-list" v-if="selectedFiles.length > 0">
        <view class="file-item" v-for="(file, index) in selectedFiles" :key="index">
          <view class="file-info">
            <text class="file-icon">📄</text>
            <text class="file-name">{{ file.name }}</text>
          </view>
          <view class="delete-btn" @click="removeFile(index)">×</view>
        </view>
      </view>
    </view>
    
    <!-- 签署方区域 -->
    <view class="form-section">
      <view class="section-title">
        <text class="required">*</text>签署方
      </view>
      
      <view class="signer-tabs">
        <view class="tab-item" :class="{ active: signingType === 'random' }" @click="signingType = 'random'">无序签署</view>
        <view class="tab-item" :class="{ active: signingType === 'ordered' }" @click="signingType = 'ordered'">有序签署</view>
      </view>
      
      <!-- 签署方列表 -->
      <view class="signer-list">
        <view class="signer-item" v-for="(signer, index) in signers" :key="index">
          <view class="signer-info">
            <view class="avatar">
              <view class="avatar-icon">
				 <wd-img src="../../static/images/profile.png" mode="图片" class="imgs"></wd-img> 
			  </view>
            </view>
            <view class="signer-details">
              <view class="signer-name">{{ signer.name }}</view>
              <view class="signer-contact">{{ signer.phone }} / {{ signer.email }}</view>
            </view>
          </view>
          <view class="delete-btn" @click="removeSigner(index)">×</view><!-- v-if="signers.length > 1"-->
        </view>
        
        <!-- 添加签署方按钮 -->
		<view class="signer-item" @click="addSigner">
		  <view class="signer-info">
		    <view class="avatar">
		      <view class="avatar-icon">
				 <wd-img src="../../static/images/profile.png" mode="图片" class="imgs"></wd-img> 
			  </view>
		    </view>
		    <view class="signer-details">
		      <view class="signer-btn">
		      	<text class="icon-plus">+</text>
		      	<text class="btn-text">添加签署方</text>
		      </view>
		    </view>
		  </view>
		</view>
        <!-- <button class="add-signer-btn" @click="addSigner">
          <text class="icon-plus">+</text>
          <text class="btn-text">添加签署方</text>
        </button> -->
      </view>
    </view>
    
    <!-- 合同名称区域 -->
    <view class="form-section">
      <view class="section-title">
        <text class="required">*</text>合同名称
      </view>
      
      <input 
        class="contract-input" 
        v-model="contractName" 
        placeholder="请输入合同名称"
        placeholder-class="placeholder-style"
      />
    </view>
    
    <!-- 更多设置内容 (默认隐藏) -->
    <view class="more-settings-content" v-if="showMoreSettings">
      <view class="setting-item">
        <text class="setting-label">签署截止日期</text>
        <picker mode="date" :value="expireDate" @change="onDateChange">
          <view class="picker-view">{{ expireDate || '选择截止日期' }}</view>
        </picker>
      </view>
      
      <view class="setting-item">
        <text class="setting-label">合同备注</text>
        <!-- <switch 
          v-model="reminderEnabled" 
          color="#409EFF"
        /> -->
      </view>
      
      <view class="setting-item">
        <text class="setting-label">附件</text>
        <!-- <switch 
          v-model="allowReject" 
          color="#409EFF"
        /> -->
      </view>
	  <view class="setting-item">
	    <text class="setting-label">抄送人</text>
	    <!-- <switch 
	      v-model="allowReject" 
	      color="#409EFF"
	    /> -->
	  </view>
    </view>
    <!-- 更多设置 -->
    <view class="more-settings" @click="toggleMoreSettings">
      <text>{{ showMoreSettings ? '收起' : '更多合同设置' }}
		<wd-img v-if="!showMoreSettings" src="../../static/images/triangle1.png" mode="图片" class="triangle-imgs"></wd-img>
		<wd-img v-else src="../../static/images/triangle2.png" mode="图片" class="triangle-imgs"></wd-img> 
	  </text>
      <!-- <text class="arrow-icon">{{ showMoreSettings ? '↑' : '↓' }}</text> -->
    </view>
	
    <wd-popup v-model="showPopup" position="bottom" custom-style="height: 70vh;background:#F5F5F5;border-top-right-radius: 18rpx;	border-top-left-radius: 18rpx;">
		<view class="flex flex-col h-full p-relative">
			<view class="flex popup-style justify-center items-center h-70px relative">
				<wd-text text="添加签署方" size="16px" bold />

				<wd-button class="!absolute left-10px" type="icon" icon="close" size="small"
					@click="showPopup = false" />
			</view>
			<view class="more-settings-content mt-20rpx">
			  <view class="setting-item p-relative">
				<view class="section-title section-popup-title setting-label">
				  <text class="required">*</text>签署方类型
				</view>
				<view class="signer-tabs  signer-tabs-list">
				  <view class="tab-item" :class="{ active: popupSigningType === 'personal' }" @click="popupSigningType = 'personal'">个人</view>
				  <view class="tab-item" :class="{ active: popupSigningType === 'enterprise' }" @click="popupSigningType = 'enterprise'">企业</view>
				</view>
			  </view>
			  
			  <view class="setting-item">
				<view class="section-title section-popup-title setting-label">
				  <text class="required">*</text>姓名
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
				  <text class="required">*</text>手机
				</view>
				<input
				  class="contract-input contract-popup-input" 
				  v-model="contractName" 
				  placeholder="请输入"
				  placeholder-class="placeholder-style"
				/>
			  </view>
			</view>
			<view class="more-settings-content mt-20rpx">
			  <view class="setting-item">
				<view class="section-title section-popup-title setting-label">
				  <text class="required">*</text>签署方式
				</view>
				<view class="">
					手绘签名
					<wd-img src="../../static/images/righticon.png" mode="图片" class="right-imgs"></wd-img> 
				</view>
			  </view>
			  
			  <view class="setting-item">
				<view class="section-title section-popup-title setting-label">
				  意愿认证方式
				</view>
				<view class="">
					人脸/短信/密码/邮箱
				</view>
			  </view>
			</view>
			<view class="w-100% px-15px pt-24px pb-24px box-border popup-btn">
				<btnComponent :btnInfo="{isdisabled:true,btnText:'确定'}" @click="onConfirm"></btnComponent>
			</view>
		</view>
	</wd-popup>
    
    <!-- 提交按钮 -->
    <!-- <button class="submit-btn" @click="submitContract">
      发起签署
    </button> -->
	
	<view class="px-30x">
		<view class="bottom-con">
			<view class="left-con">
				<view class="draft-btn">
					<wd-img class="images" src="../../static/images/draft.png" mode=""></wd-img>
				</view>
				保存草稿
			</view>
			<view class="code-btn">
				<btnComponent :btnInfo="{isdisabled:true,btnText:' 发起签署'}" @click="onConfirm"></btnComponent>
			</view>
		</view>
	</view>
  </view>
</template>

<script setup>
import { ref } from 'vue';
import btnComponent from '../../common/button.vue'
// import { showToast, chooseImage, navigateTo } from '@dcloudio/uni-app';
const showPopup = ref(false);
// 合同文件相关
const selectedFiles = ref([]);

// 选择文件
const chooseFile = async () => {
  try {
    const res = await uni.chooseImage({
      count: 1, // 每次选择1个文件
      sizeType: ['original', 'compressed'],
      sourceType: ['album', 'camera']
    });
    
    // 模拟文件信息，实际应用中可能需要上传到服务器
    const file = {
      path: res.tempFilePaths[0],
      name: `contract_${Date.now()}.jpg`
    };
    
    selectedFiles.value.push(file);
  } catch (err) {
    console.error('选择文件失败:', err);
  }
};

// 移除文件
const removeFile = (index) => {
  selectedFiles.value.splice(index, 1);
};

// 签署方相关
const signingType = ref('random'); // 'random' 无序签署, 'ordered' 有序签署
const signers = ref([
  {
    name: '姓名',
    phone: '15874698745',
    email: '101375846@163.com',
  }
]);

//签署类型
const popupSigningType = ref('personal')
// 添加签署方
const addSigner = () => {
	showPopup.value = true;
  // signers.value.push({
  //   name: '新签署方',
  //   phone: '',
  //   email: ''
  // });
  
  // 可以在这里跳转到签署方详情页，或者直接弹出编辑框
  // navigateTo({ url: '/pages/signer/edit' });
};

// 移除签署方
const removeSigner = (index) => {
  // if (signers.value.length <= 1) {
  //   uni.showToast({
  //     title: '至少保留一个签署方',
  //     icon: 'none'
  //   });
  //   return;
  // }
  signers.value.splice(index, 1);
};

// 合同信息
const contractName = ref('');

// 更多设置
const showMoreSettings = ref(false);
const expireDate = ref('');
const reminderEnabled = ref(true);
const allowReject = ref(true);

// 切换更多设置显示状态
const toggleMoreSettings = () => {
  showMoreSettings.value = !showMoreSettings.value;
};

// 日期选择变化
const onDateChange = (e) => {
  expireDate.value = e.detail.value;
};

// 提交合同
const submitContract = () => {
  // 简单验证
  if (selectedFiles.value.length === 0) {
    uni.showToast({
      title: '请添加合同文件',
      icon: 'none'
    });
    return;
  }
  
  if (!contractName.value.trim()) {
    uni.showToast({
      title: '请输入合同名称',
      icon: 'none'
    });
    return;
  }
  
  // 这里可以添加更多验证逻辑
  
  // 提交数据到服务器
  console.log('提交合同数据:', {
    files: selectedFiles.value,
    signers: signers.value,
    contractName: contractName.value,
    signingType: signingType.value,
    expireDate: expireDate.value,
    reminderEnabled: reminderEnabled.value,
    allowReject: allowReject.value
  });
  
  uni.showToast({
    title: '合同发起成功',
    icon: 'success'
  });
  
  // 跳转到合同列表或详情页
  setTimeout(() => {
    uni.navigateTo({ url: '/pages/contract/list' });
  }, 1500);
};
</script>

<style scoped>
.con {
  padding: 16px 0;
  background-color: #f5f5f5;
  min-height: 74vh;
  margin-bottom: 200rpx;
}

.page-title {
  font-size: 20px;
  font-weight: bold;
  color: #333;
  margin-bottom: 24px;
  text-align: center;
}

.form-section {
  background-color: #fff;
  padding: 30rpx;
  margin-bottom: 16px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
  position:relative;
}

.section-title {
  font-family: PingFang-SC-Regular;
  font-size: 28rpx;
  color: #333;
  margin-bottom: 16px;
  display: flex;
  align-items: center;
}

.section-popup-title{
	margin-bottom: 0;
}

.required {
  color: #ff4d4f;
  margin-right: 4px;
}

.add-file-btn {
  width: 100%;
  height: 120rpx;
  /* background-color: #f5f7fa;
  border: 1px dashed #c9cdD4; */
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  color: #409EFF;
  font-size: 16px;
  padding: 0;
}

.icon-plus {
  font-size: 24rpx;
  margin-bottom: 8px;
  margin-right: 10rpx;
}

.file-hint {
  font-size: 12px;
  color: #8c8c8c;
  text-align: center;
  margin-top: 8px;
}

.file-list {
  margin-top: 16px;
}

.file-item {
  display: flex;
  align-items: center;
  padding: 12px;
  border: 1px solid #e5e6eb;
  border-radius: 6px;
  margin-bottom: 8px;
  justify-content: space-between;
}

.file-info {
  display: flex;
  align-items: center;
}

.file-icon {
  margin-right: 8px;
  font-size: 18px;
}

.file-name {
  color: #333;
  font-size: 14px;
  max-width: 240px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.signer-tabs {
  display: flex;
  /* border: 1px solid #e5e6eb; */
  border-radius: 50rpx;
  margin-bottom: 16px;
  overflow: hidden;
  width: 224rpx;
  position:absolute;
  right: 30rpx;
  top: 30rpx;
  background: #F5F5F5;
}
.signer-tabs-list {
  top: 25rpx;
  right: 0;
}

.tab-item {
  flex: 1;
  text-align: center;
  /* padding: 10px 0; */
  font-size: 22rpx;
  font-family: PingFang-SC-Regular;
  color: #666666;
}

.tab-item.active {
  background-color: #fff;
  color: #333333 !important;
  border-radius: 50rpx;
}

.signer-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.signer-item {
  display: flex;
  align-items: center;
  padding: 10rpx 30rpx;
  border: 1px solid #e5e6eb;
  background-color: #F5F5F5;
  border-radius: 6px;
  justify-content: space-between;
}

.signer-info {
  display: flex;
  align-items: center;
  width: 100%;
}

.avatar {
  width: 42rpx;
  height: 42rpx;
  background-color: #f0f2f5;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-right: 12px;
}

.avatar-icon {
	width: 100%;
	height: 100%;
  .imgs{
	  width: 100%;
	  height: 100%;
  }
}

.signer-details {
  display: flex;
  flex-direction: column;
  width: 80%;
}
.signer-item:last-child{
	padding: 22rpx 30rpx;
	color:#3355FF;
}
.signer-name {
  font-family: PingFang-SC-Medium;
  font-size: 28rpx;
  color: #333;
}

.signer-contact {
  font-size:24rpx;
  color: #666666;
  line-height:35rpx;
}

.signer-btn {
  text-align:center;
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
.placeholder-style {
  color: #c9cdD4;
  
}

.more-settings {
  background-color: #fff;
  /* border-radius: 8px; */
  padding: 16px;
  margin-bottom: 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 26rpx;
  font-family: PingFang-SC-Regular;
  text-align: center;
  color: #666;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
  text{
	display: block;
	text-align:center;
	margin:auto;
  }
}

.arrow-icon {
  font-size: 16px;
}

.more-settings-content {
  background-color: #fff;
  /* border-radius: 8px; */
  padding: 0 30rpx;
  /* margin-bottom: 16px; */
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
  background-color: #409EFF;
  color: #fff;
  border-radius: 6px;
  font-size: 16px;
  font-weight: 500;
  margin-top: 24px;
}

.delete-btn {
  width: 28px;
  height: 28px;
  /* border-radius: 50%; */
  /* background-color: #f5f5f5; */
  color: #8c8c8c;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 0;
  font-size: 36rpx;
}

.file-btn{
	font-size:24rpx;
	background: #3355FF;
	border-radius: 12rpx;
	font-family: PingFang-SC-Regular;
	padding: 10rpx 20rpx;
	color: #fff;
}
.triangle-imgs{
	width: 13rpx;
	height: 10rpx;
}
.popup-style{
	font-family: PingFang-SC-Medium;
	font-size: 30rpx;
	color: #333333;
	background: #fff;
}
.right-imgs{
	width: 12rpx;
	height: 24rpx;
}
.popup-btn{
	position: absolute;
	bottom: 0;
}
.px-30x{
	width: 100%;
	paddin: 0 0rpx;
	position: fixed;
	bottom: 0;
}
.left-con{
	width: 20%;
	text-align: center;
}
.bottom-con{
	background-color: #fff;
	display: flex;
	padding: 20rpx;
}
.draft-btn{
	width: 35rpx;
	height: 36rpx;
	text-align: center;
	margin: auto;
	/* margin-top: 60rpx; */
	margin-bottom: 10rpx;
}
.images{
	width: 100%;
	height: 100%;
}
.code-btn{
	width: 80%;
}
/* 适配不同屏幕 */
/* @media (min-width: 768px) {
  .container {
    max-width: 600px;
    margin: 0 auto;
    padding: 24px;
  }
} */
</style>
