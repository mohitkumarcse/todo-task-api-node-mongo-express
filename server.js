import express from 'express';
import database from './database/database.js';
import TodoRoute from './router/todoroute.js'
import UserRoute from './router/userRoutes.js'
import cookieParser from 'cookie-parser';
import AuthApi from './middleware/AuthApi.js';


const app = express();


database().then(() => {
  app.listen(process.env.PORT, () => {
    console.log(`Server is running at port 4000`);
  })
})

app.use(express.json());
app.use(cookieParser());
app.use('/api/user', UserRoute)
app.use('/api', AuthApi, TodoRoute)



