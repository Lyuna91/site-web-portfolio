<template>
    <div 
        class="container_test" 
        @mouseover="isHovered = true" 
        @mouseleave="isHovered = false" 
        @click="onClick(id)">
        <img :src="src" :alt="titre" class="project-image" />
        <span class="filter"></span>
        <h1 class="title">{{ titre }}</h1>
        <p class="title" v-if="isHovered">{{ description }}</p>
        <span class="tags">
            <Tag v-for="language in languages" :key="language">{{ language }}</Tag>
        </span>
    </div>
</template>

<script setup>
// Import
import { ref } from 'vue';
import Tag from './Tag.vue';

// Props pour initialiser les elements de la présentation du projet
defineProps({
    id: Number,
    titre: String,
    languages: Array,
    description: String,
    src: String,
    onClick: Function
});

// Permet d'afficher une description quand survoler
const isHovered = ref(false);
</script>

<style scoped>
.container_test {
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    align-items: start;
    height: 50vh;
    width: 270px;
    border-radius: 20px;
    border: 3px solid black;
    padding: 10px;
    transition: 300ms;
    margin: 20px;
    overflow: hidden;
}

.container_test:hover {
    border: 3px solid var(--background-color);
    transition: 300ms;
}

.project-image {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 17px;
    z-index: 1;
}

.filter {
    position: absolute;
    top: 0;
    left: 0;
    height: 100%;
    width: 100%;
    background: linear-gradient(0deg, rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 0) 100%);
    border-radius: 17px;
    z-index: 2;
}

h1.title {
    z-index: 3;
    align-items: end;
    font-family: "Bebas Neue", serif;
    font-weight: 300;
    color: white;
    font-style: normal;
    font-size: 40px;
    margin: 0;
}

p.title {
    z-index: 3;
    color: white;
}

.tags {
    z-index: 3;
    display: flex;
    flex-direction: row;
    margin-top: 10px;
    flex-wrap: wrap;
    gap: 10px;
}
</style>