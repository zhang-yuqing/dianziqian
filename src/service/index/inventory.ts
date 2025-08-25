import { http } from '@/utils/http'
import { RecordsResult, RecordsParams } from '../app/types'

/** --- 库存台账 --- */
export type Inventory = {
	id : number
	batchNumber : string
	materialId : number
	materialName : string
	materialCode : string
	inDate : string
	warehouseId : number
	warehouseName : string
	warehouseCode : string
	locationId : number
	locationName : string
	locationCode : string
	inventoryQuantity : number
	isLineEdgeWarehouse : '0' | '1'
	remark : string
}

/** 获取库存台账列表 */
export const fetchInventoryList = (query : RecordsParams<Inventory>) => {
	return http.get<RecordsResult<Inventory>>('/storage/inventory/list', query)
}