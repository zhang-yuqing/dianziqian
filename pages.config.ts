import { defineUniPages } from '@uni-helper/vite-plugin-uni-pages'

export default defineUniPages({
	globalStyle: {
		navigationStyle: 'default',
		navigationBarTitleText: 'unibest',
		navigationBarBackgroundColor: '#ffffff',
		navigationBarTextStyle: 'black',
		backgroundColor: '#f5f5f5',
	},
	easycom: {
		autoscan: true,
		custom: {
			'^wd-(.*)': 'wot-design-uni/components/wd-$1/wd-$1.vue',
			'^(?!z-paging-refresh|z-paging-load-more)z-paging(.*)':
				'z-paging/components/z-paging$1/z-paging$1.vue',
		},
	},
	tabBar: {
		color: '#999999',
		selectedColor: '#688bdc',
		backgroundColor: '#F8F8F8',
		borderStyle: 'black',
		height: '50px',
		fontSize: '10px',
		iconWidth: '24px',
		spacing: '3px',
		list: [
			{
				iconPath: '/static/tabbar/workbench.png',
				selectedIconPath: '/static/tabbar/workbenchHL.png',
				pagePath: 'pages/home/index',
				text: '首页',
			},
			{
				iconPath: '/static/tabbar/workbench.png',
				selectedIconPath: '/static/tabbar/workbenchHL.png',
				pagePath: 'pages/notify/index',
				text: '消息',
			},
			{
				iconPath: '/static/tabbar/mine.png',
				selectedIconPath: '/static/tabbar/mineHL.png',
				pagePath: 'pages/mine/index',
				text: '我的',
			},
		],
	},
})