<template>
	<view class="charts-box">
		<qiun-data-charts ref="ringChart" type="ring" :echartsApp="false" :canvas2d="true" :optsWatch="true"
			:opts="options" :chartData="chartData" :localdata="localdata" :="$attrs" />
	</view>
</template>

<script lang="ts" setup>
	type Props = {
		opts ?: any
		chartData ?: any
		localdata ?: any
		total ?: number
	}
	const props = defineProps<Props>()

	const ringChart = ref()

	const options = computed(() => ({
		rotate: false,
		rotateLock: false,
		animation: true,
		padding: [0, 0, 0, 0],
		dataLabel: false,
		enableScroll: false,
		enableMarkLine: false,
		legend: {
			show: true,
			position: 'right',
			fontSize: 15,
			lineHeight: 25,
		},
		title: {
			name: '总计划量',
			fontSize: 16,
			color: '#666666',
		},
		subtitle: {
			name: props.total
		},
		extra: {
			ring: {
				ringWidth: 35,
				activeOpacity: 0.5,
				activeRadius: 10,
				offsetAngle: -90,
				labelWidth: 15,
				border: true,
				borderWidth: 3,
				borderColor: '#ffffff',
				centerColor: '#ffffff',
				itemStyle: { color: '#cccccc' }
			},
		},
		...props.opts,
	}))


	watch(
		() => options.value,
		(val) => {
			nextTick(() => {
				console.log('Change', ringChart.value)
				console.log('props.total', props.total);
			})
		},
		{ deep: true, immediate: true }
	)
</script>

<style>
	.charts-box {
		box-sizing: border-box;
		width: 100%;
		height: 200px;
	}
</style>