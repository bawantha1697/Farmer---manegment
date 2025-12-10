<template>
  <div class="p-6">
    <h1 class="text-3xl font-bold text-gray-800 mb-6">Dashboard</h1>
    
    <!-- Stats Cards -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <Card title="Total Farmers" custom-class="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
        <div class="text-4xl font-bold">{{ farmerStore.totalFarmers }}</div>
      </Card>
      
      <Card title="Total Crops" custom-class="bg-gradient-to-br from-green-500 to-green-600 text-white">
        <div class="text-4xl font-bold">{{ farmerStore.totalCrops }}</div>
      </Card>
      
      <Card title="Active Crops" custom-class="bg-gradient-to-br from-yellow-500 to-yellow-600 text-white">
        <div class="text-4xl font-bold">{{ farmerStore.activeCrops }}</div>
      </Card>
      
      <Card title="Total Revenue" custom-class="bg-gradient-to-br from-purple-500 to-purple-600 text-white">
        <div class="text-4xl font-bold">${{ formatNumber(farmerStore.totalRevenue) }}</div>
      </Card>
    </div>

    <!-- Recent Activity -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card title="Recent Farmers">
        <div class="space-y-3">
          <div 
            v-for="farmer in recentFarmers" 
            :key="farmer.id"
            class="flex justify-between items-center p-3 bg-gray-50 rounded-lg"
          >
            <div>
              <p class="font-semibold text-gray-800">{{ farmer.name }}</p>
              <p class="text-sm text-gray-600">{{ farmer.location }}</p>
            </div>
            <span class="text-sm text-gray-500">{{ farmer.landSize }}</span>
          </div>
        </div>
      </Card>

      <Card title="Recent Sales">
        <div class="space-y-3">
          <div 
            v-for="sale in recentSales" 
            :key="sale.id"
            class="flex justify-between items-center p-3 bg-gray-50 rounded-lg"
          >
            <div>
              <p class="font-semibold text-gray-800">{{ sale.cropName }}</p>
              <p class="text-sm text-gray-600">{{ sale.farmerName }}</p>
            </div>
            <span class="text-sm font-bold text-green-600">{{ sale.totalAmount }}</span>
          </div>
        </div>
      </Card>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import Card from '../components/Card.vue'
import { useFarmerStore } from '../stores/farmer'

const farmerStore = useFarmerStore()

const recentFarmers = computed(() => farmerStore.allFarmers.slice(0, 5))
const recentSales = computed(() => farmerStore.allSales.slice(0, 5))

const formatNumber = (num) => {
  return num.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}
</script>
