import { http } from '@/utils/http'
import { RecordsResult, RecordsParams,order } from '../app/types'
import { Inventory } from './index'

/** --- 生产工单 --- */
export type ProductionOrder = {
	id : number
	code : string
	planCode : string
	workDay : string
	craftName : string
	craftCode : string
	materialId : string
	materialName : string
	materialCode : string
	materialSpec : string
	unit : string
	planQuantity : string
	status : number
	productTaskList : ProductTaskOrder[]
}

export type ProductTaskOrder = {
	id : number
	code : string
	craftName : string
	craftCode : string
	processName : string
	processCode : string
	subCraftId : number
	taskQuantity : number
	reportQuantity : number
	qualifiedNum : number
	unQualifiedNum : number
	thisReportNum : number
	stationName : string
	startTime : string
	finishTime : string
	materialCheckInFlag : boolean
	status : number
}

/** 获取工单列表 */
export const fetchProductionOrderList = (query : RecordsParams<ProductionOrder>) => {
	return http.get<RecordsResult<ProductionOrder>>('/produce/productOrder/list', query)
}

/** 获取工单详情 */
export const fetchProductionOrderDetails = (id : number) => {
	return http.get<ProductionOrder>('/produce/productOrder/queryById', { id })
}

/** 获取派工单详情 */
export const fetchProductionTaskDetails = (id : number, processId ?: number) => {
	return http.get<ProductTaskOrder>('/produce/productTask/queryByTaskId', { id, processId })
}

/** 获取派工单详情 */
export const fetchProductionTaskDetailsByIds = (ids : string) => {
	return http.get<ProductTaskOrder[]>('/produce/productTask/listByIds', { ids })
}

/** 切换派工单状态 */
export const fetchTaskOrderChangeStatus = (data : { id : number; status : number }) => {
	return http.post('/produce/productTask/changeStatus', data)
}


/** --- 生产退料 --- */
export type ProductionReturn = {
	id : string
	code : string
	productOrderCode : string
	productTaskCode : string
	materialId : string
	materialName : string
	materialCode : string
	materialSpec : string
	createTime : string
	status : number
}
/** 备料：退料到货确认 */
export const fetchProductionReturnConfirm = (data : any) => {
	return http.post('/produce/outboundOrderApply/applyConfirm', data)
}
/** 备料：生成退料入库单 */
export const fetchProductionReturnPicking = (data : RecordsParams<PickingParams>) => {
	return http.post<RecordsResult<ProductionStockDetails>>('/storage/purchaseWarehouseInOrder/produceReturnIn', data)
}
/** --- 退料入库单列表 --- */
export const fetchProductionReturnInList = (data : RecordsParams<ProductionStockSearchParams>) => {
	return http.get<RecordsResult<ProductionReturn>>('/storage/purchaseWarehouseInOrder/list', data)
}

/** --- 生产备料 --- */
export type ProductionStock = {
	id : string
	code : string
	productOrderCode : string
	productTaskCode : string
	materialId : string
	materialName : string
	materialCode : string
	materialSpec : string
	status : number
}
export type ProductionStockSearchParams = {
	type : string
	code : string
	statusList : string[]
}
export type ProductionStockDetails = {
	id : string
	code : string
	productOrderCode : string
	productOrderId : number
	productTaskCode : string
	sourceWarehouseName : string
	sourceWarehouseCode : string
	sourceWarehouseId : number
	status : number
	type : number
	outboundOrderApplyDetailList : OutboundOrderApplyDetail[]
}
export type OutboundOrderApplyDetail = {
	id : number
	materialId : string
	materialName : string
	materialCode : string
	outboundOrderApplyId : number
	outboundApplyQuantity : number
	pickQuantity : number
	remainingRequiredQuantity : number
	replacementFlag : boolean
	source : 1
	totalRequiredQuantity : number
}
export type AssignedMaterialBatchList = RecordsParams<Inventory & { pickQuantity : number }>
export type PickingParams = RecordsParams<{
	id : number
	type : number
	assignedMaterialBatchList : AssignedMaterialBatchList[]
}>
/** 获取备料单列表 */
export const fetchProductionStockList = (data : RecordsParams<ProductionStockSearchParams>) => {
	return http.post<RecordsResult<ProductionStock>>('/app/produce/outboundOrderApply/list', data)
}
/** 获取备料单详情 */
export const fetchProductionStockDetails = (query : { id : number }) => {
	return http.get<ProductionStockDetails>('/produce/outboundOrderApply/queryDetailById', query)
}
/** 备料：生成领料入库单 */
export const fetchProductionStockPicking = (data : RecordsParams<PickingParams>) => {
	return http.post<RecordsResult<ProductionStockDetails>>('/app/storage/purchaseWarehouseOutOrder/picking', data)
}


