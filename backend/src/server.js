import express from 'express';
import helmet from 'helmet'; 
import 'dotenv/config'  
import pool from './database/connection.js' 
import authRoute from './route/authRoute.js'

const app = express();
app.use(helmet()); 
app.use(express.json());
app.use('/api/auth' ,authRoute);

const PORT = process.env.PORT || 3000; 
async function startServer() { 
    try{
        const connection = await pool.getConnection(); 
        console.log("database connected successfully"); 
        connection.release();
        app.listen(PORT, ()=>{
        console.log(`server is running on port ${PORT}`);
        })

    }catch(err){
        console.error('Database connection failed :', err.message ); 
        process.exit(1);

    }
    
}
startServer();
