<template>
 <div>
    <video ref="video"></video>
    <canvas ref ="canvas"></canvas>
    <div>
        <v-btn @click="takePicture()" block  color="primary">
            Take a picture
        </v-btn>
    </div>
 </div>
</template>
<script setup >
import { ref, onMounted } from 'vue';
import store from './store';

const canvas=ref(null)
const video=ref(null)
const ctx=ref(null)
const constraints =ref({
    audio:false,
    video: true
})

onMounted(async ()=>{
    if(video.value && canvas.value){
        ctx.value=canvas.value.getContext("2d")
        await navigator.mediaDevices
        .getUserMedia(constraints.value)
        .then (SetStream)
        .catch(e=>{
            console.error(e)
        })
    }
})
function SetStream(stream){
    video.value.srcObject=stream;
    video.value.play();
    requestAnimationFrame(Draw)
}
function Draw(){
    if(!store.state.photoLinks.exist){
        ctx.value.drawImage(video.value,0,0,canvas.value.width,canvas.value.height)
        requestAnimationFrame(Draw);
    }
    
}
function takePicture(){
    var link =document.createElement('a')
    link.download=`vue-cam-${store.state.articlesFripe[0].id}${Math.round(new Date().getTime() / 1000)}.png`
    link.href=canvas.value.toDataURL()
    link.click()
    store.commit('addPhotos',{exist:true,links:link.href,id:`vue-cam-${store.state.articlesFripe[0].id}${Math.round(new Date().getTime() / 1000)}.png`})
    //console.log(store.state.photoLinks.link.href);
}
</script>