/** --- 生产领料 --- */
export type ProductionReceiveParams = {
	id ?: number
	type : number // 1-领料,2-退料
	auditStatus : number // 0-未审核,1-审核通过,2-不通过
	orderStatus : number // 4 : 未出库 6 : 已出库
}
export type ProductionReceive = {
	id : number
	outCode : string
	arrivalDate : string
	outboundDate : string
	applyOutCode : string
	productOrderCode : string
	productTaskCode : string
	processName : string
	stationName : string
	orderStatus : number // 4 : 未出库 6 : 已出库
	purchaseWarehouseOutOrderMaterialDetailList : ProductionRecevieDetails[]
	purchaseWarehouseOutOrderMaterialDetails : any[]
}
export type ProductionRecevieDetails = {
	id : number
	outCode : number
	batchNumber : string
	materialId : number
	materialName : string
	materialCode : string
	specification : string
	unit : string
	warehouseId : number
	warehouseName : string
	warehouseCode : string
	locationId : number
	locationName : string
	locationCode : string
	outBoundQuantity : number
	outBoundedQuantity : number
	usedQuantity : number
}
/** 获取生产领料单列表 */
export const fetchProductionReceiveList = (data : RecordsParams<ProductionReceiveParams>) => {
	return http.post<ProductionReceive[]>(
		'/app/storage/purchaseWarehouseOutOrder/pickingPageList',
		data,
	)
}

/** 获取生产领料单列表 --接口改动-- 采购出库表-分页列表查询*/
export const fetchProductionReceiveLists = (data : RecordsParams<ProductionReceiveParams>) => {
	return http.get<ProductionReceive[]>(
		'/storage/purchaseWarehouseOutOrder/list',
		data,
	)
}


/** 获取生产领料单详情 */
export const fetchProductionReceiveDetails = (id : number) => {
	return http.get<ProductionReceive>(
		'/storage/purchaseWarehouseOutOrder/queryById',
		{ id },
	)
}
/** 确认领料 */
export const fetchProductionReceiveAudit = (data : RecordsParams<ProductionReceiveParams>) => {
	return http.post(
		'/app/storage/purchaseWarehouseOutOrder/audit',
		data,
	)
}

/** 确认签收 */
export const fetchConfirmSignature = (data : any) => {
	return http.post(
		'/storage/purchaseWarehouseOutOrder/orderSign',
		data,
	)
}


/** --- 生产入库 --- */
export type ProductionProductIn = {
	id : number
	inOrderCode : string  // 入库单号
	productOrderCode : string // 生产工单号
	productTaskCode : string // 派工单号
	operationTime : string // 入库时间
	orderStatus : number // 0:未入库 2:已入库 8:已关闭
	purchaseWarehouseInOrderMaterialDetails : ProductionProductInDetails[]
}
export type ProductionProductInDetails = {
	id : number
	batchNumber : string
	materialId : number
	materialName : string
	materialCode : string
	specification : string
	unit : string
	locationId : number
	locationName : string
	locationCode : string
	warehouseId : number
	warehouseName : string
	warehouseCode : string
	workshopName : string
	workshopCode : string
	thisQuantity : number
	inBoundQuantity : number
}
/** 获取生产入库单列表 */
export const fetchProductionProductInList = (query : RecordsParams<ProductionProductIn>) => {
	return http.get<RecordsResult<ProductionProductIn>>(
		'/storage/purchaseWarehouseInOrder/queryProduceIn',
		query,
	)
}
/** 获取生产入库单详情 */
export const fetchProductionInDetails = (query : { id : number }) => {
	return http.get(
		'/storage/purchaseWarehouseInOrder/queryById',
		query
	)
}
/** 生产入库新增 */
export const fetchProductionInAdd = (data : RecordsParams<ProductionProductInDetails>) => {
	return http.post(
		'/storage/purchaseWarehouseInOrder/produceInput',
		data,
	)
}
/** 确认入库 */
export const fetchProductionInVerify = (data : RecordsParams<ProductionReceiveParams>) => {
	return http.post(
		'/storage/purchaseWarehouseInOrder/confirmInOrder',
		data,
	)
}


/** --- 工单看板 --- */
// export type ProductionFeedBlank = {
// 	id : string
// 	code : string
// 	productOrderCode : string
// 	productTaskCode : string
// 	materialId : string
// 	materialName : string
// 	materialCode : string
// 	materialSpec : string
// 	status : number
// 	type : number
// }

/** 获取生产工单看板列表 */
export const fetchProductionBoardList = (query : RecordsParams<any>) => {
	return http.get<RecordsResult<any>>(
		'/produce/productOrder/pageList',
		query,
	)
}

/** 根据工单号获取工单详情 */
export type WorkOrderInfoDetails = {
	poCodeList : string[]	
	processId : string 	
}
export const getWorkOrderInfo = (query : RecordsParams<any>) => {
	return http.post<RecordsResult<WorkOrderInfoDetails>>('/app/produce/productReport/lastReports', query)
} 