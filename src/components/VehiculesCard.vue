<script setup>
defineProps({
    IdCli: String,
    NbStock: Number,
    Modele: String,
    Prix: Number,
    source: String, // Ta prop est bien définie ici sous le nom "source"
})
</script>

<template>
    <section class="card rounded-3 shadow border-0 overflow-hidden text-dark mt-3" style="max-width: 300px;">
        
        <div class="text-center bg-light border-bottom border-light-subtle d-flex align-items-center justify-content-center" style="height: 180px;">
            <img :src="source" :alt="Modele" class="img-fluid h-100 w-100 object-fit-cover">
        </div>
        
        <div class="p-3 bg-body-secondary text-secondary-emphasis">
           <div class="d-flex justify-content-between align-items-center mb-2">
                <div class="small fw-bold text-muted">
                    Ref: {{ IdCli }}
                </div>
                <span class="badge bg-primary bg-opacity-25 text-primary rounded-pill px-2 py-1 small">
                    {{ NbStock }} en stock
                </span>
           </div>
           
           <h5 class="fs-5 fw-bold text-dark mb-1">{{ Modele }}</h5>
           <p class="fs-6 fw-bold text-success mb-0">{{ Prix }} €</p>
           <div class="d-flex gap-3 mt-3">
            <button class="border-0" >
                <i class="bi bi-pencil"></i>
                Modifier
            </button>
            <button class="border-0 ">
                <i class="bi bi-trash text-danger"></i>
            </button>
            </div>
        </div>
        
        
    </section>
</template>

<style scoped>
.bg-body-secondary {
  background-color: #f3f4f6 !important; 
}
</style>