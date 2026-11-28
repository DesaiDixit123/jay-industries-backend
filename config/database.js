import mongoose from 'mongoose';
import dns from 'dns';

// Some local/ISP DNS resolvers refuse SRV lookups needed by mongodb+srv:// URIs.
dns.setServers(['8.8.8.8', '1.1.1.1', ...dns.getServers()]);

const connectDatabase = async () => {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/industrial_demo';

  mongoose.set('strictQuery', true);

  const conn = await mongoose.connect(uri, {
    serverSelectionTimeoutMS: 15000,
    socketTimeoutMS: 45000,
  });

  console.log(`[Database] Connected to MongoDB: ${conn.connection.host}/${conn.connection.name}`);
  return conn;
};

export default connectDatabase;
