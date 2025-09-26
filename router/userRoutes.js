import { Router } from 'express'
import UserModel from '../models/UserModel.js';
import mongoose from 'mongoose';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';


const route = Router();

dotenv.config();

route.post('/signin', async (req, res) => {
  const { email, password } = req.body;

  if (!email) {

    return res.status(400).json({
      success: false,
      message: "Email is required"
    })
  }
  if (!password) {

    return res.status(400).json({
      success: false,
      message: "Password is required"
    })
  }

  if (!password && !email) {

    return res.status(400).json({
      success: false,
      message: "Email and Password is required"
    })
  }

  try {

    const user = await UserModel.findOne({ email: email })

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password"
      })
    }


    const isPasswordMatch = bcrypt.compare(password, user.password);

    if (!isPasswordMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password"
      })
    }

    const jwtSecretKey = process.env.JWT_SECRET_KEY;

    if (!jwtSecretKey) {
      console.error('JWT_SECRET_KEY is missing in .env');
      return res.status(500).json({
        success: false,
        message: 'Internal Server Error'
      });
    }

    const token = jwt.sign({ id: user._id, email: user.email }, jwtSecretKey)

    return res.status(200).cookie('token', token, {
      httpOnly: true,
      secure: false,
      maxAge: 60 * 60 * 1000
    }).json({
      success: true,
      message: "User login successfully.",
      token: token
    })



  } catch (err) {
    console.log('err', err)

    return res.status(500).json({
      success: false,
      message: "Internal Server Error"
    })
  }
})



route.post('/signup', async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({
      success: false,
      message: "message: 'Name, email, and password are required.',"
    })
  }

  try {

    const hashedPassword = await bcrypt.hash(password, 10);

    const createUser = await UserModel({
      name,
      email,
      password: hashedPassword
    })

    if (!createUser) {
      return res.status(404).json({
        success: false,
        message: "User Not Found"
      })
    }

    await createUser.save();

    let jwtSecretKey = process.env.JWT_SECRET_KEY;

    if (!jwtSecretKey) {
      console.error('JWT_SECRET_KEY is missing in .env');
      return res.status(500).json({
        success: false,
        message: 'Internal Server Error'
      });
    }

    const token = jwt.sign(
      { id: createUser._id, name: createUser.name, email: createUser.email },
      jwtSecretKey,
    );

    return res
      .cookie('token', token, {
        httpOnly: true,
        secure: false,
        maxAge: 60 * 60 * 1000
      })
      .status(200)
      .json({
        success: true,
        message: "User created successfully!",
        token: token
      });

  } catch (err) {
    console.log('err', err)

    return res.status(500).json({
      success: false,
      message: "Internal Server Error"
    })
  }
});


export default route;
