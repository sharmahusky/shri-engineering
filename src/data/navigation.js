// Navigation structure for Shri Engineering website
export const navigationItems = [
  {
    id: "home",
    label: "Home",
    path: "/",
    type: "link"
  },
  {
    id: "about",
    label: "About",
    path: "#about",
    type: "anchor"
  },
  {
    id: "products",
    label: "Products",
    path: "#products",
    type: "anchor"
  },
  {
    id: "clients",
    label: "Clients",
    path: "#clients",
    type: "anchor"
  },
  {
    id: "contact",
    label: "Contact",
    path: "/contact",
    type: "link",
    isButton: true
  }
];

// Footer navigation
export const footerNavigation = {
  quickLinks: [
    { label: "About", path: "#about" },
    { label: "Products", path: "#products" },
    { label: "Clients", path: "#clients" },
    { label: "Contact", path: "/contact" }
  ],
  expertise: [
    { label: "Filter Housings", path: "#products" },
    { label: "Duplex Strainers", path: "#products" },
    { label: "Pressure Vessels", path: "#products" },
    { label: "Custom Fabrication", path: "#about" }
  ],
  legal: [
    { label: "Privacy Policy", path: "#" },
    { label: "Terms of Service", path: "#" }
  ],
  follow: [
    { label: "LinkedIn", path: "#" },
    { label: "Twitter", path: "#" },
    { label: "YouTube", path: "#" }
  ]
};
