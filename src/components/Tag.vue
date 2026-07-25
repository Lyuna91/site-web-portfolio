<template>
    <button class="tag">
        <b><slot></slot></b>
    </button>
</template>

<style scoped>
.tag{
    z-index: 11;
    background-color: var(--background-color);
    border-radius: 25px;
    height: 30px;
    width: auto;
    align-items: center;
    justify-content: center;
    padding: 0 10px;
    border: 1px solid var(--background-color);
    transition: 50ms;
}

.tag:hover{
    transition: 50ms;
    background-color: white;
    border: 1px solid white;
    cursor: pointer;
}
</style>