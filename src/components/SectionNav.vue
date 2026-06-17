<script setup>
import { useRouter } from 'vue-router';

const router = useRouter();

// Fonction d'exemple pour gérer l'action de déconnexion
const deconnexion = () => {
  console.log('Utilisateur déconnecté');
  router.push('/');
  // Ajoute ici ta logique (ex: router.push('/login'), vider le localStorage...)
};
</script>

<template>
  <div class="sidebar p-4 shadow d-flex flex-column justify-content-between">
    
    <div>
      <div class="d-flex align-items-center gap-3 my-3 pb-3 border-bottom border-secondary">
        <i class="bi1 bi-car-front-fill text-dark p-2 rounded fs-3"></i>
        <h3 class="fw-bold text-white mb-0 fs-5">Vente de voitures</h3>
      </div>

      <nav class="mt-4 d-flex flex-column">
        <router-link class="nav-item rounded d-flex align-items-center gap-3 p-2 fs-6 text-decoration-none" to="/tableaudebord">
          <i class="bi bi-table text-light"></i>
          <span class="text-light">Tableau de Bord</span>
        </router-link>

        <router-link class="nav-item rounded d-flex align-items-center gap-3 p-2 fs-6 text-decoration-none" to="/clients">
          <i class="bi bi-person text-light"></i>
          <span class="text-light">Client</span>
        </router-link>

        <router-link class="nav-item rounded d-flex align-items-center gap-3 p-2 fs-6 text-decoration-none" to="/vehicules">
          <i class="bi bi-car-front-fill text-light"></i>
          <span class="text-light">Véhicules</span>
        </router-link>

        <router-link class="nav-item rounded d-flex align-items-center gap-3 p-2 fs-6 text-decoration-none" to="/achat">
          <i class="bi bi-cart-fill text-light"></i>
          <span class="text-light">Achat</span>
        </router-link>
      </nav>
    </div>

    <div class="mt-auto pt-4 border-top border-secondary d-flex flex-column gap-3">
      
      <div class="d-flex align-items-center gap-3 px-2">
        <div class="bg-light text-dark rounded-circle d-flex align-items-center justify-content-center shadow-sm" style="width: 40px; height: 40px;">
          <i class="bi bi-person-fill fs-4"></i>
        </div>
        <div class="text-truncate">
          <p class="text-white fw-bold mb-0 lh-sm fs-6">Mon Compte</p>
          <small class="text-secondary" style="font-size: 0.8rem;">admin@vente.com</small>
        </div>
      </div>

      <button @click="deconnexion" class="nav-item logout-btn rounded d-flex align-items-center gap-3 p-3 fs-6 border-0 w-100 text-start text-decoration-none">
        <i class="bi bi-box-arrow-right text-light"></i>
        <span class="text-light">Déconnexion</span>
      </button>

    </div>

  </div>
</template>

<style scoped>
.sidebar {
  background: linear-gradient(120deg, #6b7280 0%, #4b5563 40%, #1f2937 100%);
  min-height: 100vh;
  width: 260px;
  box-shadow: 4px 0 15px rgba(0, 0, 0, 0.25);
  border-right: 1px solid rgba(255, 255, 255, 0.1);
}

.nav-item {
  transition: transform 0.2s, background-color 0.2s;
  cursor: pointer;
  background-color: transparent;
}

.nav-item:hover {
  transform: translateX(4px); 
  background-color: #ff9800 !important; 
}

/* MODIFICATION : Effet de survol rouge spécifique pour la déconnexion */
.logout-btn:hover {
  background-color: #dc3545 !important; /* Rouge Bootstrap */
}

.bi1 {
  background-color: #ff9800;
}
</style>