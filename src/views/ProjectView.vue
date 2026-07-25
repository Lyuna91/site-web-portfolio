<template>
    <div v-if="repos" class="project" id="main">
        <div class="project" id="head">
            <span class="project" id="title"> {{ repos.name }} </span>
            <h3 style="text-transform: uppercase">{{ status }}</h3>
            
            <span class="project" id="tags">
                <Tag v-for="language in repos.languages" :key="language">{{ language }}</Tag>
            </span>
            <span class="project" id="stats">
                <span>
                    <p>{{ repos.stargazers_count }}</p>
                    <img class="icon" id="star" src="../assets/icons/icon_star.png">
                </span>
                <span>
                    <p>{{ repos.forks_count }}</p>
                    <img class="icon" id="fork" src="../assets/icons/icon_fork.png">
                </span>
                <span>
                    <p>{{ repos.watchers_count }}</p>
                    <img class="icon" id="eye" src="../assets/icons/icon_eye.png">
                </span>
            </span>
        </div>
        <div class="project" id="body">
            <span class="project" id="description">
                <h3> Description </h3>
                <p> {{ repos.description }}</p>
                <h3> Last update : </h3>
                <p> {{ formatDate(repos?.updated_at) }}</p>
                <span v-for="tag in repos.tags" :key="tag" class="tag">{{ tag }}</span>
            </span>
            <span v-if="repos.collaborators && repos.collaborators.length > 1" class="project" id="collabs">
                <h3> TEAM </h3>
                <span class="project" id="collaborators">
                    <span class="project" id="collaborator" v-for="collaborator in repos.collaborators" :key="collaborator.login">
                        <a :href="collaborator.html_url" target="_blank">
                            <img class="project" id="avatar" :src="collaborator.avatar_url" :alt="collaborator.login" />
                        </a>
                    </span>
                </span>
            </span>
        </div>
        <a class="project" id="link" :href="repos.html_url" target="_blank">Voir sur GitHub</a>
    </div>
    <div class="loading" v-else>
        <h1>Loading...</h1>
    </div>
</template>

<script setup>
// Import
import Tag from '@/components/Tag.vue';
import { computed, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { useGithubStore } from '@/store/github';

// Initialisation
const route = useRoute();
const githubStore = useGithubStore();

const status = computed(() => githubStore.status);

const repoId = computed(() => Number(route.params.id));

onMounted(() => {
    githubStore.getRepositoryById(repoId.value);
});

const repos = computed(() => githubStore.repository);

// Fonction pour formater les dates
const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('fr-FR', options);
};
</script>

<style scoped>


.loading{
    display: flex;
    height: 100vh;
    width: 100vw;
    justify-content: center;
    align-items: center;
}

.project#main{
    overflow-y: hidden;
    display: flex;
    flex-direction: column;
    padding: 5vw;
    height: calc(100vh - 10vw);
}

.project#link{
    display: flex;
    justify-content: center;
    align-items: center;
    position: absolute;
    width: 150px;
    height: 50px;
    bottom: 5%;
    left: 50%;
    transform: translate(-50%, -50%);
    background-color: var(--background-color);
    border-radius: 30px;
    text-decoration: none;
    animation: moveUpDown 3s infinite;
    user-select: none;
    color: var(--text-color);
    transition: 200ms;
}

.project#stats{
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 13px;
}

.project#stats>span{
    display: flex;
    flex-direction: row;
    align-items: center;
}

.project#stats>span>img{
    margin: 5px;
}

.icon{
    height: 20px;
    width: 20px;
}

.project#link:hover{
    background-color: white;
    transition: 200ms;
}

@keyframes moveUpDown {
    0%, 100% {
        transform: translate(-50%, -50%);
    }
    50% {
        transform: translate(-50%, -35%);
    }
}

.project#head{
    font-family: "Bebas Neue", serif;
    flex-basis: 40%;
    border-bottom: 1px solid var(--text-color);
    letter-spacing: 1px;
}


.project#title{
    padding: 0;
    color: var(--background-color);
}

.project#tags{
    display: flex;
    flex-direction: row;
    gap: 10px;
    margin: 30px 0px 10px 0px;
}

.project#body{
    flex-basis: 60%;
    display: flex;
    flex-direction: row;
}

.project#description{
    display: flex;
    flex-direction: column;
    flex-basis: 60%;
    padding-right: 40px;
}

.project#description>h3{
    font-size: 40px;
    margin: 20px 0 0 0;
    font-family: "Bebas Neue", serif;
    font-weight: 300;
    font-style: normal;
}

.project#collabs{
    flex-basis: 40%;
    display: flex;
    flex-direction: column;
}

.project#collabs>h3{
    font-size: 40px;
    margin: 20px 0 0 0;
    font-family: "Bebas Neue", serif;
    font-weight: 300;
    font-style: normal;
}

.project#collaborators{
    display: flex;
    flex-direction: row;

}

.project#collaborator p{
    text-transform: none;
}

.project#collaborator a{
    display: flex;
    flex-direction: column;
    align-items: center;
    text-transform: none;

}

.project#collaborator a p{
    text-transform: none;
}

.project#avatar{
    height: 100px;
    width: 100px;
    border-radius: 50%;
    padding: 10px;
    transition: transform 0.8s;
}

.project#avatar:hover{
    transform: rotate(360deg);
}

.project#title{
    font-size: 90px;
    line-height: 0.9;
    letter-spacing: 8px;
    font-family: "Bebas Neue", serif;
    font-weight: 300;
    font-style: normal;
    padding-top: 10vh;
    margin: 0;
}
</style>