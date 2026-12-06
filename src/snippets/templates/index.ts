import dashboard from "./dashboard";
import landing from "./landing";
import auth from "./auth";
import pricing from "./pricing";
import portfolio from "./portfolio";
import commerce from "./commerce";
import editorial from "./editorial";
import waitlist from "./waitlist";
import event from "./event";
import restaurant from "./restaurant";
import course from "./course";
import product from "./product";
import mobileApp from "./mobile-app";
import nonprofit from "./nonprofit";
import realEstate from "./real-estate";
import wellness from "./wellness";

/** Copyable JSX for each `kind`, keyed by the catalog's `kind` field. */
export const templateSnippets: Record<string, string> = {
  dashboard,
  landing,
  auth,
  pricing,
  portfolio,
  commerce,
  editorial,
  waitlist,
  event,
  restaurant,
  course,
  product,
  "mobile-app": mobileApp,
  nonprofit,
  "real-estate": realEstate,
  wellness,
};
