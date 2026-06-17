<script setup>
import SectionNav from '@/components/SectionNav.vue';
import SectionTabPple from '@/components/SectionTabPple.vue';
</script>

<template>
    <section class="d-flex ">
      <SectionNav/>
      <div class="container mt-4 ">
      <SectionTabPple/>
    </div>
    </section>
    
</template>

<style>
/* Nettoyage obligatoire pour que le d-flex prenne les vrais bords de l'écran */
html, body {
  min-height: 100vh;
  margin: 0;
  padding: 0;
}

body {
  background-color: white;
  /* background: linear-gradient(135deg, #6b7280 0%, #a9b3c2 40%, #b4c3d6 100%)fixed; */
}
</style>