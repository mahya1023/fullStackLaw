<template>
<div class="bg-zinc-50 flex items-center justify-center min-h-screen p-6 overflow-hidden">

    <!-- پس‌زمینه تزئینی -->
    <div class="fixed top-0 right-0 w-80 h-80 bg-blue-100/40 rounded-full blur-3xl -mr-32 -mt-32"></div>
    <div class="fixed bottom-0 left-0 w-80 h-80 bg-amber-100/40 rounded-full blur-3xl -ml-32 -mb-32"></div>

    <div class="relative w-full max-w-md z-10">
        <div class="bg-white p-8 rounded-3xl shadow-2xl border border-zinc-100 transition-all duration-300">

            <!-- هدر -->
            <div class="text-center mb-8">
                <div class="w-14 h-14 bg-blue-950 text-white rounded-2xl flex items-center justify-center text-2xl mx-auto mb-4 shadow-md">
                    <i class="fas fa-shield-alt"></i>
                </div>
                <h2 id="header-title" class="text-xl font-bold text-zinc-900 mb-2">ورود به حساب</h2>
                
            </div>

            <!-- مرحله ۱: درخواست کد (Phone) -->
            <div id="step-phone" class="block " v-show="currentStep === 'phone'">
               <p  class="text-zinc-600 text-sm mb-6 text-center">برای ادامه، شماره تلفن خود را وارد کنید</p> 
                <form class="space-y-6" @submit.prevent="sendOtp">
                    <div class="group">
                        <label class="block text-sm font-medium text-zinc-700 mb-2 mr-1 transition-colors group-focus-within:text-blue-950">شماره تلفن</label>
                        <div class="relative">

                            <span class="absolute inset-y-0 right-0 flex items-center pr-4 text-zinc-400 group-focus-within:text-blue-950 transition-colors">
                                <i class="fas fa-phone-alt text-sm"></i>
                            </span>
                            <input type="tel" placeholder="۰۹۱۲۳۴۵۶۷۸۹" v-model="phoneNumber"
                            :class="{ 'is-error': status === 'error', 'is-success': status === 'success' }"
                                class="w-full pr-10 pl-4 py-3 bg-zinc-50 border border-zinc-200 rounded-2xl outline-none transition-all text-right text-sm
                                focus:bg-white focus:ring-2 focus:ring-blue-950 focus:border-transparent focus:shadow-md">
                                           
                        </div>
                    </div>
                    <button type="submit" :disabled="isLoading" class="w-full py-3.5 bg-blue-950 text-white font-bold rounded-2xl hover:bg-amber-500 hover:scale-[1.02] active:scale-95 transition-all shadow-lg text-base">
                        
                        <span v-if="isLoading">در حال ارسال .....</span>
                        <span v-else> دریافت کد تایید </span>
                    </button>
                </form>
                
            </div>

            <!-- مرحله ۲: تایید کد (OTP) -->
            <div id="step-otp" class=" text-center" v-show="currentStep === 'otp'">
                <p class="text-zinc-600 text-sm mb-6">کد تایید به شماره شما ارسال شد</p>
                <div class="flex justify-center gap-3 mb-8" dir="ltr">
                    <input v-for="(box,index) in otpDigits" :key="index" v-model="otpDigits[index]"
                     type="text" maxlength="1" @input="handleInput(index)" @keydown.delete="handleBackspace(index)" :id="`otp-${index}`"
                  :class="{ 'is-error': status === 'error', 'is-success': status === 'success' }"
                     class="otp-input w-12 h-12 text-center text-xl font-bold border-2 border-zinc-200 rounded-xl outline-none transition-all bg-zinc-50">
                 
                </div>
         <div v-if="startTimer" class="flex items-center justify-center gap-4 py-3">
    <!-- تایمر با استایل ظریف -->
    <div class="flex flex-col items-end">
        <span class="text-[10px] text-gray-400 uppercase tracking-widest font-medium">زمان باقی‌مانده</span>
        <span 
            :class="{'text-amber-600 font-bold animate-pulse': timmer[0] == 0 && timmer[1] < 10, 'text-blue-950': !(timmer[0] == 0 && timmer[1] < 10)}" 
            class="text-sm font-mono font-semibold"
        >
            {{ timmer[0] < 10 ? '0' + timmer[0] : timmer[0] }} : {{ timmer[1] < 10 ? '0' + timmer[1] : timmer[1] }}
        </span>
    </div>

    <!-- دکمه با استایل سورمه‌ای و طلایی -->
    <button 
        :disabled="timmer[0] > 0 || timmer[1] > 0" 
        @click="hi()" 
        class="relative group overflow-hidden px-5 py-2.5 text-sm font-bold rounded-lg transition-all duration-500 
        disabled:bg-gray-100 disabled:text-gray-400 disabled:border-gray-200 disabled:cursor-not-allowed
        bg-emerald-600 text-white border-2 border-emerald-700 hover:border-amber-400 hover:bg-white hover:text-blue-950 shadow-sm active:scale-95
        hover:bg-emerald-600 hover:border-emerald-600 hover:text-black hover:shadow-emerald-200 
        active:scale-95"
    >
        <span class="relative z-10">ارسال مجدد</span>
    </button>
