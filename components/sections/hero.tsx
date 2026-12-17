import { HeroStage } from "@/components/hero-stage";
import { profile } from "@/content/profile";

export function HeroSection() {
  return <HeroStage name={profile.name} />;
}
