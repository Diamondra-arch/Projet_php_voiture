<script setup>
// 1. CORRECTION : On importe 'Bar' au lieu de 'Line'
import { Bar } from 'vue-chartjs'

import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  BarElement,      // Requis pour les barres
  CategoryScale,
  LinearScale,
} from 'chart.js'

ChartJS.register(
  Title,
  Tooltip,
  Legend,
  BarElement,
  CategoryScale,
  LinearScale
)

const data = {
  labels: ['Mitsubishi','Toyota','Peugeot'],
  datasets: [
    {
      label: 'Moyenne',
      data: [2,1,0],
      backgroundColor: ['#3B82F6'], // Bleu
    }
  ]
}

const options = {
  responsive: true,
  maintainAspectRatio: false,
  scales: {
    y: {
      beginAtZero: true // Optionnel mais conseillé pour les notes/moyennes
    }
  }
}
</script>

<template>
  <div class="card p-4 shadow border-0 d-flex flex-column">
    <h5>Top véhicules vendus</h5>
    <div class="card-body p-0 " style="min-height: 280px;">
      <Bar :data="data" :options="options" class="p-3" />
    </div>
  </div>
</template>