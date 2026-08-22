import mongoose from 'mongoose'


const connectDB = async () => {
 try {
    mongoose.connection.on('connected',() => { console.log('Database connected') })
 const connect = await mongoose.connect(`${process.env.MONGO_URI}/greencart`)
console.log("monogDB connected successfully");
} catch (error) {
 console.error(error.message);
}
};
export  default connectDB;