</div>

              <!--condition ? right : false */--> 
                <button type="submit" class="w-full py-3.5 bg-blue-950 text-white font-bold rounded-2xl hover:bg-amber-500 hover:scale-[1.02] active:scale-95 transition-all shadow-lg text-base">
                    تایید و ورود
                </button>
                <div class="mt-6">
                    <a href="#" class="text-xs text-zinc-500 hover:text-blue-950 transition-colors">کد دریافت نکردید؟ ارسال مجدد</a>
                </div>
            </div>

            <!-- مرحله ۳: تکمیل پروفایل (برای کاربران جدید) -->
            <div id="step-profile" v-show="currentStep === 'set-prfile'" >
                <div class="text-center mb-6">
                    <p class="text-zinc-600 text-sm">شما کاربر جدید هستید. لطفاً برای تکمیل حساب، نام خود را وارد کنید.</p>
                </div>
                <form class="space-y-6">
                    <div class="group">
                        <label class="block text-sm font-medium text-zinc-700 mb-2 mr-1 transition-colors group-focus-within:text-blue-950">نام کاربری</label>
                        <div class="relative">
                            <span class="absolute inset-y-0 right-0 flex items-center pr-4 text-zinc-400 group-focus-within:text-blue-950 transition-colors">
                                <i class="fas fa-user text-sm"></i>
                            </span>
                            <input type="text" placeholder=" iran1990 " v-model="userName" 
                                :class="{ 'is-error': status === 'error', 'is-success': status === 'success' }"
                                class="w-full pr-10 pl-4 py-3 bg-zinc-50 border border-zinc-200 rounded-2xl outline-none transition-all text-right text-sm
                                focus:bg-white focus:ring-2 focus:ring-blue-950 focus:border-transparent focus:shadow-md" required>
                        </div>
                    </div>
                    <button type="button" @click.prevent="handelRegester" class="w-full py-3.5 bg-blue-950 text-white font-bold rounded-2xl hover:bg-amber-500 hover:scale-[1.02] active:scale-95 transition-all shadow-lg text-base">
                        تکمیل و ورود به پنل
                    </button>
       
                </form>
              
            </div>

        </div>

        <p class="text-center text-zinc-400 text-xs mt-6">
            <i class="fas fa-lock text-blue-950 ml-1"></i> 
            تمامی اطلاعات شما در محیط امن مدیریت می‌شود.
        </p>
          <div style="position: fixed;background: black;color:white;padding:10px;">
    step:{{ currentStep }}
    phone :{{ phoneNumber }}
</div>
    </div>
    <Toaster position="top-right" theme="light" richColors  />
</div> 
</template>
<script setup>
import myInput from '../myinput.vue'

import { ref, computed, nextTick , watch } from 'vue' 
import { Toaster, toast } from 'vue-sonner'
import { useRouter } from 'vue-router'
import 'vue-sonner/style.css'
const currentStep = ref('phone');
const phoneNumber = ref('');
const userNumber = ref(''); 
const errorMessage = ref(''); 
const isValid = ref(false); 
const isLoading = ref(false);
const otpDigits = ref(['', '', '', '', '', '']);
const status = ref(''); 
const wasInData= ref(false);
const wasInDataUser= ref(false);
const router = useRouter();
const userName = ref('');
const timmer = ref([2,"0"]);
const startTimer = ref(false);
let intervalId = null;  
function resetOtpInput ( ) {
    otpDigits.value = ["","","","","",""] ; 
    status.value = "" ;
}
 async function sendOtp() {
 const phoneValue = (phoneNumber.value || '').trim(); 
  const regex = /^09\d{9}$/; 
  console.log('1. Function started')

try{ 
     if (!phoneValue  ) {
    errorMessage.value = 'لطفاً شماره تلفن خود را وارد کنید.';
    isValid.value = false;
     status.value = 'error'; 
     toast.warning( errorMessage.value);
    return; 
  }
 // ۲. بررسی صحت فرمت شماره (رگکس)
  if (!regex.test(phoneValue)) {
    isValid.value = false;
    if (phoneValue.length !== 11) {
      errorMessage.value = 'لطفاً ۱۱ رقم وارد کنید.';
      status.value = 'error' 
           toast.error( errorMessage.value);

    } else if (!phoneValue.startsWith('09')) {
      errorMessage.value = 'شماره باید با 09 شروع شود.';
       status.value = 'error' 
           toast.error(errorMessage.value );
    } else {
      errorMessage.value = 'شماره وارد شده معتبر نیست.';
       status.value = 'error' 
           toast.error(errorMessage.value );
    }
    return; 
  }
    isLoading.value = true;
    status.value = ''   
    console.log(" 2. valiedation "); 
    console.log( ' 3. sending request....')
    const response = await fetch("/api/auth/send-otp" , {
        method :"POST" , 
        headers: {
            "Content-Type" : 'application/json'
        } , 
        body : JSON.stringify({
            phone: phoneValue         
        })
    })  
    console.log(' 4. reseponse resive :', response.status)   
    const datatext = await response.text();
    console.log('5. server data:', datatext); 
    let data ; 
    try {
        data = JSON.parse(datatext)
    }catch(err){
        console.error("response is not json " , dataText || data) 
        throw new Error('پاسخ json نمی باشد ')
    }
  
    if (!response.ok) throw new Error ( data.message || 'Request failed you should try again');
    if(data.success) {
        toast.success ("کد تایید ارسال شد ")  ; 
        currentStep.value = 'otp' 
        resetOtpInput(); 
    }
  
}catch(err){   
    console.error('OTP error :' , err)
    toast.error(err.response?.data?.message || 'دقت کن خطا در ارسال ')

}finally {
    isLoading.value = false;
}
  // اگر تا اینجا رسیدیم، یعنی شماره معتبر است
  isValid.value = true;
  errorMessage.value = '';
  isLoading.value = true;
  status.value = 'success'  


  // استفاده از setTimeout به جای setImmediate برای محیط مرورگر
  setTimeout(() => {
 status.value = ''  ;
    console.log("کد به این شماره ارسال شد:", phoneValue);
    console.log('کد تست: 13988');
     toast.success("کد ارسال شد ");
    currentStep.value = "otp";
    isLoading.value = false;
    startTimer.value = true;
 console.log(" do you see me ", startTimer.value)
  }, 1500);
 
};
//send agin otp 

