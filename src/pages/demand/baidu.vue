<template>
  <view>
    <view class="page-body">
      <view class="page-section page-section-gap">
        <map
          style="width: 100%; height: 300px"
          :latitude="info.latitude"
          :longitude="info.longitude"
          :markers="info.covers"
        ></map>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'
const info = ref({
  id: 0, // 使用 marker点击事件 需要填写id
  title: 'map',
  latitude: 39.909,
  longitude: 116.39742,
  covers: [
    {
      latitude: 39.909,
      longitude: 116.39742,
      iconPath: '../../../static/location.png',
    },
    {
      latitude: 39.9,
      longitude: 116.39,
      iconPath: '../../../static/location.png',
    },
  ],
})
</script>

<style></style>
