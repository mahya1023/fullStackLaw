import pool from "../database/connection.js"; 

export const findUserByphone = async(phone) =>{
    const [row] = await pool.execute('SELECT * FROM user_table WHERE phone = ?  ', [phone]); 

    return row[0] || '';
}