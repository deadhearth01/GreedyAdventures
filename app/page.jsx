import Wrapper from "@/components/layout/Wrapper";
import MainHome from "../app/(homes)/home_5/page";

import { site } from "@/data/catalog";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: `${site.brand.name} — ${site.brand.tagline}`,
  description: site.brand.description,
  path: "/",
});

export default function Home() {
  return (
    <>
      <Wrapper>
        <MainHome />
      </Wrapper>
    </>
  );
}
