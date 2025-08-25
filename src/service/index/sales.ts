import { http } from '@/utils/http'
import { RecordsResult, RecordsParams } from '../app/types'

/** --- 销售备货 --- */
export type SalesStock = {
	id : number
	stockCode : string;
	stockDate : string
	orderCode : string // 销售订单号
	deptName : string // 销售部门
	purchaserName : string // 销售人员
	supplierName : string // 客户名称
	deliveryAddress : string // 交付地址
	isQualityTest : string	// 是否质检 0:是 1: 否
	orderStatus : string  // 0:未发货 1:已发货
	salesWarehouseStockOrderMaterialDetails : SalesStockDetails[];
}
export type SalesStockDetails = {
	id : number
	batchNumber : string
	materialName : string;
	materialCode : string;
	materialId : string;
	specification : string;
	unit : string;
	warehouseName : string
	warehouseCode : string
	locationName : string
	locationCode : string
	stockQuantity : number
	thisQuantity : number;
	stockedQuantity : number
};
/** 销售备货列表 */
export const fetchSalesStockList = (query : RecordsParams<SalesStock>) => {
	return http.get<RecordsResult<SalesStock>>('/storage/SalesWarehouseStockOrder/list', query)
}
/** 销售备货详情 */
export const fetchSalesStockDetails = (id : number) => {
	return http.get<SalesStockDetails[]>('/storage/SalesWarehouseStockOrder/querySalesWarehouseStockOrderMaterialDetailsByMainId', { id })
}
/** 确认备货 */
export const fetchSalesStockPicking = (data : RecordsParams<SalesStock>) => {
	return http.post('/storage/SalesWarehouseStockOrder/stockOrder', data)
}


/** --- 销售出库 --- */
export type SalesOut = {
	id : number
	outCode : string
	outboundDate : string
	orderStatus : number // 4 : 未出库 6 : 已出库
	orderCode : string // 销售订单号
	auditStatus : number
	applyOutCode : string // 备货单号
	purchaseWarehouseOutOrderMaterialDetails : SalesOutDetails[]
}
export type SalesOutDetails = {
	id : number
	batchNumber : string
	materialName : string;
	materialCode : string;
	materialId : string;
	specification : string;
	unit : string;
	warehouseName : string
	warehouseCode : string
	locationName : string
	locationCode : string
	stockQuantity : number
	thisQuantity : number;
};
export type ConfirmOutParams = {
	id : number
	type : number // 1-领料,2-退料,3=发货
	auditStatus : number // 0-未审核, 1 - 审核通过, 2 - 不通过
}
/** 销售出库列表 */
export const fetchSalesOutList = (query : RecordsParams<SalesOut>) => {
	return http.get<RecordsResult<SalesOut>>('/storage/purchaseWarehouseOutOrder/querySalesOut', query)
}
/** 销售出库详情 */
export const fetchSalesOutDetails = (id : number) => {
	return http.get<SalesOut>('/storage/purchaseWarehouseOutOrder/queryById', { id })
}
/** 确认出库 */
export const fetchSalesOutVerify = (data : ConfirmOutParams) => {
	return http.post('/app/storage/purchaseWarehouseOutOrder/confirmOut', data)
}


/** --- 销售退货 --- */
export type SalesReturn = {
	id : number
	returnedCode : string; // 退货单号
	returnedDate : string; // 退货日期
	outOrderCode : string // 销售订单号
	deptName : string // 销售部门
	refundName : string // 退货人员
	purchaserName : string // 销售人员
	supplierName : string // 客户名称
	deliveryAddress : string // 交付地址
	isQualityTest : string	// 是否质检 0:是 1: 否
	orderStatus : string  // 0:未发货 1:已发货
	salesWarehouseReturnedOrderMaterialDetails : SalesReturnDetails[];
}
export type SalesReturnDetails = {
	id : number
	batchNumber : string
	materialName : string;
	materialCode : string;
	materialId : string;
	specification : string;
	unit : string;
	warehouseName : string
	warehouseCode : string
	locationName : string
	locationCode : string
	returnQuantity : number
	receivedQuantity : number
	thisQuantity : number;
};
/** 销售退货列表 */
export const fetchSalesReturnList = (query : RecordsParams<SalesReturn>) => {
	return http.get<RecordsResult<SalesReturn>>('/storage/SalesWarehouseReturnedOrder/list', query)
}
/** 销售退货详情 */
export const fetchSalesReturnDetails = (id : number) => {
	return http.get<SalesReturn>('/storage/SalesWarehouseReturnedOrder/queryById', { id })
}
/** 确认退货 */
export const fetchSalesReturnVerify = (data : RecordsParams<SalesReturn>) => {
	return http.post('/storage/SalesWarehouseReturnedOrder/receive', data)
}

/** 采购入库 */
export type SalesIn = {
	id : number
	inOrderCode : string
	operationTime : string
	arrivalDate : string
	orderCode : string  // 采购订单号
	purchaseType : string
	orderStatus : number // 0:未入库 2:已入库 8:已关闭
	supplierName : string
	supplierCode : string
	deptName : string
	warehouseId : number | null;
	warehouseName : string;
	warehouseCode : string;
	inBoundQuantity : number
	purchaseWarehouseInOrderMaterialDetails : SalesInDetails[]
}
export type SalesInDetails = {
	id : number;
	batchNumber : string;
	materialName : string;
	materialCode : string;
	materialId : string;
	specification : string;
	unitName : string;
	locationId : number | null;
	locationName : string;
	locationCode : string;
	inBoundQuantity : number;
	thisQuantity : number;
	storageQuantity : number;
};
/** 销售退货入库列表 */
export const fetchSalesInList = (query : RecordsParams<SalesIn>) => {
	return http.get<RecordsResult<SalesIn>>('/storage/purchaseWarehouseInOrder/querySalesRefund', query)
}
/** 销售退货入库详情 */
export const fetchSalesInDetails = (id : number) => {
	return http.get<SalesIn>('/storage/purchaseWarehouseInOrder/queryById', { id })
}
/** 销售退货入库申请 */
export const fetchSalesInApply = (data : RecordsParams<SalesInDetails>) => {
	return http.post('/storage/purchaseWarehouseInOrder/saveSalesRefund', data)
}
/** 确认入库 */
export const fetchSalesInVerify = (data : RecordsParams<SalesIn>) => {
	return http.post('/storage/purchaseWarehouseInOrder/confirmSalesRefund', data)
}