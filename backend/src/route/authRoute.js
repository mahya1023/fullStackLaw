import express from 'express'
import {sendOtp , verifyOtp , sigh} from '../controllers/authController.js' 
import {validateUser ,checkError} from '../middlewares/validate.js';
const router = express.Router();
router.post('/send-otp',validateUser ,checkError, sendOtp); 
router.post('/verify-otp', verifyOtp);
router.post('/register', sigh);


export default router;