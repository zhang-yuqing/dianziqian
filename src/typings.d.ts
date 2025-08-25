// 全局要用的类型放到这里


declare global {
	type IResData<T> = {
		code : number
		message : string
		success : boolean
		data : T
		result : T
	}

	// uni.uploadFile文件上传参数
	type IUniUploadFileOptions = {
		file ?: File
		files ?: UniApp.UploadFileOptionFiles[]
		filePath ?: string
		name ?: string
		formData ?: any
	}

	type IUserInfo = {
		userId : string
		username : string
		realname : string
		phone ?: string
		orgCode ?: string
		workNo ?: string
		avatar ?: string
		/** 微信的 openid，非微信没有这个字段 */
		openid ?: string
		token ?: string
	}
}

export { } // 防止模块污染