<route lang="json5" type="page">
	{
	style: {
	navigationBarTitleText: '通知消息',
	},
	}
</route>

<template>
	<PageContainer class="home flex flex-col" min-height="100vh" :padding="false" :statusBar="true" :tabbar="false">
		<template #header>
			<wd-input class="px-24rpx pa-12rpx" v-model="searchValue" clearable placeholder="搜索消息..."
				@input="debouncedFn" @clear="debouncedFn">
			</wd-input>
		</template>

		<z-paging ref="paging" v-model="dataList" safe-area-inset-bottom back-to-top-bottom="80rpx"
			:auto-show-back-to-top="true" show-refresher-when-reload :auto="true" :concat="true" :fixed="false"
			height="calc(100vh - 100.25px)" :loading-more-title-custom-style="{
        'font-size': '26rpx',
      }" @query="queryList">
			<template #top>
				<wd-gap height="12"></wd-gap>
			</template>
			<wd-card class="!mx-24rpx !pb-24rpx" v-for="(item, index) in dataList" :key="index">
				<template #title>
					<view class="flex justify-between items-center">
						<wd-badge is-dot :right="-4" :hidden="!!item.readFlag">
							<wd-text :text="item.titile" size="28rpx" />
						</wd-badge>
						<wd-text :text="item.sendTime" size="12px" color="#999999" />
					</view>
				</template>

				<view class="flex flex-col gap-10rpx font-size-24rpx">
					<view class="flex flex-col gap-10rpx">
						<mb-text prefix="消息类型：" :text="messageType(item.msgCategory)" />
						<mb-text prefix="发布人：" :text="item.sender" />
						<mb-text prefix="消息内容：" :text="item.msgContent" />
						<!-- <mb-text prefix="优先级：" :text="priority(item.priority)" /> -->
					</view>

					<view class="flex justify-end">
						<wd-button v-if="!item.readFlag" class="mt-20rpx" type="text" size="small" :round="false"
							@click="onRead(item.anntId)">标记已读</wd-button>

						<wd-text v-else text="已读" color="#999999"></wd-text>
					</view>
				</view>
			</wd-card>
		</z-paging>
	</PageContainer>
</template>

<script lang="ts" setup>
	import { useAuthStore } from '@/store'
	import { httpGet } from '@/utils/http'
	import { useDebounceFn } from '@vueuse/core'
	import { computed, ref } from 'vue'
	import { onShow } from '@dcloudio/uni-app'
	// import { fetchNotificationReadByAnntId } from '@/service/index'
	import MbText from '@/components/mb-text.vue'
	import { useMessage } from 'wot-design-uni'
	import { getUnreadMessageCount } from '@/utils/notify'
	// import { relativeTime } from 'dayjs/plugin/relativeTime'
	// import dayjs from 'dayjs'

	// dayjs.extend(relativeTime)

	const message = useMessage()
	const { dicts } = useAuthStore()

	const current = ref('0')
	const segmentedList = ref([
		{
			label: '待处理',
			value: '0',
		},
		{
			label: '已处理',
			value: '1',
		},
	])

	// ZPaging
	const paging = ref(null)

	// 首页列表数据
	const dataList = ref([])

	// 搜索框内容
	const searchValue = ref('')

	const storageStatus = (value : string) => dicts.storage_status?.find((item : any) => item.value === value)?.label

	const messageType = (value : string) => dicts.msg_category?.find((item : any) => item.value === value)?.label

	const priority = (value : string) => dicts.priority?.find((item : any) => item.value === value)?.label

	/** 监听 Tabs 切换 */
	async function handleTabsChange({ name }) {
		paging.value.reload()
	}

	/**
	 * @method 请求分页数据
	 */
	function queryList(pageNo, pageSize) {
		console.log(pageNo, pageSize)
		const { data: orderData, run: getDefectiveList } = useRequest<any>(() =>
			httpGet<any>('/sys/sysAnnouncementSend/getMyAnnouncementSend', {
				pageNo,
				pageSize,
				titile: searchValue.value
			}),
		)

		getDefectiveList()
			.then(() => {
				paging.value?.complete(orderData.value.records)
			})
			.catch((err) => {
				console.log('其他入库列表加载错误', err)
				paging.value?.complete(false)
			})
	}

	// 搜索防抖
	const debouncedFn = useDebounceFn(() => paging.value.reload(), 300)

	/**
	 * @method 调用相机扫码
	 */
	function onScan() {
		uni.scanCode({
			success: (res) => {
				console.log(res.result)
				searchValue.value = res.result
				paging.value?.reload()
			},
		})
	}

	/**
	 * @method 前往处理单详情
	 */
	function onToDetails({ id, type } : { id ?: string, type : string }) {
		uni.navigateTo({
			url: `/pages/other-in/details/index?id=${id}&type=${type}`,
		})
	}

	async function onRead(anntId : string) {
		// message.confirm({
		// 	title: '确认已读？'
		// }).then(async () => {
		// 	await fetchNotificationReadByAnntId(anntId)
		// 	await getUnreadMessageCount()
		// 	paging.value?.reload()
		// })
	}

	onShow(() => {
		paging.value?.reload()
		// uni.hideTabBarRedDot({
		// 	index: 1
		// })
	})
</script>

<style lang="scss" scoped>
	:deep(.custom-button) {
		box-sizing: border-box;
		width: 32px !important;
		min-width: auto !important;
		height: 32px !important;
		margin: 8rpx;
		border-radius: 16px !important;
	}
</style>