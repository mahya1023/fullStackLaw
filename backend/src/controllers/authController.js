import pool from '../database/connection.js' 
import jwt from 'jsonwebtoken'
import {findUserByphone} from '../model/users.js'

function genrateOtp() {
    return Math.floor(1000000 + Math.random() * 900000).toString();
}
function genrateToken(user){
    return jwt.sign({
        id: user.id,
        phone:user.phone 
    },
        process.env.JWT_SECRET,
        {
            expiresIn: process.env.JWT_EXPIRES_IN || '7d'
        }
);
} 

export async function sendOtp(req , res) {
    const {phone , code} = req.body ;  
    if(!phone || !code) {
        return res.status(400).json({
            success: false , 
            message :'شماره موبایل و کد الزامی است '
        })
    } 

    const [otps] = await pool.query(
        `SELECT # FROM otp 
        WHERE PHONE = ? AND CODE = ? AND expires_at > NOW() 
        ORDER BY created_at DESC 
        LIMIT 1 ` , 
        [phone , code]
    )
    
    
} 

export async function verifyOtp() { 

    console.log(" this is a verifyOtp function");
    
}  
export async function sigh(req , res) {  
   try{
    const {phone} = req.body ; 
    console.log(' 1. Controller reached  ')
    //const user = await findUserByphone(phone);   
     //console.log(" userphone ",user); 
     return res.status(200).json({
        success: true , 
        message: " Registration request received" , 
     }) 
    }catch(err) { 
        console.error("signup error:" , err) ; 
        return res.status(500).json({ 
            success: false , 
            message: " Internal server error"

        });

    }
 
}


/*const registerController = async (req, res) => {
    try {
        const { phone } = req.body;

        // Check phone uniqueness
        const existingUser = await User.findOne({ phone });

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: 'Phone number already exists'
            });
        }

        // Create user
        const user = await User.create({ phone });

        return res.status(201).json({
            success: true,
            message: 'Registration successful',
            user
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
};

export default registerController;*/
