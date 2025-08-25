import { Router }       from "express";
import { z }            from "zod";
import { prisma }       from "../lib/prisma";
import bcrypt           from "bcrypt";
import jwt              from 'jsonwebtoken';

const router = Router();
const authSchema = z.object({
    email: z.string().email(),
    name: z.string().min(1).optional(),
    password: z.string().min(6),
});

router.post("/register", async (req, res) => {
    const parsed = authSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json(parsed.error);
    const { email, password, name = "User" } = parsed.data;

    const exist = await prisma.user.findUnique({ where: {email} });
    if(exist) return res.status(409).json({
        message: "emial sudah terdaftar"
    });

    const hash = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
        data: {
            email,
            name,
            password: hash
        }
    });
    res.json({
        id: user.id,
        email: user.email
    });
});

router.post("/login", async (req, res) => {
    const parsed = authSchema.pick({
        email: true,
        password: true
    }).safeParse(req.body);
    if (!parsed.success) return res.status(400).json(parsed.error);
    const {email,password} = parsed.data;

    const user = await prisma.user.findUnique({ where: {email} });
    if (!user) return res.status(401).json({ message: "email/password salah" });

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return res.status(401).json({ message: "email/password salah" });

    const token = jwt.sign({
        id: user.id,
        email: user.email
    }, process.env.JWT_SECRET as string, { expiresIn: "1d" });
    res.json({ 
        token, 
        user: {
            id: user.id,
            email: user.email,
            name: user.name
        }
    });
});

export default router;