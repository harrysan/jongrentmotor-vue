<script setup>
import { dispute, terms } from '../rental-terms.js';
import { money } from '../rental-format.js';

defineProps({ penalty: { type: [Number, String], default: '' } });
</script>

<template>
  <ol>
    <li v-for="([title, description], index) in terms" :key="title">
      <strong>{{ title }}</strong>
      {{ index === terms.length - 1 && penalty !== ''
        ? 'Keterlambatan pengembalian unit dikenakan denda keterlambatan sebesar ' + money(Number(penalty)) + ' per jam.'
        : description }}
    </li>
  </ol>
  <p class="dispute">{{ dispute }}</p>
</template>
