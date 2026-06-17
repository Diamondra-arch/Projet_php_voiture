<script setup>
import router from '@/router';
import { ref } from 'vue';

    const DEFAULT_USERNAME = "admin";
    const DEFAULT_PASSWORD = "password123";
    const username=ref('');
    const mdp = ref('');
    const errorMessage = ref('');
    const successMessage = ref('');
    
    const verif = async () => {
       if (!username.value || !mdp.value) {
        errorMessage.value = "Veuillez remplir tous les champs.";  
        return
    }
    
    if (username.value === DEFAULT_USERNAME && mdp.value === DEFAULT_PASSWORD) {
        successMessage.value = "Connexion réussie ! Bienvenue.";
         router.push('/tableaudebord');
    } else {
        errorMessage.value = "Nom d'utilisateur ou mot de passe incorrect.";
    }
        
    }

</script>

<template>
    <div class="login-screen-wrapper">
        
        <div class=" shadow p-5 rounded-4 login-centered-card" style="background-color: rgba(255, 255, 255, 0.9); backdrop-filter: blur(4px); -webkit-backdrop-filter: blur(8px);">
            
            <h2 class="fw-bold text-center fs-3 mb-3 text-dark">
                Gestion de vente d'automobile
            </h2>
            
            <h4 class="fs-5 text-center text-secondary mb-2">Accédez à l'application</h4>
            <p class="text-center text-muted small mb-4">Connectez-vous pour accéder à cette application</p>
            
            <div v-if="errorMessage" class="alert alert-danger py-2 text-center small mb-3" role="alert">
                {{ errorMessage }}
            </div>

            <div v-if="successMessage" class="alert alert-success py-2 text-center small mb-3" role="alert">
                {{ successMessage }}
            </div>
            <div class="mb-4">
                <label for="name" class="form-label">Nom d'utilisateur</label>
                <input type="text"v-model='username' id="name" class="form-control mb-3" placeholder="nom d'utilisateur">
                
                <label for="motdepasse" class="form-label">Mot de passe</label>
                <input type="password" v-model='mdp' id="motdepasse" class="form-control" placeholder="••••••••">
            </div>
            
            <div>
                <button type="submit" class="btn btn-primary w-100 rounded-3 shadow-sm" @click="verif">
                    Se connecter
                </button>
            </div>

        </div>
    </div>
</template>

<style>
/* Forçage absolu de la hauteur et suppression des marges globales */
html, body, #app {
    margin: 0 !important;
    padding: 0 !important;
    width: 100% !important;
    height: 100% !important;
    min-height: 100vh !important;
}

.login-screen-wrapper {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-image: url('../assets/login_ph.jpg');
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    background-attachment: fixed;
}

/* LA SÉCURITÉ ABSOLUE : Positionnement par coordonnées */
.login-centered-card {
    position: fixed; /* On la détache des parents (App.vue, etc.) */
    top: 50% !important;   /* On la place à 50% du haut de l'écran */
    left: 50% !important;  /* On la place à 50% de la gauche de l'écran */
    transform: translate(-50%, -50%) !important; /* On la recale parfaitement sur son propre centre */
    
    width: calc(100% - 32px); /* Évite de toucher les bords sur mobile */
    max-width: 450px !important; /* Taille parfaite sur grand écran */
    z-index: 9999; /* S'assure de passer au-dessus de tout le reste */
}
</style>