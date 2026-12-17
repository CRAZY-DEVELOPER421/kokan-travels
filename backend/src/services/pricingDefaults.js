// Prices are per person for 3 days / 2 nights, in rupees.
// Age bands: child below 14, adult 14 to 60, senior above 60.
export const DEFAULT_PRICING = {
  packages: {
    family: { adult: 5500, senior: 5500, child: 2750 },
    couple: { adult: 7500, senior: 7500, child: 3750 },
    friends: { adult: 5000, senior: 5000, child: 2500 },
    solo: { adult: 8500, senior: 8500, child: 4250 },
  },
  // A group package is one fixed price for up to `size` paying members (adults and seniors).
  // When childrenFree is true, children below 14 are not charged at all.
  // These three prices are placeholders (10% below the itemised price): set the real ones in the admin panel.
  groups: [
    { id: "fam4", pkg: "family", name: "Family of 4", size: 4, price: 19800, childrenFree: true },
    { id: "fam8", pkg: "family", name: "Family of 8", size: 8, price: 39600, childrenFree: true },
    { id: "fam10", pkg: "family", name: "Family of 10", size: 10, price: 49500, childrenFree: true },
    // Couple packages: the planner asks "how many couples" and uses these (2 guests per couple). Edit in admin.
    { id: "cp1", pkg: "couple", name: "1 couple", size: 2, price: 14000, childrenFree: true },
    { id: "cp2", pkg: "couple", name: "2 couples", size: 4, price: 27000, childrenFree: true },
    { id: "cp3", pkg: "couple", name: "3 couples", size: 6, price: 39000, childrenFree: true },
  ],
};
