export const aftersubmitForm = (formData ,validate)=>{
formData.forEach((item ,index) => { 
    validate(index) 
}); 
const isValid = formData.every(item => item.status === "success") 
return isValid ;
}