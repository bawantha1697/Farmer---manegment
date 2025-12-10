<template>
  <aside class="w-64 bg-gray-800 text-white min-h-screen">
    <div class="p-4">
      <nav class="space-y-2">
        <router-link
          v-for="item in menuItems"
          :key="item.path"
          :to="item.path"
          class="flex items-center px-4 py-3 rounded-lg hover:bg-gray-700 transition-colors"
          :class="{ 'bg-gray-700': isActive(item.path) }"
        >
          <span class="text-xl mr-3">{{ item.icon }}</span>
          <span>{{ item.name }}</span>
        </router-link>
      </nav>
    </div>
  </aside>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

const menuItems = [
  { name: 'Dashboard', path: '/', icon: '📊' },
  { name: 'Farmers', path: '/farmers', icon: '👨‍🌾' },
  { name: 'Crops', path: '/crops', icon: '🌾' },
  { name: 'Sales', path: '/sales', icon: '💰' },
]

const isActive = (path) => {
  if (path === '/') {
    return route.path === '/'
  }
  return route.path.startsWith(path)
}
</script>
