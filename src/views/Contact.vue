<template>
    <div class="main">
        <div class="description">
            <span>
                <h1> Contact Me !</h1>
                <p> You can reach out to me through my social media or send me a message! I'll get it via email and will reply as soon as possible. </p>
            </span>
            <div class="image-grid">
                <span>
                    <a href="https://www.instagram.com/n_mber22/" target="_blank" rel="noopener noreferrer">
                        <img src="../assets/icons/icon_ig.png" alt="Instagram" />
                    </a>
                    <h3>Instagram</h3>
                </span>
                <span>
                    <span title="laurency.yuna@gmail.com">
                        <img src="../assets/icons/icon_gmail.png" alt="laurency.yuna@gmail.com" />
                    </span>
                    <h3>Gmail</h3>
                </span>
                <span>
                    <a href="https://github.com/Lyuna91" target="_blank" rel="noopener noreferrer">
                        <img src="../assets/icons/icon_github.png" alt="Github" />
                    </a>
                    <h3>Github</h3>
                </span>
                <span>
                    <a href="https://www.linkedin.com/in/yuna-laurency-9a70a0259/" target="_blank" rel="noopener noreferrer">
                        <img src="../assets/icons/icon_in.png" alt="Linkedin" />
                    </a>
                    <h3>Linkedin</h3>
                </span>
            </div>
        </div>
        <div class="form">
            <h1>Form </h1>
            <Form />
        </div>
    </div>
</template>

<script setup>
import Form from '@/components/Form.vue';
</script>

<style scoped>
.main {
    display: flex;
    flex-direction: row;
    height: calc(100vh - 10vw);
    padding: 5vw;
}

.main h1 {
    font-family: "Bebas Neue", serif;
    color: var(--background-color);
    font-size: 70px;
    margin: 10px 10px 10px 0;
}

.description {
    display: flex;
    flex-direction: column;
    flex: 50%;
    border-right: 1px solid var(--text-color);
    padding-right: 5vw;
}

.form {
    display: flex;
    flex-direction: column;
    flex: 50%;
    padding-left: 5vw;
}

.image-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr); /* 2 columns */
    gap: 20px; /* Space between items */
    margin-top: 100px;
}

.image-grid span {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
}

.image-grid img {
    width: 70px;
    height: 70px;
    margin-bottom: 10px;
}

.image-grid h3 {
    font-family: "Quicksand", sans-serif;
    font-size: 20px;
    color: var(--text-color);
    margin: 0;
}
</style>