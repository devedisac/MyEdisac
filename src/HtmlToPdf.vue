<template>
    <div>
        <v-btn   color="red" @click="download()" ><v-icon icon="mdi-file-pdf-box"></v-icon></v-btn> 
        <v-pdf ref="pdf" :options="pdfOptions" :filename="exportFilename" v-if="false">
            <h2>HTML Table</h2>
            <h3>Test</h3> 
            <!-- <img src="base64 image or url" /> -->
            <!-- You can loop to display page number as you want -->
            <div class="html2pdf__page-number">1</div>
            <!-- Break page pdf -->
            <div class="html2pdf__page-break"></div>
        </v-pdf>
    </div>
    
</template>
<script setup>
    import { ref } from 'vue' 
    import router from './router'
    let dialog=ref(false)
    let pdfOptions =ref({
            margin: 15,
            image: {
                type: 'jpeg',
                quality: 1,
            },
            html2canvas: { scale: 3 },
            jsPDF: {
                unit: 'mm',
                format: 'a4',
                orientation: 'p',
            },
        }) 
    let exportFilename=ref('my-custom-file.pdf') 
    const pdf = ref()
    const download = () => {
        //console.log(pdf.value);
        
        pdf.value.download()
    }
</script>