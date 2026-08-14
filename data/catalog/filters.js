/* -----------------------------------------------------------------------------
 * GENERATED FILE — DO NOT EDIT.
 *
 * The content lives in content/greedy.sqlite. Open that file in DB Browser for
 * SQLite (free) or TablePlus, edit it, and run `npm run build`; this file is
 * rewritten from it every time.
 *
 * Editing this file directly will work until the next build, and then the
 * change will vanish.
 * -------------------------------------------------------------------------- */

/* =============================================================================
 * FILTERS, SORTING AND PAGING
 * =============================================================================
 * Everything in the sidebar and the toolbar of a listing page:
 *   /book/skydiving-in-thailand-a1-c1 · /adventure-trips · /learn · /shop · /blog
 *
 * WHY THIS FILE EXISTS
 *   In the template these filters were hardcoded markup that did not filter
 *   anything. Each group below now says which field of the catalog it filters
 *   on, so the options and the behaviour cannot drift apart.
 *
 * TWO WAYS TO FILL A FILTER GROUP
 *   "auto"  — options are collected from the products themselves, so a new
 *             experience type appears in the sidebar on its own.
 *   "list"  — you write the options out. Use this when the order matters or
 *             when you want to group several values under one label.
 *
 * `enabled: false` hides a group without deleting it. Order in the file is the
 * order in the sidebar.
 * ========================================================================== */

const content = {
  priceFilter: {
    enabled: true,
    label: "Price",
    min: 0,
    max: 160000,
    step: 500,
    currency: "THB"
  },
  paging: {
    products_per_page: 9,
    blog_posts_per_page: 9,
    shop_products_per_page: 12
  },
  emptyStates: {
    products: {
      title: "Nothing matches those filters",
      text: "Try widening the price range or clearing a filter.",
      cta: {
        label: "Clear all filters",
        action: "clear_filters"
      }
    },
    country_no_products: {
      title: "Nothing bookable here yet",
      text: "We are still setting this country up. Message us and we will tell you the moment it opens.",
      cta: {
        label: "Ask on WhatsApp",
        href: "whatsapp"
      }
    },
    coming_soon: {
      title: "Launching soon",
      text: "This adventure is not open for booking yet. Leave us a message and we will let you know when it is.",
      cta: {
        label: "Notify me",
        href: "whatsapp"
      }
    },
    blog: {
      title: "No guides in this category yet",
      text: "Try another category, or read everything.",
      cta: {
        label: "All guides",
        href: "/blog"
      }
    },
    shop: {
      title: "Nothing in stock right now",
      text: "Message us — we can tell you what is coming back.",
      cta: {
        label: "Ask on WhatsApp",
        href: "whatsapp"
      }
    }
  },
  productFilters: [
    {
      id: "type",
      label: "Type of jump",
      enabled: true,
      mode: "auto",
      field: "experience_type",
      multi: true,
      options: null
    },
    {
      id: "destination",
      label: "Dropzone",
      enabled: true,
      mode: "auto",
      field: "destination_id",
      multi: true,
      options: null
    },
    {
      id: "duration",
      label: "Duration",
      enabled: true,
      mode: "list",
      field: "duration_hours",
      multi: false,
      options: [
        {
          id: "half-day",
          label: "Up to 4 hours",
          min: 0,
          max: 4
        },
        {
          id: "full-day",
          label: "A full day",
          min: 4,
          max: 12
        },
        {
          id: "multi-day",
          label: "More than a day",
          min: 12,
          max: null
        }
      ]
    },
    {
      id: "language",
      label: "Language",
      enabled: true,
      mode: "auto",
      field: "languages_json",
      multi: true,
      options: null
    },
    {
      id: "features",
      label: "Features",
      enabled: true,
      mode: "list",
      field: null,
      multi: true,
      options: [
        {
          id: "free-cancellation",
          label: "Free cancellation",
          field: "free_cancellation",
          equals: true
        },
        {
          id: "beginner",
          label: "No experience needed",
          field: "level",
          contains: "No experience"
        }
      ]
    }
  ],
  sortOptions: [
    {
      id: "recommended",
      label: "Recommended",
      field: "sort_order",
      direction: "asc"
    },
    {
      id: "price-low",
      label: "Price: low to high",
      field: "price",
      direction: "asc"
    },
    {
      id: "price-high",
      label: "Price: high to low",
      field: "price",
      direction: "desc"
    },
    {
      id: "rating",
      label: "Best rated",
      field: "rating",
      direction: "desc"
    },
    {
      id: "duration",
      label: "Shortest first",
      field: "duration_hours",
      direction: "asc"
    }
  ],
  blogFilters: [
    {
      id: "category",
      label: "Category",
      enabled: true,
      mode: "auto",
      field: "category",
      multi: false
    },
    {
      id: "adventure",
      label: "Adventure",
      enabled: false,
      mode: "auto",
      field: "adventure_id",
      multi: false
    }
  ],
  blogSortOptions: [
    {
      id: "newest",
      label: "Newest first",
      field: "published_at",
      direction: "desc"
    },
    {
      id: "oldest",
      label: "Oldest first",
      field: "published_at",
      direction: "asc"
    }
  ],
  shopFilters: [
    {
      id: "category",
      label: "Category",
      enabled: true,
      mode: "auto",
      field: "category",
      multi: true,
      greater_than: null
    },
    {
      id: "in-stock",
      label: "In stock only",
      enabled: true,
      mode: "toggle",
      field: "stock_quantity",
      multi: null,
      greater_than: 0
    }
  ]
};

export default content;

export const blogFilters = content.blogFilters;
export const blogSortOptions = content.blogSortOptions;
export const emptyStates = content.emptyStates;
export const paging = content.paging;
export const priceFilter = content.priceFilter;
export const productFilters = content.productFilters;
export const shopFilters = content.shopFilters;
export const sortOptions = content.sortOptions;
