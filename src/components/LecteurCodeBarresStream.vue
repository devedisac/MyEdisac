<template>
  <StreamBarcodeReader @decode="onDecode" />
</template>

<script setup>
// Ancien lecteur (vue-barcode-reader), avec la même interface que LecteurCodeBarres.vue :
// même événement `decode` et même propriété `continu`, donc interchangeable.
import { StreamBarcodeReader } from 'vue-barcode-reader'

// continu : émet chaque lecture (inventaire). Sinon : un seul résultat puis le lecteur se tait.
const props = defineProps({ continu: { type: Boolean, default: false } })
const emit = defineEmits(['decode'])

let termine = false

function onDecode(texte) {
  if (props.continu || !termine) {
    termine = true
    emit('decode', texte)
  }
}
</script>
