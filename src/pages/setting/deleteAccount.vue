<template>
	<view class="container">
		<Header :headerInfo="headerObj" @headerEvent="jumpPage('/pages/setting/index')"></Header>
		<view class="delete-con">
			<view class="delete-title">
				请知晓以下几点：
			</view>
			<view class="delete-tip">
				为了保障你的账户安全，请验证身份。验证成功后进行下一步 操作 <br />为了保障你的账户安全，请验证身份。验证成功后进行下一步 操作
			</view>
		</view>
		<!-- 协议同意选项 -->
		<view class="footer-con">
			<view class="agreement">
			  <wd-checkbox 
			    v-model="agree" 
			    shape="circle"
			    class="agreement-checkbox"
			  ></wd-checkbox>
			  <text class="agreement-text">我已阅读并同意</text>
			  <text class="agreement-link" @click="showAgreement">《账号注销协议》</text>
			</view>
			<view class="submit-btn">
				<SubmitBtn :btnInfo="{isdisabled:isdisabled,btnText:'注销'}" @click="showPopup = true" />
			</view>
		</view>
		<wd-popup v-model="showPopup" custom-style="width:80vw;height:300rpx;border-radius:24rpx;" @close="handleClose">
		  <view class="custom-txt">确认注销该账号吗</view>
		  <view class="flex">
		  	<view class="flex-btn" @click="jumpPage('/pages/login/index')">
		  		确认
		  	</view>
			<view class="flex-btn" @click="showPopup = false">
				再想想
			</view>
		  </view>
		</wd-popup>
	</view>
</template>

<script setup>
	import { ref,computed } from "vue"
	const showPopup = ref(false);
	const outLogin = () => {
		showPopup.value = true;
	}
	const headerObj = ref({
		name: '注销账号',
		url: "/pages/mine/index",
		isEmit: true
	});
	
	
	const agree = ref(false);
	
	// 账号注销协议
	const showAgreement = () => {
	  uni.showToast('账号注销协议待补充');
	};
	const jumpPage = (val) => {
		uni.navigateTo({
			url:val
		})
	}
	// 计算是否可以注销
	const isdisabled = computed(() => {
		console.log(agree.value)
	  return agree.value;
	});
</script>

<style scoped lang="scss">
	.container {
		padding-top: 80rpx;
		display: flex;
		flex-direction: column;
		height: calc(100vh - 80rpx);
		/* min-height: 100vh; */
		overflow: hidden;
	}
	.delete-con{
		margin-top: 80rpx;
		height: calc(100vh - 120rpx);
		padding: 0 30rpx;
	}
	.delete-title{
		font-family: PingFang-SC-Medium;
		font-size: 28rpx;
		color: #333333;
		line-height: 48rpx;
		margin-bottom: 40rpx;
	}
	.delete-tip{
		font-family: PingFang-SC-Regular;
		font-size: 25rpx;
		color: #666666;
		line-height: 36rpx;
	}
	
	.agreement {
	  display: flex;
	  align-items: center;
	  margin-top: 40rpx;
	  font-size: 26rpx;
	  flex-wrap: wrap;
	  
	  .agreement-checkbox {
	    margin-right: 0rpx;
	    
	    ::v-deep .wd-checkbox__icon {
	      width: 28rpx;
	      height: 28rpx;
	    }
	  }
	  
	  .agreement-text {
	    color: #86909c;
	    margin-right: 5rpx;
	  }
	  
	  .agreement-link {
	    color: #3355FF;
	    margin-right: 5rpx;
	  }
	  ::v-deep .wd-checkbox__shape{
		    width:30rpx !important;
			height:30rpx !important;
			color: #3355FF !important; //#c9d0ff;
		}
	}
	.footer-con{
		width: calc(100vw - 60rpx);
		padding: 0 30rpx;
		position: fixed;
		bottom: 50rpx;
	}
	.submit-btn{
		margin-top: 40rpx;
	}
	.custom-txt{
		font-family: PingFang-SC-Medium;
		font-size: 32rpx;
		text-align: center;
		width: 100%;
		height: 200rpx;
		line-height: 200rpx;
		border-bottom: 1px solid #DDDDDD;
		color: #333333;
	}
	.flex-btn{
		width: 50%;
		height: 99rpx;
		text-align: center;
		line-height: 99rpx;
		font-family: PingFang-SC-Regular;
		font-weight: 500;
		font-size: 32rpx;
		color: #666666;
	}
	.flex-btn:nth-child(1){
		color: #3355FF;
		border-right: 1px solid #DDDDDD;
	}
</style>