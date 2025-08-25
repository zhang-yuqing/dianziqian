import { http } from '@/utils/http'
import { RecordsParams, RecordsResult } from '../app/types'

/** --- 仓库 --- */
export type Warehouse = {
  id: number
  name: string
  code: string
  enabled: boolean
}
/** 获取仓库列表 */
export const fetchWarehouseList = (query: RecordsParams<Warehouse>) => {
  return http.get<RecordsResult<Warehouse>>('/base/warehouse/list', query)
}

/** --- 库位 --- */
export type Location = {
  id: number
  name: string
  code: string
  enabled: boolean
}
/** 获取库位列表 */
export const fetchLocationList = (query: RecordsParams<Location>) => {
  return http.get<RecordsResult<Location>>('/base/locationInfo/list', query)
}

/** --- 员工 --- */
export type Staff = {
  id: number
  realname: string
  workNo: string
  enabled: boolean
}
/** 获取员工列表 */
export const fetchStaffList = (query: RecordsParams<Staff>) => {
  return http.get<RecordsResult<Staff>>('/base/staff/list', query)
}

/** --- 产线 --- */
export type Line = {
  id: number
  name: string
  code: string
  deviceList: Device[]
  remark: string
}
/** 获取产线列表 */
export const fetchLineList = (query: RecordsParams<Line>) => {
  return http.get<RecordsResult<Line>>('/base/line/list', query)
}

/** --- 设备 --- */
export type Device = {
  id: number
  name: string
  code: string
  typeName: string
  status: number
  stationId: number
}
/** 获取设备列表 */
export const fetchDeviceList = (query: RecordsParams<Device>) => {
  return http.get<RecordsResult<Device>>('/base/device/list', query)
}

/** --- 设备类型 --- */
export type DeviceType = {
  id: number
  name: string
  code: string
  parentId: number
  parentName: string
  childList: DeviceType[]
}
/** 获取设备类型树 */
export const fetchDeviceTypeList = () => {
  return http.get<DeviceType[]>('/base/deviceType/deviceTypeTree')
}
/** 获取设备类型 */
export const fetchDeviceTypeListById = (parentId) => {
  return http.get<DeviceType[]>('/base/deviceType/list', { parentId })
}

/** 获取设备列表 */
export const fetchDeviceListByStationId = (query: RecordsParams<Device>) => {
  return http.get<RecordsResult<Device>>('/base/stationDevice/list', query)
}

/** 获取工位列表 */
export type Station = {
  id: number
  name: string
  code: string
}
export const fetchStationList = (query: RecordsParams<Station>) => {
  return http.get<RecordsResult<Station>>('/base/station/list', query)
}

/** --- 工艺详情 --- */
export type CraftDetails = {
  id: number
  processList: string
}
/** 获取工艺详情 */
export const fetchCraftDetails = (id: number) => {
  return http.get<any>('/base/craft/queryById', { id })
}

/** --- 工序列表 --- */
export type Process = {
  id: number
  name: string
  code: string
}
/** 获取工艺列表 */
export const fetchProcessList = (query: RecordsParams<Process>) => {
  return http.get<RecordsResult<Process>>('/base/process/list', query)
}

/** --- 作业指导书 --- */
export type WorkFile = {
  id: number
  materialId: number
  materialName: string
  materialCode: string
  workProcId: number
  workProcName: string
  workProcCode: string
  fileName: string
  filePath: string
}
/** 获取作业指导书列表 */
export const fetchWorkFileList = (query: RecordsParams<WorkFile>) => {
  return http.get<RecordsResult<WorkFile>>('/base/workingProcedureFiles/list', query)
}

/** --- 物料 --- */
export type Material = {
  id: number
  name: string
  code: string
  spec: string
  unit1: string
  type: string
}
/** 获取物料列表 */
export const fetchMaterialList = (query: RecordsParams<Material>) => {
  return http.get<RecordsResult<Material>>('/base/material/list', query)
}

/** 根据产线获取温湿度 */
export const fetchAcquisition = (lineId: number) => {
  return http.get('/equipment/cncSensorTah/queryByLineId', { lineId })
}

type SubProcessParams = {
  craftId: number | string
  reportType?: number
}

/** 根据子工艺路线获取子工序列表 */
export const fetchSubProcessListBySubCraftId = (data: SubProcessParams) => {
  return http.post<any>('/base/craft/queryCraftById', data)
}

/** 生成编码 */
export function generateCode(key: string) {
  return http.post<any>('/base/codingRule/generateCode', { key })
}

export function fetchOtherInAdd(data: any) {
  return http.post<any>('/storage/purchaseWarehouseInOrder/save', data)
}

export function fetchOtherOutAdd(data: any) {
  return http.post<any>('/storage/purchaseWarehouseOutOrder/saveOtherOutOrder', data)
}

export function fetchOtherOutVerify(data: any) {
  return http.post<any>('/app/storage/purchaseWarehouseOutOrder/confirmOut', data)
}

export function fetchAbnormalCallType(query: any) {
  return http.get<any>('/sys/abnormalCallType/list', query)
}

export function fetchAbnormalCallTypeAdd(data: any) {
  return http.post<any>('/sys/abnormalCall/add', data)
}

export function fetchAbnormalCallTypeEdit(data: any) {
  return http.post<any>('/sys/abnormalCall/edit', data)
}

export function fetchMessageList(query: any) {
  return http.get<any>('/sys/sysAnnouncementSend/getMyAnnouncementSend', query)
}

export function fetchNotificationReadByAnntId(anntId: any) {
  return http.post<any>('/sys/sysAnnouncementSend/editByAnntIdAndUserId', { anntId })
}

export function fetchPackingListAdd(data: any) {
  return http.post<any>('/storage/packingList/add', data)
}

export function fetchPackingList(query: any) {
  return http.get<any>('/storage/packingList/list', query)
}

export function fetchDefectiveDealAudit(id: number) {
  return http.get<any>(`/quality/qualityDefectiveOrder/examineById?id=${id}`)
}

export function fetchAbnormalCallDetails(id: any) {
  return http.get<any>('/sys/abnormalCall/queryById', { id })
}

export const fetchRuleCode = (key: string) => {
  return http.post<any>('/base/codingRule/generateCode', { key })
}

export const fetchBreakdownTypeList = (query: any) => {
  return http.get<any>('/base/baseDeviceBreakdownType/list', query)
}

export const fetchEnableDevice = (query: any) => {
  return http.post<any>('/base/device/enableDevice', query)
}

export const fetchDeviceDetails = (id: any) => {
  return http.get<any>('/base/device/queryById', { id })
}
