<script setup lang="ts">
async function loaddata() {
  return await fetch('/task');
}
console.log(loaddata);
</script>

<template>

</template>
<style scoped>

</style>