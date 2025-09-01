<template>
	<view class="container">
		<Header :headerInfo="headerObj" @headerEvent="switchPage"></Header>
		<view class="header-steps">
			<StepBar :currentStep="currentStep" @headerEvent="hadleStep"/>
		</view>
		<view class="details-container">
			<basicInfo v-if="currentStep == 1" @headerEvent="hadleStep"/>
			<materials v-else @headerEvent="hadleStep"/>
		</view>
	</view>
</template>

<script setup>
import { ref } from "vue"
import StepBar from './components/stepBar.vue';
import { onShow } from "@dcloudio/uni-app";
import basicInfo from './components/basicInfo.vue';
import materials from './components/materials.vue';


const timer = ref(null)
	
	// 当前步骤
	const currentStep = ref(1);
	
	const hadleStep = (val) => {
		currentStep.value = val + 1;
		if(val == 2){
			uni.showToast({
				title:"保存成功",
				icon: 'success',
				image: '../../static/images/success.png',
				duration: 2000,
				mask: false
			})
			timer.value = setTimeout(() => {
				clearTimeout(timer.value)
				switchPage();
			},2000)
		}
	}
	
	
	const headerObj = ref({
		name: '个人认证',
		url: "/pages/mine/index",
		isEmit: true
	});
	
	const switchPage = () => {
		uni.switchTab({
			url:'/pages/mine/index'
		})
	}
	
	
</script>

<style scoped>
	.container {
		padding-top: 80rpx;
		display: flex;
		flex-direction: column;
		height: calc(100vh - 80rpx);
		/* min-height: 100vh; */
		overflow: hidden;
	}
	.header-steps{
		margin-top: 80rpx;
	}
	.details-container{
		margin-top: 30rpx;
		background-color: #F5F5F5;
		height: calc(100vh - 230rpx); 
	}
	
</style>