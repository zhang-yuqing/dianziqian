import { http } from '@/utils/http'

type PermissionResult = {
  /** 权限列表 */
  codeList: string[]
  /** 权限菜单 */
  menu: any[]
}

/** 获取权限菜单 */
export const getUserPermission = () => {
  return http.get<PermissionResult>('/sys/permissionNew/getUserPermissionByToken')
}
