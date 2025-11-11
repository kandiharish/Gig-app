const mongoose = require('mongoose');
require('dotenv').config();

async function clearUsers() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB');
    
    await mongoose.connection.db.dropCollection('users');
    console.log('✅ Users collection dropped!');
    console.log('You can now create fresh accounts.');
    
    process.exit(0);
  } catch (err) {
    if (err.message.includes('ns not found')) {
      console.log('✅ No users collection found (already clean)');
    } else {
      console.log('❌ Error:', err.message);
    }
    process.exit(1);
  }
}

clearUsers();
