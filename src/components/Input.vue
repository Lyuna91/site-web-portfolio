<template>
    <div class="input-group">
        <label :for="id">{{ label }}</label>
        <input :type="type" :id="id" :name="name" :value="modelValue" @input="$emit('update:modelValue', $event.target.value)" />
    </div>
</template>

<script setup>
// Props pour recevoir de quoi faire un input
const props = defineProps({
    label: String,
    type: String,
    id: String,
    name: String,
    modelValue: String
});

// emit pour envoyer la réponse
const emit = defineEmits(['update:modelValue']);
</script>

<style scoped>
.input-group {
    margin-bottom: 15px;
}

label {
    display: block;
    margin-bottom: 5px;
    font-weight: bold;
}

input {
    width: 100%;
    padding: 8px;
    border: 1px solid #ccc;
    border-radius: 4px;
}
</style>