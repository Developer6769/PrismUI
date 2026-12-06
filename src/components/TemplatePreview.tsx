import type { ComponentType } from "react";
import Auth from "./templates/Auth";
import Commerce from "./templates/Commerce";
import Course from "./templates/Course";
import Dashboard from "./templates/Dashboard";
import Editorial from "./templates/Editorial";
import Event from "./templates/Event";
import Landing from "./templates/Landing";
import MobileApp from "./templates/MobileApp";
import Nonprofit from "./templates/Nonprofit";
import Portfolio from "./templates/Portfolio";
import Pricing from "./templates/Pricing";
import Product from "./templates/Product";
import RealEstate from "./templates/RealEstate";
import Restaurant from "./templates/Restaurant";
import Waitlist from "./templates/Waitlist";
import Wellness from "./templates/Wellness";

const templateComponents: Record<string, ComponentType> = {
  dashboard: Dashboard,
  landing: Landing,
  auth: Auth,
  pricing: Pricing,
  portfolio: Portfolio,
  commerce: Commerce,
  editorial: Editorial,
  waitlist: Waitlist,
  event: Event,
  restaurant: Restaurant,
  course: Course,
  product: Product,
  "mobile-app": MobileApp,
  nonprofit: Nonprofit,
  "real-estate": RealEstate,
  wellness: Wellness,
};

export default function TemplatePreview({ kind }: { kind: string }) {
  const Template = templateComponents[kind] ?? Pricing;
  return <Template />;
}
