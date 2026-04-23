require('dotenv').config();
const{Pool}=require('pg');
const fs=require('fs');
const path=require('path');
(async()=>{
  const pool=new Pool({connectionString:process.env.DATABASE_URL,ssl:{rejectUnauthorized:false}});
  try{await pool.query(fs.readFileSync(path.join(__dirname,'schema.sql'),'utf8'));console.log('✅ Tables created');}
  catch(e){console.error('❌',e.message);}
  finally{await pool.end();}
})();
