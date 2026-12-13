<template>  
    <div class="input-wrapper w-full mb-4">    
        <!-- Label -->    
        <label v-if="label" class="block text-sm mb-2 font-semibold text-zinc-600 text-right">
            {{ label }}<span class="text-red-500">*</span>
        </label>    

        <!-- Textarea -->    
        <textarea 
            v-if="type=== 'textarea'" 
            :rows="rows" 
            @input="$emit('update:modelValue', $event.target.value)" 
            @blur="$emit('validate')"    
            :placeholder="placeholder"  
            :class="[
                'w-full px-6 py-5 border rounded-3xl focus:outline-none resize-none transition-all duration-200',
                status === 'error' ? 'bg-red-50 border-red-400 focus:ring-2 focus:ring-red-400' :     
                status === 'success' ? 'bg-green-50 border-green-400 focus:ring-2 focus:ring-green-400' :     
                'bg-zinc-50 border-zinc-200 focus:ring-2 focus:ring-amber-400 focus:border-amber-400'
            ]"
        ></textarea>    

        <!-- File Upload -->    
        <div v-else-if="type==='file'" class="file-upload-container">
            <!-- Preview Area - فقط وقتی فایل انتخاب شده نشون بده -->    
            <div v-if="file" class="mb-4">
                <div :class="[
                    'rounded-2xl p-4 border transition-all duration-200',
                    status === 'error' ? 'bg-red-50 border-red-400' : 
                    status === 'success' ? 'bg-green-50 border-green-400' : 
                    'bg-zinc-50 border-zinc-200'
                ]">
                    <div class="flex items-center gap-4">
                        <!-- File Preview Thumbnail -->    
                        <div class="flex-shrink-0 w-16 h-16 rounded-xl overflow-hidden bg-white border border-zinc-200 flex items-center justify-center">
                            <!-- Image Preview -->    
                            <img 
                                v-if="isImage" 
                                :src="preview" 
                                class="w-full h-full object-cover"
                                alt="Preview"
                            >
                            <!-- File Type Icon -->    
                            <div v-else class="flex flex-col items-center justify-center">
                                <i :class="fileIcon" class="text-3xl text-amber-400"></i>
                            </div>
                        </div>

                        <!-- File Info -->    
                        <div class="flex-1 min-w-0">
                            <p class="text-sm font-medium text-zinc-700 truncate">{{ fileName }}</p>
                            <p class="text-xs text-zinc-500 mt-1">{{ fileSize }}</p>
                            <!-- Success Message -->    
                            <p v-if="status === 'success'" class="text-xs text-green-600 mt-1">
                                <i class="fas fa-check-circle ml-1"></i>
                                فایل با موفقیت بارگذاری شد
                            </p>
                        </div>

                        <!-- Remove Button -->    
                        <button 
                            @click="removeFile" 
                            class="flex-shrink-0 w-8 h-8 rounded-full bg-red-50 text-red-500 hover:bg-red-100 transition-colors flex items-center justify-center"
                            type="button"
                        >
                            <i class="fas fa-times text-sm"></i>
                        </button>
                    </div>
                </div>
            </div>

            <!-- Drop Zone -->    
            <label 
                :for="id"
                :class="[
                    'upload-area border-2 border-dashed rounded-3xl p-8 text-center cursor-pointer transition-all duration-200 block',
                    status === 'error' ? 'border-red-400 bg-red-50 hover:border-red-500' :
                    status === 'success' ? 'border-green-400 bg-green-50 hover:border-green-500' :
                    'border-zinc-300 bg-zinc-50 hover:border-amber-400 hover:bg-amber-50'
                ]"
                @dragover.prevent
                @drop.prevent="handleDrop"
            >
                <!-- Upload Icon -->    
                <div class="mb-4">
                    <div :class="[
                        'w-20 h-20 rounded-2xl flex items-center justify-center mx-auto transition-all duration-200',
                        status === 'error' ? 'bg-red-100' : 
                        status === 'success' ? 'bg-green-100' : 
                        'bg-amber-100'
                    ]">
                        <i :class="[
                            'text-4xl transition-all duration-200',
                            status === 'error' ? 'fas fa-exclamation-triangle text-red-500' :
                            status === 'success' ? 'fas fa-check-circle text-green-500' :
                            'fas fa-cloud-upload-alt text-amber-500'
                        ]"></i>
                    </div>
                </div>

                <!-- Upload Text -->    
                <p class="font-medium text-zinc-700 text-lg mb-2">
                    {{ file ? 'برای تغییر فایل کلیک کنید' : 'فایل‌ها را اینجا بکشید یا کلیک کنید' }}
                </p>
                <p class="text-zinc-500 text-sm">PDF، JPG، PNG، Word (حداکثر ۱۵ مگابایت)</p>

                <!-- Hidden Input -->    
                <input 
                    :id="id" 
                    class="hidden" 
                    type="file" 
                    accept="image/*,.pdf,.doc,.docx" 
                    @change="handleFile"
                >
            </label>
        </div>

        <!-- Default Input -->    
        <input 
            v-else
            :value="modelValue"    
            :rows="rows"    
            @input="$emit('update:modelValue', $event.target.value)"    
            @blur="$emit('validate')"    
            :placeholder="placeholder"    
            :class="[    
                'w-full pr-10 pl-4 py-3 rounded-2xl outline-none transition-all text-right text-sm focus:ring-2 focus:border-transparent focus:shadow-md',    
                status === 'error' ? 'bg-red-50 border-red-400 focus:ring-red-400' :    
                status === 'success' ? 'bg-green-50 border-green-400 focus:ring-green-400' :    
                'bg-zinc-50 border-zinc-200 focus:ring-amber-400'    
            ]"    
            class="base-input"    
            required    
        />    

        <!-- Error Message - برای همه تایپ‌ها -->    
        <span v-if="status === 'error'" class="text-red-500 text-xs mt-1 block text-right">
            <i class="fas fa-exclamation-circle ml-1"></i>
            {{ errorMessage }}
        </span>

        <!-- Success Message - مخصوص فایل -->    
        <span v-if="type === 'file' && status === 'success' && !file" class="text-green-500 text-xs mt-1 block text-right">
            <i class="fas fa-check-circle ml-1"></i>
            فایل با موفقیت آپلود شد
        </span>
    </div>    
