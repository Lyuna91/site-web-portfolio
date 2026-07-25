<script setup>
</script>

<template>
    <div class="main">
        <span id="title">
            <h6> PORTFOLIO <span class="first-name"> & </span> PROJECTS </h6>
            <h1 class="first-name">YUNA</h1>
            <h1 class="last-name">LAURENCY</h1>
        </span>
        <span id="line"></span>
        <img id="profile" src="../assets/images/profile.jpg">
    </div>
</template>

<style scoped>
.main {
    display: grid;
    grid-template-rows: 70% 30%;
    height: 100vh; 
}

#title {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: start;
    padding-left: 5vw;
    font-size: 90px;
    line-height: 0.9;
    letter-spacing: 8px;
    font-family: "Bebas Neue", serif;
    font-weight: 300;
    font-style: normal;
    padding-top: 10vh;
    margin: 0;
}

span#title>h6{
    margin: inherit;
    margin-bottom: 10px;
    font-size: 40px;
    letter-spacing: 3px;
}

#title .first-name {
    margin: inherit;
    color: var(--background-color);
}

#title .last-name {
    margin: inherit;
    color: var(--text-color);
}

#line {
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: var(--text-color)
}

#profile{
    display: flex;
    left: 69vw;
    top: 10vh;
    position: absolute;
    height: 80vh;
    width: auto;
}
</style>