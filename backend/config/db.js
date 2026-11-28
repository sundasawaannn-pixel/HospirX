import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    // Attempt connection using the MONGO_URI from the .env file
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      // These options are now deprecated but often included for older versions
      // useNewUrlParser: true, 
      // useUnifiedTopology: true,
    });

    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Database Connection Failed: ${error.message}`);
    // Exit process with failure code if connection fails
    process.exit(1);
  }
};

export default connectDB;