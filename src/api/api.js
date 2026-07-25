import axios from 'axios';

const apiGitHub = axios.create({
    baseURL: 'https://api.github.com',
    timeout: 5000,
    headers: {
        'Authorization': `Bearer ${import.meta.env.VITE_GITHUB_TOKEN}`,
        'Accept': 'application/vnd.github.v3+json'
    },
})

export default apiGitHub;