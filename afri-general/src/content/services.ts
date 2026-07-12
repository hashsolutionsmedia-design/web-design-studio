import {
  AirVent, Clock, Refrigerator, Shirt, Sparkles, Tv, WashingMachine, Wind, Wrench, Zap,
  type LucideIcon,
} from "lucide-react";

export interface ServiceItem {
  icon: LucideIcon;
  name: string;
  body: string;
}

export const TECHNICAL_SERVICES: ServiceItem[] = [
  { icon: AirVent, name: "Air conditioner installation & service", body: "Split-unit installation, gas refills, deep cleaning and seasonal maintenance." },
  { icon: Refrigerator, name: "Refrigeration repair", body: "Compressor, cooling and electronic faults on refrigerators and freezers." },
  { icon: WashingMachine, name: "Laundry equipment service", body: "Domestic and commercial washer/dryer installation, setup and repair." },
  { icon: Tv, name: "TV & audio setup", body: "Wall mounting, smart TV configuration and home-theatre calibration." },
  { icon: Zap, name: "Voltage protection", body: "Stabilizer sizing and installation to protect appliances from unstable power." },
  { icon: Wrench, name: "General appliance repair", body: "Microwaves, dishwashers and small appliances — genuine parts only." },
];

export const TECHNICIAN_FORM_OPTIONS = [
  "Air conditioner installation / service",
  "Refrigerator or freezer repair",
  "Washer / dryer installation or repair",
  "TV mounting & setup",
  "Other appliance repair",
];

export const LAUNDRY_OFFERS: ServiceItem[] = [
  { icon: Shirt, name: "Wash & fold", body: "Everyday laundry washed, dried and neatly folded on commercial LG machines." },
  { icon: Wind, name: "Wash & press", body: "Crisp finishing for shirts, uniforms and formal wear." },
  { icon: Sparkles, name: "Delicates & bulky items", body: "Duvets, curtains and delicate fabrics handled with the right programme." },
  { icon: Clock, name: "Express service", body: "Need it back fast? Ask about same-day turnaround." },
];

export const LAUNDRY_FORM_OPTIONS = [
  "Wash & fold",
  "Wash & press",
  "Delicates / bulky items",
  "Express service",
];
