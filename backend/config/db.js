const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        mongoose.set('strictQuery', false);
        
        const conn = await mongoose.connect(process.env.MONGO_URI);

        console.log(`✅ MongoDB Perfectly Connected: ${conn.connection.host}`);
        
        mongoose.connection.on('disconnected', () => {
            console.log('⚠️ MongoDB Disconnected. Check your database instance.');
        });

        mongoose.connection.on('error', (err) => {
            console.error(`❌ MongoDB Runtime Error: ${err.message}`);
        });

    } catch (error) {
        console.error(`❌ MongoDB Initial Connection Error: ${error.message}`);
        process.exit(1); 
    }
};

module.exports = connectDB;
