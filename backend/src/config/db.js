import mongoose from "mongoose";

const conectarDB = async () => {
try {
    await mongoose.connect("mongodb://127.0.0.1:27017/bd_labMean", {
        retryWrites: false,
        directConnection: true
    });

    console.log("MongoDB conectado correctamente");
    } catch (error) {
    console.error("Error real:", error);
    process.exit(1);
    }
};

export default conectarDB;