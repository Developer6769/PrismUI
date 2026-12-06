import { createElement, type ComponentType } from "react";

import { AvatarDemo } from "./basic/AvatarDemo";
import { BadgeDemo } from "./basic/BadgeDemo";
import { ButtonDemo } from "./basic/ButtonDemo";
import { CardDemo } from "./basic/CardDemo";
import { DividerDemo } from "./basic/DividerDemo";
import { SelectDemo } from "./basic/SelectDemo";
import { ActivityDemo } from "./dashboard/ActivityDemo";
import { ChartDemo } from "./dashboard/ChartDemo";
import { EmptyStateDemo } from "./dashboard/EmptyStateDemo";
import { KanbanDemo } from "./dashboard/KanbanDemo";
import { NotificationsDemo } from "./dashboard/NotificationsDemo";
import { ProgressDemo } from "./dashboard/ProgressDemo";
import { StatsDemo } from "./dashboard/StatsDemo";
import { TableDemo } from "./dashboard/TableDemo";
import { TimelineDemo } from "./dashboard/TimelineDemo";
import { AuthDemo } from "./forms/AuthDemo";
import { CheckboxDemo } from "./forms/CheckboxDemo";
import { ContactFormDemo } from "./forms/ContactFormDemo";
import { DateDemo } from "./forms/DateDemo";
import { InputDemo } from "./forms/InputDemo";
import { RadioDemo } from "./forms/RadioDemo";
import { RangeDemo } from "./forms/RangeDemo";
import { RatingDemo } from "./forms/RatingDemo";
import { SearchDemo } from "./forms/SearchDemo";
import { TextareaDemo } from "./forms/TextareaDemo";
import { ToggleDemo } from "./forms/ToggleDemo";
import { UploadDemo } from "./forms/UploadDemo";
import { ValidationDemo } from "./forms/ValidationDemo";
import { BackgroundDemo } from "./animations/BackgroundDemo";
import { GradientDemo } from "./animations/GradientDemo";
import { HoverCardDemo } from "./animations/HoverCardDemo";
import { LoadingDemo } from "./animations/LoadingDemo";
import { MarqueeDemo } from "./animations/MarqueeDemo";
import { SkeletonDemo } from "./animations/SkeletonDemo";
import { BottomNavDemo } from "./navigation/BottomNavDemo";
import { BreadcrumbDemo } from "./navigation/BreadcrumbDemo";
import { NavbarDemo } from "./navigation/NavbarDemo";
import { PaginationDemo } from "./navigation/PaginationDemo";
import { SidebarDemo } from "./navigation/SidebarDemo";
import { StepperDemo } from "./navigation/StepperDemo";
import { TabsDemo } from "./navigation/TabsDemo";
import { AccordionDemo } from "./overlays/AccordionDemo";
import { AlertDemo } from "./overlays/AlertDemo";
import { CommandMenuDemo } from "./overlays/CommandMenuDemo";
import { DialogDemo } from "./overlays/DialogDemo";
import { DropdownDemo } from "./overlays/DropdownDemo";
import { ToastDemo } from "./overlays/ToastDemo";
import { TooltipDemo } from "./overlays/TooltipDemo";
import { FaqDemo } from "./sections/FaqDemo";
import { FeaturesDemo } from "./sections/FeaturesDemo";
import { FooterDemo } from "./sections/FooterDemo";
import { HeroDemo } from "./sections/HeroDemo";
import { LogosDemo } from "./sections/LogosDemo";
import { NewsletterDemo } from "./sections/NewsletterDemo";
import { PricingDemo } from "./sections/PricingDemo";
import { TestimonialDemo } from "./sections/TestimonialDemo";

const Login = () => createElement(AuthDemo);
const Signup = () => createElement(AuthDemo, { signup: true });
const Modal = () => createElement(DialogDemo);
const Dialog = () => createElement(DialogDemo, { destructive: true });

/** Maps a component's `kind` (see data/components.ts) to its live demo. */
export const demoRegistry: Record<string, ComponentType> = {
  button: ButtonDemo, "animated-button": ButtonDemo, badge: BadgeDemo, avatar: AvatarDemo, card: CardDemo, divider: DividerDemo, select: SelectDemo,
  input: InputDemo, login: Login, signup: Signup, search: SearchDemo, checkbox: CheckboxDemo, toggle: ToggleDemo, radio: RadioDemo, range: RangeDemo,
  upload: UploadDemo, textarea: TextareaDemo, date: DateDemo, validation: ValidationDemo, rating: RatingDemo, "contact-form": ContactFormDemo,
  navbar: NavbarDemo, sidebar: SidebarDemo, breadcrumb: BreadcrumbDemo, tabs: TabsDemo, pagination: PaginationDemo, stepper: StepperDemo, "bottom-nav": BottomNavDemo,
  modal: Modal, dialog: Dialog, dropdown: DropdownDemo, tooltip: TooltipDemo, toast: ToastDemo, alert: AlertDemo, accordion: AccordionDemo, "command-menu": CommandMenuDemo,
  hero: HeroDemo, pricing: PricingDemo, testimonial: TestimonialDemo, features: FeaturesDemo, footer: FooterDemo, logos: LogosDemo, faq: FaqDemo, newsletter: NewsletterDemo,
  stats: StatsDemo, chart: ChartDemo, activity: ActivityDemo, table: TableDemo, progress: ProgressDemo, timeline: TimelineDemo, kanban: KanbanDemo,
  notifications: NotificationsDemo, "empty-state": EmptyStateDemo,
  hover: HoverCardDemo, loading: LoadingDemo, gradient: GradientDemo, background: BackgroundDemo, skeleton: SkeletonDemo, marquee: MarqueeDemo,
};
