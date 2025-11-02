import prisma from "../config/prisma.js";
import createError from "../utils/createError.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const register = async (req, res, next) => {
  try {
    /*
    1. check Body
    2. Check Email in DB
    3. Encrypt Password -> bcryptjs
    4. Insert into DB
    5. Response
    */

    // 1. check body
    console.log(req.body);
    const { email, name, password } = req.body;
    // 2. check in DB
    const user = await prisma.user.findFirst({
      where: {
        email: email,
      },
    });
    if (user) {
      createError(400, "Email already exist!");
    }

    // 3. encrypt password
    const hashPassword = bcrypt.hashSync(password, 10);

    // 4. insert into DB
    const result = await prisma.user.create({
      data: {
        email: email,
        name: name,
        password: hashPassword,
      },
    });

    console.log(result);

    res.json({ message: "Register Successfully" });
  } catch (error) {
    next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    /*
    1. validate
    2. check email
    3. check password
    4. generate token
    5. response
    */

    // 1. validate
    const { email, password } = req.body;
    
    // 2. check email
    const user = await prisma.user.findFirst({
      where: {
        email: email,
      }
    })

    if(!user) {
      createError(400, 'Email or Password is Invalid!');
    }

    const checkPassword = bcrypt.compareSync(password, user.password)

    if(!checkPassword) {
      createError(400, 'Email or Password is Invalid!')
    }

    // 4. generate token
    const payload = {
      id: user.id,
      name: user.name,
      role: user.role,
    };

    const token = jwt.sign(payload, process.env.SECRET_KEY, {expiresIn: '1d'})
    console.log(token)

    res.json({ 
      message: "Login Successfully!",
      payload: payload,
      token: token,
    });
  } catch (error) {
    next(error);
  }
};
