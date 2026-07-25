<template>
    <div v-if="portfolioStore.filteredProjects.length" class="main">
        <div class="head">
            <h1 id="title">PORTFOLIO</h1>
            <p class="description">List of projects from my portfolio.</p>
        </div>
        <span id="sort">
            <div class="sort">
                <div v-for="tag in portfolioStore.tags" :key="tag">
                    <SortingButton :sort="tag" :toggle="toggleTag" />
                </div>
            </div>
        </span>
        <section class="project">
            <div class="projects-container">
                <Project 
                    v-for="proj in portfolioStore.filteredProjects" 
                    :key="proj.id" 
                    :id="proj.id"
                    :titre="proj.name" 
                    :languages="proj.tags" 
                    :description="proj.details" 
                    :src="proj.src"
                    :onClick="navigateToProject" 
                />
            </div>
        </section>
    </div>
    <div v-else class="loading">
        <h1>Loading...</h1>
    </div>
</template>

<script setup>
// Import
import { ref, onMounted } from "vue";
import { useRouter } from 'vue-router';
import { usePortfolioStore } from "@/store/portfolio";
import Project from "@/components/Project.vue";
import SortingButton from "@/components/SortingButton.vue";

// Initialisation
const router = useRouter();

const portfolioStore = usePortfolioStore();
const selectedTags = ref([]);

onMounted(() => {
    portfolioStore.loadProjects();
});

// Fonction pour gérer le filtrage par tags
const toggleTag = (tag) => {
    if (selectedTags.value.includes(tag)) {
        selectedTags.value = selectedTags.value.filter((t) => t !== tag);
    } else {
        selectedTags.value.push(tag);
    }
    portfolioStore.filterProjectsByTags(selectedTags.value);
};

const navigateToProject = (name) => {
    router.push({
        name: 'Image',
        params: { id: name },
    });
};
</script>

<style scoped>
.main {
    display: flex;
    flex-direction: column;
}

.head {
    margin-left: 5vw;
}

#title {
    font-size: 120px;
    font-family: "Bebas Neue", serif;
    font-weight: 800;
    padding-top: 10vh;
    color: var(--background-color);
    margin: 0;
}

p.description {
    font-family: "Quicksand", serif;
    font-size: 20px;
    font-weight: 800;
}

span#sort {
    display: flex;
    flex-direction: row;
    padding: 10px 0px 10px 5vw;
    width: 100vw;
    border-top: 1px solid;
    border-bottom: 1px solid;
}

div.sort {
    display: flex;
    flex-direction: row;
}

section.project {
    padding: 30px 5vw 0 5vw;
    height: auto;
    width: auto;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    color: white;
}

.projects-container {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-start;
}

.loading {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100vh;
}
</style>