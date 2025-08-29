<template>
<view class="header-top">
	<view class="header-back-icon" @click="backPage(headerInfo.isEmit,headerInfo.url)"></view>
	<view class="header-page-name">
		{{ headerInfo.name }}
	</view>
</view>
</template>

<script setup>
	import { ref, computed } from 'vue';
	const emit = defineEmits(['headerEvent']);  
	defineProps({
		headerInfo: {
			 type: Object,
			 default: () => ({})
		},
	})
	const backPage = (isEmit,url) => {
		if(isEmit){
			emit("headerEvent")
			return;
		}
		uni.navigateTo({
			url:url,//"/pages/contractType/signatureFile"
		})
	}
</script>

<style>
</style>