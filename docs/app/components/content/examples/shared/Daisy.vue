<template>
  <svg
    viewBox="0 0 56 56"
    aria-hidden="true"
  >
    <path
      d="M4 28 Q22 36 38 20"
      fill="none"
      stroke-width="3"
      stroke-linecap="round"
      class="stroke-green-600"
    />
    <ellipse
      v-for="petal in 8"
      :key="petal"
      cx="40"
      cy="9"
      rx="4"
      ry="6"
      :transform="`rotate(${petal * 45} 40 18)`"
      class="fill-white stroke-neutral-300"
    />
    <circle
      cx="40"
      cy="18"
      r="5"
      class="fill-amber-400"
    />
  </svg>
</template>
