<template>
  <div class="bg-zinc-50 min-h-screen">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      <!-- Header -->

      <div class="text-center mb-12">
        <h1 class="text-3xl md:text-4xl font-bold text-zinc-800 mb-3">مقالات حقوقی</h1>
        <p class="text-zinc-500 max-w-md mx-auto">به‌روزترین مقالات حقوقی برای افزایش آگاهی شما</p>
      </div>
      <!-- Search & Filter -->
      <div class="flex flex-col sm:flex-row gap-4 mb-10">
        <div class="flex-1 relative">
          <input
            v-model="searchInput"
            type="text"
            placeholder="جستجو در مقالات..."
            class="w-full border border-zinc-200 bg-white rounded-2xl px-6 py-4 pr-12 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent transition-all"
          />
          <i class="fas fa-search absolute right-5 top-1/2 -translate-y-1/2 text-zinc-400"></i>
        </div>
        <select
          class="border border-zinc-200 bg-white rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent transition-all cursor-pointer"
        >
          <option>همه دسته‌ها</option>
          <option>حقوق خانواده</option>
          <option>دعاوی کیفری</option>
          <option>دعاوی تجاری</option>
          <option>قوانین جدید</option>
        </select>
      </div>

      <!-- Articles Grid -->
      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-6" v-if="filtered.length">
        <!-- Article Card -->
        <article
          v-for="value in filtered"
          :key="value"
          class="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group cursor-pointer border border-zinc-100"
        >
          <div class="overflow-hidden">
            <img
              :src="value.img"
              class="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </div>
          <div class="p-6">
            <div class="flex items-center justify-between text-xs mb-3">
              <span class="bg-blue-50 text-blue-700 px-3 py-1 rounded-full font-medium">{{
                value.category
              }}</span>
              <span class="text-zinc-400">{{ value.data }}</span>
            </div>
            <h3
              class="font-bold text-lg leading-relaxed line-clamp-2 mb-3 text-zinc-800 group-hover:text-blue-700 transition-colors"
            >
              {{ value.title }}
            </h3>
            <p class="text-zinc-500 text-sm leading-relaxed line-clamp-3 mb-4">
              {{ value.patern }}
            </p>
            <RouterLink
              :to="`/Article/${value.id}`"
              class="inline-flex items-center gap-2 text-blue-700 hover:text-amber-500 font-medium transition-colors text-sm"
            >
              ادامه مطلب
              <i class="fas fa-arrow-left text-xs"></i>
            </RouterLink>
          </div>
        </article>
        <Toaster position="top-right" theme="light" richColors />
      </div>
      <div v-else><empty-state></empty-state></div>
    </div>
  </div>
</template>
<script setup>
import { ref, computed, watch } from 'vue'
import { ArticleList } from '@/utils/articlList'
import { RouterLink } from 'vue-router'
import { useRoute } from 'vue-router'
//import { SearchWord } from '@/utils/ArticleList'
import EmptyState from './EmptyState.vue'
import { Toaster, toast } from 'vue-sonner'
const route = useRoute()
const articles = ref([...ArticleList])
const searchInput = ref('')

watch(searchInput, (value) => {
  const inValid = /[a-zA-Z0-9]/.test(value)
  if (inValid) {
    toast.info('حروف فارسی وارد کنید ')
    searchInput.value = ''
  }
})
const filtered = computed(() => {
  const InputValue = searchInput.value.toLowerCase().trim().split(/\s+/)
  if (!searchInput.value.trim()) {
    return articles.value
  }
  return articles.value.filter((item) => {
    const text = `${item.title} ${item.patern}`.toLowerCase()
    return InputValue.some((word) => {
      return text.includes(word)
    })
  })
})
</script>
