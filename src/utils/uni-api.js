// 封装uni的toast方法
export const showToast = (title, duration = 2000, icon = 'none') => {
  return new Promise((resolve) => {
    uni.showToast({
      title,
      duration,
      icon,
      success: resolve
    });
  });
};

// 封装uni的loading方法
export const showLoading = (title = '加载中...', mask = true) => {
  return new Promise((resolve) => {
    uni.showLoading({
      title,
      mask,
      success: resolve
    });
  });
};

// 封装uni的隐藏loading方法
export const hideLoading = () => {
  uni.hideLoading();
};

// 保存图片到相册
export const saveImageToPhotosAlbum = (filePath) => {
  return new Promise((resolve, reject) => {
    // 先授权
    uni.authorize({
      scope: 'scope.writePhotosAlbum',
      success: () => {
        // 授权成功，保存图片
        uni.saveImageToPhotosAlbum({
          filePath,
          success: resolve,
          fail: reject
        });
      },
      fail: () => {
        // 授权失败，提示用户打开权限
        reject(new Error('请授权相册权限'));
      }
    });
  });
};

// 分享功能
export const share = (options) => {
  return new Promise((resolve, reject) => {
    uni.share({
      ...options,
      success: resolve,
      fail: reject
    });
  });
};
