<script setup lang="ts"></script>

<template>
  <div
    class="main flex flex-row items-start justify-between bg-white px-10 md:px-20 py-10 md:py-20"
  >
    <div class="text-black">
      <h1 class="uppercase text-3xl font-bold">о компании</h1>
      <p class="w-[350px] md:w-[414px] mt-4 text-[14px] sm:text-sm font-light">
        Мы опытная команда, для которой трейдинг – профессия. TradeBlade является авторизованным
        официальным брокером биржи Binance. <br /><br />
        Он представляет пользователям множество преимуществ, таких как более високая скорость
        синхронизации API и возможность создать учетную запись Binance через платформу TradeBlade
        всего в 1 клик.
      </p>
    </div>
    <div
      class="email-box flex flex-col gap-2 sm:gap-4 mb-[-100px] sm:w-[500px] items-center bg-secondary px-4 py-2 sm:px-14 sm:py-8 rounded-sm text-white text-xs sm:text-sm font-light mt-8"
    >
      <p class="text-center text-[14px]">
        Попробуйте сейчас и получите <br />
        5 дней бесплатного пользования
      </p>
      <div
        class="flex flex-col sm:flex-row gap-1 justify-between sm:bg-[#4A3BB3] rounded-sm w-full px-[4px] py-[4px]"
      >
        <input
          type="text"
          placeholder="ВАШ E-MAIL"
          class="bg-transparent border-none bg-[#4A3BB3] text-white px-4 py-2 rounded-sm w-full outline-none"
        />
        <button class="bg-accent text-primary text-xs sm:text-sm px-2 py-1 rounded-sm uppercase">
          попробовaть
        </button>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
@media (max-width: 1100px) {
  .main {
    @apply flex-col items-center;
  }
}
</style>
