import jwt from 'jsonwebtoken';

const AuthApi = async (req, res, next) => {

  try {

    const token = await req.cookies.token;
    if (!token) {
      return res.status(500).json({
        success: false,
        message: 'Unauthenticated user ok user not found'
      });
    }

    const decodedTokenData = await jwt.verify(token, process.env.JWT_SECRET_KEY)

    console.log('decodedTokenData', decodedTokenData)

    req.userId = decodedTokenData.id;

    next();

  } catch (err) {
    console.log(err)
    return res.status(500).json({
      success: false,
      message: 'Internal Server Error'
    });
  }

}



export default AuthApi;
