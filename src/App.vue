<script setup lang="ts">
import { Toaster } from 'vue-sonner'
import 'vue-sonner/style.css'
import Header from './components/layout/Header.vue'
</script>

<template>
  <Toaster position="top-center" />
  <div class="app-container">
    <Header />
    <router-view />
  </div>
</template>
