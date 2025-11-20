<script setup lang="ts"></script>

<template>
  <div class="relative bg-secondary p-4 min-w-[300px] overflow-hidden">
    <div class="absolute top-[-20px] right-[-40px] bg-primary w-[80px] h-[50px] rotate-45"></div>
    <img
      class="absolute top-0 right-[-5px]"
      src="@/assets/mainAssets/logoBG.svg"
      alt=""
    />
    <div>
      <h1 class="text-[20px]">NEAR/USDT</h1>
      <p>SPOT · 1 мин. назад</p>
    </div>
    <div class="mt-16">
      <p class="uppercase">Прибыль</p>
      <h1 class="text-accent text-[20px]">58.6206% ↑</h1>
      <div class="flex justify-between">
        <p>Цель 4</p>
        <p class="opacity-50 !text-[10px]">Дата входа 06.10.2022</p>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
p {
  @apply text-gray-300 text-xs;
}
</style>
