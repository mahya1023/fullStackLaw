import { body , validationResult } from 'express-validator';

export const validateUser = [
    body('phone')
        .notEmpty()
        .withMessage('شماره موبایل الزامی است')
        .matches(/^09\d{9}$/)
        .withMessage('شماره موبایل باید با 09 شروع شود و 11 رقم باشد')
];

export const checkError = (req, res , next) =>{  
    console.log(" we can checkError");  
    const error = validationResult(req); 
    if (!error.isEmpty()) {
        return res.status(400).json({
            errors: error.array()
        });
    }

    next();
}
