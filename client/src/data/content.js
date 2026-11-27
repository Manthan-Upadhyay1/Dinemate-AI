// All page copy lives here so the section components stay small.
// Every claim describes what the app actually does: saved profiles in MongoDB,
// a Google Places text search near you, and a match score from your preferences.

export const NAV_LEFT = [
  { id: "features", label: "Preferences" },
  { id: "how-it-works", label: "How it works" },
];

export const NAV_RIGHT = [
  { id: "travellers", label: "Travellers" },
  { id: "profiles", label: "My profiles" },
];

export const NAV_LINKS = [...NAV_LEFT, ...NAV_RIGHT];

export const SECTION_IDS = ["home", "intro", "features", "how-it-works", "travellers", "about", "profiles"];

/** Real numbers about the product, shown as the intro stats */
export const STATS = [
  { value: "6", label: "Preferences per profile" },
  { value: "5 km", label: "Search radius around you" },
  { value: "6", label: "Ranked matches per search" },
];

export const STEPS = [
  { icon: "SlidersHorizontal", title: "Set your preferences", text: "Cuisine, budget, diet, group size and ambience, or load a saved profile" },
  { icon: "LocateFixed", title: "Share where you are", text: "Use your current location, or type the city you are dining in" },
  { icon: "ListOrdered", title: "Get ranked matches", text: "Google Places results, each scored against your preferences" },
  { icon: "Map", title: "Open it and go", text: "Every result links to Google Maps for directions and hours" },
];

export const TRAVELLERS = [
  { photo: "roadTrip", title: "Backpackers", text: "Keep the budget tight and still eat somewhere rated well" },
  { photo: "sharedMeal", title: "Families and groups", text: "Tables for four or six, in a family-friendly room" },
  { photo: "business", title: "Business trips", text: "A quiet, professional table close to the meeting" },
  { photo: "veganBowl", title: "Dietary needs", text: "Vegetarian, vegan or gluten free, wherever you land" },
  { photo: "curry", title: "Domestic trips", text: "One saved profile per city, from Bengaluru to Jaipur" },
  { photo: "flight", title: "Abroad", text: "Search a city by name before you even arrive" },
];

export const FOOTER_LINKS = [
  { label: "Preferences", href: "#features" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Travellers", href: "#travellers" },
  { label: "Why DineMate", href: "#about" },
  { label: "My profiles", href: "#profiles" },
];

/** Example shown in the showcase cards. Labelled as an example on the page. */
export const EXAMPLE_MATCH = { name: "Trattoria Fiore", area: "Colaba, Mumbai", rating: "4.7", score: 94 };
