import Hero from "@/components/Hero";
import Features from "@/components/Features";
import BookSection from "@/components/BookSection";
import Chiko from "@/components/Chiko";
import HeroProfile from "@/components/HeroProfile";
import XPSystem from "@/components/XPSystem";
import JourneyMap from "@/components/JourneyMap";
import Library from "@/components/Library";
import BadgesList from "@/components/BadgesList";
import HeroProfileCard from "@/components/HeroProfileCard";
import WorldMap from "@/components/WorldMap";

export default function Home() {
  return (
    <>
      <Hero />
      <Features />
      <BookSection />
      <Chiko />
      <HeroProfile />
<HeroProfileCard />
      <XPSystem />
<JourneyMap />
<WorldMap />
      <Library />
<BadgesList />

    </>
  );
}