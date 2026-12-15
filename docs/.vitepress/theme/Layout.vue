<script setup>
import DefaultTheme from 'vitepress/theme'
import SiteHeader from '../SiteHeader.vue'
import SiteFooter from '../SiteFooter.vue'
</script>

<template>
  <div class="surface"><SiteHeader /></div>
  <DefaultTheme.Layout />
  <div class="surface"><SiteFooter /></div>
</template>
