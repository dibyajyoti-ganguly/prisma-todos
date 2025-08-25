import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function insertUser(
  username: string,
  password: string,
  firstName: string,
  lastName: string
) {
  const res = await prisma.user.create({
    data: {
      username,
      password,
      firstName,
      lastName,
    },
  });

  console.log(res);
}

//insertUser("Sakura", "mew", "Sassy", "Baka");

interface UpdateParams {
  firstName: string;
  lastName: string;
}

async function updateUser(
  username: string,
  { firstName, lastName }: UpdateParams
) {
  const res = await prisma.user.update({
    where: { username },
    data: {
      firstName,
      lastName,
    },
  });
  console.log(res);
}

/*updateUser("Sakura", {
  firstName: "Saku",
  lastName: "Baka",
});*/

async function getUser(username: string) {
  const res = await prisma.user.findUnique({
    where: { username },
  });
  console.log(res);
}
getUser("Sakura");
