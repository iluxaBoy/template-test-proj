<script setup lang="ts">
import type { Link } from '@/types/link'

const links: Link[] = [
  {
    name: 'Цифры',
    href: '#dealsSec',
  },
  {
    name: 'Сделки онлайн',
    href: '#dealsSec',
  },
  {
    name: 'о компании',
    href: '#companySec',
  },
  {
    name: 'как начать',
    href: '#startSec',
  },
  {
    name: 'тарифы',
    href: '#tariffsSec',
  },
  {
    name: 'отзывы',
    href: '#reviewsSec',
  },
  {
    name: 'FAQ',
    href: '#faqSec',
  },
]
</script>

<template>
  <div>
    <div
      class="flex flex-col lg:flex-row lg:justify-between items-center gap-4 bg-secondary w-full p-2 sm:p-8"
    >
      <h1 class="text-sm sm:text-[24px]">
        Начните прямо сейчас с бесплатным <br />
        5–и дневным пробным периодом!
      </h1>
      <div
        class="flex flex-col lg:flex-row gap-1 justify-between lg:bg-[#4C3BB2] rounded-sm w-full lg:w-[440px] p-[2px]"
      >
        <input
          type="text"
          placeholder="ВАШ E-MAIL"
          class="border-none bg-[#4C3BB2] lg:bg-transparent text-white px-4 py-2 rounded-sm w-full outline-none"
        />
        <button class="bg-accent text-primary text-xs lg:text-sm px-2 py-1 rounded-sm uppercase">
          зарегистрироваться
        </button>
      </div>
    </div>
    <div class="flex flex-col sm:flex-row h-[300px] px-2 py-4 sm:px-4 sm:py-8">
      <div class="flex h-full w-full flex-row sm:flex-col justify-between items-start gap-4">
        <span class="text-gray-600 uppercase">Быстрая навигация</span>
        <ul class="flex flex-col lg:flex-row gap-4 uppercase">
          <li
            v-for="link in links"
            :key="link.href"
          >
            <a
              :href="link.href"
              class="text-gray-400"
              >{{ link.name }}</a
            >
          </li>
        </ul>
      </div>
      <div class="h-[1px] w-full sm:h-full sm:w-[1px] bg-gray-600"></div>
      <div class="flex w-full sm:w-[600px] flex-col justify-between items-start sm:items-end">
        <img
          src="@/assets/logo/logo-v2.svg"
          alt="logo"
          class="w-[164px]"
        />
        <span class="text-gray-600">© 2022 TradeBlade. All rights reserved</span>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped></style>
