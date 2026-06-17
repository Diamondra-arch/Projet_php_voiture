<script setup>
import { ref } from 'vue';

// Variables réactives pour stocker les données du nouveau client
const nouveauClient = ref({
  id: '',
  nom: '',
  contact: ''
});

// Fonction d'exemple pour soumettre le formulaire
const ajouterClient = () => {
  console.log('Client à ajouter :', nouveauClient.value);
  // Ta logique pour insérer dans le tableau viendra ici
};
const ajoute = ref(false);
</script>

<template>
  <div class="container my-4" style="max-width: 990px;" >

    <h2 class="mb-4 text-dark fw-bold">Clients</h2>
    
    <div class="d-flex justify-content-between align-items-center w-100 mb-4">
        <div class="position-relative" style="width: 100%; max-width: 350px;">
          <i class="bi bi-search position-absolute top-50 start-0 translate-middle-y ms-3 text-muted"></i>
          <input 
              type="search" 
              class="form-control ps-5" 
              placeholder="Rechercher"
          >
        </div>
        
        <div>
            <button @click="ajoute=true" class="btn btn-primary d-flex align-items-center gap-2 shadow-sm">
                <i class="bi bi-plus-lg"></i>
                <span>Nouveau client</span>
                
            </button>
        </div>
    </div>

    <div v-show="ajoute" class="card rounded-3 p-4 shadow-sm border-0 mb-4 bg-white">
        <h4 class="mb-4 text-dark fw-bold border-bottom pb-2">
          <i class="bi bi-person-plus me-2 text-primary"></i>Nouveau Client
        </h4>
        
        <form @submit.prevent="ajouterClient">
          <div class="row g-3">
              <div class="col-md-4">
                  <label for="clientId" class="form-label fw-semibold text-secondary">ID Client</label>
                  <input 
                    id="clientId" 
                    type="text" 
                    class="form-control" 
                    placeholder="Ex: CL-001"
                    v-model="nouveauClient.id"
                  >
              </div>
              
              <div class="col-md-4">
                  <label for="clientNom" class="form-label fw-semibold text-secondary">Nom complet</label>
                  <input 
                    id="clientNom" 
                    type="text" 
                    class="form-control" 
                    placeholder="Ex: Jean Dupont"
                    v-model="nouveauClient.nom"
                  >
              </div>
              
              <div class="col-md-4">
                  <label for="clientContact" class="form-label fw-semibold text-secondary">Contact</label>
                  <input 
                    id="clientContact" 
                    type="text" 
                    class="form-control" 
                    placeholder="Ex: +33 6 12 34 56 78"
                    v-model="nouveauClient.contact"
                  >
              </div>
          </div>

          <div class="d-flex justify-content-end gap-2 mt-4">
            <button @click="ajoute=false" type="button" class="btn btn-light border text-secondary px-4">Annuler</button>
            <button type="submit" class="btn btn-primary px-4 shadow-sm">Enregistrer</button>
          </div>
        </form>
    </div>
    
    <div class="table-responsive w-100 border rounded-3 overflow-hidden shadow-sm">
      <table class="table table-hover text-center align-middle m-0">
        <thead>
          <tr class="align-middle" style="background: linear-gradient(135deg, #6b7280 0%, #a9b3c2 40%, #b4c3d6 100%);">
            <th class="fw-bold py-3">Id Client</th>
            <th class="fw-bold py-3">Nom</th>
            <th class="fw-bold py-3">Contact</th>
            <th class="fw-bold py-3">Actions</th>
          </tr>
        </thead>

        <tbody class="table-light text-secondary">
          <tr>
            <td>-</td>
            <td>-</td>
            <td>-</td>
            <td>
              <button class="btn btn-link text-decoration-none p-2" title="Modifier">
                <i class="bi bi-pencil-square text-primary fs-5"></i>
              </button>

              <button class="btn btn-link text-decoration-none p-2" title="Supprimer">
                <i class="bi bi-trash text-danger fs-5"></i>
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
/* Couleur des titres du tableau */
thead tr th {
  background: transparent !important;
  color: #1f2937 !important; 
  border-bottom: none !important;
}
</style>