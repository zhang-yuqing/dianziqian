<template>
	<view class="charts-box">
		<qiun-data-charts type="arcbar" :opts="opts" :chartData="chartData" />
	</view>
</template>

<script lang="ts" setup>
	type Props = {
		opts ?: any
		chartData : any
	}
	const props = defineProps<Props>()

	const options = computed(() => ({
		color: ["#1890FF", "#91CB74", "#FAC858", "#EE6666", "#73C0DE", "#3CA272", "#FC8452", "#9A60B4",
			"#ea7ccc"
		],
		padding: undefined,
		title: {
			name: "80%",
			fontSize: 35,
			color: "#2fc25b"
		},
		subtitle: {
			name: "正确率",
			fontSize: 25,
			color: "#666666"
		},
		extra: {
			arcbar: {
				type: "default",
				width: 12,
				backgroundColor: "#E9E9E9",
				startAngle: 0.75,
				endAngle: 0.25,
				gap: 2,
				linearType: "custom"
			}
		},
		...props.opts
	}))
</script>

<style scoped>
	/* 请根据实际需求修改父元素尺寸，组件自动识别宽高 */
	.charts-box {
		width: 100%;
		height: 300px;
	}
</style>