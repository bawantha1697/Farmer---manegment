<template>
  <nav class="bg-green-700 text-white shadow-lg">
    <div class="container mx-auto px-4">
      <div class="flex items-center justify-between h-16">
        <div class="flex items-center">
          <span class="text-xl font-bold">🌾 Farmer Management System</span>
        </div>
        <div class="flex items-center space-x-4">
          <span class="text-sm">Welcome, {{ userName }}</span>
          <button 
            @click="logout"
            class="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-md text-sm font-medium transition-colors"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const router = useRouter()
const authStore = useAuthStore()

const userName = computed(() => authStore.user?.name || 'Admin')

const logout = () => {
  authStore.logout()
  router.push('/login')
}
</script>
