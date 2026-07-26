import Wrapper from "@/components/layout/Wrapper";
import MainHome from "../app/(homes)/home_5/page";

export const metadata = {
  title: "Greedy Adventures - Skydiving Experiences",
  description:
    "Tandem skydives, AFF courses and solo progression with Greedy Adventures — sea-view jumps from 13,000 ft.",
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
