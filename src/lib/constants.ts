export const NAV_LINKS = [
  { label: "About", href: "/about" },
  { label: "Events", href: "/events" },
  { label: "Collab", href: "/collab" },
] as const;

export const STATS = [
  { value: 2500, suffix: "+", label: "Runners" },
  { value: 100380, suffix: "", label: "KM Covered" },
  { value: 520, suffix: "+", label: "Events" },
  { value: 12, suffix: "", label: "Cities" },
] as const;

export const SOCIAL_LINKS = [
  { label: "Instagram", href: "https://instagram.com/themumbairunclub" },
  { label: "Twitter", href: "https://twitter.com/themumbairunclub" },
  { label: "Strava", href: "https://strava.com/clubs/tmrc" },
] as const;

export const WEEKLY_SCHEDULE = [
  { day: "Tuesday", time: "6:00 AM", route: "Marine Drive", distance: "5K", difficulty: "Easy" },
  { day: "Thursday", time: "6:00 AM", route: "Bandra Waterfront", distance: "8K", difficulty: "Moderate" },
  { day: "Saturday", time: "5:30 AM", route: "Sealink Loop", distance: "15K", difficulty: "Moderate" },
  { day: "Sunday", time: "5:00 AM", route: "Powai Lake Trail", distance: "21K", difficulty: "Long Run" },
] as const;

export const SITE_CONFIG = {
  name: "TMRC — The Mumbai Run Club",
  tagline: "We run the city.",
  description: "Mumbai's largest independent running community. Join 2,500+ runners across weekly runs, races, and social events.",
  url: "https://tmrc.run",
} as const;
