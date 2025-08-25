import { ref } from 'vue';

/** useScan: 扫码 */
export default function useScan() {
	const scanResult = ref(''); // 扫码结果
	const error = ref(null); // 错误信息
 
	// 扫码方法
	const onScan = async (options?: any) => {
		return await wx.scanCode({
			...options,
			success(res) {
				scanResult.value = res.result; // 设置扫码结果
				error.value = null; // 清空错误信息
			},
			fail(err) {
				error.value = err; // 设置错误信息
				scanResult.value = ''; // 清空扫码结果
			}
		});
	};
 
	// 返回扫码结果、错误信息和扫码方法
	return {
		scanResult,
		error,
		onScan
	};
}
 