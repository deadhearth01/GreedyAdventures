/* =============================================================================
 * SHOP PRODUCTS  —  merchandise and gear
 * =============================================================================
 * Mirrors the client's `shop_products` table.
 *
 * WHERE THIS SHOWS UP ON THE SITE
 *   Main navigation ............ the "Shop" link
 *   Homepage section 7 ......... four product cards
 *   /shop ...................... the product grid, filterable by category
 *   /shop/<slug>-p<id> ......... one product
 *
 * HOW BUYING WORKS
 *   There is no cart, no checkout and no payment gateway — that is backend work
 *   and is outside this build. Every product page has an "Order on WhatsApp"
 *   button that opens a message with the product name, the chosen variant and
 *   the price already filled in. The client confirms stock and takes payment
 *   in the conversation.
 *
 * VARIANTS — SIZES, COLOURS, ANYTHING WITH OPTIONS
 *   `variants_json` is the list of things a buyer picks between. Each variant
 *   carries its own stock so a sold-out size greys out instead of taking an
 *   order that cannot be filled:
 *
 *     { id: 2, label: "M", sku: "GA-TEE-M", price: 1290, stock_quantity: 6 }
 *
 *   A variant's `price` is optional — leave it out and the product price is
 *   used. Products with no options at all keep variants_json empty.
 *
 * STOCK
 *   `stock_quantity` at product level is the total across variants, used for
 *   the "In stock" / "Sold out" badge on cards. Nothing decrements it
 *   automatically — the client edits this file when stock changes.
 *
 * ⚠ READ BEFORE LAUNCH
 *   The products below are live so the shop is a working, editable page, but
 *   the client has not supplied a product list, prices or product photography.
 *   That means:
 *     · every `price` is a placeholder — change it to the real one
 *     · every image is a Greedy Adventures dropzone photo standing in for a
 *       product shot. They look fine, but they are not photographs of the
 *       item being sold. Replace them before this goes live.
 *   Everything is editable here: titles, prices, sizes, stock and images.
 * ========================================================================== */

import { STATUS } from "./_helpers";

const shopProducts = [
  /* ------------------------------------------------------------------------ */
  {
    id: 1, // URL: /shop/greedy-adventures-jump-tshirt-p1
    title: "Greedy Adventures Jump T-Shirt",
    slug: "greedy-adventures-jump-tshirt",
    category: "Apparel",

    price: 1290, // cheapest variant
    currency: "INR",

    stock_quantity: 24,

    short_description: "Cotton t-shirt with the Greedy Adventures wordmark.",
    description:
      "A plain cotton t-shirt with the wordmark across the chest. Cut to be worn under a rig without bunching.",

    // TODO (client): replace with flat-lay photographs of the actual tee.
    images_json: [
      { file: "lifestyle.jpg", alt: "Jumper wearing a Greedy Adventures t-shirt" },
      { file: "community.jpg", alt: "The crew at the dropzone" },
    ],

    variants_json: [
      { id: 1, label: "S", sku: "GA-TEE-S", stock_quantity: 4 },
      { id: 2, label: "M", sku: "GA-TEE-M", stock_quantity: 8 },
      { id: 3, label: "L", sku: "GA-TEE-L", stock_quantity: 8 },
      { id: 4, label: "XL", sku: "GA-TEE-XL", stock_quantity: 4 },
    ],

    status: STATUS.ACTIVE,
    is_featured: true,
    sort_order: 1,

    seo_title: "Greedy Adventures Jump T-Shirt",
    seo_description: "Cotton t-shirt with the Greedy Adventures wordmark.",
  },

  /* ------------------------------------------------------------------------ */
  {
    id: 2,
    title: "Greedy Adventures Hoodie",
    slug: "greedy-adventures-hoodie",
    category: "Apparel",

    price: 2790,
    currency: "INR",

    stock_quantity: 16,

    short_description: "Heavyweight hoodie for early morning loads.",
    description:
      "Heavyweight hoodie for the hour before the first load, when the dropzone is still cold and nothing has started yet.",

    // TODO (client): replace with photographs of the actual hoodie.
    images_json: [
      { file: "gearing-up.jpg", alt: "Gearing up on a cold morning load" },
      { file: "before-boarding.jpg", alt: "Waiting to board" },
    ],

    variants_json: [
      { id: 1, label: "S", sku: "GA-HOOD-S", stock_quantity: 3 },
      { id: 2, label: "M", sku: "GA-HOOD-M", stock_quantity: 5 },
      { id: 3, label: "L", sku: "GA-HOOD-L", stock_quantity: 5 },
      { id: 4, label: "XL", sku: "GA-HOOD-XL", stock_quantity: 3 },
    ],

    status: STATUS.ACTIVE,
    is_featured: true,
    sort_order: 2,

    seo_title: "Greedy Adventures Hoodie",
    seo_description: "Heavyweight hoodie for early morning loads.",
  },

  /* ------------------------------------------------------------------------ */
  {
    id: 3,
    title: "Logbook",
    slug: "logbook",
    category: "Gear",

    price: 890,
    currency: "INR",

    stock_quantity: 40,

    short_description: "Standard skydiving logbook, room for 200 jumps.",
    description:
      "A standard logbook with space for two hundred jumps, signature boxes for instructor sign-offs and a reference section at the back.",

    // TODO (client): replace with a photograph of the logbook itself.
    images_json: [
      { file: "packing-gear.jpg", alt: "Packing gear at the dropzone" },
      { file: "started-skydiving.jpg", alt: "Signing off a jump" },
    ],

    // No options — one version only.
    variants_json: [],

    status: STATUS.ACTIVE,
    is_featured: true,
    sort_order: 3,

    seo_title: "Skydiving Logbook — Greedy Adventures",
    seo_description: "Standard skydiving logbook with room for 200 jumps.",
  },

  /* ------------------------------------------------------------------------ */
  {
    id: 4,
    title: "Altimeter",
    slug: "altimeter",
    category: "Gear",

    price: 12500,
    currency: "INR",

    stock_quantity: 6,

    short_description: "Wrist-mount analogue altimeter.",
    description:
      "Wrist-mount analogue altimeter — the first piece of gear most students buy, and the one you keep using long after you have a rig.",

    // TODO (client): replace with a photograph of the altimeter itself.
    images_json: [
      { file: "rigs.jpg", alt: "Rigs laid out for packing" },
      { file: "instructor-with-customer.jpg", alt: "Checking altitude before a jump" },
    ],

    variants_json: [
      { id: 1, label: "Wrist mount", sku: "GA-ALT-W", stock_quantity: 4 },
      { id: 2, label: "Hand mount", sku: "GA-ALT-H", price: 13200, stock_quantity: 2 },
    ],

    status: STATUS.ACTIVE,
    is_featured: true,
    sort_order: 4,

    seo_title: "Skydiving Altimeter — Greedy Adventures",
    seo_description: "Wrist-mount analogue altimeter for students and licensed jumpers.",
  },

  /* ---------------------------------------------------------------------------
   * TO ADD A PRODUCT
   *   Copy a block above, give it the next free id, write a lower-case dashed
   *   slug, and set the price, stock and images. The URL becomes
   *   /shop/<slug>-p<id> and the product appears on /shop and the homepage
   *   without any other change.
   *
   * TODO (client) — still needed before launch:
   *   · confirm or replace every price above
   *   · confirm sizes, colours and current stock
   *   · one flat-lay photograph per product
   *   · whether gift cards and vouchers are in scope (the plan says "later")
   * ------------------------------------------------------------------------ */
];

export default shopProducts;
