import Wrapper from "@/components/layout/Wrapper";
import MainHome from "../app/(homes)/home_5/page";

import { site } from "@/data/catalog";

export const metadata = {
  title: `${site.brand.name} — ${site.brand.tagline}`,
  description: site.brand.description,
};

export default function Home() {
  return (
    <>
      <Wrapper>
        <MainHome />
      </Wrapper>
    </>
  );
}
