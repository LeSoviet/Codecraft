const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    // TAREA 2: Implementa la lógica de conexión a la base de datos usando mongoose.connect()
    // y process.env.MONGO_URI.
    // const conn = await mongoose.connect(process.env.MONGO_URI, {
    //   useUnifiedTopology: true,
    //   useNewUrlParser: true,
    // });
    // console.log(`MongoDB Connected: ${conn.connection.host}`);
    console.log('TAREA 2: La conexión a la base de datos aún no está implementada.');
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
