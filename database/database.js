import mongoose from 'mongoose';

const database = async () => {
  try {

    await mongoose.connect("mongodb+srv://mohit:mohit@cluster0.k4xbcrx.mongodb.net/test?retryWrites=true&w=majority&appName=Cluster0").then(() => {
      console.log('Database Connected');
    })

  } catch (err) {
    console.log('database not connect', err)
  }
}

export default database;