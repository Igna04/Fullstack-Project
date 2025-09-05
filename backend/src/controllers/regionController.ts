import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const getRegions = async (req: Request, res: Response) => {
  try {
    const regions = await prisma.region.findMany();
    res.json(regions);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch regions" });
  }
};

export const getRegionById = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const region = await prisma.region.findUnique({
      where: { id: Number(id) },
    });
    if (!region) return res.status(404).json({ error: "Region not found" });
    res.json(region);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch region" });
  }
};
