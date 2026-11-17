<template>
  <div class="lecteur">
    <qrcode-stream
      :constraints="constraints"
      :formats="formats"
      @detect="onDetect"
      @error="onError"
    />
    <div v-if="erreur" class="erreur">{{ erreur }}</div>
  </div>
</template>

<script setup>
// Lecteur basé sur vue-qrcode-reader (v5, Vue 3). Même interface que LecteurCodeBarres.vue :
// événement `decode` (texte du code) et propriété `continu`, donc interchangeable.
// Installation : npm i vue-qrcode-reader
import { ref } from 'vue'
import { QrcodeStream } from 'vue-qrcode-reader'

// continu : émet chaque lecture (inventaire). Sinon : un seul résultat puis le lecteur se tait.
const props = defineProps({ continu: { type: Boolean, default: false } })
const emit = defineEmits(['decode'])

const erreur = ref('')
let termine = false

// Par défaut la bibliothèque ne lit que les QR codes : on liste les codes-barres voulus.
const formats = [
  'ean_13', 'ean_8', 'upc_a', 'upc_e',
  'code_128', 'code_39', 'code_93', 'itf', 'codabar',
  'qr_code', 'data_matrix'
]

const constraints = {
  facingMode: { ideal: 'environment' }, // caméra arrière
  width: { ideal: 1280 },
  height: { ideal: 720 }
}

// v5 : @detect fournit un tableau de codes détectés dans l'image
function onDetect(codes) {
  const texte = String(codes?.[0]?.rawValue ?? '').trim()
  if (!texte) return
  if (props.continu || !termine) {
    termine = true
    emit('decode', texte)
  }
}

function onError(error) {
  console.error('Caméra :', error?.name, error?.message)
  const messages = {
    NotAllowedError: "Accès à la caméra refusé : autorisez-la dans le navigateur",
    NotFoundError: 'Aucune caméra trouvée',
    NotSupportedError: 'HTTPS requis pour utiliser la caméra',
    NotReadableError: 'La caméra est déjà utilisée par une autre application',
    OverconstrainedError: 'Caméra incompatible avec les réglages demandés',
    StreamApiNotSupportedError: "Ce navigateur ne gère pas la caméra"
  }
  erreur.value = messages[error?.name] || `Erreur caméra : ${error?.name || 'inconnue'}`
}
</script>

<style scoped>
.lecteur {
  position: relative;
  width: min(90vw, 700px);
  min-height: 240px;
}
.erreur {
  position: absolute;
  bottom: 8px;
  left: 8px;
  right: 8px;
  padding: 6px 10px;
  background: rgba(176, 0, 32, 0.9);
  color: #fff;
  font-size: 0.8rem;
  line-height: 1.3;
  border-radius: 4px;
  z-index: 2;
}
</style>
