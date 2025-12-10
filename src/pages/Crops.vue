<template>
  <div class="p-6">
    <div class="flex justify-between items-center mb-6">
      <h1 class="text-3xl font-bold text-gray-800">Crops</h1>
      <button class="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors">
        + Add Crop
      </button>
    </div>

    <Card>
      <Table :columns="columns" :data="farmerStore.allCrops">
        <template #cell-status="{ value }">
          <span 
            class="px-2 py-1 text-xs rounded-full"
            :class="{
              'bg-green-100 text-green-800': value === 'Growing',
              'bg-blue-100 text-blue-800': value === 'Harvested'
            }"
          >
            {{ value }}
          </span>
        </template>
        <template #cell-actions="{ row }">
          <div class="flex space-x-2">
            <button class="px-3 py-1 bg-blue-500 hover:bg-blue-600 text-white text-xs rounded transition-colors">
              View
            </button>
            <button class="px-3 py-1 bg-yellow-500 hover:bg-yellow-600 text-white text-xs rounded transition-colors">
              Edit
            </button>
          </div>
        </template>
      </Table>
    </Card>
  </div>
</template>

<script setup>
import Card from '../components/Card.vue'
import Table from '../components/Table.vue'
import { useFarmerStore } from '../stores/farmer'

const farmerStore = useFarmerStore()

const columns = [
  { key: 'id', label: 'ID' },
  { key: 'name', label: 'Crop Name' },
  { key: 'farmerName', label: 'Farmer' },
  { key: 'season', label: 'Season' },
  { key: 'area', label: 'Area' },
  { key: 'plantedDate', label: 'Planted Date' },
  { key: 'expectedHarvest', label: 'Expected Harvest' },
  { key: 'status', label: 'Status' },
  { key: 'actions', label: 'Actions' }
]
</script>
