import type { ComponentType } from "react";
import Auth from "./designs/Auth";
import Commerce from "./designs/Commerce";
import Course from "./designs/Course";
import Dashboard from "./designs/Dashboard";
import Editorial from "./designs/Editorial";
import Event from "./designs/Event";
import Landing from "./designs/Landing";
import MobileApp from "./designs/MobileApp";
import Nonprofit from "./designs/Nonprofit";
import Portfolio from "./designs/Portfolio";
import Pricing from "./designs/Pricing";
import Product from "./designs/Product";
import RealEstate from "./designs/RealEstate";
import Restaurant from "./designs/Restaurant";
import Waitlist from "./designs/Waitlist";
import Wellness from "./designs/Wellness";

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
