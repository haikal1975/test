<template>
  <div>
    <button @click="setLocale('en')">English</button>
    <button @click="setLocale('ar')">ar</button>
    <h1>Nuxt Routing set up successfully! {{ $t('test') }}</h1>
    <p>Current route: {{ route.path }}</p>
    <a href="https://nuxt.com/docs/getting-started/routing" target="_blank">Learn more about Nuxt Routing</a>
  </div>
</template>

<script setup lang="ts">
const route = useRoute()
const { locale } = useI18n();

const setLocale = (newLocale: string) => {
  locale.value = newLocale;
}
</script>
