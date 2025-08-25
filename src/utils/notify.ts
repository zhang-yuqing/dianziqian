import { httpGet } from "./http";

export async function getUnreadMessageCount() {
	const { data: getMessageCount, run } = useRequest<any>(() =>
		httpGet<any>('/sys/annountCement/getUnreadMessageCount', { pageSize: 9999 }),
	)
	await run()
	console.log('getMessageCount.value', getMessageCount.value);

	if (getMessageCount.value > 0) {
		uni.setTabBarBadge({
			index: 1,
			text: getMessageCount.value.count
		})
	}
}