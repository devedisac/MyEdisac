<template>
    <div class="home-container" v-if="['A','B','N'].find(el=>el==store.state.user.groupe)"></div>
</template>
<script >
import store from '../store'
</script>

<style scoped>
.home-container {
    background-image: url('../assets/home.png');
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    width: 100%;
    height: 100vh;
}
</style>