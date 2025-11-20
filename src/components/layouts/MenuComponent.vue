<script setup lang="ts">
import { defineEmits } from 'vue'
import type { Link } from '@/types/link'

const props = defineProps<{
  links: Link[]
}>()

const emit = defineEmits(['closeMenu'])
const closeMenu = () => emit('closeMenu')
</script>

<template>
  <div class="flex w-full flex-col bg-secondary p-4 absolute top-0 right-0 pt-12">
    <div class="flex justify-end mb-4">
      <div
        @click="closeMenu"
        class="relative w-[20px] h-[20px]"
      >
        <div class="bg-white w-[20px] h-[3px] rounded-sm rotate-45 absolute"></div>
        <div class="bg-white w-[20px] h-[3px] rounded-sm rotate-[-45deg] absolute"></div>
      </div>
    </div>
    <div>
      <ul
        class="flex flex-col items-start justify-center gap-4 uppercase xl:gap-8 md:gap-4 text-gray-200"
      >
        <li
          v-for="link in props.links"
          :key="link.href"
        >
          <a
            @click="closeMenu"
            :href="link.href"
            >{{ link.name }}</a
          >
        </li>
      </ul>
    </div>
    <div class="flex items-center gap-4 mt-12">
      <button class="bg-accent text-primary px-4 py-2 rounded-sm uppercase">Регистрация</button>
      <button
        class="bg-accent bg-opacity-30 border-2 border-accent text-accent px-4 py-[6px] rounded-sm uppercase"
      >
        вход
      </button>
    </div>
  </div>
</template>
