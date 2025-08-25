import { http } from '@/utils/http'
import { RecordsResult, RecordsParams } from '../app/types'

/** --- 生产首检 --- */
export type InspectionFirstParams = {
	allQty : number
	productOrderId : number
	productTaskId : number
}
export type Inspection = {
	id : number
	code : string
	qcDate : string
	qcType : number
	matId : number
	matName : string
	matCode : string
	matSpec : string
	material : {
		id : number
		name : string
		code : string
		spec : string
		unit1 : string
	},
	unit : {
		id : number
		name : string
	}
	qualityPlan : {
		id : number
		name : string
		code : string
		method : number
		quantity : number
		ratio : number
		qualityItemList ?: InspectionItem[]
	}
	processId_dictText : string // 工序名称
	productOrderCode : string
	productTaskCode : string
	relatedOrderCode : string
	qualityRecordList : InspectionItem[]
	qcPlan_dictText : string
	qcQty : number
	allQty : number
	qualifiedQty : number
	unqualifiedQty : number
	relatedOrderSource : string
	badReason : string
	qcResult : string
	scrapQty : number
	repairQty : number
	reworkQty : number
	acceptQty : number
	rejectionQty : number
	treatmentPlan : string[]
	status : number
}
export type InspectionItem = {
	id : number
	name : string
	type : string
	method : string
	desc : string
	tools : number
	judgmentStandard : string
	option : string
	imageStandard : string
	standardValue : number
	benchmark : string
	upperTolerance : number
	lowerTolerance : number
	unit : string
	geometricToleranceImage : string
	remark : string
	qcValue : string
	qcPic : string
	files : any
}

/** 发起首检 */
export const fetchInspectionFirstAdd = (data : InspectionFirstParams) => {
	return http.post('/app/produce/productTask/taskQuality', data)
}

/** --- 检验单 --- */
/** 检验单列表 */
export const fetchInspectionList = (params : RecordsParams<Inspection>) => {
	return http.get<RecordsResult<Inspection>>('/quality/qualityOrder/list', params)
}
/** 检验单详情 */
export const fetchInspectionDetails = (id : number) => {
	return http.get<Inspection>('/quality/qualityOrder/queryById', { id })
}
/** 检验单保存 */
export const fetchInspectionSave = (data : RecordsParams<Inspection>) => {
	return http.post('/quality/qualityOrder/save', data)
}
/** 检验单评审 */
export const fetchInspectionReview = (data : RecordsParams<Inspection>) => {
	return http.post('/quality/qualityOrder/review', data)
}
/** 检验单审核 */
export const fetchInspectionAudit = (data : { id : number, status : number }) => {
	return http.post('/quality/qualityOrder/examine', data)
}


/** --- 不良原因 --- */
export type BadReason = {
	name : string
	code : string
	remark : string
	enabled : boolean
}
/** 不良原因列表 */
export const fetchBadReasonList = (params : RecordsParams<BadReason>) => {
	return http.get<RecordsResult<BadReason>>('/base/qualityBadReason/list', params)
}


/** 不良品处理单列表 */
export type Defective = {
	orderNum : string
	materialName : string
	materialCode : string
	materialId : number | null
	specification : string
	unit : string
	sourceId : number | null
	sourceType : string | null
	orderDate : string | null
	person : string
	personRealname : string
	personUsername : string
	processName : string
	processCode : string
	processId : number | null
	processStatus : string | null
	quantity : number
	type : number | null
	remark : string
	defectiveOrderDetailsList : any[]
}
export const fetchDefectiveList = (params : RecordsParams<Defective>) => {
	return http.get<RecordsResult<Defective>>('/quality/qualityDefectiveOrder/list', params)
}

export const fetchDefectiveAdd = (data : RecordsParams<Defective>) => {
	return http.post<RecordsResult<Defective>>('/quality/qualityDefectiveOrder/save', data)
}

export const fetchDefectiveEdit = (data : RecordsParams<Defective>) => {
	return http.post<RecordsResult<Defective>>('/quality/qualityDefectiveOrder/update', data)
}

export const fetchInspectionInfoColumns = (params : RecordsParams<Defective>) => {
	return http.get<RecordsResult<Defective>>('/base/deviceInspectionInfo/list', params)
}


export const fetchMaintainanceInfoColumns = (params : RecordsParams<Defective>) => {
	return http.get<RecordsResult<Defective>>('/base/deviceMaintenanceInfo/list', params)
}


export const fetchMaintainanceAdd = (data : any) => {
	return http.post<any>('/base/deviceMaintenanceTodo/add', data)
}

export const fetchInspectionPointAdd = (data : any) => {
	return http.post<any>('/base/deviceInspectionTodo/add', data)
}

export const fetchInspectionPointFinish = (data : any) => {
	return http.post<any>('/base/deviceInspectionTodo/finishInspection', data)
}

export const fetchInspectionRepeatAdd = (data : any) => {
	return http.post<any>('/base/deviceBreakdown/add', data)
}

export const fetchInspectionRepeatFinish = (data : any) => {
	return http.post<any>('/base/deviceBreakdown/finishBreakdown', data)
}

export const fetchInspectionAuditBreakdown = (data : any) => {
	return http.post<any>('/base/deviceBreakdown/auditBreakdown', data)
}


export const fetchMaintenanceFinish = (data : any) => {
	return http.post<any>('/base/deviceMaintenanceTodo/finishTodo', data)
}