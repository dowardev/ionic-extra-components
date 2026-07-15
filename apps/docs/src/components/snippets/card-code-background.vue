<script setup lang="ts">
import { CardCode } from "@dowar/ionic-extra-vue";

const code = `<b>Hola mundo</b>`
</script>

<template>
  <CardCode :code="code" language="html" color="primary" :background="true" />
</template>
