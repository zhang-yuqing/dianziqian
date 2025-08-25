

/** app自动更新 */
export default function appUpdate() {
	console.log('检测更新');

	uni.request({
		url: `http://124.71.138.120:9627/file/update.json`,
		// url: `https://mes-lcnh.qz-dtcloud.com/file/update.json`,
		dataType: 'json',
		success: handlefetchFileSuccess,
		fail: handlefetchFileError
	})
}

/** 获取 update.json 成功响应 */
function handlefetchFileSuccess(res : any) {
	console.log('update.json', res);
	if (!res.data) return

	// 获取当前应用基本信息
	plus.runtime.getProperty(plus.runtime.appid, (wgtinfo : any) => {
		// 获取客户端的版本号
		const clientVersion = wgtinfo.version

		// 判断客户端版本号与服务器返回的最新版本号是否不同，如果不同则需要更新应用
		const needUpdate = clientVersion !== res.data.version
		// 进一步检查小版本号（即第三个数字），如果客户端的小版本号小于服务器的小版本号，并且不需要全量更新，则认为需要进行热更新。
		const needHot = Number(clientVersion.split('.')[2]) < Number(res.data.version.split('.')[2]) && !needUpdate

		if (needUpdate) {
			promptForUpdate(res.data)
		} else if (needHot) {
			performHotUpdate(res.data)
		}
	})
}

/** 获取 update.json 失败回调 */
function handlefetchFileError(err : any) {
	console.error('请求更新信息失败:', err)
	plus.nativeUI.alert('请求更新信息失败，请稍后再试')
}

/** 提示用户更新 */
function promptForUpdate(updateData : any) {
	uni.showModal({
		title: '更新提示',
		content: updateData.note,
		success: (showResult) => {
			if (showResult.confirm) {
				startDownload(updateData.url)
			}
		},
	})
}

/** 热更新 */
function performHotUpdate(updateData : any) {
	uni.downloadFile({
		url: updateData.wgtUrl,
		success: handleHotUpdateDownload,
		fail: handleError,
	})
}

/** 开始更新 */
function startDownload(downloadUrl : string) {
	const waiting = plus.nativeUI.showWaiting('正在准备环境，请稍后...')
	const dtask = plus.downloader.createDownload(
		downloadUrl,
		{
			method: 'GET',
			filename: '_doc/update/',
		},
		handleDownloadCompletion,
	)

	dtask.start()
	dtask.setRequestHeader('accept-encoding', ' ')

	dtask.addEventListener('statechanged', (download) => {
		if (download.state === 3) {
			const progress = Number.parseInt(((Number(download.downloadedSize) / Number(download.totalSize)) * 100).toString())
			console.log(`下载进度: ${progress}%`)
			waiting.setTitle(`正在下载 - ${progress}%`)

			if (progress >= 100) {
				plus.nativeUI.closeWaiting()
			}
		}
	})
}

function handleDownloadCompletion(d : any, status : number) {
	if (status === 200) {
		const path = d.filename
		plus.runtime.install(path)
	}
	else {
		plus.nativeUI.alert(`版本更新失败: ${status}`)
	}
}


/** 热更新 */
function handleHotUpdateDownload(downloadResult : any) {
	if (downloadResult.statusCode === 200) {
		plus.nativeUI.toast(`正在热更新`)
		plus.runtime.install(
			downloadResult.tempFilePath,
			{
				force: false,
			},
			handleHotUpdateSuccess,
			handleHotUpdateFailure,
		)
	}
}

function handleHotUpdateSuccess() {
	plus.nativeUI.toast('热更新成功')
	plus.runtime.restart()
}

function handleHotUpdateFailure(e : any) {
	console.log(e)
	plus.nativeUI.toast(`热更新失败: ${e.message}`)
}

function handleError(err : any) {
	console.error('请求更新信息失败:', err)
	plus.nativeUI.alert('请求更新信息失败，请稍后再试')
}