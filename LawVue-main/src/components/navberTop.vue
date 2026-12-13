<template>
  <nav class="bg-white shadow-lg sticky top-0 z-50">
    <div class="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
      <!-- Logo Section -->
      <div class="flex items-center gap-4">
        <div
          class="w-14 h-14 bg-blue-950 rounded-3xl flex items-center justify-center text-3xl text-white font-bold shadow-inner"
        >
          ⚖️
        </div>
        <div>
          <span class="text-3xl font-bold text-zinc-900">عدالت‌نامه</span>
          <p class="text-xs text-zinc-500 tracking-widest -mt-1">وکالت با اعتماد</p>
        </div>
      </div>

      <!-- Navigation Links -->
      <div class="hidden md:flex items-center gap-8 text-lg font-medium">
        <RouterLink to="/" class="hover:text-amber-500 transition">صفحه اصلی</RouterLink>
        <!-- Dropdown Services -->
        <div class="relative group">
          <button
            class="flex items-center gap-1 hover:text-amber-500 transition focus:outline-none"
          >
            خدمات
            <i class="fas fa-chevron-down text-xs transition-transform group-hover:rotate-180"></i>
          </button>

          <!-- Dropdown Menu -->
          <div
            class="absolute right-0 mt-2 w-64 bg-white border border-zinc-200 rounded-2xl shadow-xl py-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50"
          >
            <RouterLink
              :to="{ name: 'book-consultation' }"
              class="block px-4 py-3 hover:bg-zinc-50 hover:text-amber-600 transition flex items-center gap-3"
            >
              <i class="fas fa-phone-alt text-blue-900"></i> رزرو مشاوره تلفنی
            </RouterLink>
            <RouterLink
              :to="{ name: 'complaint' }"
              class="block px-4 py-3 hover:bg-zinc-50 hover:text-amber-600 transition flex items-center gap-3"
            >
              <i class="fas fa-file-signature text-blue-900"></i> نوشتن دادخواست و شکواییه
            </RouterLink>
            <RouterLink
              :to="{ name: 'defene' }"
              class="block px-4 py-3 hover:bg-zinc-50 hover:text-amber-600 transition flex items-center gap-3"
            >
              <i class="fas fa-gavel text-blue-900"></i> لایحه دفاعی
            </RouterLink>
            <RouterLink
              :to="{ name: 'question' }"
              class="block px-4 py-3 hover:bg-zinc-50 hover:text-amber-600 transition flex items-center gap-3"
            >
              <i class="fas fa-comment-dots text-blue-900"></i> سوال متنی
            </RouterLink>
            <RouterLink
              :to="{ name: 'contract' }"
              class="block px-4 py-3 hover:bg-zinc-50 hover:text-amber-600 transition flex items-center gap-3"
            >
              <i class="fas fa-file-contract text-blue-900"></i> نوشتن قرارداد
            </RouterLink>
          </div>
        </div>

        <RouterLink :to="{ name: 'Articles' }" class="hover:text-amber-500 transition"
          >مقالات</RouterLink
        >
        <RouterLink :to="{ name: 'contectWithus' }" class="hover:text-amber-500 transition"
          >تماس با ما</RouterLink
        >
      </div>

      <!-- Action Buttons -->
      <div class="flex items-center gap-3">
        <button
          class="px-6 py-3 border border-zinc-300 hover:border-zinc-400 rounded-2xl font-medium transition"
        >
          <RouterLink :to="{ name: 'signup' }">ورود/ ثبت نام </RouterLink>
        </button>
        <button
          class="px-7 py-3 bg-blue-950 hover:bg-blue-900 text-white rounded-2xl font-semibold flex items-center gap-2 transition shadow-md"
        >
          <RouterLink :to="{ name: 'book-consultation' }"
            ><i class="fas fa-phone"></i> مشاوره فوری</RouterLink
          >
        </button>
      </div>
    </div>
  </nav>
</template>
