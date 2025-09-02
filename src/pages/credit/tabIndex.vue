<template>
	<view class="common-container">
		<Header :headerInfo="headerObj" @headerEvent="switchPage('/pages/mine/index')"></Header>
		
	</view>
</template>

<script setup>
import {ref} from 'vue'
const popupSigningType = ref('personal')
const headerObj = ref({
	name: '信用',
	url: "/pages/mine/index",
	isEmit: true
})
const switchPage = (url) => {
	uni.switchTab({
		url:url
	})
}
</script>

<style>
</style>