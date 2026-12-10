import { Request, Response } from "express";
import User from "../models/userModel";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken"; 

export const Register = async (req: Request, res: Response) => {
  try {
    const { email, password, role } = req.body ?? {};
    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email and password are required" });
    }
    const exitedEmail = await User.findOne({ email });
    if (exitedEmail) {
      return res.status(400).json({ message: "Email already exists" });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      email,
      password: hashedPassword,
      role: role ?? "user",
    });
    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET ?? "", {
      expiresIn: "1h",
    });
    res.status(201).json({ message: "User created successfully", user, token });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Error creating user",
      error: (error as Error).message,
    });
  }
};
export const Login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body ?? {};
    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email and password are required" });
    }
    const user = await User.findOne({ email });
    const isMatch = await bcrypt.compare(password, user?.password ?? "");
    if (!user || !isMatch) {
      return res.status(400).json({ message: "Invalid email or password" });
    }
    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET ?? "", {
      expiresIn: "1h",
    });
    res.status(200).json({ message: "Login successful", user, token });
  } catch (error) {
    res.status(500).json({
      message: "Error logging in",
      error: (error as Error).message,
    });
  }
};

