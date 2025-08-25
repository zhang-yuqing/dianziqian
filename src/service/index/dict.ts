import { http } from '@/utils/http'
import { RecordsResult, RecordsParams } from '../app/types'

export type Dict = {
	id : number
	dictName : string
	dictCode : string
	description : string
}
export type DictItem = {
	id : number
	itemColor : string
	itemText : string
	itemValue : string
	sortOrder : number
	enabled : '0' | '1'
}
/** 获取字典列表 */
export const fetchDictList = (query : RecordsParams<Dict>) => {
	return http.get<RecordsResult<Dict>>('/sys/dict/list', query)
}
/** 获取字典列表 */
export const fetchDictItemList = (dictId : number) => {
	return http.get<RecordsResult<DictItem>>('/sys/dictItem/list', { dictId })
}