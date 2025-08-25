<template>
	<view><l-echart ref="chartRef"></l-echart></view>
</template>

<script lang="ts" setup>
	import * as echarts from 'echarts';
	import type { EChartsOption } from 'echarts';
	import { watch, onMounted, ref, nextTick, onBeforeUnmount } from 'vue';

	type Props = {
		width : number
		planQuantity : number
	};
	const props = defineProps<Props>()

	const data = defineModel('data', {
		default: () => []
	})

	const chartRef = ref(null)
	const option = {
		tooltip: {
			trigger: 'item'
		},
		legend: {
			show: true,
			orient: 'vertical',
			align: 'auto',
			top: 'center',
			left: 'right',
			textStyle: {
				fontSize: '12px'
			},
			formatter: function (name) {
				return `${name}: ${data.value.find(item => item.name === name).value}`
			}
		},
		series: [
			{
				name: 'Access From',
				type: 'pie',
				radius: ['50', '80'],
				avoidLabelOverlap: false,
				padAngle: 5,
				center: ['30%', '50%'],
				left: '0%',
				showEmptyCircle: true,
				label: {
					show: true,
					position: 'center',
					formatter: `{total|总计划量}\n\r{num|${props.planQuantity}}`,
					align: 'center',
					verticalAlign: 'middle',
					rich: {
						total: {
							fontSize: 16,
							fontFamily: '微软雅黑',
							color: '#454c5c',
						},
						num: {
							fontSize: 32,
							fontFamily: '微软雅黑',
							color: '#454c5c',
							lineHeight: 40,
						}
					}
				},
				itemStyle: {
					borderRadius: 3
				},
				data: data.value
			}

		]
	};
	onMounted(() => {
		// 组件能被调用必须是组件的节点已经被渲染到页面上
		setTimeout(async () => {
			if (!chartRef.value) return
			const myChart = await chartRef.value.init(echarts)
			myChart.setOption(option)
		}, 300)
	})
</script>

<style>
</style>