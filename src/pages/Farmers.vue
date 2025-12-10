<template>
  <div class="p-6">
    <div class="flex justify-between items-center mb-6">
      <h1 class="text-3xl font-bold text-gray-800">Farmers</h1>
      <button class="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors">
        + Add Farmer
      </button>
    </div>

    <Card>
      <Table :columns="columns" :data="farmerStore.allFarmers">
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
  { key: 'name', label: 'Name' },
  { key: 'email', label: 'Email' },
  { key: 'phone', label: 'Phone' },
  { key: 'location', label: 'Location' },
  { key: 'landSize', label: 'Land Size' },
  { key: 'joinedDate', label: 'Joined Date' },
  { key: 'actions', label: 'Actions' }
]
</script>
