<script setup lang="ts"></script>

<template>
  <div
    class="main flex flex-row items-start justify-between gap-8 px-4 py-12"
  >
    <h1 class="uppercase text-2xl font-bold text-left">
      tradeblade <br class="br"/>
      это
    </h1>
    <div class="sm:w-[60vw]">
      <ul class="flex flex-col sm:flex-wrap sm:flex-row gap-4">
        <li
          v-for="index in 5"
          :key="index"
          class="flex items-start gap-6"
        >
          <div>
            <img
              src="@/assets/startSec/Frame1.svg"
              alt="icon"
              class="w-[40px]"
            />
          </div>
          <div class="flex flex-col gap-2 w-[220px]">
            <h2 class="text-[16px] font-bold">Копи–трейдинг 24/7</h2>
            <p class="text-[12px] font-light">
              Copy–Trading позволяет следить за сделками команды и получать прибыль 24/7 без
              каких–либо усилий или проблем для вас.
            </p>
          </div>
        </li>
      </ul>
    </div>
  </div>
</template>

<style lang="scss" scoped>
@media (max-width: 1000px) {
  .main{
    @apply flex-col items-center;
    .br{
      @apply hidden;
    }

  }
}
</style>
