<template>
    <div v-if="project" class="main">
        <div class="image" @click="showImage(project.src)">
            <img :src="project.src" :alt="project.name" />
        </div>
        <div class="description">
            <h1>{{ project.name }}</h1>
            <p> {{ formatDate(project.begin) }} - {{ formatDate(project.end) }}</p>
            <div class="tags">
                <Tag v-for="tag in project.tags" :key="tag">{{ tag }}</Tag>
            </div>
            <h3>Details</h3>
            <p class="details">{{ project.details }}</p>
        </div>
        <Image v-if="isImageVisible" :src="selectedImage" :alt="project.name" @close="isImageVisible = false" />
    </div>
    <div v-else class="loading">
        <h1>Loading...</h1>
    </div>
</template>

<script setup>
// Import
import { computed, ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { usePortfolioStore } from '@/store/portfolio';
import Tag from '@/components/Tag.vue';
import Image from '@/components/Image.vue';

// Initialisation
const route = useRoute();
const portfolioStore = usePortfolioStore();

const projectId = computed(() => Number(route.params.id));

onMounted(() => {
    portfolioStore.getProjectById(projectId.value);
});

const project = computed(() => portfolioStore.project);

// Utilisation de l'overlay
const isImageVisible = ref(false);
const selectedImage = ref('');

const showImage = (src) => {
    selectedImage.value = src;
    isImageVisible.value = true;
};

// Formater les dates pour les afficher correctement
const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('fr-FR', options);
};
</script>

<style scoped>
.main {
    display: flex;
    flex-direction: row;
    height: calc(100vh - 10vw);
    padding: 5vw;
}

.image {
    flex: 50%;
    display: flex;
    padding-right: 5vw;
    justify-content: center;
    align-items: center;
    cursor: pointer;
}

.image img {
    max-width: 100%;
    max-height: 100%;
    border-radius: 5px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    transition: transform 0.3s ease;
}

.image img:hover {
    transform: scale(1.05);
}

.description {
    flex: 50%;
    padding: 20px;
    border-radius: 10px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: flex-end;
}

.description h1 {
    font-size: 80px;
    margin-bottom: 10px;
    font-family: "Bebas Neue", serif;
    color: var(--background-color);
}

.description p {
    font-size: 16px;
    margin-bottom: 10px;
    text-align: right;
    font-family: "Quicksand", sans-serif;
}

.description .tags {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin: 20px 0;
    font-family: "Bebas Neue", serif;
}

.details {
    font-size: 14px;
    font-family: "Quicksand", sans-serif;
}

.description h3 {
    font-size: 30px;
    font-family: "Bebas Neue", serif;
}


.loading {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100vh;
    font-family: "Bebas Neue", serif;
}
</style>