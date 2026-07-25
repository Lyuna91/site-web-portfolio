<template>
    <div class="image-overlay" @click="close">
        <img :src="src" :alt="alt" class="image" @click.stop />
    </div>
</template>

<script setup>
// Props pour recevoir le src et un alt
defineProps({
    src: String,
    alt: String
});

// emit pour fermer l'overlay (affichage image)
const emit = defineEmits(['close']);

const close = () => {
    emit('close');
};

</script>

<style scoped>
.image-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    background-color: rgba(0, 0, 0, 0.8);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 1000;
}

.image {
    max-width: 90%;
    max-height: 90%;
    border-radius: 5px;
    object-fit: contain;
    cursor: default; /* Prevent pointer cursor on the image */
}
</style>