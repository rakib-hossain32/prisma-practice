import { prisma } from "./lib/prisma";

async function main() {
  // Create a new user with a post
  //   const user = await prisma.user.create({
  //     data: {
  //       name: "Alice",
  //       email: "alice@prisma.io",
  //       posts: {
  //         create: {
  //           title: "Hello World",
  //           content: "This is my first post!",
  //           published: true,
  //         },
  //       },
  //     },
  //     include: {
  //       posts: true,
  //     },
  //   });

//   const user = await prisma.user.create({
//     data: {
//       name: "Shakib",
//       email: "shakib@gmail.com",
//       posts: {
//         create: {
//           title: "Hello World 1",
//           content: "This is my second post!",
//           published: true,
//         },
//       },
//     },
//     include: {
//       posts: true,
//     },
    //   });
    
    const newPost = await prisma.post.create({
        data: {
            title: "Hello World 3",
            content: "This is my post user 1",
            published: true,
            authorId : 1
        }
    })

    console.log(newPost)

//   console.log("Created user:", user);

  // Fetch all users with their posts
  const allUsers = await prisma.user.findMany({
    include: {
      posts: true,
    },
  });
  console.log("All users:", JSON.stringify(allUsers, null, 2));
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
