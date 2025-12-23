<template>
  <div class="device-tree-container">
    <ClientOnly>
      <el-tree
        ref="treeRef"
        :data="treeData"
        :props="defaultProps"
        :default-expanded-keys="defaultExpandedKeys"
        :default-checked-keys="defaultCheckedKeys"
        :show-checkbox="showCheckbox"
        node-key="id"
        highlight-current
        :indent="indent"
        :expand-on-click-node="false"
        @node-click="handleNodeClick"
        @check="handleCheck"
      >
        <template #default="scope">
          <div v-if="scope?.node && scope?.data" class="custom-tree-node" :class="`tree-level-${scope.node.level}`">
            <!-- 根据层级显示不同图标 -->
            <span class="node-icon">
              <el-icon v-if="scope.node.level === 1">
                <Location />
              </el-icon>
              <el-icon v-else-if="scope.node.level === 2">
                <OfficeBuilding />
              </el-icon>
              <el-icon v-else-if="scope.node.level === 3">
                <Histogram />
              </el-icon>
              <el-icon v-else>
                <Cpu />
              </el-icon>
            </span>

            <!-- 节点标签 -->
            <span class="node-label" :class="{ 'disabled-node': scope.data.disabled }">
              {{ scope.data.label }}
            </span>

            <!-- 设备状态指示 -->
            <span v-if="scope.data.status" class="status-indicator" :class="scope.data.status">
              <el-icon v-if="scope.data.status === 'online'"><SuccessFilled /></el-icon>
              <el-icon v-else-if="scope.data.status === 'offline'"><WarningFilled /></el-icon>
              <el-icon v-else><InfoFilled /></el-icon>
            </span>

            <!-- 操作按钮 -->
            <span v-if="scope.node.level === 4" class="node-actions">
              <el-button type="primary" link size="small" @click.stop="handleViewDetail(scope.data)">
                详情
              </el-button>
              <el-button type="primary" link size="small" @click.stop="handleEdit(scope.data)">
                编辑
              </el-button>
            </span>
          </div>
        </template>
      </el-tree>
      <template #fallback>
        <div class="loading-state">加载中...</div>
      </template>
    </ClientOnly>
  </div>
</template>

<script setup lang="ts">
import { ref, /* withDefaults */ } from 'vue'
import { ElMessage } from 'element-plus'
import type { DeviceTreeItem, TreeProps } from '../types/device-tree'

const props = withDefaults(defineProps<TreeProps>(), {
  defaultExpandedKeys: () => [],
  defaultCheckedKeys: () => [],
  showCheckbox: false,
  nodeKey: 'id',
  indent: 20
})

const emit = defineEmits<{
  nodeClick: [data: DeviceTreeItem, node: any]
  check: [data: DeviceTreeItem, checked: boolean]
  viewDetail: [data: DeviceTreeItem]
  edit: [data: DeviceTreeItem]
}>()

const treeRef = ref<any>()
const treeData = ref<DeviceTreeItem[]>(props.data)

const defaultProps = {
  children: 'children',
  label: 'label',
  disabled: 'disabled'
}

// 处理节点点击
const handleNodeClick = (data: DeviceTreeItem, node: any) => {
  if (data.disabled) {
    ElMessage.warning('该节点已被禁用')
    return
  }
  emit('nodeClick', data, node)
}

// 处理节点选择
const handleCheck = (data: DeviceTreeItem, checked: boolean) => {
  emit('check', data, checked)
}

// 查看详情
const handleViewDetail = (data: DeviceTreeItem) => {
  emit('viewDetail', data)
}

// 编辑设备
const handleEdit = (data: DeviceTreeItem) => {
  emit('edit', data)
}

// 公开方法:获取选中的节点
const getCheckedNodes = () => {
  return treeRef.value?.getCheckedNodes()
}

// 公开方法:获取选中的键
const getCheckedKeys = () => {
  return treeRef.value?.getCheckedKeys()
}

// 公开方法:设置选中的节点
const setCheckedKeys = (keys: (string | number)[]) => {
  treeRef.value?.setCheckedKeys(keys)
}

// 公开方法:获取展开的键
const getExpandedKeys = () => {
  return treeRef.value?.store?.getNodeKeys() || []
}

// 公开方法:设置展开的节点
const setExpandedKeys = (keys: (string | number)[]) => {
  if (!treeRef.value?.store) return

  // 获取所有节点
  const allNodes = treeRef.value.store.nodesMap
  const keySet = new Set(keys)

  // 遍历所有节点，设置展开状态
  Object.values(allNodes).forEach((node: any) => {
    const shouldExpand = keySet.has(node.key)
    node.expanded = shouldExpand
  })
}

// 公开方法:全选所有节点
const checkAll = () => {
  if (!treeRef.value?.store) return

  const allKeys: (string | number)[] = []
  const collectKeys = (items: DeviceTreeItem[]) => {
    items.forEach(item => {
      allKeys.push(item.id)
      if (item.children) {
        collectKeys(item.children)
      }
    })
  }
  collectKeys(treeData.value)
  treeRef.value?.setCheckedKeys(allKeys)
}

// 公开方法:取消选择所有节点
const uncheckAll = () => {
  treeRef.value?.setCheckedKeys([])
}

defineExpose({
  getCheckedNodes,
  getCheckedKeys,
  setCheckedKeys,
  getExpandedKeys,
  setExpandedKeys,
  checkAll,
  uncheckAll
})
</script>

<style scoped lang="scss">
.device-tree-container {
  width: 100%;
  padding: 10px;

  .loading-state {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 40px;
    color: #909399;
    font-size: 14px;
  }

  .custom-tree-node {
    display: flex;
    align-items: center;
    width: 100%;
    padding: 4px 0;
    font-size: 14px;

    .node-icon {
      margin-right: 6px;
      display: flex;
      align-items: center;
    }

    .node-label {
      flex: 1;
      margin-right: 8px;

      &.disabled-node {
        color: #c0c4cc;
        cursor: not-allowed;
      }
    }

    .status-indicator {
      margin-right: 8px;

      &.online {
        color: #67c23a;
      }

      &.offline {
        color: #f56c6c;
      }

      &.maintenance {
        color: #e6a23c;
      }
    }

    .node-actions {
      opacity: 0;
      transition: opacity 0.3s;
    }

    &:hover .node-actions {
      opacity: 1;
    }
  }

  // 不同层级的样式区分
  :deep(.tree-level-1) {
    font-weight: bold;
    font-size: 15px;
  }

  :deep(.tree-level-2) {
    font-weight: 600;
    font-size: 14px;
  }

  :deep(.tree-level-3) {
    font-size: 14px;
  }

  :deep(.tree-level-4) {
    font-size: 13px;
  }
}
</style>
