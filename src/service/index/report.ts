import { http } from '@/utils/http'
import { RecordsResult, RecordsParams } from '../app/types'

/** --- 工序报工项 --- */
export type ProcessReportItems = {
	id : number
	itemId : number
	itemName : string
	itemCode : string
	processId : number
	processName : number
	processCode : number
	dictCode : string
	dataType : string
	enabled : boolean
}
/** 获取工序报工项列表 */
export const fetchProcessReportItemsList = (query : RecordsParams<ProcessReportItems>) => {
	return http.get<RecordsResult<ProcessReportItems>>('/base/processReportItems/list', query)
}

/** --- 报工提交参数 --- */
export type ReportParams = {
	productTaskId : number
	productReportItemList : ReportItem[]
	qualifiedNum ?: number
	unQualifiedNum ?: number
	reportQuantity ?: number
	lineId ?: number
	stationId : number
	productReportList ?: any[]
}

export type ReportItem = {
	id ?: number
	itemId ?: number
	itemName ?: string
	itemCode ?: string
	dataType ?: string
	dictCode ?: string
}

export type ReportRecords = {
	id : number
	code : number
	productOrderCode : string
	productTaskCode : string
	processName : string
	processCode : string
	stationName : string
	stationCode : string
	workNo : string
	workshopName : string
	workshopCode : string
	batchNumber : string
	materialName : string
	materialCode : string
	materialSpec : string
}

/** 报工记录列表 */
export const fetchReportRecordsList = (query : RecordsParams<ReportRecords>) => {
	return http.get<RecordsResult<ReportRecords>>('/app/produce/productReport/list', query)
}

/** 报工记录详情 */
export const fetchReportRecordsDetails = (id : number) => {
	return http.get('/app/produce/productReport/queryById', { id })
}

/** 报工 */
export const fetchReportAdd = (data : RecordsParams<ReportParams>) => {
	return http.post('/app/produce/productReport/add', data)
}

/** 合并报工 */
export const fetchReportShareAdd = (data : RecordsParams<ReportParams>) => {
	return http.post('/produce/productReport/shareAdd', data)
}

/** 工段报工 */
export const fetchReportBackRoadAdd = (data : RecordsParams<ReportParams>) => {
	return http.post('/produce/productReport/wkSectionAdd', data)
}