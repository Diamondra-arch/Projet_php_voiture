<script setup>
defineProps({
    titre: String,
    nombre: Number,
    classname: String,
    back: String,        
    commentaire: String,  /* Ex: "bg-white", "bg-warning", "bg-danger" */
     /* Ex: "text-primary" ou des tailles "w-6 h-6" */
})
</script>

<template>
    <div class="card p-3 shadow border-0  flex-row align-items-center justify-content-between text-dark mt-3">
        
        <div >
            <div class="d-flex gap-4 mt-2 align-items-center">
                <div 
                    :class="`rounded ${back} bg-opacity-50 d-flex align-items-center justify-content-center fs-5`" 
                    style="width: 50px; height: 50px;"
                >
                    <i :class="classname"  ></i>
                </div>
                <div class="text-muted fs-6 fw-bold">{{ titre }}</div>
            </div>
            <div class="fs-2 fw-bold">{{ nombre }}</div>
            <p class="text-muted fs-7 fw-bold">{{ commentaire }}</p>
        </div>
        
    </div>
</template>