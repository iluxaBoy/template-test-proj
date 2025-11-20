<script setup lang="ts"></script>

<template>
  <div class="flex items-center justify-center px-4 sm:px-10 py-12">
    <div class="flex gap-12 flex-col">
      <h1 class="uppercase text-xl sm:text-3xl font-bold">отзывы учасников комьюнити</h1>
      <div class="flex justify-center flex-wrap max-w-[1060px] gap-4">
        <div
          v-for="index in 4"
          :key="index"
          class="flex items-center px-4 py-2 gap-2 rounded-sm bg-gray-700 w-full sm:w-[520px]"
        >
          <div>
            <img
              class="w-[240px]"
              src="@/assets/mainAssets/Frame.png"
              alt="img"
            />
          </div>
          <div>
            <h2>@ArtemGuriev</h2>
            <p class="mb-2 text-[8px] opacity-50">Общая прибыль 3043.27 USD</p>
            <p class="text-[14px]">
              Я запустил спот-бота 5 января. За 25 дней я заработал более 3 тысяч на спотеa без
              единого убытка и без страха ликвидации. Большое спасибо TradeBlade за создание такого
              замечательного бота.
            </p>
          </div>
        </div>
        <button class="border border-accent text-accent px-4 py-2 rounded-sm uppercase mt-9">
          Показать все отзывы
        </button>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped></style>
