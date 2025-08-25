import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useDashboardStore = defineStore(
	'DASHBOARD',
	() => {
		const checkedList = ref<any>([])
		const dashboardDataMap = ref<any>({})
		const currentProcess = ref({
			value: '',
			label: '',
			code: '',
			reportType: null
		})
		const currentStation = ref({
			value: '',
			label: '',
			code: '',
		})
		const currentDeviceType = ref({
			value: '',
			label: '',
			code: '',
		})

		function clearCheckedList(key) {
			dashboardDataMap.value[key] = dashboardDataMap.value[key].map((item : any) => ({ ...item, checked: false }))
			checkedList.value = []
		}

		/* 设置看板数据 */
		function setDashboardData(key : string, data : any) {
			dashboardDataMap.value[key] = data || []
			clearCheckedList(key)
		}

		/* 删除某条看板数据 */
		function deleteDashboardData(key : string, id : string) {
			dashboardDataMap.value[key] = dashboardDataMap.value[key].filter((item : any) => item.id !== id)
			clearCheckedList(key)
		}
		/* 删除某条看板数据 */
		function clearDashboardData(key : string, id : string) {
			dashboardDataMap.value = {}
		}


		/* 设置当前工序 */
		function setCurrentProcess(data : any) {
			currentProcess.value = data
		}

		/* 设置当前工位 */
		function setCurrentStation(data : any) {
			currentStation.value = data
		}

		/* 设置当前设备 */
		function setCurrentDevice(data : any) {
			currentDeviceType.value = data
		}

		return {
			checkedList,
			dashboardDataMap,
			setDashboardData,
			deleteDashboardData,
			clearDashboardData,
			currentProcess,
			setCurrentProcess,
			currentStation,
			setCurrentStation,
			currentDeviceType,
			setCurrentDevice
		}
	},
	{
		persist: true,
	},
)