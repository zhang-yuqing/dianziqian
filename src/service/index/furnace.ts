import { http } from '@/utils/http'
import { RecordsResult, RecordsParams } from '../app/types'

/* --- 进出窑炉记录 --- */
export type Furnace = {
	id : number
	operationNum : string
	rackCode : string
	deviceName : string
	deviceCode : string
	status : string
	enterTime : string
	exitTime : string
	createBy : string
	createTime : string
	updateBy : string
	updateTime : string
}
/** 获取窑炉记录列表 */
export const fetchFurnaceRecordList = (query : RecordsParams<Furnace>) => {
	return http.get<RecordsResult<Furnace>>('/produce/enterExitKilnRecord/list', query)
}
/** 获取窑炉记录详情 */
export const fetchFurnaceRecordDetails = (id : number) => {
	return http.get('/produce/enterExitKilnRecord/queryRecordDetailByMainId', { id })
}
/** 删除窑炉记录 */
export const fetchFurnaceRecordDelete = (id : number) => {
	return http.delete('/produce/enterExitKilnRecord/delete', { id })
}

export type FurnaceParams = {
	id : number
	deviceId : string
	enterExitKilnRecordDetailBoList : {
		id : number
		productOrderCode : string // 生产工单号
		rackCode : string // 料架编码
		rackUsedId : string // 料架记录ID
		inQuantity : number // 进窑数量
		outQuantity : number // 出窑数量
		materialId : string
	}[]
}
/** 新增进窑 */
export const fetchFurnaceEnter = (data : RecordsParams<FurnaceParams>) => {
	return http.post('/produce/enterExitKilnRecord/add', data)
}
/** 新增出窑 */
export const fetchFurnaceExit = (data : RecordsParams<FurnaceParams>) => {
	return http.post('/produce/enterExitKilnRecord/exitKiln', data)
}

/** 获取窑炉看板列表 */
export const fetchFurnaceBoardList = (query : RecordsParams<{ typeId : number }>) => {
	return http.get<RecordsResult<Furnace>>('/base/device/pageList', query)
}