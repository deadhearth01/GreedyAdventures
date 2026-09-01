/* -----------------------------------------------------------------------------
 * robots.txt
 *
 * Everything the client sells is open. The disallow list is the template's demo
 * furniture and the account screens: they resolve, because the client asked for
 * the whole theme to be kept, but /hotel-list-v3 and /vendor-dashboard are not
 * this business and indexing them would put pages about hotels and car hire in
 * the results for a skydiving company.
 *
 * `/login` and `/signup` redirect to /contact (see next.config), so they are
 * listed to stop a crawler following the redirect and reporting the duplicate.
 * -------------------------------------------------------------------------- */

import { SITE_URL } from "@/lib/seo";

export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/vendor-dashboard/",
          "/dashboard/",
          "/login",
          "/signup",
          "/invoice",
          "/404",
          /* The theme's demo listings, kept in the build and out of the index. */
          "/hotel-list-v1", "/hotel-list-v2", "/hotel-list-v3",
          "/hotel-list-v4", "/hotel-list-v5",
          "/hotel-single-v1/", "/hotel-single-v2/",
          "/tour-list-v1", "/tour-list-v2", "/tour-list-v3", "/tour-single/",
          "/rental-list-v1", "/rental-list-v2", "/rental-list-v3", "/rental-single/",
          "/cruise-list-v1", "/cruise-list-v2", "/cruise-list-v3", "/cruise-single/",
          "/car-list-v1", "/car-list-v2", "/car-list-v3", "/car-single/",
          "/activity-list-v1", "/activity-list-v2", "/activity-list-v3", "/activity-single/",
          "/flight-list-v1",
          "/blog-list-v1", "/blog-list-v2", "/blog-details/",
          "/booking-page",
          "/home_1", "/home_2", "/home_3", "/home_4", "/home_6",
          "/home_7", "/home_8", "/home_9", "/home_10",
        ],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
