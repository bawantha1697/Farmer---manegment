<template>
  <div class="p-6">
    <div class="flex justify-between items-center mb-6">
      <h1 class="text-3xl font-bold text-gray-800">Sales</h1>
      <button class="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors">
        + Record Sale
      </button>
    </div>

    <!-- Sales Summary -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
      <Card title="Total Sales" custom-class="bg-blue-50">
        <div class="text-3xl font-bold text-blue-600">{{ farmerStore.totalSales }}</div>
      </Card>
      
      <Card title="Total Revenue" custom-class="bg-green-50">
        <div class="text-3xl font-bold text-green-600">${{ formatNumber(farmerStore.totalRevenue) }}</div>
      </Card>
      
      <Card title="Average Sale" custom-class="bg-purple-50">
        <div class="text-3xl font-bold text-purple-600">
          ${{ farmerStore.totalSales > 0 ? formatNumber(farmerStore.totalRevenue / farmerStore.totalSales) : '0.00' }}
        </div>
      </Card>
    </div>

    <!-- Sales Table -->
    <Card>
      <Table :columns="columns" :data="farmerStore.allSales">
        <template #cell-actions="{ row }">
          <div class="flex space-x-2">
            <button class="px-3 py-1 bg-blue-500 hover:bg-blue-600 text-white text-xs rounded transition-colors">
              View
            </button>
            <button class="px-3 py-1 bg-green-500 hover:bg-green-600 text-white text-xs rounded transition-colors">
              Invoice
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
  { key: 'cropName', label: 'Crop' },
  { key: 'farmerName', label: 'Farmer' },
  { key: 'quantity', label: 'Quantity' },
  { key: 'pricePerKg', label: 'Price/Kg' },
  { key: 'totalAmount', label: 'Total Amount' },
  { key: 'saleDate', label: 'Sale Date' },
  { key: 'buyer', label: 'Buyer' },
  { key: 'actions', label: 'Actions' }
]

const formatNumber = (num) => {
  return num.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}
</script>
