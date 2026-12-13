<template>
      <div class="max-w-2xl mx-auto px-6 py-12">
             
                     <div class="bg-white rounded-3xl shadow-xl overflow-hidden">
            <!-- Header -->
            <div class="bg-gradient-to-r from-blue-950 to-zinc-900 text-white p-8 text-center">
                <h1 class="text-3xl font-bold mb-2">رزرو مشاوره تلفنی</h1>
                <p class="text-amber-400 font-medium">مشاوره با وکیل متخصص • پرداخت قبل از تماس</p>
            </div>
            <div class="p-8 md:p-12">
                <form id="consultForm" >
             
                    <div class="mb-8">
                        
                            <myInput v-for="(input, index) in formData" :key="index" v-model="input.model"  :type="input.type" :id="input.id" 
                         :label="input.label"   :placeholder="input.placeholder" :status="input.status" @validate="validOFAll(index)"
                          :rows='input.rows'  :errorMessage="input.errorMessage" /> 
                    </div>
                     <Toaster position="top-right" theme="light" richColors  />     

            
                    <!-- هزینه -->
                    <div class="bg-amber-50 border border-amber-200 rounded-2xl p-6 mb-8">
                        <div class="flex justify-between items-center">
                            <div>
                                <p class="text-zinc-600">هزینه مشاوره تلفنی (۳۰ دقیقه)</p>
                                <p class="text-3xl font-bold text-blue-950">۳۵۰,۰۰۰ تومان</p>
                            </div>
                            <div class="text-right">
                                <span class="bg-green-100 text-green-700 px-4 py-2 rounded-xl text-sm font-medium">تضمین کیفیت</span>
                            </div>
                        </div>
                    </div>

                    <button type="submit"
                            class="w-full bg-blue-950 hover:bg-blue-900 text-white font-bold text-xl py-6 rounded-3xl flex items-center justify-center gap-3 transition">
                        <i class="fas fa-credit-card"></i>
                        پرداخت و رزرو مشاوره
                    </button>

                    <p class="text-center text-xs text-zinc-500 mt-6">
                        پس از پرداخت موفق، وکیل متخصص در زمان انتخابی با شما تماس خواهد گرفت
                    </p>
    
                </form>
         
            </div>
        </div> 
    </div>
</template>
<script setup>
import {validatePhone, validRequired ,validateSubject,validateDescription } from '@/utils/validators'
import { Toaster, toast } from 'vue-sonner'
import myInput from '../myinput.vue'
import { useRouter } from 'vue-router'
import 'vue-sonner/style.css'
import { ref, computed, nextTick , watch, reactive } from 'vue' 

const formData = reactive([{model:"",type:'tel',id:'Phone',label:"شماره همراه", placeholder:"۰۹۱۲xxxxxxxx",status:"" ,errorMessage :'',rows:3},
                           {model:"",type:'text',id:'Subject',label:"موضوع", placeholder:"مثال: طلاق توافقی، وصول چک، حضانت فرزند...",status:"" ,errorMessage :'',rows:3},
                           {model:"",type:'textarea',id:'description',label:"شرح", placeholder:"لطفاً جزئیات مشکل خود را به طور خلاصه توضیح دهید...",status:"" ,errorMessage :'',rows:5},
]);
const validators ={
    Phone:validatePhone ,
    required:validRequired,
    Subject:validateSubject,
    description:validateDescription,
}
function validOFAll(index) {

 const valid = validRequired(formData[index].model, formData[index].label);
 const moveFunction = validators[formData[index].id];
 const result = moveFunction(formData[index].model);
 console.log(result);
  if (!valid.inValid) { 
       formData[index].errorMessage =valid.message;
       formData[index].status ="error";
        toast.error(valid.message); 
        return;
    } 
     
     if (!result.inValid) { 
         formData[index].errorMessage =result.message;
        toast.error(result.message); 
      formData[index].status ="error";
    } else {
        formData[index].status = "success";
        formData[index].errorMessage =result.message;
        toast.success("عالی انجام دادی بعدی");
        
    } 
}

 

</script>
<style scoped>
  .time-slot {
            transition: all 0.3s ease;
        }
        .time-slot.active {
            background-color: #fbbf24;
            color: #1e2937;
            border-color: #fbbf24;
        }
</style>