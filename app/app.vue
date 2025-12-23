<template>
  <div class="app-container">
    <h2>设备管理系统</h2>

    <div class="toolbar">
      <el-button @click="expandAll">展开全部</el-button>
      <el-button @click="collapseAll">折叠全部</el-button>
      <el-button @click="checkAll">全选</el-button>
      <el-button @click="uncheckAll">全部不选</el-button>
      <el-button @click="getSelected">获取选中项</el-button>
    </div>

    <div class="tree-wrapper">
      <DeviceTree
        ref="treeRef"
        :data="deviceTreeData"
        :default-expanded-keys="[1, 2]"
        :show-checkbox="true"
        @node-click="handleTreeNodeClick"
        @view-detail="handleViewDetail"
        @edit="handleEditDevice"
      />
    </div>
  </div>
</template>

<script setup lang="ts">

  import DeviceTree from "../components/DeviceTree.vue"
import { ref } from 'vue'
import type { DeviceTreeItem } from '../types/device-tree'

// Tree 组件引用
const treeRef = ref()

// 模拟设备树数据
const deviceTreeData = ref<DeviceTreeItem[]>([
  {
    id: 1,
    label: '华东区域',
    type: 'region',
    children: [
      {
        id: 2,
        label: '上海总部',
        type: 'building',
        children: [
          {
            id: 3,
            label: '1号楼',
            type: 'floor',
            children: [
              {
                id: 4,
                label: '服务器集群-01',
                type: 'device',
                status: 'online'
              },
              {
                id: 5,
                label: '网络设备-01',
                type: 'device',
                status: 'offline',
                disabled: true
              }
            ]
          },
          {
            id: 6,
            label: '2号楼',
            type: 'floor',
            children: [
              {
                id: 7,
                label: '存储设备-01',
                type: 'device',
                status: 'maintenance'
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 8,
    label: '华南区域',
    type: 'region',
    children: [
      {
        id: 9,
        label: '深圳分公司',
        type: 'building',
        children: [
          {
            id: 10,
            label: 'A栋',
            type: 'floor',
            children: [
              {
                id: 11,
                label: '工作站-01',
                type: 'device',
                status: 'online'
              }
            ]
          }
        ]
      }
    ]
  }
])

// 处理树节点点击
const handleTreeNodeClick = (data: DeviceTreeItem) => {
  console.log('点击节点:', data)
}

// 查看设备详情
const handleViewDetail = (data: DeviceTreeItem) => {
  console.log('查看设备详情:', data)
  // 这里可以打开详情弹窗
}

// 编辑设备
const handleEditDevice = (data: DeviceTreeItem) => {
  console.log('编辑设备:', data)
  // 这里可以打开编辑表单
}

// 获取选中的设备
const getSelected = () => {
  const checkedNodes = treeRef.value?.getCheckedNodes()
  console.log('获取选中的设备:', checkedNodes)
}

// 展开全部
const expandAll = () => {
  // 获取所有节点的 ID
  const allKeys: (string | number)[] = []
  const collectKeys = (items: DeviceTreeItem[]) => {
    items.forEach(item => {
      allKeys.push(item.id)
      if (item.children) {
        collectKeys(item.children)
      }
    })
  }
  collectKeys(deviceTreeData.value)
  treeRef.value?.setExpandedKeys(allKeys)
  console.log('展开全部')
}

// 折叠全部
const collapseAll = () => {
  treeRef.value?.setExpandedKeys([])
  console.log('折叠全部')
}

// 全选
const checkAll = () => {
  treeRef.value?.checkAll()
  console.log('全选')
}

// 全部不选
const uncheckAll = () => {
  treeRef.value?.uncheckAll()
  console.log('全部不选')
}
</script>

<style scoped>
.app-container {
  padding: 20px;
  max-width: 1200px;
  margin: 0 auto;
}

.toolbar {
  margin-bottom: 20px;
}

.tree-wrapper {
  border: 1px solid #e4e7ed;
  border-radius: 4px;
  padding: 10px;
  min-height: 500px;
}
</style>
