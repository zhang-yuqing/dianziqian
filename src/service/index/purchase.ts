import { http } from '@/utils/http'
import { RecordsResult, RecordsParams } from '../app/types'

/** --- 采购管理 --- */
export type PurchaseArrive = {
	id : number
	purchaseOrderCode : string
	orderNum : string;
	orderDate : string;
	createTime : string; // 到货日期
	purchaseType : string;
	salesman : string;
	supplierName : string;
	supplierCode : string;
	supplierId : number;
	deptName : string;
	deptCode : string;
	checkStatus : string;
	status : string;
	approvedBy : string;
	approvedStatus : string;
	approvedTime : string;
	purchaseArrivedOrderDetailList : ArrivedDetails[];
}
export type ArrivedDetails = {
	id : number
	materialName : string;
	materialCode : string;
	materialId : string;
	specification : string;
	unitName : string;
	quantity : number;
	verifyQuantity : number;
	palletList : {
		palletCode : string;
		supBatchNumber : string;
		inBoundQuantity : number;
		materialId : string;
	}[]
};
/** 采购到货列表 */
export const fetchPurchaseArriveList = (query : RecordsParams<PurchaseArrive>) => {
	return http.get<RecordsResult<PurchaseArrive>>('/storage/purchaseArrivedOrder/list', query)
}
/** 采购到货详情 */
export const fetchPurchaseArriveDetails = (id : number) => {
	return http.get<ArrivedDetails[]>('/storage/purchaseArrivedOrder/queryPurchaseArrivedOrderDetailByMainId', { id })
}
/** 确认到货 */
export const fetchPurchaseArriveVerify = (data : RecordsParams<PurchaseArrive>) => {
	return http.post('/storage/purchaseArrivedOrder/arrived', data)
}

/** 采购入库 */
export type PurchaseWarehousing = {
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
	purchaseWarehouseInOrderMaterialDetails : WarehousingDetails[]
}
export type WarehousingDetails = {
	id : number;
	batchNumber : string
	materialName : string;
	materialCode : string;
	materialId : string;
	specification : string;
	unitName : string;
	locationId : number | null;
	locationName : string;
	locationCode : string;
	inBoundQuantity : number
	thisQuantity : number;
	storageQuantity : number
};
/** 采购入库列表 */
export const fetchPurchaseWarehousingList = (query : RecordsParams<PurchaseWarehousing>) => {
	return http.get<RecordsResult<PurchaseWarehousing>>('/storage/purchaseWarehouseInOrder/queryPurchaseIn', query)
}
/** 采购入库详情 */
export const fetchPurchaseWarehousingDetails = (id : number) => {
	return http.get<PurchaseWarehousing>('/storage/purchaseWarehouseInOrder/queryById', { id })
}
/** 入库申请 */
export const fetchPurchaseWarehousingApply = (data : RecordsParams<PurchaseArrive>) => {
	return http.post('/storage/purchaseWarehouseInOrder/add', data)
}
/** 确认入库 */
export const fetchPurchaseWarehousingVerify = (data : RecordsParams<PurchaseWarehousing>) => {
	return http.post('/storage/purchaseWarehouseInOrder/confirmInOrder', data)
}

/** --- 采购退货 --- */
export type PurchaseReturn = {
	id : number
	purchaseOrderCode : string
	orderCode : string;
	arrivalDate : string;
	createTime : string; // 退货日期
	purchaseType : string;
	salesman : string;
	supplierName : string;
	supplierCode : string;
	supplierId : number;
	deptName : string;
	deptCode : string;
	checkStatus : string;
	orderStatus : string;
	warehouseName : string;
	approvedBy : string;
	approvedStatus : string;
	approvedTime : string;
	purchaseWarehouseRefundOrderMaterialDetails : ReturnDetails[];
}
export type ReturnDetails = {
	id : number
	materialName : string;
	materialCode : string;
	materialId : string;
	specification : string;
	unitName : string;
	rejectedQuantity : number;
	confirmQuantity : number;
};
/** 采购退货列表 */
export const fetchPurchaseReturnList = (query : RecordsParams<PurchaseReturn>) => {
	return http.get<RecordsResult<PurchaseReturn>>('/storage/purchaseWarehouseRefundOrder/list', query)
}
/** 采购退货详情 */
export const fetchPurchaseReturnDetails = (id : number) => {
	return http.get<PurchaseReturn>('/storage/purchaseWarehouseRefundOrder/queryById', { id })
}
/** 确认退货 */
export const fetchPurchaseReturnVerify = (data : RecordsParams<PurchaseReturn>) => {
	return http.post('/storage/purchaseWarehouseRefundOrder/stocking', data)
}

/** 采购出库 */
export type PurchaseOut = {
	id : number
	outCode : string
	operationTime : string
	outboundDate : string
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
	auditStatus : number
	purchaseWarehouseOutOrderMaterialDetails : OutDetails[]
}
export type OutDetails = {
	id : number;
	batchNumber : string
	materialName : string;
	materialCode : string;
	materialId : string;
	specification : string;
	unitName : string;
	locationId : number | null;
	locationName : string;
	locationCode : string;
	outBoundQuantity : number
	thisOutQuantity : number;
	storageQuantity : number
};
/** 采购出库列表 */
export const fetchPurchaseOutList = (query : RecordsParams<PurchaseOut>) => {
	return http.get<RecordsResult<PurchaseOut>>('/storage/purchaseWarehouseOutOrder/queryPurchaseRefund', query)
}
/** 采购出库详情 */
export const fetchPurchaseOutDetails = (id : number) => {
	return http.get<PurchaseOut>('/storage/purchaseWarehouseOutOrder/queryById', { id })
}

export type OutVerifyParams = {
	auditStatus : number;
	id : number
	type : number
}
/** 确认出库 */
export const fetchPurchaseOutVerify = (data : RecordsParams<OutVerifyParams>) => {
	return http.post('/app/storage/purchaseWarehouseOutOrder/confirmOut', data)
}