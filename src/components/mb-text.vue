<script lang="ts" setup>
	interface Props {
		text : string | number | null | undefined
		prefix ?: string | number | null | undefined
		noText ?: string
	}
	defineProps<Props>()
</script>

<template>
	<wd-text v-if="text !== null && text !== undefined" :text="text" :prefix="prefix" :="$attrs" />
	<view v-else class="text-color-4 inline-block">{{ prefix }}{{ noText || '暂无' }}</view>
</template>

<style scoped></style>