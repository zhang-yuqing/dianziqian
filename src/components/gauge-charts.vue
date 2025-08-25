<template>
	<view class="charts-box">
		<qiun-data-charts type="gauge" :opts="options" :chartData="chartData" :echartsApp="false" :canvas2d="true"
			:optsWatch="true" :="$attrs" />
	</view>
</template>

<script setup lang="ts">
	import {
		ref,
		reactive,
		onMounted
	} from 'vue'

	type Props = {
		opts ?: any
		data : number
	}
	const props = defineProps<Props>()

	const chartData = ref({})
	const options = reactive({
		color: ["#1890FF", "#91CB74", "#FAC858", "#EE6666", "#73C0DE", "#3CA272", "#FC8452", "#9A60B4", "#ea7ccc"],
		padding: [20, 0, 0, 0],
		title: {
			name: props.data,
			fontSize: 25,
			color: "#2fc25b",
			offsetY: 50
		},
		subtitle: {
			name: "实时温度",
			fontSize: 15,
			color: "#666666",
			offsetY: -50
		},
		extra: {
			gauge: {
				type: "default",
				width: 20,
				labelColor: "#666666",
				startAngle: 0.75,
				endAngle: 0.25,
				startNumber: 0,
				endNumber: 2000,
				labelFormat: "",
				splitLine: {
					fixRadius: 0,
					splitNumber: 10,
					width: 30,
					color: "#FFFFFF",
					childNumber: 5,
					childWidth: 12
				},
				pointer: {
					width: 24,
					color: "auto"
				}
			}
		},
		...props.opts,
	})

	const getServerData = () => {
		setTimeout(() => {
			const res = {
				categories: [{
					"value": 0.05,
					"color": "#1890ff"
				},
				{
					"value": 0.2,
					"color": "#2fc25b"
				},
				{
					"value": 0.4,
					"color": "#f38025"
				},
				{
					"value": 0.6,
					"color": "#fa4b08"
				},
				{
					"value": 0.8,
					"color": "#f90303"
				},
				{
					"value": 1,
					"color": "#c20000"
				}
				],
				series: [{
					name: "温度",
					data: Number(props.data) / 2000
				}]
			}
			chartData.value = JSON.parse(JSON.stringify(res))
		}, 500)
	}

	onMounted(() => {
		getServerData()
	})
</script>

<style scoped>
	.charts-box {
		width: 280px;
		height: 300px;
	}
</style>