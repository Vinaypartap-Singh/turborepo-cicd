import { prisma } from "@repo/db/client";
import express, { Application, Request, Response } from "express";
const app: Application = express();
const PORT = 3000;

app.use(express.json());

app.get("/", (req: Request, res: Response) => {
  return res.json({ message: "Server is running" });
});

app.post("/signup", async (req: Request, res: Response) => {
  const { username, password } = req.body;
  const user = await prisma.user.create({
    data: {
      username,
      password,
    },
  });

  return res.status(200).json({ message: "User Created" });
});

app.listen(PORT, () => console.log(`Server is running in ${PORT}`));
