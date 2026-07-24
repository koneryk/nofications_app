<script setup lang="ts">
import {ref} from "vue";

const message = ref<string>('');
let mas_mes: Array<string>


function addmessage(mes: string | undefined) {
  mas_mes = [...mas_mes,mes || ''];
  console.log(mas_mes);

}
</script>

<template>
<div>
  <input v-model="message">
  <button @click="addmessage(message)"></button>
</div>
</template>

<style scoped>

</style>