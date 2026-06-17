<script setup>
import TabCard from './TabCard.vue';
import GraphTab1 from './GraphTab1.vue';
import GraphTab2 from './GraphTab2.vue';
import TableauRecap from './TableauRecap.vue';
</script>

<template>
    
    <section class="container mt-3" style="max-width: 900px;">
      <h2 class="text-dark fw-bold" >Tableau de bord</h2>
      <div class="row g-5 ">
        <div class="col-md-3">
          <TabCard 
            titre="Clients"
            :nombre="2"
            classname="bi bi-person-fill"
            back="bg-primary"
            commentaire="Clients enregistrés"
          />
          
        </div>

      <div class="col-md-3">
        <TabCard 
          titre="Stocks"
          :nombre="14"
          classname="bi bi-box-seam"
          back="bg-warning"
          commentaire="Disponibles"
        />
      </div>

      <div class="col-md-3">
        <TabCard 
          titre="Ventes"
          :nombre="5"
          classname="bi bi-bag-check"
          back="bg-danger"
          commentaire="Achat effectués"
        />
      </div>
      <div class="col-md-3">
        <TabCard 
          titre="Recette"
          :nombre="5"
          classname="bi bi-currency-dollar"
          back="bg-success"
          commentaire="Ariary au total"
        />
      </div>
    </div>
  </section>
  <section class="container mt-5" style="max-width: 900px;">
    <div class="row g-5">
      <div class="col-md-6">
        <GraphTab1/>
      </div>
      <div class="col-md-6">
        <GraphTab2/>
      </div>
      
    </div>
  
  </section>
  <section class="container mt-5 table-responsive w-100" style="max-width: 900px;">
    
    <TableauRecap/>
  </section>
  
</template>
<style scoped>

</style>