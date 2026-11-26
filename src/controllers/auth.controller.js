const userModel = require("../models/user.model");
const bcryptjs = require("bcryptjs");
const jwt = require("jsonwebtoken");

async function registerUser(req, res) {
  try {
    const { username, email, password, role = "user" } = req.body;

    const isUserAlreadyExixt = await userModel.findOne({
      $or: [{ username }, { email }],
    });

    if (isUserAlreadyExixt) {
      return res.status(409).json({
        message: "User already exists.",
      });
    }

    const hash = await bcryptjs.hash(password, 10);

    const user = await userModel.create({
      username,
      email,
      password: hash,
      role,
    });

    const token = jwt.sign(
      {
        id: user._id,
        role,
      },
      process.env.JWT_SECRET,
    );

    res.cookie("token", token);

    res.status(201).json({
      message: "User registered successfuly",
      user: {
        id: user._id,
        username,
        email,
        role,
      },
    });
  } catch (error) {
    console.log("\n Generated Error: ", error);
  }
}

async function loginUser(req, res) {
  try {
    const { username, email, password } = req.body;

    const user = await userModel.findOne({
      $or : [
        {username},
        {email}
      ]
    })

    if(!user){
      res.status(401).json({
        message: "Inavlid Credentials"
      })
    }

    const isPasswordValid = await bcryptjs.compare(password, user.password)

    if(!isPasswordValid){
      res.status(401).json({
        message: "Inavlid Credentials"
      })
    }

    const token = jwt.sign({
      id: user._id,
      role: user.role,
    }, process.env.JWT_SECRET)

    res.cookie("token", token)

    res.status(200).json({
      message: "Login Successfull",
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.log("\n Generated Error: ", error);
  }
}

module.exports = {
  registerUser,
  loginUser,
};
