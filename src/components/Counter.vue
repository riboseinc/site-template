<script setup>
import { ref } from "vue";
const n = ref(0);
</script>

<template>
  <button
    type="button"
    class="px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-50"
    @click="n++"
  >
    count: {{ n }}
  </button>
</template>
