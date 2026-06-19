<script setup>
import router from '@/router';
import { ref } from 'vue';

// Variables réactives nettoyées
const nouvelAchat = ref({
  id: '',
  nomClient: '',
  vehicule: '',
  quantite: 1,
  date: '',
});

const formulaire = ref(false);

// Fonction de soumission
const ajouterAchat = () => {
  console.log('Achat à ajouter :', nouvelAchat.value);
  // Ta logique pour insérer dans le tableau viendra ici
  formulaire.value = false; // Ferme le formulaire après l'enregistrement
};

const fact = async () => {
  router.push('/facture');
};
</script>

<template>
  <div class="container my-4" style="max-width: 990px;">

    <h2 class="mb-4 text-dark fw-bold">Achats</h2>
    
    <div class="mb-2 text-secondary small fw-semibold">Rechercher un achat entre deux dates :</div>
    <div class="d-flex justify-content-between align-items-center w-100 mb-4 flex-wrap gap-3">
        <div class="d-flex align-items-center gap-2" style="width: 100%; max-width: 450px;">
          <input type="date" class="form-control" aria-label="Date de début">
          <span class="text-muted px-1">à</span>
          <input type="date" class="form-control" aria-label="Date de fin">
          <button class="btn btn-primary"><i class="bi bi-search"></i></button>
        </div>
        
        <div>
            <button @click="formulaire = true" class="btn btn-primary d-flex align-items-center gap-2 shadow-sm">
                <i class="bi bi-plus-lg"></i>
                <span>Nouvel achat</span>
            </button>
        </div>
    </div>

    <div v-show="formulaire" class="card rounded-3 p-4 shadow-sm border-0 mb-4 bg-white">
        <h4 class="mb-4 text-dark fw-bold border-bottom pb-2">
          <i class="bi bi-cart-plus me-2 text-primary"></i>Nouvel Achat
        </h4>
        
        <form @submit.prevent="ajouterAchat">
          <div class="row g-3">
              <div class="col-md-4">
                  <label for="AchatId" class="form-label fw-semibold text-secondary">N° Achat</label>
                  <input 
                    id="AchatId" 
                    type="text" 
                    class="form-control" 
                    placeholder="Ex: A-001"
                    v-model="nouvelAchat.id"
                  >
              </div>
              
              <div class="col-md-4">
                  <label for="clientNom" class="form-label fw-semibold text-secondary">Nom du client</label>
                  <input 
                    id="clientNom" 
                    type="text" 
                    class="form-control" 
                    placeholder="Ex: Jean Dupont"
                    v-model="nouvelAchat.nomClient"
                  >
              </div>
              
              <div class="col-md-4">
                  <label for="vehicule" class="form-label fw-semibold text-secondary">Véhicule</label>
                  <input 
                    id="vehicule" 
                    type="text" 
                    class="form-control" 
                    placeholder="Ex: MITSUBISHI"
                    v-model="nouvelAchat.vehicule"
                  >
              </div>

              <div class="col-md-4">
                  <label for="quantite" class="form-label fw-semibold text-secondary">Quantité</label>
                  <input 
                    id="quantite" 
                    type="number" 
                    class="form-control" 
                    placeholder="Ex: 2"
                    min="1"
                    v-model="nouvelAchat.quantite"
                  >
              </div>

              <div class="col-md-4">
                  <label for="achatDate" class="form-label fw-semibold text-secondary">Date d'achat</label>
                  <input 
                    id="achatDate" 
                    type="date" 
                    class="form-control" 
                    v-model="nouvelAchat.date"
                  >
              </div>
          </div>

          <div class="d-flex justify-content-end gap-2 mt-4">
            <button @click="formulaire = false" type="button" class="btn btn-light border text-secondary px-4">Annuler</button>
            <button type="submit" class="btn btn-primary px-4 shadow-sm">Enregistrer</button>
          </div>
        </form>
    </div>
    
    <div class="table-responsive w-100 border rounded-3 overflow-hidden shadow-sm">
      <table class="table table-hover text-center align-middle m-0">
        <thead>
          <tr class="align-middle" style="background: linear-gradient(135deg, #6b7280 0%, #a9b3c2 40%, #b4c3d6 100%);">
            <th class="fw-bold py-3">N° Achat</th>
            <th class="fw-bold py-3">Client</th>
            <th class="fw-bold py-3">Véhicule</th>
            <th class="fw-bold py-3">Quantité</th>
            <th class="fw-bold py-3">Date</th>
            <th class="fw-bold py-3">Actions</th>
            <th class="fw-bold py-3">Facture</th>
          </tr>
        </thead>

        <tbody class="table-light text-secondary">
          <tr>
            <td>A-001</td>
            <td>Jean Dupont</td>
            <td>MITSUBISHI L200</td>
            <td>1</td>
            <td>2026-06-19</td>
            <td>
              <button class="btn btn-link text-decoration-none p-2" title="Modifier">
                <i class="bi bi-pencil-square text-primary fs-5"></i>
              </button>
              <button class="btn btn-link text-decoration-none p-2" title="Supprimer">
                <i class="bi bi-trash text-danger fs-5"></i>
              </button>
            </td>
            <td>
              <button @click="fact" class="btn btn-link text-decoration-none p-2 fw-semibold d-inline-flex align-items-center gap-1" title="Voir la facture">
                <i class="bi bi-receipt text-primary fs-5"></i> Voir facture
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>

thead tr th {
  background: transparent !important;
  color: #1f2937 !important; 
  border-bottom: none !important;
}

.form-control {
  border-color: #dee2e6;
  transition: border-color 0.2s ease-in-out, box-shadow 0.2s ease-in-out, background-color 0.2s ease-in-out;
}

.form-control:hover {
  border-color: #b5b7b9;
  background-color: #fcfcfc;
}

.form-control:focus {
  border-color: #0d6efd;
  box-shadow: 0 0 0 0.25rem rgba(13, 110, 253, 0.15);
  background-color: #fff;
}
</style>