<template>
  <div class="min-h-screen bg-zinc-50 py-10 px-4">
    <div class="max-w-3xl mx-auto">
      <!-- Header -->
      <div class="text-center mb-6">
        <h1 class="text-3xl font-bold text-zinc-800">سوالات خود را رایگان بپرسید</h1>
        <p class="text-zinc-500 mt-2">پاسخ سوال شما در پرتال شخصی‌تان قرار خواهد گرفت</p>
      </div>

      <!-- Form -->
      <div class="bg-white rounded-3xl shadow-xl p-6 md:p-10 border border-zinc-100">
        <h2 class="text-xl text-center font-bold text-zinc-800 mb-1">ارسال پیام به ما</h2>
        <p class="text-zinc-500 text-center text-sm mb-8">
          فرم زیر را کامل کنید تا مشاوران ما پاسخ دهند
        </p>

        <form @submit.prevent="handleSubmit" class="space-y-6">
          <div class="grid md:grid-cols-2 gap-4">
            <myInput
              @validate="() => valid(0)"
              v-model="formData[0].model"
              :type="formData[0].type"
              :id="formData[0].id"
              :label="formData[0].label"
              :placeholder="formData[0].placeholder"
              :status="formData[0].status"
              :errorMessage="formData[0].errorMessage"
            />
            <myInput
              v-model="formData[1].model"
              @validate="() => valid(1)"
              :type="formData[1].type"
              :id="formData[1].id"
              :label="formData[1].label"
              :placeholder="formData[1].placeholder"
              :status="formData[1].status"
              :errorMessage="formData[1].errorMessage"
            />
          </div>

          <myInput
            v-for="(field, i) in formData.slice(2)"
            @validate="() => valid(i + 1)"
            :key="i"
            v-model="field.model"
            :type="field.type"
            :id="field.id"
            :label="field.label"
            :placeholder="field.placeholder"
            :status="field.status"
            :errorMessage="field.errorMessage"
            :rows="field.rows"
          />

          <button
            type="submit"
            class="w-full bg-blue-950 hover:bg-blue-900 active:scale-95 transition-all duration-300 text-white font-bold py-4 rounded-2xl shadow-lg"
          >
            ارسال درخواست
          </button>
        </form>
      </div>
    </div>

    <Toaster position="top-center" richColors />
  </div>
</template>

<script setup>
import { reactive } from 'vue'
import { Toaster, toast } from 'vue-sonner'
import myInput from '@/components/myinput.vue'
import { checkAllFields, checkOneField } from '@/utils/validators.js'
import 'vue-sonner/style.css'

const formData = reactive([
  {
    model: '',
    type: 'text',
    id: 'name',
    label: 'نام و نام خانوادگی',
    placeholder: 'مثلاً: علی محمدی',
    status: '',
    errorMessage: '',
  },
  {
    model: '',
    type: 'tel',
    id: 'phone',
    label: 'شماره موبایل',
    placeholder: '09xxxxxxxxx',
    status: '',
    errorMessage: '',
  },
  {
    model: '',
    type: 'text',
    id: 'subject',
    label: 'موضوع پیام',
    placeholder: 'مثلاً: مشاوره حقوقی',
    status: '',
    errorMessage: '',
  },
  {
    model: '',
    type: 'textarea',
    id: 'description',
    label: 'متن پیام',
    placeholder: 'توضیحات خود را بنویسید...',
    status: '',
    errorMessage: '',
    rows: 5,
  },
])
const valid = (index) => {
  const field = formData[index]
  console.log(field)
  checkOneField(field)
}
function handleSubmit() {
  const isValid = checkAllFields(formData)

  if (isValid) {
    toast.success('پیام شما با موفقیت ارسال شد. پاسخ در پرتال شما قرار می‌گیرد.')
    // اینجا می‌تونی formData رو ریست کنی یا به API بفرستی
  } else {
    toast.error('لطفاً همه فیلدها را به درستی پر کنید.')
  }
}
</script>
