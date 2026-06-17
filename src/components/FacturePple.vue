<script setup>
import { useRouter } from 'vue-router';

const router = useRouter();

// Fonction pour retourner à la page précédente (Achats)
const retourner = () => {
  router.push('/achat');
};

// Fonction pour lancer l'impression de la page
const imprimerFacture = () => {
  window.print();
};

// Fonction pour le téléchargement (à lier avec ta logique PDF)
const telechargerPDF = () => {
  console.log('Téléchargement du PDF lancé...');
};
</script>

<template>
  <div class="container my-4" style="max-width: 990px;">
    
    <div class="d-flex justify-content-between align-items-center w-100 bg-white p-3 rounded-3 shadow-sm border mb-4">
        
        <div>
            <button @click="retourner" class="btn btn-light border d-flex align-items-center gap-2 text-secondary fw-semibold">
                <i class="bi bi-arrow-left"></i>
                <span>Retour</span>
            </button>
        </div>
        
        <div class="d-flex gap-2">
            <button @click="imprimerFacture" class="btn btn-outline-dark d-flex align-items-center gap-2 fw-semibold">
                <i class="bi bi-printer"></i>
                <span>Imprimer</span>
            </button>
            
            <button @click="telechargerPDF" class="btn btn-primary d-flex align-items-center gap-2 fw-semibold shadow-sm">
                <i class="bi bi-download"></i>
                <span>Télécharger PDF</span>
            </button>
        </div>

    </div>

    <div class="card p-5 shadow-sm border-0 rounded-3 bg-white">
      <div class="text-center text-muted py-5">
         <i class="bi bi-receipt fs-1 text-primary mb-3 d-block"></i>
         <h5>Contenu de la facture à afficher ici</h5>
      </div>
    </div>

  </div>
</template>

<style scoped>
/* Style optionnel pour cacher la barre d'actions si l'utilisateur l'imprime sur papier */
@media print {
  .d-flex.justify-content-between {
    display: none !important;
  }
}
</style>