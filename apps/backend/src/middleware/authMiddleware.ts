import { Request, Response, NextFunction } from "express";
import { getAuth } from "@clerk/express";
import prisma from "../lib/prisma";

export async function requireUser(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { userId: clerkId } = getAuth(req);

    if (!clerkId) {
      res.status(401).json({
        message: "Authentication required.",
      });
      return;
    }

    const user = await prisma.user.upsert({
      where: { clerkId },
      update: {},
      create: { clerkId },
    });

    res.locals.userId = user.id;

    next();
  } catch (error) {
    console.error("User authentication error:", error);

    res.status(500).json({
      message: "Unable to authenticate user.",
    });
  }
}