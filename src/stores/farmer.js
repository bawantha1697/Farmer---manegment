import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { farmers, crops, sales } from '../mock/data'

export const useFarmerStore = defineStore('farmer', () => {
  const allFarmers = ref([...farmers])
  const allCrops = ref([...crops])
  const allSales = ref([...sales])

  const getFarmerById = computed(() => (id) => {
    return allFarmers.value.find(farmer => farmer.id === id)
  })

  const getCropsByFarmerId = computed(() => (farmerId) => {
    return allCrops.value.filter(crop => crop.farmerId === farmerId)
  })

  const totalFarmers = computed(() => allFarmers.value.length)
  const totalCrops = computed(() => allCrops.value.length)
  const totalSales = computed(() => allSales.value.length)

  const activeCrops = computed(() => 
    allCrops.value.filter(crop => crop.status === 'Growing').length
  )

  const totalRevenue = computed(() => {
    return allSales.value.reduce((sum, sale) => {
      const amount = parseFloat(sale.totalAmount.replace(/[$,]/g, ''))
      return sum + amount
    }, 0)
  })

  return {
    allFarmers,
    allCrops,
    allSales,
    getFarmerById,
    getCropsByFarmerId,
    totalFarmers,
    totalCrops,
    totalSales,
    activeCrops,
    totalRevenue
  }
})
