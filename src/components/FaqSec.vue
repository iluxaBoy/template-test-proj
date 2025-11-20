<script setup lang="ts">
import { ref } from 'vue'

interface FaqItem {
  question: string
  answer: string
}

const faqItems = ref<FaqItem[]>([
  {
    question: 'Что такое TradeBlade',
    answer:
      'Мы опытная команда, для которой трейдинг – профессия. TradeBlade является авторизованным официальным брокером биржи Binance. <br> <br>Он представляет пользователям множество преимуществ, таких как более високая скорость синхронизации API и возможность создать учетную запись Binance через платформу TradeBlade всего в 1 клик.',
  },
  {
    question: 'Что TradeBlade предлагает инвесторам',
    answer:
      'Мы опытная команда, для которой трейдинг – профессия. TradeBlade является авторизованным официальным брокером биржи Binance. <br> <br>Он представляет пользователям множество преимуществ, таких как более високая скорость синхронизации API и возможность создать учетную запись Binance через платформу TradeBlade всего в 1 клик.',
  },
  {
    question: 'Должен ли я перевести свои средства на TradeBlade',
    answer:
      'Мы опытная команда, для которой трейдинг – профессия. TradeBlade является авторизованным официальным брокером биржи Binance. <br> <br>Он представляет пользователям множество преимуществ, таких как более високая скорость синхронизации API и возможность создать учетную запись Binance через платформу TradeBlade всего в 1 клик.',
  },
])

const openItems = ref<Set<number>>(new Set())

const toggleItem = (index: number) => {
  if (openItems.value.has(index)) {
    openItems.value.delete(index)
  } else {
    openItems.value.add(index)
  }
}

const isOpen = (index: number) => openItems.value.has(index)
</script>

<template>
  <div class="px-4 py-12 sm:py-24 bg-white text-black">
    <div class="flex flex-col items-start max-w-4xl mx-auto">
      <h2 class="text-3xl sm:text-5xl font-bold text-start mb-8">Часто задаваемые вопросы</h2>

      <div class="space-y-4 w-full">
        <div
          v-for="(item, index) in faqItems"
          :key="index"
          class="rounded-sm bg-gray-200 overflow-hidden hover:bg-secondary hover:text-white transition-colors duration-200"
        >
          <button
            @click="toggleItem(index)"
            class="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-secondary hover:bg-opacity-50 transition-colors duration-200"
          >
            <span class="font-medium text-lg">{{ item.question }}</span>
            <span
              class="text-2x text-gray-400 transition-transform duration-200"
              :class="{ 'rotate-45': isOpen(index) }"
            >
              +
            </span>
          </button>

          <div
            v-show="isOpen(index)"
            class="px-6 pb-4 leading-relaxed"
            v-html="item.answer"
          ></div>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
button {
  outline: none;
}
</style>
