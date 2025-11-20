<script setup lang="ts"></script>

<template>
  <div class="bg-white px-0 md:px-[200px] py-12">
    <ul class="flex flex-wrap gap-4 justify-center items-center uppercase">
      <li>
        <h1>Цифры</h1>
        <p>Cентябрь 2022</p>
      </li>
      <li>
        <p>Торговой прибыли</p>
        <h1>2756%</h1>
      </li>
      <li>
        <p>фьючерсных и спотовых сделок</p>
        <h1>67</h1>
      </li>
      <li>
        <p>прибыль подписчиков</p>
        <h1>375000</h1>
      </li>
    </ul>
  </div>
</template>

<style lang="scss" scoped>
h1 {
  @apply text-secondary sm:text-[24px] text-2xl font-medium;
}
h1:first-child {
  @apply text-black text-2xl sm:text-[28px] font-bold;
}
p {
  @apply text-gray-400 text-[8px] sm:text-[12px] sm:w-[160px];
}
p:first-child {
  @apply text-gray-400 text-[8px] sm:text-[14px];
}
</style>
