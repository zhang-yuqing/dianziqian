<template>
	<wd-tabs custom-class="!w-100vw !bg-#f5f5f5" slidable="always" swipeable v-model="tab" :map-num="20" :="$attrs">
		<wd-tab :title="item.text" v-for="item in allTabList" :key="item.value" :name="item.value">
			<slot></slot>
		</wd-tab>
	</wd-tabs>
</template>

<script lang="ts" setup>
	const props = defineProps({
		isAll: {
			default: false,
		},
	})

	const tab = defineModel('tab', {
		type: String,
		default: 'all',
	})

	const tabList = defineModel('tabList', {
		type: Array,
		default: () => [],
	})

	const defaultTab = {
		text: '全部',
		value: 'all',
	}

	const allTabList = computed(() => {
		return props.isAll ? [defaultTab, ...tabList.value] : tabList.value
	})

	console.log('Dict', allTabList.value)
</script>

<style lang="scss" scoped>
	//
</style>