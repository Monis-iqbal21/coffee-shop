"use client";

import { Leaf, Flame, Truck, ShieldCheck, type LucideIcon } from "lucide-react";
import Container from "./Container";
import SectionHeading from "./SectionHeading";
import { CardStack, type CardStackItem } from "./ui/card-stack";
import { IMAGES, SITE_NAME } from "@/constants";

interface FeatureCard extends CardStackItem {
  icon: LucideIcon;
}

const FEATURES: FeatureCard[] = [
  {
    id: "ethically-sourced",
    icon: Leaf,
    title: "Ethically Sourced",
    description: "Direct-trade relationships with farms we've visited ourselves, every harvest.",
    imageSrc: IMAGES.beansScoop,
  },
  {
    id: "small-batch-roasted",
    icon: Flame,
    title: "Small-Batch Roasted",
    description: "Under twelve kilograms per roast for consistent, traceable flavor.",
    imageSrc: IMAGES.roastery,
  },
  {
    id: "48-hour-freshness",
    icon: Truck,
    title: "48-Hour Freshness",
    description: "Roasted to order and shipped within two days, never stockpiled.",
    imageSrc: IMAGES.productBagDark,
  },
  {
    id: "quality-guaranteed",
    icon: ShieldCheck,
    title: "Quality Guaranteed",
    description: "Every bag cupped and scored before it ever reaches your door.",
    imageSrc: IMAGES.latteHeart,
  },
];

function FeatureFanCard(item: FeatureCard, { active }: { active: boolean }) {
  const Icon = item.icon;
  return (
    <div className="relative h-full w-full">
      <div className="absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element -- CardStack drags/transforms this element directly */}
        <img
          src={item.imageSrc}
          alt={item.title}
          className="h-full w-full object-cover"
          draggable={false}
          loading="eager"
        />
      </div>

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso-950/90 via-espresso-950/30 to-transparent" />

      <div
        className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-ember/30 to-plum/30 text-gold backdrop-blur-sm transition-transform duration-500 absolute left-5 top-5 ${
          active ? "scale-110" : ""
        }`}
      >
        <Icon className="h-6 w-6" />
      </div>

      <div className="relative z-10 flex h-full flex-col justify-end p-6">
        <h3 className="font-serif-display text-2xl text-cream">{item.title}</h3>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-cream/70">
          {item.description}
        </p>
      </div>
    </div>
  );
}

export default function WhyChooseUs() {
  return (
    <section className="relative py-28 md:py-36">
      <Container className="flex flex-col gap-14">
        <SectionHeading
          eyebrow={`Why ${SITE_NAME}`}
          title="Craft you can taste in every detail."
          align="center"
          className="mx-auto"
        />

        <CardStack
          items={FEATURES}
          autoAdvance
          intervalMs={3200}
          pauseOnHover
          showDots
          cardWidth={440}
          cardHeight={300}
          renderCard={FeatureFanCard}
          className="mx-auto max-w-4xl"
        />
      </Container>
    </section>
  );
}
