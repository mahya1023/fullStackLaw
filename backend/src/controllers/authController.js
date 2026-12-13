import pool from '../database/connection' 
import jwt from 'jsonwebtoken'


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