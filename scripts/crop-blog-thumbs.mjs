import sharp from "sharp"; import fs from "fs"; import path from "path";
const dir = path.resolve("public/img/client/blog");
const run = async () => {
  for (const f of fs.readdirSync(dir).filter(f=>/\.(jpe?g|png)$/i.test(f))) {
    const src = path.join(dir, f);
    const buf = await sharp(src).rotate()
      .resize({ width: 1500, height: 1000, fit: "cover", position: sharp.strategy.attention })
      .jpeg({ quality: 78, mozjpeg: true }).toBuffer();
    fs.writeFileSync(path.join(dir, f.replace(/\.[^.]+$/, ".jpg")), buf);
    if (!/\.jpg$/i.test(f)) fs.unlinkSync(src);
  }
  console.log("blog thumbs cropped");
};
run();
