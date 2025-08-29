import { defineUniPages } from '@uni-helper/vite-plugin-uni-pages'

export default defineUniPages({
	globalStyle: {
		navigationStyle: 'default',
		navigationBarTitleText: '标题',
		navigationBarBackgroundColor: '#ffffff',
		navigationBarTextStyle: 'black',
		backgroundColor: '#ffffff',
	},
	easycom: {
		autoscan: false,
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
				pagePath: 'pages/initiate/index',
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
	pages: [
	    {
	      "path": "pages/index/index",
	      "type": "home",
	      "style": {
	        "navigationStyle": "custom",
	        "navigationBarTitleText": "广告"
	      }
	    },
	    {
	      "path": "pages/common/button",
	      "type": "page"
	    },
	    {
	      "path": "pages/common/VerificationCode",
	      "type": "page"
	    },
	    {
	      "path": "pages/credit/index",
	      "type": "page",
	      "style": {
	        "navigationBarTitleText": "",
			"navigationBarBackgroundColor": "#00062F"
	      }
	    },
	    {
	      "path": "pages/credit/progress",
	      "type": "page",
	      "style": {
			"navigationStyle": "custom"
	        // "navigationBarTitleText": "我的历史信用分"
	      }
	    },
		{
		  "path": "pages/creditCode/index",
		  "type": "page",
		  "style": {
			 "navigationStyle": "custom"
		  }
		},
		{
		  "path": "pages/contract/index",
		  "type": "page",
		  "style": {
			"navigationStyle": "custom",
		    "navigationBarTitleText": ""
		  }
		},
		{
		  "path": "pages/contract/transaction",
		  "type": "page",
		  "style": {
			"navigationStyle": "custom",
		    "navigationBarTitleText": ""
		  }
		},
		{
	      "path": "pages/contractType/detail",
	      "type": "page",
		  "style": {
			"navigationStyle": "custom",
		    "navigationBarTitleText": ""
		  }
	    },
	    {
	      "path": "pages/contractType/index",
	      "type": "page",
		  "style": {
			"navigationStyle": "custom",
		    "navigationBarTitleText": ""
		  }
	    },
	    {
	      "path": "pages/contractType/signature",
	      "type": "page",
		  "style": {
			"navigationStyle": "custom",
		    "navigationBarTitleText": ""
		  }
	    },
	    {
	      "path": "pages/contractType/signatureFile",
	      "type": "page",
		  "style": {
			"navigationStyle": "custom",
		    "navigationBarTitleText": ""
		  }
	    },
	    {
	      "path": "pages/initiate/index",
	      "type": "page",
		  "style": {
			"navigationStyle": "custom",
		    "navigationBarTitleText": ""
		  }
	    },
	    {
	      "path": "pages/home/index",
	      "type": "page",
	      "style": {
	        "navigationBarTitleText": "",
			"navigationBarBackgroundColor": "#3355FF"
	      }
	    },
	    {
	      "path": "pages/login/index",
	      "type": "page",
	      "style": {
	        "navigationBarTitleText": ""
	      }
	    },
	    {
	      "path": "pages/login/indexCopy",
	      "type": "page",
	      "style": {
	        "navigationStyle": "custom",
	        "navigationBarTitleText": "登录"
	      }
	    },
	    {
	      "path": "pages/mine/index",
	      "type": "page",
	      "style": {
	        "navigationBarTitleText": "我的"
	      }
	    },
	    {
	      "path": "pages/notify/index",
	      "type": "page",
	      "style": {
	        "navigationBarTitleText": "通知消息"
	      }
	    },
	    {
	      "path": "pages/register/index",
	      "type": "page",
	      "style": {
	        "navigationBarTitleText": ""
	      }
	    },
	    {
	      "path": "pages/register/setPassword",
	      "type": "page",
	      "style": {
	        "navigationBarTitleText": ""
	      }
	    },
	    {
	      "path": "pages/register/verifyCode",
	      "type": "page",
	      "style": {
	        "navigationBarTitleText": ""
	      }
	    }
    ]
})