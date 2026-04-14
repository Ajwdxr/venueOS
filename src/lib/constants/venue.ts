import type { Venue } from "@/types";

export const venues: Venue[] = [
  {
    id: "venue-grand-ballroom",
    name: "The Grand Ballroom",
    slug: "grand-ballroom",
    tagline: "A chandelier-lit icon for unforgettable celebrations.",
    description:
      "An opulent full-hall experience designed for weddings, galas, and high-capacity ceremonies. Crystal chandeliers, layered lighting scenes, and a dramatic processional aisle create an editorial backdrop from arrival to final toast.",
    capacity: 500,
    pricePerHour: 800,
    priceFullDay: 7200,
    location: "Marina Promenade",
    address: "18 Marina Promenade, Singapore 018989",
    amenities: [
      "WiFi",
      "AV Equipment",
      "Catering",
      "Parking",
      "Bridal Suite",
      "Stage Lighting",
      "Live Streaming",
      "Valet Service",
    ],
    images: [
      "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1400&q=80",
    ],
    thumbnail:
      "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1200&q=80",
    isActive: true,
    createdAt: "2026-01-04T09:00:00.000Z",
    areaSqft: 7200,
    ceilingHeightM: 9,
    seatedCapacity: 500,
    standingCapacity: 650,
    theatreCapacity: 540,
    parkingSpots: 180,
    rating: 4.9,
  },
  {
    id: "venue-terrace-garden",
    name: "The Terrace Garden",
    slug: "terrace-garden",
    tagline: "Golden-hour garden vows with skyline views.",
    description:
      "An elevated outdoor terrace framed by tropical landscaping, sculpted walkways, and skyline-facing dining zones. Ideal for ceremonies, sunset receptions, launches, and intimate luxury dinners.",
    capacity: 200,
    pricePerHour: 400,
    priceFullDay: 3400,
    location: "Skyline Terrace",
    address: "88 Orchard Crest, Singapore 238839",
    amenities: [
      "Garden Lighting",
      "Covered Pavilion",
      "Catering",
      "Parking",
      "Sound System",
      "Cocktail Bar",
      "Photo Backdrop",
      "Rain Backup Plan",
    ],
    images: [
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1478146059778-26028b07395a?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1400&q=80",
    ],
    thumbnail:
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=80",
    isActive: true,
    createdAt: "2026-01-06T09:00:00.000Z",
    areaSqft: 3800,
    ceilingHeightM: 5,
    seatedCapacity: 180,
    standingCapacity: 220,
    theatreCapacity: 160,
    parkingSpots: 90,
    rating: 4.8,
  },
  {
    id: "venue-executive-suite",
    name: "The Executive Suite",
    slug: "executive-suite",
    tagline: "A polished boardroom experience for decisive meetings.",
    description:
      "A private executive environment with refined acoustics, dedicated conferencing systems, and hospitality-grade seating. Built for board meetings, investor briefings, and leadership workshops.",
    capacity: 80,
    pricePerHour: 250,
    priceFullDay: 1800,
    location: "Civic Financial District",
    address: "5 Raffles Square, Singapore 048618",
    amenities: [
      "4K Display Wall",
      "Hybrid Meeting Kit",
      "Coffee Service",
      "Concierge Desk",
      "Secure WiFi",
      "Private Lounge",
      "Parking",
      "Recording Booth",
    ],
    images: [
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1400&q=80",
    ],
    thumbnail:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80",
    isActive: true,
    createdAt: "2026-01-09T09:00:00.000Z",
    areaSqft: 1500,
    ceilingHeightM: 3.6,
    seatedCapacity: 60,
    standingCapacity: 80,
    theatreCapacity: 72,
    parkingSpots: 40,
    rating: 4.7,
  },
];

export const landingStats = [
  "500+ Events Hosted",
  "2,000 Guest Capacity",
  "12 Configurable Spaces",
  "4.9★ Average Rating",
];

export const amenityHighlights = [
  {
    title: "Curated Event Production",
    description: "Lighting, staging, and room choreography tailored to the atmosphere you want.",
  },
  {
    title: "Hospitality-Grade Catering",
    description: "Flexible dining formats from plated ceremonies to premium cocktail receptions.",
  },
  {
    title: "Premium AV & Streaming",
    description: "Built-in presentation, hybrid conferencing, and broadcast-ready production support.",
  },
  {
    title: "Valet & Concierge",
    description: "White-glove guest arrival, wayfinding, and host support across every touchpoint.",
  },
  {
    title: "Flexible Layouts",
    description: "Spaces can be configured for theatre, banquet, cabaret, launch, or lounge formats.",
  },
  {
    title: "Dedicated Planning Team",
    description: "Booking guidance, timeline coordination, and day-of operational confidence.",
  },
];

export const bookingSteps = [
  { title: "Browse", description: "Explore signature venues and compare capabilities." },
  { title: "Book", description: "Choose a date, time slot, and event details in minutes." },
  { title: "Celebrate", description: "Our team reviews, confirms, and prepares the experience." },
];

export const testimonials = [
  {
    name: "Alicia Wong",
    eventType: "Wedding Reception",
    quote:
      "Every detail felt cinematic. The ballroom lighting and service transformed our reception into something timeless.",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80",
  },
  {
    name: "Marcus Tan",
    eventType: "Investor Briefing",
    quote:
      "VenueOS made the entire booking experience feel effortless. The executive suite was polished, private, and production-ready.",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80",
  },
  {
    name: "Priya Nair",
    eventType: "Sunset Engagement",
    quote:
      "The Terrace Garden at golden hour was breathtaking. Guests still talk about the view and how seamless the evening felt.",
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=300&q=80",
  },
];
