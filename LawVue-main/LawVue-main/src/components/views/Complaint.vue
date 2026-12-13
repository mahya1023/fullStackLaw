<template>
  <div class="max-w-4xl mx-auto px-6 py-10">
    <div class="bg-white rounded-3xl shadow-xl p-8 md:p-12">
      <div class="text-center mb-10">
        <h1 class="text-3xl font-bold">ثبت {{ commenWord.namePage }} جدید</h1>
        <p class="text-zinc-600 mt-2">درخواست خود را به صورت هوشمند و آنلاین ثبت کنید</p>
      </div>

      <form id="dadkhastForm" @submit.prevent="handleSubmit">
        <div class="mb-8 text-right" dir="rtl" v-if="`${rout.name}` != 'contract'">
          <label class="block text-sm font-semibold mb-3 text-zinc-700">
            <span class="text-red-500">*</span> نوع دعوا
          </label>
          <div class="grid grid-cols-2 md:grid-cols-4 gap-3 justify-items-end" id="categoryButtons">
            <span
              v-for="(item, index) in categorey"
              :key="index"
              :class="{ 'border-amber-400': item.slectCategory, 'bg-amber-50': item.slectCategory }"
              @click="cetegoreayFunction(index)"
              class="category-btn border-2 border-transparent hover:border-amber-300 rounded-2xl py-4 px-4 text-center transition-all cursor-pointer w-full"
            >
              {{ item.name }}
            </span>
          </div>
        </div>
        <div class="mb-8">
          <myInput
            v-for="(input, index) in formData"
            :key="index"
            v-model="input.model"
            :type="input.type"
            :id="input.id"
            :label="input.label"
            :placeholder="input.placeholder"
            :status="input.status"
            @validate="(file) => valid(index, file)"
            :rows="input.rows"
            :errorMessage="input.errorMessage"
          />
        </div>
        <Toaster position="top-right" theme="light" richColors />

        <button
          type="submit"
          class="w-full bg-blue-950 hover:bg-blue-900 text-white font-bold text-xl py-6 rounded-3xl flex items-center justify-center gap-3 transition"
        >
          <i class="fas fa-paper-plane"></i>
          ارسال
        </button>

        <p class="text-center text-xs text-zinc-500 mt-6">
          پس از ارسال، تیم حقوقی ما ظرف حداکثر ۲۴ ساعت با شما تماس می‌گیرد
        </p>
      </form>
    </div>
  </div>
</template>
<script setup>
import { checkAllFields, checkOneField } from '@/utils/validators.js'
import { Toaster, toast } from 'vue-sonner'
import myInput from '../myinput.vue'
import { useRouter, useRoute } from 'vue-router'
import 'vue-sonner/style.css'
import { ref, computed, nextTick, watch, reactive, onMounted } from 'vue'
import { aftersubmitForm } from '@/utils/submitForm.js'
import { uselegalForm } from '@/utils/useLegalForm.js'

const rout = useRoute()
const page = rout.name === 'complaint' ? 'complaint' : rout.name == 'defene' ? 'defene' : 'contract'
const { commenWord } = uselegalForm(page)

const categorey = reactive([
  { name: 'دعوای حقوقی ', slectCategory: false },
  { name: 'دعوای کیفری', slectCategory: false },
  { name: 'دعوای خانواده', slectCategory: false },
  { name: 'دعوای ملکی', slectCategory: false },
  { name: 'سایر دعاوی', slectCategory: false },
])

const formData = reactive([
  {
    model: '',
    type: 'text',
    id: 'title',
    label: 'عنوان',
    placeholder: 'مثلاً: مطالبه مبلغ چک برگشتی',
    status: '',
    errorMessage: '',
    rows: 3,
  },
  {
    model: '',
    type: 'textarea',
    id: 'description',
    label: 'شرح کامل موضوع و جزئیات ',
    placeholder:
      'جزئیات کامل اتفاق، تاریخ، طرف مقابل، مبلغ مورد نظر و هر اطلاعات مهم دیگری را بنویسید...',
    status: '',
    errorMessage: '',
    rows: 7,
  },
  {
    model: '',
    type: 'file',
    id: 'file',
    label: 'فایل',
    placeholder: '',
    status: '',
    errorMessage: '',
    rows: 5,
  },
])

function cetegoreayFunction(id) {
  for (let index = 0; index < categorey.length; index++) {
    categorey[index].slectCategory = false
  }
  categorey[id].slectCategory = true
}
const valid = (index, file) => {
  const field = formData[index]
  if (field.id === 'file') {
    field.model = file
  }
  checkOneField(field)
}

function handleSubmit() {
  const isValid = checkAllFields(formData)

  console.log(isValid)
  if (isValid) {
    toast.success('عالی انجام دادی!')
  } else {
    toast.error('لطفاً فیلدها رو درست کن!')
  }
}
</script>
<style scoped></style>
