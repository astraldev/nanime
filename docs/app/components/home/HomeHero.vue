<script setup lang="ts">
import { stagger } from 'animejs/utils'

const props = defineProps<{
  eyebrow?: string
  title: string
  pitch?: string
  install?: string
  agentPrompt?: string
}>()

const copied = ref<string>()
let copiedTimer: ReturnType<typeof setTimeout> | undefined

async function copy(text: string) {
  try {
    await navigator.clipboard.writeText(text)
  }
  catch {
    return
  }
  copied.value = text
  clearTimeout(copiedTimer)
  copiedTimer = setTimeout(() => (copied.value = undefined), 1600)
}

onBeforeUnmount(() => clearTimeout(copiedTimer))

const entering = !useNuxtApp().isHydrating
  && import.meta.client
  && !matchMedia('(prefers-reduced-motion: reduce)').matches

const headline = useTemplateRef<HTMLElement>('headline')
const eyebrowEl = useTemplateRef<HTMLElement>('eyebrowEl')
const pitchEl = useTemplateRef<HTMLElement>('pitchEl')
const actionsEl = useTemplateRef<HTMLElement>('actionsEl')

if (entering) {
  const { words } = useSplitText(headline, { words: true })
  useAnimate(words, () => ({
    opacity: [0, 1],
    y: ['0.5em', 0],
    delay: stagger(60),
    duration: 650,
    ease: 'outQuart',
  }))
  useAnimate([eyebrowEl, pitchEl, actionsEl], {
    opacity: [0, 1],
    y: [12, 0],
    delay: stagger(90, { start: 420 }),
    duration: 500,
    ease: 'outQuart',
  })
}
</script>

<template>
  <section class="relative z-1">
    <div class="mx-auto w-full max-w-(--ui-container) px-4 sm:px-6 lg:px-8">
      <div class="grid min-h-[min(calc(94svh-var(--ui-header-height)),54rem)] border-x border-default lg:grid-cols-2">
        <div class="flex flex-col justify-center px-6 py-[clamp(56px,7vw,96px)] lg:px-8">
          <p
            v-if="props.eyebrow"
            ref="eyebrowEl"
            class="text-[0.95rem] font-medium text-primary"
            :class="{ 'opacity-0': entering }"
          >
            {{ props.eyebrow }}
          </p>
          <h1
            ref="headline"
            class="mt-6 max-w-[15ch] text-[clamp(2.6rem,5vw,4.2rem)] leading-[1.02] font-[650] tracking-[-0.035em] text-highlighted"
          >
            {{ props.title }}
          </h1>
          <p
            v-if="props.pitch"
            ref="pitchEl"
            class="mt-8 max-w-[56ch] text-[clamp(1.05rem,1.6vw,1.25rem)] leading-[1.7] text-muted"
            :class="{ 'opacity-0': entering }"
          >
            {{ props.pitch }}
          </p>

          <div
            ref="actionsEl"
            class="mt-10 flex flex-wrap items-center gap-3 max-sm:[&>a]:flex-1 max-sm:[&>a]:justify-center"
            :class="{ 'opacity-0': entering }"
          >
            <div
              v-if="props.install"
              class="flex h-9 items-center gap-2.5 rounded-(--ui-radius) border border-accented ps-3 pe-1 font-mono text-sm max-sm:w-full"
            >
              <span class="text-primary">$</span>
              <code class="whitespace-nowrap max-sm:flex-1 max-sm:text-xs">{{ props.install }}</code>
              <button
                type="button"
                class="grid size-7 cursor-pointer place-items-center rounded-md text-muted transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                :aria-label="copied === props.install ? 'Copied' : 'Copy install command'"
                @click="copy(props.install)"
              >
                <UIcon :name="copied === props.install ? 'i-hugeicons-tick-02' : 'i-hugeicons-copy-01'" />
              </button>
            </div>
            <slot />
            <UButton
              v-if="props.agentPrompt"
              size="lg"
              color="neutral"
              variant="outline"
              :icon="copied === props.agentPrompt ? 'i-hugeicons-tick-02' : 'i-hugeicons-sparkles'"
              @click="copy(props.agentPrompt)"
            >
              {{ copied === props.agentPrompt ? 'Copied' : 'Copy for agents' }}
            </UButton>
            <span
              class="sr-only"
              role="status"
            >{{ copied ? 'Copied' : '' }}</span>
          </div>
        </div>
        <HomeHeroWindows class="border-s border-default max-lg:hidden" />
      </div>
    </div>
  </section>
</template>
