<route lang="json5">
	{
	style: {
	navigationBarTitleText: '我的',
	},
	}
</route>

<template>
	<view class="flex flex-col overflow-hidden h-100vh bg-#f9f9f9" :style="{ marginTop: safeAreaInsets?.top + 'px' }">
		<header class="flex flex-col mb-30rpx bg-#ffffff" style="box-shadow: rgba(0, 0, 0, 0.04) 0px 3px 5px">
			<view class="flex items-center pt-3 px-3 pb-3">
				<wd-img :width="60" :height="60" round src="/static/images/avatar.png" />
				<view class="flex flex-col ml-30rpx">
					<view class="flex items-center mb-14rpx gap-20rpx">
						<text class="font-size-32rpx text-#333">{{ userStore.userInfo.realname }}</text>
						<!-- <text class="font-size-24rpx text-#999">No. {{ userStore.userInfo.workNo }}</text> -->
					</view>
					<view class="flex items-center gap-0">
						<view class="font-size-28rpx text-#666">工号：</view>
						<!-- <view class="w-3rpx bg-#666 h-25rpx ml-16rpx mr-16rpx"></view> -->
						<view class="font-size-28rpx text-#666">No. {{ userStore.userInfo.workNo }}</view>
					</view>
				</view>
			</view>

			<!--      <wd-grid :column="3">
        <wd-grid-item use-slot custom-class="items-center">
          <text class="font-size-32rpx mb-10rpx ellipsis">59</text>
          <text class="text-#999">今日报工</text>
        </wd-grid-item>
        <wd-grid-item use-slot custom-class="items-center">
          <text class="font-size-32rpx mb-10rpx ellipsis">2000</text>
          <text class="text-#999">本月报工</text>
        </wd-grid-item>
        <wd-grid-item use-slot custom-class="items-center">
          <text class="font-size-32rpx mb-10rpx max-w-80px ellipsis">30324</text>
          <text class="text-#999">本年报工</text>
        </wd-grid-item>
      </wd-grid> -->
		</header>

		<main class="flex-grow-1 relative">
			<wd-cell-group style="box-shadow: rgba(0, 0, 0, 0.04) 0px 3px 5px">
				<wd-cell clickable title="设置">
					<wd-icon name="arrow-right" size="28rpx" color="#ccc" />
				</wd-cell>
				<wd-cell clickable title="打卡记录" is-link to="/pages/check-in/index"> </wd-cell>
				<wd-cell clickable title="个人中心">
					<wd-icon name="arrow-right" size="28rpx" color="#ccc" />
				</wd-cell>
			</wd-cell-group>

			<wd-button custom-class="!h-78rpx !rounded-lg w-90% absolute left-50% top-40rpx translate-x--1/2"
				type="error" :round="false" @click="handleLogout">
				退出登录
			</wd-button>
		</main>
	</view>
</template>

<script lang="ts" setup>
	import { useAuthStore } from '@/store/auth'
	import { useUserStore } from '@/store/user'
	import { useDashboardStore } from '@/store'
	import { useMessage } from 'wot-design-uni'

	const message = useMessage()
	const userStore = useUserStore()
	const authStore = useAuthStore()
	const dashboardStore = useDashboardStore()

	// 获取屏幕边界到安全区域距离
	const { safeAreaInsets } = uni.getSystemInfoSync()

	function handleLogout() {
		message
			.confirm({
				msg: '确定要退出登录嘛？',
			})
			.then(() => {
				// dashboardStore.clearDashboardData()
				authStore.logout()
				uni.navigateTo({ url: '/pages/login/index' })
				console.log('点击了确定按钮')
			})
			.catch(() => {
				console.log('点击了取消按钮')
			})
	}
</script>

<style lang="scss" scoped></style>