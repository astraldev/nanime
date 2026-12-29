<script setup lang="ts">
import ExampleWrapper from '~/components/shared/ExampleWrapper.vue'

const questions = [
  {
    title: 'What is nanime?',
    answer: 'AnimeJS as Vue composables and components.',
  },
  {
    title: 'Does it work with SSR?',
    answer: 'Yes. Animations start once the page has mounted.',
  },
  {
    title: 'Which AnimeJS version does it use?',
    answer: 'AnimeJS v5, or v4.5 and later.',
  },
]

const open = ref<number | null>(0)

function toggle(index: number) {
  open.value = open.value === index ? null : index
}
</script>

<template>
  <ExampleWrapper>
    <AnimeLayoutGroup
      :deps="[open]"
      class="flex w-full max-w-md flex-col gap-2"
    >
      <div
        v-for="(question, index) in questions"
        :key="question.title"
        class="rounded-lg bg-primary text-inverted"
      >
        <button
          type="button"
          class="flex w-full items-center justify-between gap-3 px-4 py-3 text-left font-semibold"
          @click="toggle(index)"
        >
          <span>{{ question.title }}</span>
          <UIcon
            :name="open === index ? 'i-hugeicons-minus-sign' : 'i-hugeicons-plus-sign'"
            class="size-4 shrink-0"
          />
        </button>
        <p
          v-if="open === index"
          class="px-4 pb-4 text-sm"
        >
          {{ question.answer }}
        </p>
      </div>
    </AnimeLayoutGroup>
  </ExampleWrapper>
</template>
