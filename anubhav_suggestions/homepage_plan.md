# Greedy Adventures Homepage Plan

## Navbar Mind Map

- Home
- Adventure Trips
- Learn
  - Skydiving
  - Paragliding
- Book
  - Skydiving in Thailand
  - Skydiving in India
- Shop
- Blog
- About Us
- Contact Us

## Homepage Sections

1. Hero / intro
   - Main promise around skydiving and adventure travel.
   - No search for now.
   - Primary actions: Book Skydiving, View Adventure Trips.

2. Featured adventures
   - Skydiving
   - Paragliding
   - Scuba Diving
   - Snowboarding
   - Other future adventures

3. Country-wise view
   - Thailand
   - India
   - Future countries
   - Each country can show available experiences, courses, and group trips.

4. Featured experiences
   - Tandem skydiving packages
   - Intro adventure experiences
   - Best sellers and recommended options

5. Featured adventure trips
   - Skydiving camps
   - Adventure trips
   - Fixed-date trips when available

6. Learn
   - Skydiving courses
   - Paragliding courses
   - Beginner guides and learning content

7. Shop
   - Merchandise
   - Adventure gear
   - Gift cards or vouchers later

8. Blog / guides
   - Destination guides
   - First-time skydiving guides
   - Safety, pricing, and planning content

9. Trust and support
   - Partner operators
   - Safety and cancellation information
   - Contact CTA

## Data Mapping

- Featured adventures come from `adventures`.
- Country blocks come from `countries` and `destinations`.
- Bookable cards come from `experiences`, `courses`, and `group_trips`.
- Shop section comes from `shop_products`.
- Blog section comes from `blog_posts`.
- Ratings can come from `reviews`.
- Contact forms and lead forms can go into `enquiries`.

## Simple Page Relationships

Use GetYourGuide-style public URLs with a readable slug plus a stable ID token.
The slug is for humans and SEO; the ID token is what the app should trust for lookup.

Suggested ID prefixes:

- `a` = adventure
- `c` = country
- `d` = destination
- `e` = experience
- `crs` = course
- `gt` = adventure trip
- `p` = shop product
- `b` = blog post

- Adventure page:
  - `/adventures/skydiving-a1`
  - Shows experiences, courses, group trips, blog posts for one adventure.

- Country page:
  - `/countries/thailand-c1`
  - Shows all adventures available in one country.

- Destination page:
  - `/destinations/pattaya-d1`
  - Shows all adventures available in one destination.

- Book page:
  - `/book/skydiving-in-thailand-a1-c1`
  - Filtered booking/listing page for one adventure plus one country.

- Experience detail page:
  - `/experiences/sea-view-skydiving-vip-package-e1`
  - One bookable experience with gallery, overview, highlights, included/excluded, itinerary, FAQs, reviews, and enquiry CTA.

- Course detail page:
  - `/courses/aff-skydiving-course-thailand-crs1`
  - One learning product with curriculum, requirements, inclusions, FAQs, and enquiry CTA.

- Adventure trip detail page:
  - `/adventure-trips/thailand-skydiving-camp-gt1`
  - One group trip with dates, itinerary, seats, inclusions, FAQs, and enquiry CTA.

- Shop product page:
  - `/shop/greedy-adventures-jump-tshirt-p1`
  - One shop item with images, description, price, and stock status.

- Blog post page:
  - `/blog/first-time-skydiving-in-thailand-b1`
  - One article or guide.
