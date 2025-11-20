<script setup lang="ts">
import CardComponent from '@/components/CardComponent.vue'
</script>

<template>
  <div class="flex flex-col gap-4 md:gap-12 py-6 md:py-[100px]">
    <div class="sm:pl-[100px] pl-2">
      <h1 class="text-3xl sm:text-5xl">Прошедшие сделки</h1>
      <div class="flex items-center gap-2">
        <div class="bg-green-500 rounded-full w-[10px] h-[10px]"></div>
        <p class="text-green-500">Online</p>
      </div>
    </div>
    <div class="flex overflow-x-scroll gap-4 pl-2 sm:pl-[100px] pb-8">
      <CardComponent
        v-for="index in 10"
        :key="index"
      />
    </div>
  </div>
</template>

<style lang="scss" scoped></style>
