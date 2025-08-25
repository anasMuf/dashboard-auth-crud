import { Router } from "express";
import z          from "zod";
import { prisma } from "../lib/prisma";
import { auth }   from "../middleware/auth";

const router = Router();
const itemSchema = z.object({
    name: z.string().min(1),
    price: z.number().int().nonnegative()
});

router.get("/", auth, async (_req, res) => {
    const items = await prisma.item.findMany({ orderBy: { createdAt: "desc" } });
    res.json(items);
});

router.get("/:id", auth, async (req, res) => {
    const id = Number(req.params.id);
    const items = await prisma.item.findUnique({ where: { id } });
    res.json(items);
});

router.post("/", auth, async (req, res) => {
    const parsed = itemSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json(parsed.error);
    const item = await prisma.item.create({ data: parsed.data });
    res.json(item);
});

router.put("/:id", auth, async (req, res) => {
    const id = Number(req.params.id);
    const parsed = itemSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json(parsed.error);
    const item = await prisma.item.update({ where: { id }, data: parsed.data });
    res.json(item);
});

router.delete("/:id", auth, async (req, res) => {
    const id = Number(req.params.id);
    await prisma.item.delete({ where: { id } });
    res.json({ ok: true });
});

export default router;