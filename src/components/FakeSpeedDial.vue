<!-- Composant FakeSpeedDial.vue -->
<template>
  <div class="fake-speed-dial" :class="{ 'is-open': isOpen }">
    <v-btn
      v-bind="$attrs"
      @click="toggleOpen"
      class="fake-speed-dial-activator"
    >
      <slot name="activator">
        {{ label }}
      </slot>
    </v-btn>
    
    <Transition name="slide">
      <div v-if="isOpen" class="fake-speed-dial-items">
        <slot></slot>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const isOpen = ref(false)

const toggleOpen = () => {
  isOpen.value = !isOpen.value
}
</script>

<style scoped>
.fake-speed-dial {
  position: relative;
  display: inline-block;
}

.fake-speed-dial-items {
  position: absolute;
  left: 100%;
  top: 0;
  margin-left: 8px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  background: white;
  border-radius: 8px;
  padding: 8px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.15);
  z-index: 1000;
}

.slide-enter-active, .slide-leave-active {
  transition: all 0.3s ease;
}

.slide-enter-from, .slide-leave-to {
  opacity: 0;
  transform: translateX(-10px);
}
</style>