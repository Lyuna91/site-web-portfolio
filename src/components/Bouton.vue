<template>
    <button class="custom-button">
        <slot></slot>
    </button>
</template>

<style scoped>

.custom-button {
    display: flex;
    text-align: center; 
    align-items: center;
    justify-content: center;
    background-color: var(--background-color);
    color: var(--text-color); 
    height: 5px;
    border: none;
    border-radius: 50px;
    padding: 15px 22px; 
    margin: 4px 2px;
    cursor: pointer;
    font-family: inherit;
    font-weight: 800;
    font-size: 15px;
    transition: 200ms;
}

.custom-button:hover{
    background-color: white;
    transition: 200ms;
}

</style>
