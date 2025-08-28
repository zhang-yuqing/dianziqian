import { defineUniPages } from '@uni-helper/vite-plugin-uni-pages'

export default defineUniPages({
	globalStyle: {
		// navigationStyle: 'default',
		// navigationBarTitleText: '标题',
		// navigationBarBackgroundColor: '#ffffff',
		// navigationBarTextStyle: 'black',
		// backgroundColor: '#f5f5f5',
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
				iconPath: '/static/tabbar/home.png',
				selectedIconPath: '/static/tabbar/home.png',
				pagePath: 'pages/home/index',
				text: '首页',
			},
			{
				iconPath: '/static/tabbar/contract.png',
				selectedIconPath: '/static/tabbar/contractActive.png',
				pagePath: 'pages/contractType/index',
				text: '合同',
			},
			{
				iconPath: '/static/tabbar/Initiate.png',
				selectedIconPath: '/static/tabbar/Initiate.png',
				pagePath: 'pages/mine/index',
			},
			{
				iconPath: '/static/tabbar/credit.png',
				selectedIconPath: '/static/tabbar/credit.png',
				pagePath: 'pages/notify/index',
				text: '信用',
			},
			{
				iconPath: '/static/tabbar/mine.png',
				selectedIconPath: '/static/tabbar/mineActive.png',
				pagePath: 'pages/mine/index',
				text: '我的',
			},
		],
	},
})