// useBluetoothPrinter.js
import { ref } from 'vue'

export function useBluetoothPrinter() {
	const device = ref(null)
	const isPrinting = ref(false)

	const printSomething = async (sb) => {
		try {
			const main = plus.android.runtimeMainActivity()
			const BluetoothAdapter = plus.android.importClass("android.bluetooth.BluetoothAdapter")
			const UUID = plus.android.importClass("java.util.UUID")

			// 确保设备地址存在
			if (!device.value.address) {
				throw new Error('未选择蓝牙设备')
			}

			// 初始化蓝牙适配器
			const uuid = UUID.fromString("00001101-0000-1000-8000-00805F9B34FB")
			const BAdapter = BluetoothAdapter.getDefaultAdapter()
			const remoteDevice = BAdapter.getRemoteDevice(device.value.address)

			plus.android.importClass(remoteDevice)
			const bluetoothSocket = remoteDevice.createInsecureRfcommSocketToServiceRecord(uuid)
			plus.android.importClass(bluetoothSocket)

			try {
				if (!bluetoothSocket.isConnected()) {
					// 连接设备（建议添加超时处理）
					await new Promise((resolve, reject) => {
						bluetoothSocket.connect()
						setTimeout(() => {
							bluetoothSocket.isConnected() ? resolve() : reject('连接超时')
						}, 5000) // 5秒超时
					})
				}

				if (bluetoothSocket.isConnected()) {
					console.log('设备已连接，开始发送打印文件')
					const outputStream = bluetoothSocket.getOutputStream()
					plus.android.importClass(outputStream)

					// 执行打印回调
					if (typeof sb === 'function') {
						await sb(outputStream)
					}

					// 关闭连接
					bluetoothSocket.close()
					console.log('设备已关闭')
				}
			} catch (error) {
				console.error('通信错误:', error)
				uni.showToast({ title: `打印失败: ${error}`, icon: 'none' })
				bluetoothSocket.close()
			}
		} catch (error) {
			console.error('打印初始化失败:', error)
			uni.showToast({ title: error.message || '打印错误', icon: 'none' })
		}
	}

	return {
		device,
		isPrinting,
		printSomething
	}
}