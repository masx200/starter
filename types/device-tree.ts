export interface DeviceTreeItem {
  id: string | number
  label: string
  type: 'region' | 'building' | 'floor' | 'device' // 设备类型:区域/楼栋/楼层/设备
  status?: 'online' | 'offline' | 'maintenance' // 设备状态
  disabled?: boolean
  children?: DeviceTreeItem[]
}

export interface TreeProps {
  data: DeviceTreeItem[]
  defaultExpandedKeys?: (string | number)[]
  defaultCheckedKeys?: (string | number)[]
  showCheckbox?: boolean
  nodeKey?: string
  indent?: number
}
