<script setup lang="ts">
import { computed } from 'vue'
import { useLang } from '@/composables/useLang'
import { resolveTarget } from '@/i18n'
import { parseRich } from '@/utils/richText'

const props = defineProps<{ text: string }>()
const { lang } = useLang()

const segments = computed(() => parseRich(props.text, target => resolveTarget(target, lang.value)))
</script>

<template>
  <template v-for="(seg, i) in segments" :key="i">
    <router-link v-if="seg.to" :to="seg.to" class="rich-link">{{ seg.text }}</router-link>
    <template v-else>{{ seg.text }}</template>
  </template>
</template>
