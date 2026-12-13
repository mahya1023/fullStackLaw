<template>
  <div class="flex h-screen bg-zinc-100 font-sans overflow-hidden" dir="rtl">

    <!-- ==================== Sidebar (منوی کناری) ==================== -->
    <aside class="w-72 bg-zinc-900 text-white hidden lg:flex flex-col shadow-2xl transition-all">
      <div class="p-8 text-center border-b border-white/10">
        <div class="relative inline-block">
          <img src="https://via.placeholder.com/80" alt="User" class="w-20 h-20 rounded-3xl border-2 border-amber-400 p-1 mx-auto">
          <div class="absolute bottom-0 left-0 w-5 h-5 bg-green-500 border-2 border-zinc-900 rounded-full"></div>
        </div>
        <h2 class="text-lg font-bold mt-4">محیا فارسی</h2>
        <p class="text-zinc-400 text-xs">کد کاربر: #۵۴۸۹۲</p>
      </div>

      <nav class="flex-1 p-6 space-y-3">
        <button @click="currentTab = 'home'" :class="navClass('home')" class="w-full flex items-center gap-3 px-4 py-3 rounded-2xl transition-all">
          <i class="fas fa-th-large w-6"></i> داشبورد کلی
        </button>
        <button @click="currentTab = 'questions'" :class="navClass('questions')" class="w-full flex items-center gap-3 px-4 py-3 rounded-2xl transition-all">
          <i class="fas fa-question-circle w-6"></i> پرسش و پاسخ
        </button>
        <button @click="currentTab = 'calls'" :class="navClass('calls')" class="w-full flex items-center gap-3 px-4 py-3 rounded-2xl transition-all">
          <i class="fas fa-phone-alt w-6"></i> تاریخچه تماس‌ها
        </button>
        <button @click="currentTab = 'settings'" :class="navClass('settings')" class="w-full flex items-center gap-3 px-4 py-3 rounded-2xl transition-all">
          <i class="fas fa-user-cog w-6"></i> تنظیمات حساب
        </button>
      </nav>

      <div class="p-6 border-t border-white/10">
        <button class="w-full flex items-center justify-center gap-3 px-4 py-3 rounded-2xl bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white transition-all font-bold">
          <i class="fas fa-sign-out-alt"></i> خروج از پنل
        </button>
      </div>
    </aside>

    <!-- ==================== Main Content ==================== -->
    <main class="flex-1 flex flex-col h-full overflow-hidden">

      <!-- Top Navbar -->
      <header class="bg-white px-6 py-4 shadow-sm flex justify-between items-center lg:px-10">
        <h1 class="text-xl font-bold text-zinc-900">
          {{ tabTitles[currentTab] }}
        </h1>
        <div class="flex items-center gap-4">
          <div class="hidden sm:block text-left">
            <p class="text-xs text-zinc-400">تاریخ امروز</p>
            <p class="text-sm font-bold text-zinc-700">۷ تیر ۱۴۰۵</p>
          </div>
          <button class="w-10 h-10 rounded-full bg-zinc-100 text-zinc-600 flex items-center justify-center hover:bg-amber-100 transition-all">
            <i class="fas fa-bell"></i>
          </button>
        </div>
      </header>

      <!-- Dynamic Content Area -->
      <div class="flex-1 overflow-y-auto p-6 lg:p-10">

        <!-- 1. Dashboard View -->
        <div v-if="currentTab === 'home'" class="space-y-8 animate-fade-in">
          <!-- Stats Cards -->
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6">

            <div class="bg-white p-6 rounded-3xl border border-zinc-100 shadow-sm flex items-center gap-5">
              <div class="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center text-2xl"><i class="fas fa-phone"></i></div>
              <div><p class="text-zinc-500 text-sm">کل تماس‌های مشاوره</p><h3 class="text-2xl font-bold text-zinc-900">۱۲ مورد</h3></div>
            </div>
            <div class="bg-white p-6 rounded-3xl border border-zinc-100 shadow-sm flex items-center gap-5">
              <div class="w-14 h-14 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center text-2xl"><i class="fas fa-hourglass-start"></i></div>
              <div><p class="text-zinc-500 text-sm">سوالات در جریان</p><h3 class="text-2xl font-bold text-zinc-900">۳ مورد</h3></div>
            </div>
            <div class="bg-white p-6 rounded-3xl border border-zinc-100 shadow-sm flex items-center gap-5">
              <div class="w-14 h-14 bg-green-50 text-green-600 rounded-2xl flex items-center justify-center text-2xl"><i class="fas fa-check-circle"></i></div>
              <div><p class="text-zinc-500 text-sm">پاسخ‌های دریافت شده</p><h3 class="text-2xl font-bold text-zinc-900">۲۴ مورد</h3></div>
            </div>
          </div>

          <!-- Activity Table -->
          <div class="bg-white rounded-3xl border border-zinc-100 shadow-sm overflow-hidden">
            <div class="p-6 border-b border-zinc-100"><h3 class="font-bold text-zinc-900">آخرین فعالیت‌های شما</h3></div>
            <div class="overflow-x-auto">
              <table class="w-full text-right">
                <thead class="bg-zinc-50 text-zinc-500 text-sm">
                  <tr><th class="p-4">نوع فعالیت</th><th class="p-4">تاریخ</th><th class="p-4">وضعیت</th></tr>
                </thead>
                <tbody class="divide-y divide-zinc-100">
                  <tr class="hover:bg-zinc-50 transition-colors">
                    <td class="p-4 text-zinc-900 font-medium">مشاوره تلفنی (حقوق مدنی)</td><td class="p-4 text-zinc-500">۱۴۰۵/۰۶/۰۲</td><td class="p-4"><span class="px-3 py-1 bg-green-100 text-green-600 rounded-full text-xs">کامل شده</span></td>
                  </tr>
                  <tr class="hover:bg-zinc-50 transition-colors">
                    <td class="p-4 text-zinc-900 font-medium">ارسال سوال متنی</td><td class="p-4 text-zinc-500">۱۴۰۵/۰۶/۰۵</td><td class="p-4"><span class="px-3 py-1 bg-amber-100 text-amber-600 rounded-full text-xs">در حال بررسی</span></td>
                  </tr>>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <!-- 2. Questions Portal View -->
        <div v-if="currentTab === 'questions'" class="max-w-4xl mx-auto space-y-8 animate-fade-in">
          <div class="bg-white p-8 rounded-3xl border border-zinc-100 shadow-lg">
            <h3 class="text-2xl font-bold text-zinc-900 mb-6 text-center">ارسال سوال حقوقی جدید</h3>
            <form class="space-y-5">
              <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label class="block text-sm text-zinc-600 mb-2">موضوع سوال</label>
                  <input type="text" class="w-full p-3 rounded-xl border border-zinc-200 outline-none focus:border-amber-400 transition bg-zinc-50" placeholder="مثلاً: ارث و وصیت">
                </div>
                <div>
                  <label class="block text-sm text-zinc-600 mb-2">نوع پرونده</label>
                  <select class="w-full p-3 rounded-xl border border la-zinc-200 outline-none focus:border-amber-400 transition bg-zinc-50">
                    <option>حقوق مدنی</option>
                    <option>حقوق کیفری</option>
                    <option>حقوق خانواده</option>
                  </select>
                </div>

              </div>
              <div>
                <label class="block text-sm text-zinc-600 mb-2">شرح کامل سوال</label>
                <textarea rows="5" class="w-full p-3 rounded-xl border border-zinc-200 outline-none focus:border-amber-400 transition bg-zinc-50" placeholder="جزئیات پرونده خود را بنویسید..."></textarea>
              </div>
              <button class="w-full py-4 bg-zinc-900 text-white font-bold rounded-2xl hover:bg-blue-900 transition-all shadow-lg flex items-center justify-center gap-3">
                <i class="fas fa-paper-plane"></i> ارسال سوال به وکیل
              </button>
            </form>
          </div>
        </div>

        <!-- 3. Calls History View -->
        <div v-if="currentTab === 'calls'" class="max-w-3xl mx-al-auto space-y-6 animate-fade-in">
          <div class="bg-white p-8 rounded-3xl border border-zinc-100 shadow-sm">
            <h3 class="text-xl font-bold mb-6 text-zinc-900">تاریخچه زنگ‌های مشاوره</h3>
            <div class="space-y-4">
              <div v-for="i in 4" :key="i" class="flex items-center justify-between p-5 bg-zinc-50 rounded-2xl border border-zinc-100 hover:border-amber-300 transition-all">
                <div class="flex items-center gap-4">
                  <div class="w-12 h-12 bg-blue-950 text-white rounded-full flex items-center justify-center"><i class="fas fa-phone"></i></div>
                  <div>
                    <p class="font-bold text-zinc-900">مشاوره تلفنی شماره {{ i }}</p>
                    <p class="text-xs text-zinc-500">زمان تماس: ۱۴۰۵/۰۴/{{ 10 + i }} - ساعت ۱۶:۳۰</p>
                  </div>
                </div>
                <div class="text-left">
                  <span class="text-sm font-bold text-zinc-700">مدت: ۲۰ دقیقه</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- 4. Settings View -->
        <div v-if="currentTab === 'settings'" class="max-w-2xl mx-auto space-y-6 animate-fade-in">
            <div class="bg-white p-8 rounded-3xl border border-zinc-100 shadow-sm">
                <h3 class="text-xl font-bold mb-6 text-zinc-900">ویرایش اطلاعات حساب</h3>
                <div class="space-y-4">
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <input type="text" value="محیا فارسی" class="p-3 rounded-xl border border-zinc-200 bg-zinc-50 outline-none focus:border-amber-400 transition">
                        <input type="text" value="0912******" class="p-3 rounded-xl border border-zinc-200 bg-zinc-50 outline-none focus:border-amber-400 transition">
                    </div>
                    <input type="email" value="mahya@example.com" class="w-full p-3 rounded-xl border border-zinc-200 bg-zinc-50 outline-none focus:border-amber-400 transition">
                    <button class="w-full py-3 bg-zinc-900 text-white font-bold rounded-2xl hover:bg-blue-900 transition-all">ذخیره تغییرات</button>
                </div>
            </div>
        </div>

      </div>
    </main>

    <!-- Mobile Bottom Navigation -->
    <div class="lg:hidden fixed bottom-0 w-full bg-white border-t border-zinc-200 flex justify-around py-3 px-2 z-20 shadow-lg">
      <button @click="currentTab = 'home'" :class="mobileNavClass('home')" class="flex flex-col items-center gap-1 p-2 transition-all">
        <i class="fas fa-th-large"></i> <span class="text-[10px]">خانه</span>
      </button>
      <button @click="currentTab = 'questions'" :class="mobileNavClass('questions')" class="flex flex-col items-center gap-1 p-2 transition-all">
        <i class="fas fa-question-circle"></i> <span class="text-[10px]">سوالات</span>
      </button>
      <button @click="currentTab = 'calls'" :class="mobileNavClass('calls')" class="flex flex-col items-center gap-1 p-2 transition-all">
        <i class="fas fa-phone-alt"></i> <span class="text-[10px]">تماس‌ها</span>
      </button>
      <button @click="currentTab = 'settings'" :class="mobileNavClass('settings')" class="flex flex-col items-center gap-1 p-2 transition-all">
        <i class="fas fa-user-cog"></i> <span class="text-[10px]">حساب</span>
      </button>
    </div>
</div >
</template>

<script setup>
import { ref } from 'vue';

const currentTab = ref('home');


const tabTitles = {
  home: 'داشبورد مدیریتی',
  questions: 'مرکز پرسش و پاسخ',
  calls: 'مدیریت تماس‌های مشاوره',
  settings: 'تنظیمات حساب کاربری'
};


const navClass = (tab) => {
  return currentTab.value === tab 
    ? 'bg-amber-400 text-zinc-900 font-bold shadow-md scale-105' 
    : 'text-zinc-400 hover:bg-white/10 hover:text-white';
};

// استایل دکمه‌های منوی پایین (موبایل)
const mobileNavClass = (tab) => {
  return currentTab.value === tab 
    ? 'text-amber-500 scale-110' 
    : 'text-zinc-400';
};
</script>

<style scoped>
.animate-fade-in {
  animation: fadeIn 0.3s ease-in-out;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>