<template>
    <form @submit.prevent="handleSubmit">
        <Input label="Name" id="name" name="name" v-model="form.name" />
        <Input label="Email" type="email" id="email" name="email" v-model="form.email" />
        <Input label="Subject" id="subject" name="subject" v-model="form.subject" />
        <div class="input-group">
            <label for="message">Message</label>
            <textarea id="message" name="message" v-model="form.message"></textarea>
        </div>
        <button type="submit">Submit</button>
    </form>
</template>

<script setup>
// Import
import { ref } from 'vue';
import Input from './Input.vue';
import emailjs from 'emailjs-com';

// Initialisation
const form = ref({
    name: '',
    email: '',
    subject: '',
    message: ''
});

// Fonction qui envoie du formulaire via eMailJS
const handleSubmit = async () => {
    try {
        const templateParams = {
            name: form.value.name,
            email: form.value.email,
            subject: form.value.subject,
            message: form.value.message
        };

        const response = await emailjs.send(
            'default_service',
            'template_wy478gb',
            templateParams,
            '3koA08Ma5YB96wems'
        );

        alert('Message sent successfully!');
        console.log(response.status, response.text);

    } catch (error) {
        console.error('Error sending email:', error);
        alert('Failed to send message. Please try again.');
    }

    // Réinitialiser le formulaire
    form.value.name = '';
    form.value.email = '';
    form.value.subject = '';
    form.value.message = '';
};
</script>

<style scoped>
form {
    padding: 20px;
    display: flex;
    flex-direction: column;
    justify-content: center;
}

.input-group {
    margin-bottom: 15px;
}

label {
    display: block;
    margin-bottom: 5px;
    font-weight: bold;
}

textarea {
    width: 100%;
    padding: 8px;
    border: 1px solid #ccc;
    border-radius: 4px;
    resize: vertical;
    height: 100px;
}

button {
    display: flex;
    padding: 10px 20px;
    border: none;
    border-radius: 20px;
    background-color: var(--background-color);
    color: var(--text-color);
    cursor: pointer;
    align-self: flex-end;
    font-family: "Quicksand", serif;
    font-weight: 800;
    transition: 300ms;
}

button:hover {
    background-color: white;
    transition: 300ms;
}
</style>