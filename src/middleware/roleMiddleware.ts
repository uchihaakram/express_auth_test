import {Request,Response,NextFunction} from "express";

interface AuthRequest extends Request {
    user?: any;
}
export const checkRole =(roles: string[]) => {
    return(req: AuthRequest, res: Response, next: NextFunction) => {
        if(!roles.includes(req.user?.role)){
            return res.status(403).json({message:"Access denied"});
        }
        next();
    }
}