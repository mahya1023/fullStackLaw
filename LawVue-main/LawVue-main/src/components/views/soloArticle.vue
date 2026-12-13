<template>
    <article class="max-w-4xl mx-auto px-6 py-12">
        <div class="bg-white rounded-3xl shadow-sm overflow-hidden">
            
            <!-- Header Image -->
            <img :src="`${articles.img}`" 
                 class="w-full h-80 object-cover" alt="مقاله" />

            <div class="p-8 md:p-12">
                <div class="flex items-center gap-3 text-sm mb-6">
                    <span class="bg-blue-100 text-blue-700 px-4 py-1.5 rounded-full">{{ articles.category}}</span>
                    <span class="text-zinc-500">{{ articles.data }}</span>
                    <span class="text-zinc-500"></span>
                </div>

                <h1 class="text-4xl font-bold leading-tight mb-8">
                 {{ articles.title }}
                </h1>

                <div class="prose prose-lg max-w-none article-content text-zinc-700 leading-relaxed">
                    <p>با توجه به اصلاحات جدید قانون حمایت از خانواده، مهریه‌های بالای ۲۰۰ سکه دیگر به صورت نقدی قابل وصول نخواهد بود و پرداخت آن به صورت اقساطی و با توجه به توان مالی زوج انجام می‌گیرد.</p>
                    
                    <h2 class="text-2xl font-bold mt-10 mb-4">نکات کلیدی اصلاحیه جدید:</h2>
                    <ul class="list-disc list-outside pr-6 space-y-3">
                        <li>محاسبه مهریه بر اساس شاخص تورم بانک مرکزی</li>
                        <li>حداکثر ۲۰۰ سکه نقدی قابل مطالبه</li>
                        <li>امکان تقسیط مهریه بیش از ۲۰۰ سکه</li>
                        <li>در نظر گرفتن شرایط مالی زوج توسط دادگاه</li>
                    </ul>

                    <p class="mt-8">لذا توصیه می‌شود قبل از هرگونه اقدام قانونی، حتماً با یک وکیل متخصص مشورت کنید تا بهترین نتیجه را کسب نمایید.</p>
                </div>

                <!-- Share & Actions -->
                <div class="mt-12 pt-8 border-t flex flex-wrap gap-4">
                    <button onclick="shareArticle()" 
                            class="flex-1 md:flex-none bg-zinc-100 hover:bg-zinc-200 py-4 rounded-2xl font-medium">
                        <i class="fas fa-share"></i> اشتراک‌گذاری
                    </button>
                    <button onclick="saveArticle()" 
                            class="flex-1 md:flex-none bg-amber-400 hover:bg-amber-300 text-zinc-900 py-4 rounded-2xl font-medium">
                        <i class="fas fa-bookmark"></i> ذخیره مقاله
                    </button>
                </div>
            </div>
        </div>
    </article>
</template>

<script setup> 
import {ref} from 'vue'
import {ArticleList} from '@/utils/articlList'
import { useRoute } from 'vue-router';

const route = useRoute();
const articles = ref({});
const idItem = route.params.id ;
articles.value = {...ArticleList[idItem-1]}



</script>