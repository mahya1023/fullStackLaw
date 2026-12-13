<template>
  <!-- ==================== Contact Us Section ==================== -->
  <section id="contact" class="py-24 bg-white">
    <div class="max-w-7xl mx-auto px-6">
      <!-- Header -->
      <div class="text-center mb-16">
        <h2 class="text-4xl font-bold text-zinc-900 mb-4">ارتباط با ما</h2>
        <p class="text-zinc-600 max-w-2xl mx-auto">
          برای دریافت مشاوره حقوقی، تنظیم قرارداد یا پیگیری پرونده‌های خود در حوزه حقوق خصوصی با ما
          در تماس باشید.
        </p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        <!-- Contact Info Card -->
        <div class="bg-zinc-50 rounded-3xl p-8 md:p-10 border border-zinc-100 text-right shadow-sm">
          <div class="flex items-center gap-4 mb-8">
            <div
              class="w-16 h-16 bg-blue-950 text-white rounded-2xl flex items-center justify-center text-2xl"
            >
              <i class="fas fa-user-tie"></i>
            </div>
            <div>
              <h3 class="text-2xl font-bold text-zinc-900">فائزه فرشچی</h3>
              <p class="text-amber-600 font-medium mt-1">وکیل پایه یک دادگستری</p>
            </div>
          </div>

          <p class="text-zinc-600 leading-relaxed mb-8">
            محقق حقوقی با اشتیاق برای دانستن و متخصص در حوزه حقوق خصوصی و تنظیم قراردادها.
            پرونده‌های حوزه استان بوشهر (تنگستان) و استان فارس پذیرفته می‌شود.
          </p>

          <!-- Contact Details -->
          <div class="space-y-5">
            <!-- Phone -->
            <a
              href="tel:+989176217276"
              class="flex items-center gap-4 p-4 bg-white rounded-2xl border border-zinc-100 hover:border-amber-400 transition group"
            >
              <div
                class="w-12 h-12 bg-blue-950 text-white rounded-xl flex items-center justify-center group-hover:bg-amber-400 transition-colors"
              >
                <i class="fas fa-phone-alt"></i>
              </div>
              <div>
                <div class="text-sm text-zinc-500">تلفن همراه</div>
                <div class="font-bold text-zinc-900 text-lg tracking-wide" dir="ltr">
                  ۰۹۱۷ ۶۲۱ ۷۲۷۶
                </div>
              </div>
            </a>

            <!-- Email -->
            <a
              href="mailto:mahyfra@gmail.com"
              class="flex items-center gap-4 p-4 bg-white rounded-2xl border border-zinc-100 hover:border-amber-400 transition group"
            >
              <div
                class="w-12 h-12 bg-blue-950 text-white rounded-xl flex items-center justify-center group-hover:bg-amber-400 transition-colors"
              >
                <i class="fas fa-envelope"></i>
              </div>
              <div>
                <div class="text-sm text-zinc-500">ایمیل</div>
                <div class="font-bold text-zinc-900" dir="ltr">mahyfra@gmail.com</div>
              </div>
            </a>

            <!-- Location -->
            <div class="flex items-center gap-4 p-4 bg-white rounded-2xl border border-zinc-100">
              <div
                class="w-12 h-12 bg-blue-950 text-white rounded-xl flex items-center justify-center"
              >
                <i class="fas fa-map-marker-alt"></i>
              </div>
              <div>
                <div class="text-sm text-zinc-500">حوزه فعالیت</div>
                <div class="font-bold text-zinc-900">بوشهر — تنگستان | استان فارس</div>
              </div>
            </div>
          </div>
        </div>

        <!-- Messaging Apps + CTA -->
        <div class="space-y-6">
          <!-- Messaging Apps -->
          <div class="bg-zinc-50 rounded-3xl p-8 border border-zinc-100 text-right">
            <h3 class="text-xl font-bold text-zinc-900 mb-2">پیام‌رسان‌ها</h3>
            <p class="text-zinc-600 text-smmb-6">
              از طریق این شماره در پیام‌رسان‌های زیر نیز در دسترس هستم:
            </p>

            <div class="grid grid-cols-2 gap-4">
              <a
                href="https://ble.ir/09176217276"
                target="_blank"
                class="flex items-center justify-center gap-3 p-4 bg-white rounded-2xl border border-zinc-100 hover:border-amber-400 hover:shadow-md transition group"
              >
                <i class="fas fa-comment-dots text-blue-950 group-hover:text-amber-500 text-xl"></i>
                <span class="font-bold text-zinc-800">بله</span>
              </a>
              <a
                href="https://eitaa.com/09176217276"
                target="_blank"
                class="flex items-center justify-center gap-3 p-4 bg-white rounded-2xl border border-zinc-100 hover:border-amber-400 hover:shadow-md transition group"
              >
                <i class="fas fa-paper-plane text-blue-950 group-hover:text-amber-500 text-xl"></i>
                <span class="font-bold text-zinc-800">ایتا</span>
              </a>
              <a
                href="https://splus.ir/09176217276"
                target="_blank"
                class="flex items-center justify-center gap-3 p-4 bg-white rounded-2xl border border-zinc-100 hover:border-amber-400 hover:shadow-md transition group"
              >
                <i class="fas fa-comments text-blue-950 group-hover:text-amber-500 text-xl"></i>
                <span class="font-bold text-zinc-800">سروش</span>
              </a>
              <a
                href="https://t.me/09176217276"
                target="_blank"
                class="flex items-center justify-center gap-3 p-4 bg-white rounded-2xl border border-zinc-100 hover:border-amber-400 hover:shadow-md transition group"
              >
                <i
                  class="fab fa-telegram-plane text-blue-950 group-hover:text-amber-500 text-xl"
                ></i>
                <span class="font-bold text-zinc-800">تلگرام</span>
              </a>
            </div>
          </div>

          <!-- Quick CTA -->
          <div
            class="bg-gradient-to-br from-blue-950 to-slate-800 rounded-3xl p-8 text-white text-right relative overflow-hidden"
          >
            <div
              class="absolute -bottom-10 -left-10 w-40 h-40 bg-amber-400 rounded-full blur-3xl opacity-20"
            ></div>
            <h3 class="text-2xl font-bold mb-3 relative z-10">نیاز به مشاوره دارید؟</h3>
            <p class="text-zinc-300 mb-6 relative z-10">
              برای رزرو مشاوره تلفنی یا ارسال سوال حقوقی، همین حالا با من تماس بگیرید.
            </p>
            <a
              href="tel:+989176217276"
              class="inline-flex items-center gap-3 px-6 py-3 bg-amber-400 hover:bg-amber-300 text-zinc-900 font-bold rounded-2xl transition-all hover:scale-105 relative z-10"
            >
              <i class="fas fa-phone-alt"></i>
              تماس مستقیم
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
