<template>
	<view class="">
		<wd-button
		  class="next-btn" 
		  :disabled="!btnInfo.isdisabled"
		>
		  {{ btnInfo.btnText }}
		</wd-button>
	</view>
</template>

<script setup>
	import { ref, computed } from 'vue';
	defineProps({
		btnInfo: {
			 type: Object,
			 default: () => ({})
		},
	})
	const btnText = ref('');
	const isdisabled = ref(false);
	
	const goToNextStep = () => {
		
	}
	
	const setInfo = (obj) => {
		btnText.value = obj.text;
		isdisabled.value = obj.value;
	}
	
	defineExpose({ goToNextStep, setInfo });
	
</script>

<style scoped lang="scss">
.next-btn { 
  // margin-top: 30rpx;
  width: 100%;
  height: 90rpx !important;
  line-height: 90rpx;
  font-size: 32rpx !important;
  background-color: #3355FF;
  color: #ffffff;
  border-radius: 10rpx !important;
  
  ::v-deep &.is-primary{
	  background-color: #3355FF !important;
  }
  ::v-deep &.is-disabled {
	background-color: #3355FF; //#c9d0ff;
	opacity: 0.5;
  }
}

</style>