const mongoose = require('mongoose');
const MONGO_URI=process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/tp2';
const PORT=3000;


const connectDB=async()=>{
    try{
        await mongoose.connect(MONGO_URI)
        .then(()=> console.log("Established connection"));
    }catch(error){
        console.error('Erreur de connexion');
        process.exit(1);
    }
};

module.exports=connectDB
