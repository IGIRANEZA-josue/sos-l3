<template>
  <div>
    <Navbar v-if="!hideLayout" />
    <RouterView />
    <Footer v-if="!hideLayout" />
  </div>
</template>

<script setup>
import { RouterView, useRoute } from 'vue-router'
import Navbar from './components/navbar.vue' 
import Footer from './components/Footer.vue'
import { computed } from 'vue';

const route=useRoute()
const hideLayout=computed(()=>['Dashboard'].includes(route.name))
</script>