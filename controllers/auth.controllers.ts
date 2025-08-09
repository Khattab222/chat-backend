
import type { Request, Response } from "express";
import User from "../modals/User.js";


export const registerUser = async (req: Request,res: Response ):Promise<void> => {
  const { email, password, name, avatar } = req.body;
  try {
    // Validate input
    if (!email || !password) {
      res.status(400).json({success:false, message: "Email and password are required" });
      return;
    }
    // Check if user already exists
    const existingUser = await User.findOne({email});
    if (existingUser) {
      res.status(400).json({success:false, message: "User already exists" });
      return;
    }

    

    // Create new user
    const newUser = new User({
      email,
      password, // Note: Password should be hashed before saving in production
      name,
      avatar
    });
    await newUser.save();
    res.status(201).json({success:true, user:newUser,message: "User registered successfully" });

    // Optionally, you can return the created user or a token

  } catch (error) {
    console.error("Error registering user:", error);
    res.status(500).json({ success:false,message: "Internal server error" });
    return;
  }

}
export const loginUser = async ( ) => {



}