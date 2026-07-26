import sharp from "sharp"; import fs from "fs";
const src = ["instructor-portrait","jumper-portrait","lifestyle","first-chat","gearing-up"];
fs.mkdirSync("public/img/client/avatar", { recursive: true });
for (const [i, s] of src.entries()) {
  await sharp(`public/img/client/sq/${s}.jpg`)
    .resize(200, 200, { fit: "cover", position: sharp.strategy.attention })
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(`public/img/client/avatar/${i + 1}.jpg`);
}
console.log("avatars written");