// اعتبارسنجی کد opt
function handleInput(index) {
  
    const inputIndex = document.getElementById(`otp-${index + 1}`)
    if(otpDigits.value[index] !== "" ){
        if(inputIndex){
            inputIndex.focus()
        }
    }
    if (index == 5) {
       const inputOtp = otpDigits.value.join("") ;
       console.log(inputOtp);
       if (inputOtp == "139888") {
     toast.success("کد تایید شد ");
  status.value ="success"; 
  /* function for search in database*/
  if( wasInData.value === true && status.value =="success" ) {
    console.log("در حال انتقال به پرتال...");
    toast.info("در حال انتقال به پرتال کاربری...");  
                router.push('/portal');
            
  } else if(wasInData.value === false && status.value =="success"){
      currentStep.value = 'set-prfile'; 
   } else {
        toast.error("کد نادرست است ، دوباره  تلاش کنید ");
         status.value ="error";
         otpDigits.value = ["", "", "", "", "", ""];
       }

    }

    }
      status.value =""; 
} 
//timmer 
watch(startTimer,(newValue)=>{
if(newValue) {
 intervalId = setInterval(()=>{
    if(timmer.value[1] > 0) {
         timmer.value[1]--;
    }else {
        if(timmer.value[0] > 0){
             timmer.value[0]--; 
          timmer.value[1] = 59; 
        } else {
          clearInterval(intervalId);
        }
    }
 },1000);
    
} else {

  clearInterval(intervalId);
}
});
//پاک کردن otp 
function handleBackspace(index) {
      if( index > 0 && otpDigits.value[index] == "" ){
        const inputIndex = document.getElementById(`otp-${index-1}`)
        if(inputIndex){
            inputIndex.focus()
        }
    }
}
//نام کاربری 
function handelRegester(){
 const userNameValue = (userName.value || '').trim(); 
  const regexNumber =  /^(?=.*[a-zA-Z])(?=.*\d).{5,9}$/;
  // ۱. بررسی خالی بودن
  if (!userNameValue ) {
    errorMessage.value = 'لطفاً نام کاربری خود را وارد کنید.';
    isValid.value = false;
     status.value = 'error' 
     toast.warning( errorMessage.value);
    return; 
  }

  // ۲. بررسی صحت فرمت شماره (رگکس)
  if (!regexNumber.test(userNameValue)) {
  
    if ( userNameValue.length < 5 || userNameValue.length > 9) {
      errorMessage.value = 'نام کاربری باید بین 5 تا 9 کارکتر انگلیسی باشد ';
      status.value = 'error' 
           toast.error( errorMessage.value);

    } else if (!/[a-zA-Z]/.test(userNameValue) || !/\d/.test(userNameValue)) {
      errorMessage.value = 'این نام کاربری قبلا ثبت شده است ';
       status.value = 'error' 
           toast.error(errorMessage.value );
    } else {
      errorMessage.value ='نام کاربری معتبر نمی باشد';
       status.value = 'error' 
           toast.error(errorMessage.value );
    }
    return; 
  }

  errorMessage.value = '';
  status.value = '' ;
 wasInData.value= true;
 currentStep.value = "phone";
 otpDigits.value = ["", "", "", "", "", ""];
 

}
</script>
 <style scoped>
        @import url('https://fonts.googleapis.com/css2?family=Vazirmatn:wght@100;400;700&display=swap');
        body { font-family: 'Vazirmatn', sans-serif; }
        input:focus {
            border-color: #f8f8f8 !important;
           
        }

   


.otp-input:focus {
  outline: none !important;
  border-color: #71717a !important;
}
.timeOver{ 
    color:#b91c1c !important;

}
button:disabled {
  background-color: #ccc;
  cursor: not-allowed;
}
    </style>