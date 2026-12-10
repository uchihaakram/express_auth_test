import { Request, Response } from "express";
import User from "../models/userModel";
interface AuthRequest extends Request {
  user?: any;
}
export const getUser = async (req: AuthRequest, res: Response) => {
  try {
    const userID = req.user.id;
    const user = await User.findById(userID).select("-password");
    if (!user) {
      return res.status(404).json({ message: "user not found" });
    }
    return res.status(200).json({user:user});
  } catch (error) {
    console.error("faild to get user", error);
    return res.status(500).json({ message: "internal server error" });
  }
};
