export interface StatItem {
  value: number;
  suffix: string;
  label: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface EventItem {
  title: string;
  date: string;
  location: string;
  distance: string;
  image: string;
  description: string;
}

export interface FounderProfile {
  name: string;
  role: string;
  bio: string;
  image: string;
}

export interface CollabPartner {
  name: string;
  logo: string;
  description: string;
  image: string;
}
