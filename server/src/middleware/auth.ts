import { NextFunction, Request, Response } from "express";
import jwt                                 from "jsonwebtoken";

export function auth(req: Request, res: Response, next: NextFunction) {
    const token = (req.headers.authorization || "").replace("Bearer ", "");
    if (!token) return res.status(401).json({ 
        message: "unauthorized" 
    });
    try {
        const payload = jwt.verify(token, process.env.JWT_SECRET as string) as {
            id:number;
            email:string
        };
        (req as any).user = payload;
        next();
    } catch {
        res.status(401).json({
            message: "invalid token"
        });
    }
}