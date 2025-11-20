<script setup lang="ts">
import MenuComponent from '@/components/layouts/MenuComponent.vue'
import { ref, onMounted, onUnmounted } from 'vue'
import type { Link } from '@/types/link'

const isDesktop = ref<boolean>(true)
const showMenu = ref<boolean>(false)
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

const updateScreenSize = () => (isDesktop.value = window.innerWidth >= 1188)

onMounted(() => {
  updateScreenSize()
  window.addEventListener('resize', updateScreenSize)
})

onUnmounted(() => {
  window.removeEventListener('resize', updateScreenSize)
})
</script>

<template>
  <header class="lg:px-10 md:px-4 px-2">
    <div
      v-if="isDesktop"
      class="flex justify-between items-center"
    >
      <div>
        <img
          src="@/assets/logo/logo-v2.svg"
          alt="logo"
        />
      </div>
      <div>
        <ul class="flex uppercase xl:gap-8 md:gap-4 text-gray-400">
          <li v-for="link in links" :key="link.href">
            <a :href="link.href">{{ link.name }}</a>
          </li>
        </ul>
      </div>
      <div class="flex items-center justify-between xl:gap-4 md:gap-2">
        <button
          class="bg-accent bg-opacity-30 border-2 border-accent text-accent px-4 py-[6px] rounded-sm uppercase"
        >
          вход
        </button>
        <button class="bg-accent text-primary px-4 py-2 rounded-sm uppercase">Регистрация</button>
      </div>
    </div>
    <div
      v-else
      class="flex items-center justify-between"
    >
      <div>
        <img
          src="@/assets/logo/logo-v2.svg"
          alt="logo"
        />
      </div>
      <div
        @click="showMenu = !showMenu"
        class="flex flex-col items-center justify-center gap-1"
      >
        <div class="bg-white w-[30px] h-[3px] rounded-sm"></div>
        <div class="bg-white w-[30px] h-[3px] rounded-sm"></div>
        <div class="bg-white w-[30px] h-[3px] rounded-sm"></div>
      </div>
    </div>
    <MenuComponent v-if="showMenu" :links="links" @closeMenu="showMenu = false" />
  </header>
</template>

<style lang="scss" scoped></style>
