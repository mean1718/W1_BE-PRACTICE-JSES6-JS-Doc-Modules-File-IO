import fs from "fs";

const filePath = "./hello.txt";

// // Write to a file (synchronously)
// fs.writeFileSync(filePath, "Hello, Node.js beginner!");

// // Read the file (synchronously)
// const content = fs.readFileSync(filePath, "utf8");

// console.log("File content:", content);

// Write to a file (asynchronously)
async function fileOperation() {
  try {
    await fs.promises.writeFile(filePath, "Hello, Node.js beginner!");
    const content = await fs.promises.readFile(filePath, "utf8");
    console.log("File content:", content);
  } catch (error) {
    console.log(error);
  }
}
fileOperation();
