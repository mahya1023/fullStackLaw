<template>
  <!-- Hero Section -->
  <section
    class="hero-bg min-h-screen flex items-center text-white relative overflow-hidden"
    style="background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%)"
  >
    <div class="max-w-7xl mx-auto px-6 py-20 relative z-10">
      <div class="max-w-3xl">
        <div
          class="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-6 py-3 rounded-3xl mb-8 border border-white/20"
        >
          <div class="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
          <span class="font-medium text-sm md:text-base"
            >۱۵+ سال تجربه | بیش از ۹۸٪ موفقیت در پرونده‌ها</span
          >
        </div>

        <h1 class="text-5xl md:text-7xl font-bold leading-tight mb-6">
          حقوق شما را<br /><span class="text-amber-400">با قدرت دفاع می‌کنیم</span>
        </h1>

        <p class="text-xl text-zinc-300 mb-10 max-w-xl">
          گروه وکلای متخصص در دعاوی مدنی، کیفری، خانواده و تجاری. ما در کنار شما هستیم تا با تخصص و
          تجربه، بهترین نتیجه را برای پرونده شما رقم بزنیم.
        </p>

        <div class="flex flex-wrap gap-4">
          <button
            class="px-8 py-4 bg-amber-400 hover:bg-amber-300 text-zinc-900 text-lg font-bold rounded-3xl flex items-center gap-3 shadow-xl transition-all hover:scale-105"
          >
            <i class="fas fa-calendar-check"></i>
            رزرو مشاوره تلفنی
          </button>

          <button
            class="px-8 py-4 border-2 border-white/50 hover:bg-white/10 text-lg font-bold rounded-3xl transition-all"
          >
            ثبت دادخواست آنلاین
          </button>
        </div>

        <div class="mt-16 grid grid-cols-2 md:grid-cols-3 gap-8 text-center md:text-right">
          <div class="p-4 bg-white/5 rounded-2xl backdrop-blur-sm">
            <div class="text-4xl font-bold text-amber-400">۴۵۰+</div>
            <div class="text-sm mt-1 text-zinc-400">موکل راضی</div>
          </div>
          <div class="p-4 bg-white/5 rounded-2xl backdrop-blur-sm">
            <div class="text-4xl font-bold text-amber-400">۹۸٪</div>
            <div class="text-sm mt-1 text-zinc-400">موفقیت پرونده</div>
          </div>
          <div class="p-4 bg-white/5 rounded-2xl backdrop-blur-sm hidden md:block">
            <div class="text-4xl font-bold text-amber-400">۲۴/۷</div>
            <div class="text-sm mt-1 text-zinc-400">پشتیبانی</div>
          </div>
        </div>
      </div>
    </div>
    <!-- Decorative Circle for Background -->
    <div
      class="absolute -bottom-20 -left-20 w-96 h-96 bg-blue-600 rounded-full blur-3xl opacity-20"
    ></div>
  </section>

  <!-- ==================== Services Section (The Core Part) ==================== -->
  <section id="services" class="py-24 bg-white">
    <div class="max-w-7xl mx-auto px-6">
      <div class="text-center mb-16">
        <h2 class="text-4xl font-bold text-zinc-900 mb-4">خدمات تخصصی ما</h2>
        <p class="text-zinc-600 max-w-2xl mx-auto">
          ما طیف گسترده‌ای از خدمات حقوقی را برای تسهیل روند دادرسی و دفاع از حقوق شما ارائه
          می‌دهیم.
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <!-- Service 1: Phone Consultation -->
        <div
          class="group p-8 bg-zinc-50 rounded-3xl border border-zinc-100 hover:border-amber-400 transition-all hover:shadow-2xl hover:-translate-y-2 text-right"
        >
          <div
            class="w-14 h-14 bg-blue-950 text-white rounded-2xl flex items-center justify-center text-2xl mb-6 group-hover:bg-amber-400 transition-colors"
          >
            <i class="fas fa-phone-alt"></i>
          </div>

          <h3 class="text-xl font-bold mb-3 text-zinc-900">رزرو مشاوره تلفنی</h3>
          <p class="text-zinc-600 mb-6">
            ارائه مشاوره سریع و تخصصی توسط وکلای پایه یک جهت بررسی اولیه پرونده و راهنمایی قانونی.
          </p>
          <button
            class="text-blue-950 font-bold flex items-center gap-2 group-hover:text-amber-600 transition"
          >
            <RouterLink
              :to="{ name: 'book-consultation' }"
              class="block px-4 py-3 hover:bg-zinc-50 hover:text-amber-600 transition flex items-center gap-3"
            >
              جزئیات بیشتر <i class="fas fa-arrow-left text-sm"></i>
            </RouterLink>
          </button>
        </div>

        <!-- Service 2: Petitions & Complaints -->
        <div
          class="group p-8 bg-zinc-50 rounded-3xl border border-zinc-100 hover:border-amber-400 transition-all hover:shadow-2xl hover:-translate-y-2 text-right"
        >
          <div
            class="w-14 h-14 bg-blue-950 text-white rounded-2xl flex items-center justify-center text-2xl mb-6 group-hover:bg-amber-400 transition-colors"
          >
            <i class="fas fa-file-signature"></i>
          </div>
          <h3 class="text-xl font-bold mb-3 text-zinc-900">نوشتن دادخواست و شکواییه</h3>
          <p class="text-zinc-600 mb-6">
            تنظیم دقیق و تخصصی دادخواست‌ها و شکایت‌نامه‌ها با رعایت تمامی نکات قانونی جهت پذیرش در
            دادگاه.
          </p>
          <button
            class="text-blue-950 font-bold flex items-center gap-2 group-hover:text-amber-600 transition"
          >
            <RouterLink
              :to="{ name: 'complaint' }"
              class="block px-4 py-3 hover:bg-zinc-50 hover:text-amber-600 transition flex items-center gap-3"
            >
              جزئیات بیشتر <i class="fas fa-arrow-left text-sm"></i>
            </RouterLink>
          </button>
        </div>

        <!-- Service 3: Defense Briefs -->
        <div
          class="group p-8 bg-zinc-50 rounded-3xl border border-zinc-100 hover:border-amber-400 transition-all hover:shadow-2xl hover:-translate-y-2 text-right"
        >
          <div
            class="w-14 h-14 bg-blue-950 text-white rounded-2xl flex items-center justify-center text-2xl mb-6 group-hover:bg-amber-400 transition-colors"
          >
            <i class="fas fa-gavel"></i>
          </div>
          <h3 class="text-xl font-bold mb-3 text-zinc-900">لایحه دفاعی</h3>
          <p class="text-zinc-600 mb-6">
            تدوین لایحه‌های دفاعی مستدل و متکی بر رویه قضایی برای متقاعد کردن قاضی و کسب نتیجه
            مطلوب.
          </p>
          <button
            class="text-blue-950 font-bold flex items-center gap-2 group-hover:text-amber-600 transition"
          >
            <RouterLink
              :to="{ name: 'defene' }"
              class="block px-4 py-3 hover:bg-zinc-50 hover:text-amber-600 transition flex items-center gap-3"
            >
              جزئیات بیشتر <i class="fas fa-arrow-left text-sm"></i>
            </RouterLink>
          </button>
        </div>

        <!-- Service 4: Legal Contracts -->

        <div
          class="group p-8 bg-zinc-50 rounded-3xl border border-zinc-100 hover:border-amber-400 transition-all hover:shadow-2xl hover:-translate-y-2 text-right"
        >
          <div
            class="w-14 h-14 bg-blue-950 text-white rounded-2xl flex items-center justify-center text-2xl mb-6 group-hover:bg-amber-400 transition-colors"
          >
            <i class="fas fa-file-contract"></i>
          </div>
          <h3 class="text-xl font-bold mb-3 text-zinc-900">نوشتن قرارداد</h3>
          <p class="text-zinc-600 mb-6">
            تنظیم قراردادهای تجاری، مسکونی و کاری با بندهای حفاظتی برای جلوگیری از هرگونه اختلاف
            آتی.
          </p>
          <button
            class="text-blue-950 font-bold flex items-center gap-2 group-hover:text-amber-600 transition"
          >
            <RouterLink
              :to="{ name: 'contract' }"
              class="block px-4 py-3 hover:bg-zinc-50 hover:text-amber-600 transition flex items-center gap-3"
            >
              جزئیات بیشتر <i class="fas fa-arrow-left text-sm"></i>
            </RouterLink>
          </button>
        </div>

        <!-- Service 5: Text Questions -->
        <div
          class="group p-8 bg-zinc-50 rounded-3xl border border-zinc-100 hover:border-amber-400 transition-all hover:shadow-2xl hover:-translate-y-2 text-right"
        >
          <div
            class="w-14 h-14 bg-blue-950 text-white rounded-2xl flex items-center justify-center text-2xl mb-6 group-hover:bg-amber-400 transition-colors"
          >
            <i class="fas fa-comment-dots"></i>
          </div>
          <h3 class="text-xl font-bold mb-3 text-zinc-900">سوال متنی</h3>
          <p class="text-zinc-600 mb-6">
            امکان ارسال سوالات حقوقی به صورت متنی و دریافت پاسخ دقیق توسط وکلای متخصص در کمترین
            زمان.
          </p>
          <button
            class="text-blue-950 font-bold flex items-center gap-2 group-hover:text-amber-600 transition"
          >
            <RouterLink
              :to="{ name: 'question' }"
              class="block px-4 py-3 hover:bg-zinc-50 hover:text-amber-600 transition flex items-center gap-3"
            >
              جزئیات بیشتر <i class="fas fa-arrow-left text-sm"></i>
            </RouterLink>
          </button>
        </div>

        <!-- Service 6: General Legal Support -->
        <div
          class="group p-8 bg-zinc-50 rounded-3xl border border-zinc-100 hover:border-amber-400 transition-all hover:shadow-2xl hover:-translate-y-2 text-right"
        >
          <div
            class="w-14 h-14 bg-blue-950 text-white rounded-2xl flex items-center justify-center text-2xl mb-6 group-hover:bg-amber-400 transition-colors"
          >
            <i class="fas fa-balance-scale"></i>
          </div>
          <h3 class="text-xl font-bold mb-3 text-zinc-900">پشتیبانی جامع</h3>
          <p class="text-zinc-600 mb-6">
            همراهی کامل در تمامی مراحل دادرسی، از ثبت اولیه تا اجرای احکام و اخذ رای نهایی.
          </p>
          <button
            class="text-blue-950 font-bold flex items-center gap-2 group-hover:text-amber-600 transition"
          >
            <RouterLink :to="{ name: 'contectWithus' }" class="hover:text-amber-500 transition">
              جزئیات بیشتر <i class="fas fa-arrow-left text-sm"></i>
            </RouterLink>
          </button>
        </div>
      </div>
    </div>
  </section>

  <!-- ==================== Articles Section ==================== -->
  <section id="articles" class="py-24 bg-zinc-50">
    <div class="max-w-7xl mx-auto px-6">
      <div class="flex justify-between items-center mb-12">
        <h2 class="text-4xl font-bold text-zinc-900">آخرین مقالات حقوقی</h2>
        <a href="#" class="text-blue-900 font-bold hover:text-amber-600 transition"
          >مشاهده همه <i class="fas fa-arrow-left mr-2"></i
        ></a>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <!-- Article 1 -->
        <div
          class="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition group"
        >
          <div class="h-48 bg-zinc-200 overflow-hidden">
            <img
              src="https://via.placeholder.com/400x200"
              alt="article"
              class="w-full h-full object-cover group-hover:scale-110 transition duration-500"
            />
          </div>
          <div class="p-6 text-right">
            <span class="bg-amber-100 text-amber-700 text-xs font-bold px-3 py-1 rounded-full"
              >حقوق مدنی</span
            >
            <h3 class="text-xl font-bold mt-3 mb-2 text-zinc-900">شرایط ابطال قراردادهای تجاری</h3>
            <p class="text-zinc-600 text-sm mb-4">
              بررسی دقیق‌ترین موارد قانونی که باعث می‌شود یک قرارداد در دادگاه باطل شناخته شود...
            </p>
            <a
              href="#"
              class="text-blue-900 font-bold hover:text-amber-600 transition flex items-center gap-2"
              >ادامه مطلب <i class="fas fa-arrow-left text-xs"></i
            ></a>
          </div>
        </div>

        <!-- Article 2 -->
        <div
          class="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition group"
        >
          <div class="h-48 bg-zinc-200 overflow-hidden">
            <img
              src="https://via.placeholder.com/400x200"
              alt="article"
              class="w-full h-full object-cover group-hover:scale-110 transition duration-500"
            />
          </div>
          <div class="p-6 text-right">
            <span class="bg-amber-100 text-amber-700 text-xs font-bold px-3 py-1 rounded-full"
              >حقوق خانواده</span
            >
            <h3 class="text-xl font-bold mt-3 mb-2 text-zinc-900">راهنمای جامع حضانت فرزندان</h3>
            <p class="text-zinc-600 text-sm mb-4">
              در این مقاله به بررسی معیارهای دادگاه برای تعیین حق حضانت و نکات کلیدی دفاع
              می‌پردازیم...
            </p>
            <a
              href="#"
              class="text-blue-900 font-bold hover:text-amber-600 transition flex items-center gap-2"
              >ادامه مطلب <i class="fas fa-arrow-left text-xs"></i
            ></a>
          </div>
        </div>

        <!-- Article 3 -->
        <div
          class="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition group"
        >
          <div class="h-48 bg-zinc-200 overflow-hidden">
            <img
              src="https://via.placeholder.com/400x200"
              alt="article"
              class="w-full h-full object-cover group-hover:scale-110 transition duration-500"
            />
          </div>
          <div class="p-6 text-right">
            <span class="bg-amber-100 text-amber-700 text-xs font-bold px-3 py-1 rounded-full"
              >حقوق کیفری</span
            >
            <h3 class="text-xl font-bold mt-3 mb-2 text-zinc-900">تفاوت لایحه دفاعی و دادخواست</h3>
            <p class="text-zinc-600 text-sm mb-4">
              بسیاری از موکلین در تفاوت این دو دچار اشتباه می‌شوند؛ در اینجا هر کدام را به طور کامل
              بررسی کرده‌ایم...
            </p>
            <a
              href="#"
              class="text-blue-900 font-bold hover:text-amber-600 transition flex items-center gap-2"
              >ادامه مطلب <i class="fas fa-arrow-left text-xs"></i
            ></a>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- ==================== FAQ Section (Interactive) ==================== -->
  <section id="faq" class="py-24 bg-white">
    <div class="max-w-4xl mx-auto px-6">
      <div class="text-center mb-16">
        <h2 class="text-4xl font-bold text-zinc-900 mb-4">پرسش‌های متداول</h2>
        <p class="text-zinc-600">پاسخ به رایج‌ترین سوالات شما برای شفافیت بیشتر در روند خدمات</p>
      </div>

      <div class="space-y-4 text-right">
        <!-- FAQ Item 1 -->
        <div class="border border-zinc-200 rounded-2xl overflow-hidden">
          <button
            class="w-full p-5 text-right font-bold text-zinc-800 flex justify-between items-center hover:bg-zinc-50 transition"
          >
            <span>مدت زمان آماده‌سازی لایحه دفاعی چقدر است؟</span>
            <i class="fas fa-chevron-down transition-transform duration-300"></i>
          </button>
          <div class="max-h-0 overflow-hidden transition-all duration-300 bg-zinc-50">
            <p class="p-5 text-zinc-600 border-t border-zinc-200">
              بسته به پیچیدگی پرونده و حجم مستندات، معمولاً بین ۳ تا ۷ روز کاری زمان می‌برد تا
              لایحه‌ای جامع و مستدل تدوین شود.
            </p>
          </div>
        </div>

        <!-- FAQ Item 2 -->
        <div class="border border-zinc-200 rounded-2xl overflow-hidden">
          <button
            class="w-full p-5 text-right font-bold text-zinc-800 flex justify-between items-center hover:bg-zinc-50 transition"
          >
            <span>آیا مشاوره تلفنی جایگزین حضور در دادگاه است؟</span>
            <i class="fas fa-chevron-down transition-transform duration-300"></i>
          </button>
          <div class="max-h-0 overflow-hidden transition-all duration-300 bg-zinc-50">
            <p class="p-5 text-zinc-600 border-t border-zinc-200">
              خیر، مشاوره تلفنی برای بررسی اولیه، تحلیل احتمال موفقیت و راهنمایی در مسیر درست است.
              برای مراحل دادرسی، نیاز به وکالت رسمی می‌باشد.
            </p>
          </div>
        </div>

        <!-- FAQ Item 3 -->
        <div class="border border la-zinc-200 rounded-2xl overflow-hidden">
          <button
            class="w-full p-5 text-right font-bold text-zinc-800 flex justify-between items-center hover:bg-zinc-50 transition"
          >
            <span>هزینه نوشتن قراردادها چگونه محاسبه می‌شود؟</span>
            <i class="fas fa-chevron-down transition-transform duration-300"></i>
          </button>
          <div class="max-h-0 overflow-hidden transition-all duration-300 bg-zinc-50">
            <p class="p-5 text-zinc-600 border-t border-zinc-200">
              هزینه بر اساس نوع قرارداد (ساده یا پیچیده)، تعداد طرفین و میزان حساسیت بندهای حفاظتی
              تعیین می‌گردد.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Final CTA -->
  <section class="py-20 bg-amber-400 text-center relative overflow-hidden">
    <div class="max-w-3xl mx-auto px-6 relative z-10">
      <h2 class="text-4xl md:text-5xl font-bold text-zinc-900 mb-6">
        آماده‌اید از حقوق خود دفاع کنید؟
      </h2>
      <p class="text-zinc-800 mb-10 text-lg font-medium">
        همین حالا با متخصصین ما تماس بگیرید و اولین قدم را برای پیروزی در پرونده‌تان بردارید.
      </p>
      <button
        class="px-12 py-5 bg-zinc-900 text-white text-xl font-bold rounded-3xl hover:bg-blue-950 hover:scale-105 transition-all shadow-2xl"
      >
        <RouterLink
          :to="{ name: 'book-consultation' }"
          class="block px-4 py-3 hover:bg-zinc-50 hover:text-amber-600 transition flex items-center gap-3"
        >
          همین حالا اقدام کنید
        </RouterLink>
      </button>
    </div>
    <div
      class="absolute top-0 right-0 w-64 h-64 bg-white/20 rounded-full blur-3xl -mr-32 -mt-32"
    ></div>
  </section>

  <!-- ==================== JavaScript for Functionality ==================== -->
</template>
<script></script>
