// Masks reveal the original photograph, so the foreground cannot drift in color
// or detail. Each title position is composed around that photograph's subject.
const scene = (name, top, mobileTop, extras = {}) => ({
  name, mask: `/img/editorial/masks/${name}.webp`, top, mobileTop, ...extras,
});

export const heroDepth = (image) => ({
  "/img/editorial/about.webp": scene("about", "22%", "32%"),
  "/img/editorial/skydiving.webp": scene("skydiving-new", "15%", "16%"),
  "/img/editorial/contact.webp": scene("contact", "37%", "43%"),
  "/img/editorial/blog.webp": scene("blog", "23%", "33%"),
  "/img/editorial/shop.webp": scene("shop", "24%", "27%", { size: "clamp(100px, 13.2vw, 190px)", mobileSize: "clamp(62px, 19vw, 90px)" }),
  "/img/editorial/learn.webp": scene("learn", "40%", "41%", { mobileSize: "clamp(58px, 18.5vw, 82px)", maskShiftY: "max(2.0833cqw, 3.125cqh)" }),
  "/img/editorial/adventures.webp": scene("adventures", "14%", "17%"),
  "/img/editorial/coast.webp": scene("coast", "32%", "35%"),
  "/img/adventures/book-hero": scene("book", "15%", "18%"),
  "/img/client/first-chat": scene("help", "15%", "18%"),
  "/img/client/tandem-india.webp": scene("help", "15%", "18%"),
  "/img/client/ground-school.webp": scene("work", "31%", "34%"),
  "/img/client/dropzone": scene("dropzone", "18%", "19%"),
  "/img/client/dropzone.webp": scene("dropzone", "18%", "19%"),
  "/img/client/dropzone-plane.webp": scene("terms", "24%", "32%"),
  "/img/adventures/trips-hero": scene("cancellations", "15%", "19%"),
  "/img/adventures/skydiving-hero": scene("skydiving", "17%", "17%"),
  "/img/adventures/paragliding-hero": scene("paragliding", "15%", "16%", { mobileSize: "clamp(30px, 9.5vw, 44px)" }),
  "/img/adventures/scuba-diving-hero": scene("scuba", "24%", "28%"),
  "/img/adventures/snowboarding-hero": scene("snowboarding", "23%", "19%", { mobileSize: "clamp(28px, 8.8vw, 40px)" }),
  "/img/client/thailand.webp": scene("thailand", "29%", "30%"),
  "/img/client/pokhara.webp": scene("nepal", "16%", "17%"),
  "/img/client/dubai-palm.webp": scene("dubai", "17%", "18%"),
  "/img/client/russia.webp": scene("russia", "30%", "33%"),
  "/img/client/pt/bir-billing.webp": scene("bir-billing", "15%", "21%", { position: "50% 0%" }),
  "/img/client/pt/koh-tao.webp": scene("koh-tao", "15%", "25%", { position: "50% 0%" }),
  "/img/client/pt/gulmarg.webp": scene("gulmarg", "15%", "18%", { position: "50% 0%" }),
}[image] || null);
