import { createElement, type ComponentType } from "react";
import { AvatarDemo, BadgeDemo, ButtonDemo, CardDemo, DividerDemo, SelectDemo } from "./Basic";
import { ActivityDemo, ChartDemo, EmptyStateDemo, KanbanDemo, NotificationsDemo, ProgressDemo, StatsDemo, TableDemo, TimelineDemo } from "./Dashboard";
import { AuthDemo, CheckboxDemo, ContactFormDemo, DateDemo, InputDemo, RadioDemo, RangeDemo, RatingDemo, SearchDemo, TextareaDemo, ToggleDemo, UploadDemo, ValidationDemo } from "./Forms";
import { BackgroundDemo, GradientDemo, HoverCardDemo, LoadingDemo, MarqueeDemo, SkeletonDemo } from "./Animations";
import { BottomNavDemo, BreadcrumbDemo, NavbarDemo, PaginationDemo, SidebarDemo, StepperDemo, TabsDemo } from "./Navigation";
import { AccordionDemo, AlertDemo, CommandMenuDemo, DialogDemo, DropdownDemo, ToastDemo, TooltipDemo } from "./Overlays";
import { FaqDemo, FeaturesDemo, FooterDemo, HeroDemo, LogosDemo, NewsletterDemo, PricingDemo, TestimonialDemo } from "./Sections";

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
