<script setup>
// Votre logique Vue ici si nécessaire
</script>

<template>
  <div class="card shadow border-0 overflow-hidden" style="border-radius: 15px;">
    
    <div class="card-header bg-light border-bottom py-3 px-4">
      <h5 class="mb-0 fw-bold text-dark text-start">Derniers achats</h5>
    </div>
    
    <div class="table-responsive">
      
      <table class="table table-hover align-middle mb-0 text-secondary">
        <thead class=" text-uppercase fs-7">
          <tr>
            <th scope="col" class="py-3 px-4 text-start">N° ACHAT</th>
            <th scope="col" class="py-3">CLIENT</th>
            <th scope="col" class="py-3">VÉHICULE</th>
            <th scope="col" class="py-3">QUANTITÉ</th>
            <th scope="col" class="py-3">DATE</th>
            <th scope="col" class="py-3 text-end px-4">TOTAL</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row" class="py-3 px-4 text-start text-dark fw-bold">A001</th>
            <td class="py-3 text-muted">NJIVASON Eric</td>
            <td class="py-3 text-muted">MITSUBISHI</td>
            <td class="py-3 text-muted">1</td>
            <td class="py-3 text-muted">20/05/2023</td>
            <td class="py-3 text-end px-4 text-dark fw-bold">40 000 000</td>
          </tr>
          <tr>
            <th scope="row" class="py-3 px-4 text-start text-dark fw-bold">A002</th>
            <td class="py-3 text-muted">NJIVASON Eric</td>
            <td class="py-3 text-muted">PEUGEOT</td>
            <td class="py-3 text-muted">2</td>
            <td class="py-3 text-muted">20/05/2023</td>
            <td class="py-3 text-end px-4 text-dark fw-bold">10 000 000</td>
          </tr>
        </tbody>
      </table>
      
    </div>
  </div>
</template>

<style scoped>
/* Petite astuce CSS optionnelle si vous voulez réduire la taille de la police du header du tableau comme sur l'image */
.fs-7 {
  font-size: 0.85rem;
  letter-spacing: 0.5px;
}
</style>