</template>
    <script setup>
import {computed, ref , watch
  
} from 'vue'
import{defineEmits,defineProps } from 'vue';
const prop =defineProps({
  modelValue:{type:[String , File] , 
    default:''
  },
  status: String,      
  label: String,       
  errorMessage: String,
  placeholder: String ,
  id:String ,
  rows:Number,
  type:String

});
let file= ref(null);
const preview = ref(null);
const fileName = ref('');
const fileSize = ref('');
const emit = defineEmits(['update:modelValue', 'validate']);
const fileIcon = computed(()=>{
  if(!file.value) return 'fas fa-file-pdf'
  const type = file.value.type || '' ;
  if(type.includes('pdf')) return 'fas fa-file-pdf'
  if(type.includes('word') || type.includes('doc')) return 'fas fa-file-word '
  if(type.includes('image')) return ' fas fa-file-image' 
  return ' fas fa-file'
}) 
const isImage = computed(()=>{
  if (!file.value) return false 
   return file.value.type && file.value.type.startsWith('image/')
})
const formatFilesize = (bytes) =>{
  if(!bytes) return "0 KB" 

  if (bytes < 1024 ) return bytes + 'Bytes'
  if(bytes < (1024 * 1024) ) return (bytes / 1024).toFixed(1)+ 'KB'
  if(bytes < (1024 * 1024 * 1024) ) return (bytes / 1024 * 1024 ).toFixed(1) +'MB'
  return  (bytes /(1024 * 1024 * 1024) ).toFixed(1) +'GB'
}
const handleFile =(event)=> {
  const selectFile =  event.target.files[0]; 
  if(!selectFile) return 
  file.value = selectFile ; 
  fileName.value = selectFile.name ;
  fileSize.value = formatFilesize(selectFile.size) 
 if(selectFile.type && selectFile.type.startsWith('image/')) {
  const reader = new FileReader();
  reader.onload = (e) => {preview.value = e.target.result};
 reader.readAsDataURL(selectFile); 
 }
 emit('update:modelValue' , selectFile) 
 setTimeout(()=>{emit('validate',selectFile)},50 )

}
const removeFile = ()=>{
  file.value = null ; 
  fileName.value = '' ;
  fileSize.value ='';
  preview.value= null ; 
  const input = document.getElementById(prop.id)  ; 
  if(input) input.value = '' ; 
   emit('update:modelValue' , null) 
 setTimeout(()=>{emit('validate')},50 )
} 
watch(()=>prop.modelValue,(newval)=>{
  if(!newval && file.value ) {
    removeFile();
  }
})

    </script>
    <style scoped>
.upload-area {
    min-height: 200px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
}

.upload-area:hover {
    transform: translateY(-2px);
}
</style>