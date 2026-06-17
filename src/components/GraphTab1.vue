<script setup>
import { Line } from 'vue-chartjs'

import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  PointElement,  // Requis pour les points de la courbe
  LineElement,   // Requis pour tracer la ligne
  CategoryScale, // Requis pour l'axe X (les mois)
  LinearScale,   // Requis pour l'axe Y (les montants)
} from 'chart.js'

// Enregistrement des éléments indispensables pour une courbe
ChartJS.register(
  Title,
  Tooltip,
  Legend,
  PointElement,
  LineElement,
  CategoryScale,
  LinearScale
)

// Données configurées pour les 6 derniers mois
const data = {
  labels: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Jun'], // Les 6 derniers mois
  datasets: [
    {
      label: 'Recettes',
      data: [12.5, 18.2, 14.0, 22.8, 19.5, 50.0], // Vos montants (ex: en millions)
      borderColor: '#f97316',       // Ligne orange moderne
      backgroundColor: '#ffffff',   // Points blancs pour ressortir sur le fond sombre
      pointRadius: 5,               // Taille des points
      pointHoverRadius: 7,          // Taille des points au survol
      tension: 0.3,                 // Arrondit légèrement la courbe pour un effet plus fluide
    }
  ]
}

// Options configurées pour le style sombre (grilles en pointillés)
const options = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: true,
      labels: {
        color: '#00000' // Écrit "Recettes" en gris clair
      }
    }
  },
  scales: {
    x: {
      grid: {
        color: '#374151',     // Couleur gris foncé pour la grille
        borderDash: [4, 4],   // Transformation des lignes en pointillés [longueur, espace]
        drawBorder: false     // Supprime la ligne pleine de la bordure de l'axe
      },
      ticks: {
        color: '#00000'       // Couleur des mois en gris clair
      }
    },
    y: {
      grid: {
        color: '#374151',     // Grille en pointillés pour l'axe Y également
        borderDash: [4, 4],
        drawBorder: false
      },
      ticks: {
        color: '#00000',      // Couleur des chiffres en gris clair
        // Optionnel : ajoute une unité aux chiffres (ex: "M" pour Millions)
        callback: function(value) {
          return value + 'M';
        }
      }
    }
  }
}
</script>

<template>
  <div class="card p-4 shadow border-0 d-flex flex-column bg-white text-dark">
    <h5>Recettes des 6 derniers mois</h5>
    <div class="card-body p-0" style="min-height: 280px;">
      <Line :data="data" :options="options" class="p-3 mt-3" />
    </div>
  </div>
</template>