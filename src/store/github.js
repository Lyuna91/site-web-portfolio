import { defineStore } from "pinia";
import { ref } from "vue";
import apiGitHub from "@/api/api";

export const useGithubStore = defineStore("github", () => {
    // STATE
    const repositories = ref([]); // Tous les repositories
    const repository = ref(null); // Repository sélectionné
    const languages = ref([]); // Langages uniques
    const filteredRepositories = ref([]); // Repositories filtrés
    const username = "Lyuna91"; // Nom d'utilisateur GitHub
    const status = ref(""); // Status des projets

    // ACTIONS
    const getRepositories = async () => {
        try {
            // Récupérer tous les repositories de l'utilisateur
            const response = await apiGitHub.get(`/users/${username}/repos`);
            const reposData = response.data;

            // Récupérer les langages et collaborateurs pour chaque repository
            const repoRequests = reposData.map(async (repo) => {
                const [languagesResponse, collaboratorsResponse] = await Promise.all([
                    apiGitHub.get(`/repos/${username}/${repo.name}/languages`),
                    apiGitHub.get(`/repos/${username}/${repo.name}/collaborators`).catch(() => ({ data: [] }))
                ]);

                repo.languages = Object.keys(languagesResponse.data);
                repo.collaborators = collaboratorsResponse.data.map((collab) => ({
                    login: collab.login,
                    avatar_url: collab.avatar_url,
                    html_url: collab.html_url
                }));

                return repo;
            });

            // Attendre que toutes les requêtes soient terminées
            const repositoriesWithDetails = await Promise.all(repoRequests);

            // Mettre à jour les refs
            repositories.value = repositoriesWithDetails;
            filteredRepositories.value = repositoriesWithDetails;

            // Extraire les langages uniques
            const allLanguages = new Set();
            repositoriesWithDetails.forEach((repo) => {
                repo.languages.forEach((lang) => allLanguages.add(lang));
            });
            languages.value = Array.from(allLanguages);
        } catch (error) {
            console.error("Erreur lors de la récupération des repositories :", error);
        }
    };

    const getRepositoryById = async (repoId) => {
        try {
            // Vérifier si les repositories sont chargés
            if (!repositories.value.length) {
                console.log("Chargement des repositories...");
                await getRepositories(); // Charger tous les repositories
            }

            // Trouver le repository par son ID
            const foundRepo = repositories.value.find((repo) => repo.id === repoId);
            if (!foundRepo) {
                console.warn(`Aucun repository trouvé avec l'ID ${repoId}`);
                return;
            }

            // Récupérer les langages
            const languagesResponse = await apiGitHub.get(`/repos/${username}/${foundRepo.name}/languages`);
            foundRepo.languages = Object.keys(languagesResponse.data);

            // Récupérer les collaborateurs
            try {
                const collaboratorsResponse = await apiGitHub.get(`/repos/${username}/${foundRepo.name}/collaborators`);
                foundRepo.collaborators = collaboratorsResponse.data.map((collab) => ({
                    login: collab.login,
                    avatar_url: collab.avatar_url,
                    html_url: collab.html_url
                }));
            } catch {
                foundRepo.collaborators = [];
            }

            // Récupérer les tags
            try {
                const tagsResponse = await apiGitHub.get(`/repos/${username}/${foundRepo.name}/tags`);
                status.value = tagsResponse.data[0]?.name || "";
            } catch {
                status.value = "";
            }

            // Mettre à jour le repository sélectionné
            repository.value = foundRepo;
        } catch (error) {
            console.error(`Erreur lors de la récupération du repository avec l'ID ${repoId} :`, error);
        }
    };

    // Filter par languages
    const filterRepositoriesByLanguages = (languages) => {
        if (languages.length === 0) {
            filteredRepositories.value = repositories.value;
        } else {
            filteredRepositories.value = repositories.value.filter((repo) =>
                languages.some((lang) => repo.languages.includes(lang))
            );
        }
    };

    return {
        repositories,
        filteredRepositories,
        repository,
        getRepositories,
        getRepositoryById,
        filterRepositoriesByLanguages,
        languages,
        status
    };
});