<template>
  <view class="containers">
    <!-- 分类标签栏 -->
    <view class="tabs-container">
      <scroll-view class="tabs-scroll" scroll-x="true" show-scrollbar="false">
        <view class="tabs">
          <view 
            class="tab-item" 
            :class="{ active: activeTab === tab.value }" 
            @click="activeTab = tab.value"
            v-for="tab in tabs" 
            :key="tab.value"
          >
            {{ tab.label }}
          </view>
          <view class="tab-search" @click="showSearch">
			  <wd-img src="../../static/images/search.png" mode="图片" class="search-imgs"></wd-img> 
            <!-- <uni-icons type="search" size="18" color="#666"></uni-icons> -->
          </view>
        </view>
      </scroll-view>
    </view>

    <!-- 内容区域 -->
    <view class="content">
      <!-- 常用推荐标题 -->
	  <view v-for="(item,index) in templates" :key="index">
	  	<view class="section-title">{{ item.name }}</view>
	  	<!-- 合同模板网格 -->
	  	<view class="card-list">
	  		<view class="card-item" v-for="(obj,i) in item.data" :key="i">
	  			<view class="card-item-name">
					{{ obj.name }}
	  			</view>
	  				<view class="card-item-icon">
	  					<wd-img :src="obj.icon" mode="图片" class="card-icon-img"></wd-img> 
	  				</view>
	  		</view>
	    </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, computed } from 'vue';

// 分类标签数据
const tabs = [
  { label: '推荐', value: 'recommend' },
  { label: '交易', value: 'transaction' },
  { label: '租赁', value: 'rent' },
  { label: '服务', value: 'service' },
  { label: '其他', value: 'other' }
];

// 当前激活的标签
const activeTab = ref('recommend');

// 合同模板数据
const templates = ref([
  {
	  name:"常用推荐",
	  data:[
			{
				name: '买卖合同',
				icon: '../../static/images/salesContract.png',
				type: 'recommendSalesContract',
			},
			{
				name: '租房合同',
				icon: '../../static/images/homeContract.png',
				type: 'recommendHomeContract',
			},
			{
				name: '服务合同',
				icon: '../../static/images/serverContract.png',
				type: 'recommendServerContract',
			},
			{
				name: '兼职合同',
				icon: '../../static/images/partContract.png',
				type: 'recommendPartContract',
			},
	  ]
  },
  {
  	  name:"交易",
  	  data:[
  			{
  				name: '买卖合同',
  				icon: '../../static/images/salesContract.png',
  				type: 'dealSalesContract',
  			},
  			{
  				name: '租房合同',
  				icon: '../../static/images/homeContract.png',
  				type: 'dealHomeContract',
  			},
  			{
  				name: '服务合同',
  				icon: '../../static/images/serverContract.png',
  				type: 'dealServerContract',
  			},
  			{
  				name: '兼职合同',
  				icon: '../../static/images/partContract.png',
  				type: 'dealPartContract',
  			},
  	  ]
  },
  {
  	  name:"租赁",
  	  data:[
  			{
  				name: '买卖合同',
  				icon: '../../static/images/salesContract.png',
  				type: 'leaseSalesContract',
  			},
  			{
  				name: '租房合同',
  				icon: '../../static/images/homeContract.png',
  				type: 'leaseHomeContract',
  			},
  			{
  				name: '服务合同',
  				icon: '../../static/images/serverContract.png',
  				type: 'leaseServerContract',
  			},
  			{
  				name: '兼职合同',
  				icon: '../../static/images/partContract.png',
  				type: 'leasePartContract',
  			},
  	  ]
  },
]);

// 根据选中的标签过滤模板
const filteredTemplates = computed(() => {
  if (activeTab.value === 'recommend') {
    // 推荐标签下显示前4个常用模板
    return templates.value.slice(0, 4);
  }
  return templates.value.filter(template => template.category === activeTab.value);
});

// 显示搜索
const showSearch = () => {
  uni.showToast({
    title: '搜索功能待实现',
    icon: 'none'
  });
};

// 导航到模板详情页
const navigateToTemplateDetail = (template) => {
  uni.navigateTo({
    url: `/pages/contract-template-detail/index?id=${template.id}&name=${template.name}`
  });
};
</script>

<style scoped>
.containers {
  display: flex;
  flex-direction: column;
  background-color: #F5F5F5;
  min-height: calc(100vh - 165rpx);
}

/* 导航栏样式 */
.navbar {
  height: 48px;
  background-color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  border-bottom: 1px solid #eeeeee;
}

.navbar-title {
  font-size: 18px;
  font-weight: 500;
  color: #333333;
}

/* 标签栏样式 */
.tabs-container {
  /* padding: 0 30rpx; */
  position: fixed;
  background-color: #F5F5F5;
}

.tabs-scroll {
  /* width: calc(100% - 30rpx); */
  white-space: nowrap;
}

.tabs {
  display: inline-flex;
  padding: 30rpx;
  align-items: center;
}

.tab-item {
  padding: 4rpx 22rpx;
  margin-right: 16rpx;
  border-radius: 40rpx;
  position: relative;
  transition: all 0.3s ease;
  font-family: PingFang-SC-Regular;
  display: inline-block;
  font-size: 28rpx;
  color: #666666;
  background-color: #fff;
}

.tab-item.active {
  color: #333333;
  font-family: PingFang-SC-Bold;
  background-color: rgba(51, 85, 255, 0.12);
}

/* .tab-item.active::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: #4096ff;
} */

.tab-search {
  width: 100rpx;
  height: 58rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 40rpx;
  background-color: #fff;
}
.search-imgs{
	width: 30rpx;
	height: 30rpx;
}

/* 内容区域样式 */
.content {
  margin-top: 100rpx;
  flex: 1;
  padding: 0 30rpx;
  font-family: PingFang-SC-Bold;
  background-color: #F5F5F5 !important;
}
.section-title{
	font-size: 30rpx;
	color: #333333;
	margin-top: 30rpx;
}
.card-list{
	/* width:100%; */
	margin-top: 24rpx;
	padding: 12rpx;
	border-radius: 16rpx;
	background-color: #fff;
	display: flex;
	flex-wrap: wrap;
	justify-content: space-between;
	justify-items: center;
	text-align: justify;
}
.card-item{
	width: 39.8%;
	background-color: rgba(51, 85, 255, 0.12);
	border-radius: 16rpx;
	padding: 22rpx;
	display: flex;
	justify-content: space-between;
	margin: 12rpx;
}
.card-item-name{
	font-family: PingFang-SC-Bold;
	line-height: 68rpx;
	font-size: 26rpx;
	color: #333333;
}
.card-item-icon{
	width: 68rpx;
	height: 68rpx;
}
.card-icon-img{
	width: 100%;
	height: 100%;
}
</style>
