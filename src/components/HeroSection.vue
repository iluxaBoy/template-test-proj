<script setup lang="ts"></script>

<template>
  <div
    class="main flex flex-col-reverse gap-12 justify-center lg:justify-between items-center py-[100px] px-2 sm:px-[10vw]"
  >
    <div class="flex flex-col gap-4 items-start">
      <div>
        <h1 class="uppercase text-3xl font-bold">
          моментально <br />
          Копируй сделки <br />
          профи трейдеров
        </h1>
        <p class="text-gray-300 mt-4 text-xs sm:text-sm font-light">
          Начни копировать сделки с успешной командой профессиональных <br />
          трейдеров в автоматическом режиме.
        </p>
      </div>
      <div
        class="flex justify-between bg-secondary bg-opacity-50 rounded-sm w-full sm:w-[440px] px-[4px] py-[4px]"
      >
        <input
          type="text"
          placeholder="ВАШ E-MAIL"
          class="bg-transparent border-none text-white px-4 py-2 rounded-sm w-full outline-none"
        />
        <button class="bg-accent text-primary text-xs sm:text-sm px-2 py-1 rounded-sm uppercase">
          начать
        </button>
      </div>
      <p class="text-gray-700 mt-3 text-xs sm:text-sm">5 дней бесплатного пользования</p>
    </div>
    <div>
      <img
        class="w-[80vw] sm:w-[440px]"
        src="@/assets/mainAssets/HeroSecImg.png"
        alt=""
      />
    </div>
  </div>
</template>

<style lang="scss" scoped>
@media (min-width: 1188px) {
  .main {
    @apply flex-row items-start;
  }
}
</style>
