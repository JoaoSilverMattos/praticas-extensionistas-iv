const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://Mattos:3574@cluster0.1sc2dkg.mongodb.net/appdb?retryWrites=true&w=majority&appName=Cluster0"
    );
    console.log("✅ MongoDB conectado");
  } catch (error) {
    console.error("❌ Erro ao conectar no MongoDB", error.message);
  }
};

module.exports = connectDB;
