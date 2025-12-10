import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null)
  const isAuthenticated = ref(false)

  const login = (credentials) => {
    // Mock login - in a real app, this would call an API
    if (credentials.email && credentials.password) {
      user.value = {
        id: 1,
        name: 'Admin User',
        email: credentials.email
      }
      isAuthenticated.value = true
      return true
    }
    return false
  }

  const logout = () => {
    user.value = null
    isAuthenticated.value = false
  }

  return {
    user,
    isAuthenticated,
    login,
    logout
  }
})
