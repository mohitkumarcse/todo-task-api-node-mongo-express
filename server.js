import express from 'express';
import database from './database/database.js';
import TodoRoute from './router/todoroute.js'



const app = express();

database().then(() => {
  app.listen(4000, () => {
    console.log(`Server is running at port 4000`);
  })
})

app.use(express.json());

app.use('/api', TodoRoute)



