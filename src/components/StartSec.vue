<script setup lang="ts"></script>

<template>
  <div class="bg-secondary px-4 sm:px-10 pt-6 pb-8 sm:py-8">
    <h1 class=" text-2xl sm:text-5xl font-bold">Как начать пользоваться сервисом</h1>
    <div class="flex flex-col gap-8 justify-center items-center mt-5 sm:mt-12">
      <ul class="list flex flex-row justify-between items-start w-full">
        <li>
          <h2>Создайте аккаaунт</h2>
          <p>Начните бесплатную 3-дневную пробную версию. Кредитная карта не требуется.</p>
        </li>
        <li>
          <h2>Подключить обмен API ключами</h2>
          <p>Просто вставьте свои ключи API из личного кабинета.</p>
        </li>
        <li>
          <h2>Настройте аккаунт</h2>
          <p>Поставьте нужные настройки депозита на каждый сигнал и нажмите сохранить.</p>
        </li>
        <li>
          <h2>Ваш копитрейдер запущен</h2>
          <p>
            Просто расслабьтесь и начните получать пассивный доход от криптовалюты с помощью
            TradeBlade
          </p>
        </li>
      </ul>
      <button class="bg-accent text-primary px-6 py-2 rounded-sm">Попробовать бесплатно</button>
    </div>
  </div>
</template>

<style lang="scss" scoped>
@media (max-width: 740px) {
  .list {
    @apply flex-col items-center justify-center gap-4;
    li {
      @apply  border-t-0 border-l px-5 pt-0;
    }
  }
}
li {
  @apply flex flex-col gap-1 sm:border-l-0 border-t sm:pt-4  border-l max-w-[220px];
  h2 {
    @apply  text-sm font-bold w-[140px] ;
  }
  p{
    @apply text-xs font-light;
  }
}
</style>
