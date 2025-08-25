import { http } from '@/utils/http'
import { RecordsResult, RecordsParams } from '../app/types'


export type TransferRackRecord = {
	id : number
	operationNum : string
	rackName : string
	rackCode : string
	status : string // 1=绑定中，0=已解绑
	updateTime : string
	updateBy : string
	searchKey : string
}
export type TransferRackAddParams = {
	detailList : {
		materialCode : string,
		productOrderCode : string,
		quantity : number
	}[],
	rackCode : string
}
/** 转运料架装车记录 */
export const fetchTransferRackRecordList = (params : RecordsParams<TransferRackRecord>) => {
	return http.get<RecordsResult<TransferRackRecord>>('/produce/transferRackUsed/list', params)
}
/** 新增转运料架 */
export const fetchTransferRackRecordAdd = (data : TransferRackAddParams) => {
	return http.post('/produce/transferRackUsed/add', data)
}
/** 编辑转运料架 */
export const fetchTransferRackRecordEdit = (data : RecordsParams<TransferRackRecord>) => {
	return http.post('/produce/transferRackUsed/edit', data)
}
/** 卸料 */
export const fetchTransferRackRecordChange = (query : { id : number, status : string }) => {
	return http.get('/produce/transferRackUsed/change', query)
}
export type TransferRackUsedDetail = {
	id : number
	operationNum : string
	rackName : string
	rackCode : string
	status : string // 1=绑定中，0=已解绑
	updateTime : string
	updateBy : string
	transferRackUsedDetailList : any[]
}
/** 转运料架装车记录详情 */
export const fetchTransferRackRecordDetails = (id : number) => {
	return http.get<TransferRackUsedDetail>('/produce/transferRackUsed/queryById', { id })
}