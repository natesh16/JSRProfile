import React from "react";
import {
  Users,
  Building2,
  Car,
  Layers,
  CalendarCheck,
  Plane,
  PhoneCall,
  Crown,
  Bus,
} from "lucide-react";
import type { ServiceItem } from "@/data/company";

export function ServiceIcon({
  name,
  className = "h-6 w-6",
}: {
  name: ServiceItem["iconName"];
  className?: string;
}) {
  const icons = {
    Users,
    Building2,
    Car,
    Layers,
    CalendarCheck,
    Plane,
    PhoneCall,
    Crown,
    Bus,
  };
  const Icon = icons[name];
  return <Icon className={className} />;
}
