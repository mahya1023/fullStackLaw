//empty or full
export const  validRequired = (value,fieldName)=>{
    const value2 = (value|| '' ).toString().trim();
if(!value2 ||value2  == ""){
return {inValid:false , message:`${fieldName} الزامی است`}
}
return {inValid:true , message:''}
}
//phone
export const  validatePhone=(phone) =>{
 const phoneValue = (phone || '').trim(); 
  const regex = /^09\d{9}$/;
    if (!regex.test(phoneValue)) {

    if (phoneValue.length !== 11) {
     return {inValid:false , message:'لطفاً ۱۱ رقم وارد کنید.'}

    } else if (!phoneValue.startsWith('09')) {
   
  return {inValid:false , message:'شماره باید با 09 شروع شود.'}
          
    } else {
 return {inValid:false , message:'شماره وارد شده معتبر نیست.'}
           
    }
  }
   return {inValid:true , message:''}
}
//subject 
export const  validateSubject= (subject) => {
    const subjectValue = (subject || '').trim();

    if (subjectValue === '') {
        return { inValid: false, message: 'لطفاً موضوع را وارد کنید.' };
    }
 
    if (subjectValue.length < 5) {
        return { inValid: false, message: 'موضوع باید حداقل ۵ کاراکتر باشد.' };
    }

    
    if (subjectValue.length > 100) {
        return { inValid: false, message: 'موضوع نباید بیشتر از ۱۰۰ کاراکتر باشد.' };
    }

    
    const containsLetter = /[a-zA-Z\u0600-\u06FF]/.test(subjectValue);
    if (!containsLetter) {
        return { inValid: false, message: 'لطفاً یک موضوع معتبر بنویسید.' };
    }

    return { inValid: true, message: '' };
};
//describe 
export const validateDescription = (description) => {
    const descValue = (description || '').trim();

    if (descValue.length < 20) {
        return { 
            inValid: false, 
            message: 'لطفاً شرح حادثه را با جزئیات بیشتر بنویسید (حداقل ۲۰ کاراکتر).' 
        };
    }

    // مقدار به ۵۰۰ تغییر یافت
    if (descValue.length > 500) { 
        return { 
            inValid: false, 
            message: 'شرح حادثه بیش از حد طولانی است (حداکثر ۵۰۰ کاراکتر).' 
        };
    }

    const containsLetter = /[a-zA-Z\u0600-\u06FF]/.test(descValue);
    if (!containsLetter) {
        return { 
            inValid: false, 
            message: 'لطفاً متن شرح حادثه را به صورت کلمات وارد کنید.' 
        };
    }

    return { inValid: true, message: '' };
}; 
export const  validateFile=(file) =>{   
    const MAX_FILE_SIZE = 3*1024*1024 
    const ALLOWED_TYPE =["image/jpeg",
        " image/png","image/jpg","application/pdf"
    ]
    console.log(file)
    if(!file) {
        return { inValid: false, message: 'ارسال فایل الزامی است' };
    } 
    if (file.size > MAX_FILE_SIZE) {
         return { 
            inValid: false, 
            message: 'فایل بزرگتر از 3 مگابایت می باشد' 
        }; 
      
        }
          if (ALLOWED_TYPE.length && !ALLOWED_TYPE.includes(file.type)){
             return { 
            inValid: false, 
            message: 'فایل مجاز نیست ' 
        }; 
    }
   return { inValid: true, message: '' }; 

}

// validators.js

export const checkOneField = (field) => {
  const value = field.model;
  const type = field.id;
  let result = { inValid: true, message: '' };
  
  if (type === 'file') {
    result = validateFile(value);
  } else if (type === 'title') {
    result = validateSubject(value);
  } else if (type === 'description') {
    result = validateDescription(value);
  } else {
    result = validRequired(value, field.label);
  }
  
  if (!result.inValid) {
    field.status = 'error';
    field.errorMessage = result.message;
    return false;
  } else {
    field.status = 'success';
    field.errorMessage = '';
    return true;
  }
};

// فانکشن برای چک کردن همه فیلدها (موقع سابمیت)
export const checkAllFields = (formData) => {
  let allValid = true;
  
  formData.forEach((field) => {
    const isValid = checkOneField(field);
    if (!isValid) {
      allValid = false;
    }
  });
  
  return allValid;
};