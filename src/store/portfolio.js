import { defineStore } from "pinia";
import { ref } from "vue";
import portfolioData from "../json/portfolio.json";

export const usePortfolioStore = defineStore("portfolio", () => {
    // STATE
    const projects = ref([]); // Tout les projets
    const project = ref(null); // Projet selectionné
    const filteredProjects = ref([]); // Projet trié
    const tags = ref([]); // Les tags

    // ACTIONS
    const loadProjects = () => {
        try {
            // Récupérer la data depuis le .json
            const data = portfolioData.portfolio;

            // Extraire les tags
            const allTags = [];
            data.forEach((proj) => {
                proj.tags.forEach((tag) => {
                    if (!allTags.includes(tag)) {
                        allTags.push(tag);
                    }
                });
            });

            // Mettre à jour les ref
            projects.value = data;
            filteredProjects.value = data;
            tags.value = allTags;

            console.log("Projects loaded:", projects.value);
        } catch (error) {
            console.error("Error loading projects:", error);
        }
    };

    const getProjectById = (id) => {
        try {
            // Charger un projet
            if (!projects.value.length) {
                console.log("Projects not loaded, loading now...");
                loadProjects();
            }

            // Trouver projet par ID
            const foundProject = projects.value.find((proj) => proj.id === id);
            if (foundProject) {
                project.value = foundProject;
                console.log("Project found:", project.value);
            } else {
                console.warn(`No project found with ID ${id}`);
            }
        } catch (error) {
            console.error(`Error retrieving project with ID ${id}:`, error);
        }
    };

    const filterProjectsByTags = (selectedTags) => {
        try {
            if (selectedTags.length === 0) {
                filteredProjects.value = projects.value;
            } else {
                filteredProjects.value = projects.value.filter((proj) => {
                    return proj.tags.some((tag) => selectedTags.includes(tag));
                });
            }
            console.log("Filtered projects:", filteredProjects.value);
        } catch (error) {
            console.error("Error filtering projects:", error);
        }
    };

    return {
        projects,
        project,
        filteredProjects,
        tags,
        loadProjects,
        getProjectById,
        filterProjectsByTags,
    };
});