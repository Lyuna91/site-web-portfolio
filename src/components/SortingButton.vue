<template>
    <span id="sorting_button">
        <input type="checkbox" :id="sort" v-model="isChecked" @change="toggle(sort)" ref="checkbox" style="display: none;">
        <label :for="sort" :class="{ active: isChecked }">{{ sort }}</label>
    </span>
</template>

<script setup>
// Import
import { ref } from 'vue';

// Props pour récupérer les noms des tags et la fonction de tri
const props = defineProps({
    sort: String,
    toggle: Function,
});

// Vérifier état checkbox (tag)
const checkbox = ref(null);
const isChecked = ref(false);
</script>

<style scoped>
#sorting_button label {
    display: inline-block;
    padding: 10px 20px;
    margin-left: 10px;
    color: var(--background-color);
    cursor: pointer;
    background-color: var(--text-color);
    border-radius: 20px;
    text-align: center;
    transition: 200ms;
}

#sorting_button label.active {
    background-color: var(--background-color);
    color: var(--text-color);
    transition: 200ms;
}
</style>