<template>
    <header>
        <nav>
            <span id="home">
                <a @click="goToHome"><img id="logo" src="@/assets/icons/icon-home.png" alt="Home Logo"></a>
            </span>
            <span id="nav">
                <a class="nav-link" @click="goToPortfolio">Portfolio</a>
                <a class="nav-link" @click="goToProjects">Projects</a>
                <Bouton @Click="goToContact"> Contact </Bouton>
            </span>
        </nav>
    </header>
</template>

<script setup>

// Import 
import { useRouter } from 'vue-router';
import Bouton from './Bouton.vue';

// Initialisation
const router = useRouter();

// Fontions de navigation
const goToProjects = () => {
  router.push('/projects');
};

const goToHome = () => {
  router.push('/');
};

const goToContact = () => {
  router.push('/contact');
};

const goToPortfolio = () => {
  router.push('/portfolio');
};

</script>

<style scoped>
header {
    height: 8vh;
    width: 100%;
    z-index:1000;
    background-color: rgba(0,0,0,0);
    padding: 0 20px;
    box-sizing: border-box;
    position:fixed;
    top: 0;
}

nav {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    height: 100%;
    width: 100%;
    text-decoration: none;
}

span#nav {
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    width: 30vw;
}

#logo{
    height: 30px;
    width: 30px;
    cursor: pointer;
    user-select: none;
    outline: none;
}

.nav-link {
    color: var(--text-color);
    text-decoration: none;
}

.nav-link:hover {
    text-decoration: underline;
    cursor: pointer;
}

</style>