<template>
  <div class="lecteur">
    <video ref="video" playsinline muted autoplay></video>
    <div class="cadre"></div>
    <div class="laser"></div>
    <div v-if="erreur" class="erreur">{{ erreur }}</div>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import {
  BrowserMultiFormatReader,
  BinaryBitmap,
  HybridBinarizer,
  HTMLCanvasElementLuminanceSource,
  NotFoundException,
  DecodeHintType,
  BarcodeFormat
} from '@zxing/library'

// continu : émet chaque lecture (inventaire). Sinon : un seul résultat puis le lecteur se tait.
const props = defineProps({ continu: { type: Boolean, default: false } })
const emit = defineEmits(['decode'])
const video = ref(null)
const erreur = ref('')

// Lecteur ZXing qui, si l'image normale ne donne rien, réessaie avec l'image inversée :
// permet de lire les codes clairs sur fond foncé (ZXing ne le fait pas tout seul).
class LecteurCodesBarres extends BrowserMultiFormatReader {
  decode(element) {
    const bitmap = this.createBinaryBitmap(element)
    try {
      return this.decodeBitmap(bitmap)
    } catch (e) {
      // Test par nom et non par instanceof : Vite peut dupliquer la classe (« NotFoundException2 »)
      // et instanceof échouerait, ce qui empêcherait la lecture en image inversée.
      const nom = e?.getKind?.() || e?.constructor?.name || ''
      if (!nom.startsWith('NotFoundException') && !(e instanceof NotFoundException)) throw e
      const source = new HTMLCanvasElementLuminanceSource(this.getCaptureCanvas(element))
      return this.decodeBitmap(new BinaryBitmap(new HybridBinarizer(source.invert())))
    }
  }
}

const hints = new Map()
hints.set(DecodeHintType.TRY_HARDER, true) // analyse plus poussée (codes petits, peu contrastés)
hints.set(DecodeHintType.POSSIBLE_FORMATS, [
  BarcodeFormat.EAN_13,
  BarcodeFormat.EAN_8,
  BarcodeFormat.UPC_A,
  BarcodeFormat.UPC_E,
  BarcodeFormat.CODE_128,
  BarcodeFormat.CODE_39
])

let lecteur = null
let termine = false

onMounted(async () => {
  lecteur = new LecteurCodesBarres(hints, 200)
  try {
    await lecteur.decodeFromConstraints(
      {
        video: {
          facingMode: { ideal: 'environment' }, // caméra arrière
          width: { ideal: 1920 }, // par défaut l'iPad ne donne que ~640 x 480, trop peu pour un code fin
          height: { ideal: 1080 }
        }
      },
      video.value,
      (result) => {
        if (result && (props.continu || !termine)) {
          termine = true // un seul résultat (hors mode continu) : le lecteur tourne jusqu'à la fermeture
          emit('decode', result.text)
        }
      }
    )
  } catch (error) {
    console.error('Caméra :', error)
    erreur.value = "Impossible d'accéder à la caméra (autorisation ou HTTPS requis)"
  }
})

onBeforeUnmount(() => {
  lecteur?.reset() // coupe la caméra
})
</script>

<style scoped>
.lecteur {
  position: relative;
  line-height: 0;
}
video {
  width: min(90vw, 700px);
  height: auto;
}
.cadre {
  position: absolute;
  top: 25%;
  left: 10%;
  width: 80%;
  height: 50%;
  border: 2px solid rgba(255, 255, 255, 0.8);
  border-radius: 8px;
  box-shadow: 0 0 0 9999px rgba(30, 30, 30, 0.45);
  pointer-events: none;
}
.laser {
  position: absolute;
  top: 50%;
  left: 15%;
  width: 70%;
  height: 1px;
  background-color: tomato;
  box-shadow: 0 0 4px red;
  pointer-events: none;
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
}
</style>
