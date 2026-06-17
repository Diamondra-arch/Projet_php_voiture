<script setup>
import VehiculesCard from './VehiculesCard.vue';
import { ref } from 'vue';

const formulaire = ref(false);

// CORRECTION 1 : Déclaration de l'objet réactif pour le formulaire de véhicule
const nouveauClient = ref({
  id: '',
  nom: '',      // Correspondra à la marque / modèle dans ton formulaire
  contact: ''   // Correspondra au prix ou au stock
});

// Centralisation des chemins des images locales
const imgMitsubishi = new URL('../assets/images.jpg', import.meta.url).href;
const imgToyota = new URL('../assets/toyota.jpg', import.meta.url).href;
const imgPeugeot = new URL('../assets/peugeot.png', import.meta.url).href;

// Fonction de soumission (Optionnelle mais évite les rechargements de page)
const ajouterVehicule = () => {
  console.log('Véhicule à ajouter :', nouveauClient.value);
  formulaire.value = false; // Ferme le formulaire après envoi
};
</script>

<template>
   <div class="container mt-3" style="max-width: 900px;">
        <h2 class="fw-bold">Véhicules</h2>
        
        <div class="d-flex mt-4 justify-content-between align-items-center w-100 mb-4">
            <div class="position-relative" style="width: 100%; max-width: 350px;">
              <i class="bi bi-search position-absolute top-50 start-0 translate-middle-y ms-3 text-muted"></i>
              <input 
                  type="search" 
                  class="form-control ps-5" 
                  placeholder="Rechercher un véhicule..."
              >
            </div>
            
            <div>
                <button @click="formulaire = true" class="btn btn-primary d-flex align-items-center gap-2 shadow-sm">
                    <i class="bi bi-plus-lg"></i>
                    <span>Nouveau véhicule</span>
                </button>
            </div>
        </div>
        
        <div v-show="formulaire" class="card rounded-3 p-4 shadow-sm border-0 mb-4 bg-white">
            <h4 class="mb-4 text-dark fw-bold border-bottom pb-2">
              <i class="bi bi-car-front-fill me-2 text-primary"></i>Nouveau Véhicule
            </h4>
            
            <form @submit.prevent="ajouterVehicule">
              <div class="row g-3">
                  <div class="col-md-4">
                      <label for="vehiculeId" class="form-label fw-semibold text-secondary">ID Véhicule</label>
                      <input 
                        id="vehiculeId" 
                        type="text" 
                        class="form-control" 
                        placeholder="Ex: V004"
                        v-model="nouveauClient.id"
                      >
                  </div>
                  
                  <div class="col-md-4">
                      <label for="vehiculeModele" class="form-label fw-semibold text-secondary">Modèle / Marque</label>
                      <input 
                        id="vehiculeModele" 
                        type="text" 
                        class="form-control" 
                        placeholder="Ex: RENAULT"
                        v-model="nouveauClient.nom"
                      >
                  </div>
                  
                  <div class="col-md-4">
                      <label for="vehiculePrix" class="form-label fw-semibold text-secondary">Prix (en Ariary ou €)</label>
                      <input 
                        id="vehiculePrix" 
                        type="text" 
                        class="form-control" 
                        placeholder="Ex: 25000000"
                        v-model="nouveauClient.contact"
                      >
                  </div>
              </div>

              <div class="d-flex justify-content-end gap-2 mt-4">
                <button @click="formulaire = false" type="button" class="btn btn-light border text-secondary px-4">Annuler</button>
                <button type="submit" class="btn btn-primary px-4 shadow-sm">Enregistrer</button>
              </div>
            </form>
        </div>

        <div class="row g-4">
            
            <div class="col-md-4">
                <VehiculesCard
                    IdCli="V001"
                    :NbStock="5"
                    Modele="MITSUBISHI"
                    :Prix="40000000"
                    :source="imgMitsubishi"
                />
            </div>

            <div class="col-md-4">
                <VehiculesCard
                    IdCli="V002"
                    :NbStock="5"
                    Modele="TOYOTA"
                    :Prix="35000000"
                    :source="imgToyota"
                />
            </div>

            <div class="col-md-4">
                <VehiculesCard
                    IdCli="V003"
                    :NbStock="5"
                    Modele="PEUGEOT"
                    :Prix="50000000"
                    :source="imgPeugeot"
                />
             </div>

        </div>
   </div>
</template>