<template>
	<view>
		<canvas canvas-id="mTBcsSsFTRgFECNMJJLyDcqGyTsnICiU" id="mTBcsSsFTRgFECNMJJLyDcqGyTsnICiU" class="charts"
			@touchend="onTap" />
	</view>
</template>

<script lang="ts" setup>
	import uCharts from '@qiun/ucharts/u-charts.js'

	var uChartsInstance = {};

	const cWidth = ref(700)
	const cHeight = ref(300)

	const that = this

	function getServerData() {
		//模拟从服务器获取数据时的延时
		setTimeout(() => {
			//模拟服务器返回数据，如果数据格式和标准格式不同，需自行按下面的格式拼接
			let res = {
				series: [
					{
						data: [{ "name": "一班", "value": 50, "labelShow": false }, { "name": "二班", "value": 30, "labelShow": false }, { "name": "三班", "value": 20, "labelShow": false }, { "name": "四班", "value": 18 }, { "name": "五班", "value": 8, "labelShow": false }]
					}
				]
			};
			drawCharts('mTBcsSsFTRgFECNMJJLyDcqGyTsnICiU', res);
		}, 500);
	}

	function drawCharts(id, data) {
		const ctx = uni.createCanvasContext(id, that);
		uChartsInstance[id] = new uCharts({
			type: "ring",
			context: ctx,
			width: cWidth.value,
			height: cHeight.value,
			series: data.series,
			animation: true,
			rotate: false,
			rotateLock: false,
			background: "#FFFFFF",
			color: ["#1890FF", "#91CB74", "#FAC858", "#EE6666", "#73C0DE", "#3CA272", "#FC8452", "#9A60B4", "#ea7ccc"],
			padding: [5, 5, 5, 5],
			dataLabel: true,
			enableScroll: false,
			legend: {
				show: true,
				position: "right",
				lineHeight: 25
			},
			title: {
				name: "收益率",
				fontSize: 15,
				color: "#666666"
			},
			subtitle: {
				name: "70%",
				fontSize: 25,
				color: "#7cb5ec"
			},
			extra: {
				ring: {
					ringWidth: 60,
					activeOpacity: 0.5,
					activeRadius: 10,
					offsetAngle: 0,
					labelWidth: 15,
					border: true,
					borderWidth: 3,
					borderColor: "#FFFFFF"
				}
			}
		});
	}

	function onTap(e) {
		uChartsInstance[e.target.id].touchLegend(e);
		uChartsInstance[e.target.id].showToolTip(e);
	}

	onMounted(() => {
		cWidth.value = uni.upx2px(700);
		cHeight.value = uni.upx2px(300);
		getServerData()
	})
</script>

<style>
	.charts {
		width: 350px;
		height: 200px;
	}
</style>