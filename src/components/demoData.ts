export const chartLinePath = "M0 122 C32 112 50 78 82 88 S130 124 168 96 S215 36 252 58 S310 111 345 74 S405 35 480 22";
export const chartAreaPath = `${chartLinePath} L480 150 L0 150Z`;

export const progressValues = [43, 68, 88];
export const statData: { label: string; values: string[]; change: string }[] = [
  { label: "TOTAL REVENUE", values: ["$46,120", "$48,294", "$51,038"], change: "↗ 12.8%" },
  { label: "ACTIVE PROJECTS", values: ["22", "24", "26"], change: "↗ 4 this month" },
  { label: "TEAM MEMBERS", values: ["07", "08", "09"], change: "↗ 2 new" },
];
export const testimonials = [
  { quote: "The first tool that feels like it was made for how our team actually thinks.", name: "Jordan Miller", title: "Design lead, Common Ground", initials: "JM", avatar: "avatar-lilac" },
  { quote: "We finally have the space to focus on the work that matters.", name: "Avery Kim", title: "Founder, Northstar", initials: "AK", avatar: "avatar-orange" },
  { quote: "Thoughtful details make the whole team feel right at home.", name: "Sam Lee", title: "Product designer, Fieldwork", initials: "SL", avatar: "avatar-blue" },
];
