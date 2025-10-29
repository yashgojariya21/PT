import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const isEmailExists = async (email: string): Promise<boolean> => {
  const user = await prisma.user.findFirst({
    where: { email },
  });
  
  const login = await prisma.login.findFirst({
    where: { email },
  });

  return !!(user || login);
};
