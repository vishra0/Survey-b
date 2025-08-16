import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    const baseUri =  process.env.MONGODB_URI;
    if (!baseUri) throw new Error("No MongoDB connection string provided");

    // Add a slash before DB name only if it's provided and base URI doesn't already include one.
    const dbNamePart = process.env.DB_NAME ? `/${process.env.DB_NAME}` : '';
    const uri = `${baseUri}${dbNamePart}`;

    const connectionInstance = await mongoose.connect(uri);
    console.log(`\nMongoDB connected!!! DB Host: ${connectionInstance.connection.host}`);
  } catch (error) {
    console.log("MongoDB connection error:", error);
    process.exit(1);
  }
};

export default connectDB;
