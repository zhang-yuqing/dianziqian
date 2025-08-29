export function useWindowSize() {
  const windowWidth = ref(0);
  const windowHeight = ref(0);

  // 获取窗口尺寸
  const getWindowSize = () => {
    uni.getSystemInfo({
      success: (res) => {
        windowWidth.value = res.windowWidth;
        windowHeight.value = res.windowHeight;
      },
      fail: (err) => {
        console.error('获取窗口尺寸失败:', err);
      }
    });
  };

  // 初始化获取
  getWindowSize();

  // 监听窗口尺寸变化 (可选)
  uni.onWindowResize((res) => {
    windowWidth.value = res.size.windowWidth;
    windowHeight.value = res.size.windowHeight;
  });

  return {
    windowWidth,
    windowHeight,
    getWindowSize
  };
}
