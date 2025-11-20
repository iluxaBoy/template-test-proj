<script setup lang="ts"></script>

<template>
  <div class="flex justify-center items-center px-2 py-12">
    <div class="flex flex-col gap-4">
      <div class="flex gap-4 sm:gap-8 flex-col mb-2 sm:mb-4">
        <h1 class="text-2xl sm:text-5xl">Тарифы</h1>
        <div class="flex bg-secondary bg-opacity-50 px-[2px] py-[2px] rounded-sm max-w-[412px]">
          <button class="uppercase rounded-sm bg-accent text-primary w-full py-1">СПОТ</button>
          <button class="uppercase text-accent w-full py-1">фьючерс</button>
        </div>
      </div>
      <div class="cards flex gap-4">
        <div class="card border rounded-sm border-secondary max-w-[412px] px-2 py-4 sm:px-4 sm:py-6">
          <h2 class="text-2xl sm:text-3xl mb-12">STANDART</h2>
          <ul class="flex flex-col gap-2">
            <li>Ручной трейдинг</li>
            <li>Автоматическое или полуавтоматическое копирование сделок</li>
            <li>Личный кабинет со статистикой</li>
            <li>Среднесрочные сделки с уровнями набора портфеля</li>
          </ul>
          <div class="flex flex-col gap-4 mt-16">
            <div class="flex items-center justify-between">
              <h2 class="relative text-2xl">
                <span>$234</span>
                <span class="absolute top-[-5px] text-[12px] text-green-400">-35%</span>
              </h2>
              <button class="bg-gray-700 text-[12px] text-white px-2 py-1 rounded-sm">
                12 месяцев
              </button>
            </div>
            <button
              class="flex flex-col items-center justify-center bg-accent text-primary px-6 py-2 rounded-sm w-full"
            >
              <span class="text-[18px]">Попробовать</span>
              <span class="text-[12px] text-gray-600">5 дней бесплатно</span>
            </button>
          </div>
        </div>
        <div class="card bg-secondary rounded-sm max-w-[412px] px-2 py-4 sm:px-4 sm:py-6">
          <h2 class="text-2xl sm:text-3xl mb-12 uppercase">vip</h2>
          <ul class="vip flex flex-col gap-2">
            <li>Ручной трейдинг</li>
            <li>Автоматическое или полуавтоматическое копирование сделок</li>
            <li>Личный кабинет со статистикой</li>
            <li>Среднесрочные сделки с уровнями набора портфеля</li>
          </ul>
          <div class="flex flex-col gap-4 mt-16">
            <div class="flex items-center justify-between">
              <h2 class="relative text-2xl">
                <span>$234</span>
                <span class="absolute top-[-5px] text-[12px] text-green-400">-35%</span>
              </h2>
              <button class="bg-white bg-opacity-40 text-[12px] text-white px-2 py-1 rounded-sm">
                12 месяцев
              </button>
            </div>
            <button
              class="flex flex-col items-center justify-center bg-accent text-primary px-6 py-2 rounded-sm w-full"
            >
              <span class="text-[18px]">Попробовать</span>
              <span class="text-[12px] text-gray-600">5 дней бесплатно</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.vip {
  li {
    @apply border-gray-400;
  }
}
li {
  @apply flex gap-2 border-b-[1px] border-dashed border-gray-700;
}
li::before {
  content: '✓';
  display: block;
  width: 1em;
}
@media (max-width: 892px) {
  .cards {
    @apply flex-col;
    .card {
      @apply w-[342px];
    }
  }
}
</style>
