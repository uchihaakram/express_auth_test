import { Router } from "express";
import * as authController from "../controllers/authController";
import { verifyToken } from "../middleware/authMiddleware";
import { checkRole } from "../middleware/roleMiddleware";
import { getUser } from "../controllers/adminController";
const router = Router();
router.post("/register", authController.Register);
router.post("/login", authController.Login);
router.get("/protected", verifyToken, (req, res) => {
  res.json({ message: "This is a protected route" });
});
router.get("/admin",verifyToken,checkRole(['admin']),(req,res)=>{
  res.json({ message: "This is an admin-only route" });
})
router.get("/me",verifyToken,checkRole(['admin']),getUser)
export default router;
