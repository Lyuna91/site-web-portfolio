import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Project from '../views/Projects.vue';
import ProjectView from '../views/ProjectView.vue';
import Contact from '../views/Contact.vue';
import Portfolio from '../views/Portfolio.vue';
import PortfolioItem from '../views/PortfolioItem.vue';

const routes = [
    { path: '/', name: 'Home', component: Home },
    { path: '/projects', name: 'Projects', component: Project },
    { path:'/project/:id', name: 'Project', component: ProjectView},
    { path:'/contact', name: 'Contact', component: Contact},
    { path:'/portfolio', name: 'Portfolio', component: Portfolio},
    { path:'/portfolio/:id', name: 'Image', component: PortfolioItem}
];

const router = createRouter({
    history: createWebHistory(),
    routes,
});

export default router;