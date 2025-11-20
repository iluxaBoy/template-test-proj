<script setup lang="ts">
import HeroSection from '@/components/HeroSection.vue'
import DataSec from '@/components/DataSec.vue'
import DealsSec from '@/components/DealsSec.vue'
import CompanySec from '@/components/CompanySec.vue'
import TradebladeSec from '@/components/TradebladeSec.vue'
import StartSec from '@/components/StartSec.vue'
import TariffsSec from '@/components/TariffsSec.vue'
import ReviewsSec from '@/components/ReviewsSec.vue'
import FaqSec from '@/components/FaqSec.vue'
import FooterSec from '@/components/FooterSec.vue'
</script>

<template>
  <div>
    <HeroSection />
    <div class="flex overflow-hidden">
      <div class="w-[30vw] bg-white md:h-[60px]"></div>
      <div class="w-[150px] h-[50px] bg-white rotate-45 ml-[-75px]"></div>
    </div>
    <DataSec id="dealsSec" />
    <DealsSec id="companySec" />
    <div class="flex overflow-hidden">
      <div class="w-[30vw] bg-white md:h-[60px]"></div>
      <div class="w-[150px] h-[50px] bg-white rotate-45 ml-[-75px]"></div>
    </div>
    <CompanySec
      id="companySec"
      class="mb-[58px]"
    />
    <TradebladeSec />
    <div class="flex overflow-hidden">
      <div class="w-[30vw] bg-secondary md:h-[60px]"></div>
      <div class="w-[150px] h-[50px] bg-secondary rotate-45 ml-[-75px]"></div>
    </div>
    <StartSec id="startSec" />
    <TariffsSec id="tariffsSec" />
    <div class="w-full h-[1px] bg-gray-600"></div>
    <ReviewsSec id="reviewsSec" />
    <FaqSec id="faqSec" />
    <FooterSec />
  </div>
</template>

<style lang="scss" scoped></style>
