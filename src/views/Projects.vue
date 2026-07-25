<script setup>
// Import
import Project from '@/components/Project.vue';
import { useRouter } from 'vue-router';
import { ref, onMounted, computed } from 'vue';
import { useGithubStore } from '@/store/github';
import SortingButton from '@/components/SortingButton.vue';

// Initialisation
const router = useRouter();

const githubStore = useGithubStore();
const selectedLanguages = ref([]);

onMounted(() => {
    githubStore.getRepositories();
});

// Fonction de tri des tags
const toggleLanguage = (language) => {
    if (selectedLanguages.value.includes(language)) {
        selectedLanguages.value = selectedLanguages.value.filter(lang => lang !== language);
    } else {
        selectedLanguages.value.push(language);
    }
    console.log(selectedLanguages)
    githubStore.filterRepositoriesByLanguages(selectedLanguages.value);
    
};

// Navigation
const navigateToProject = (name) => {
    router.push({
        name: 'Project',
        params: { id: name },
    });
};
</script>

<template>
    <div v-if="githubStore.filteredRepositories.length" class="main">
        <div class="head">
            <h1 id="title">PROJECTS</h1>
            <p class="description">List of projects imported from my <a href="https://github.com/Lyuna91"> GitHub. </a></p>
        </div>
        <span id="sort">
            <div class="sort">
                <div  v-for="language in githubStore.languages" :key="language">
                    <SortingButton :sort="language" :toggle="toggleLanguage"/>
                </div>
            </div>
        </span>
        <section class="project">   
            <div class="projects-container">
                <Project v-for="repo in githubStore.filteredRepositories" 
                :key="repo.id" 
                :id="repo.id"
                :titre="repo.name" 
                :languages="repo.languages" 
                :description="repo.description" 
                src="src/assets/images/background_test2.jpg"
                :onClick="navigateToProject"/>
            </div>
        </section>
    </div>
    <div v-else class="loading">
        <h1> Loading... </h1>
    </div>
</template>

<style scoped>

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
    flex-direction: row;
    flex-wrap: wrap; 
    align-items: flex-start;
}

.head{
    margin-left: 5vw;
}

#title {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: flex-start;
    font-size: 120px;
    font-family: "Bebas Neue", serif;
    font-weight: 800;
    font-style: normal;
    padding-top: 10vh;
    color: var(--background-color);
    margin: 0;
}

p.description {
    padding-top: 0;
    font-family: "Quicksand", serif;
    font-size: 20px;
    letter-spacing: 0px;
    font-weight: 800;
    text-decoration: none;
}

p.description a {
    color: var(--background-color);
    text-decoration: underline;
}

span#sort{
    display: flex;
    flex-direction: row;
    padding: 10px 0px 10px 5vw;
    width: 100vw;
    border-top: 1px solid;
    border-bottom: 1px solid;

}

div.sort{
    display: flex;
    flex-direction: row;
}
</style>