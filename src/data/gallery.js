const unsplash = (id, width = 1600) =>
  "https://images.unsplash.com/" + id + "?auto=format&fit=crop&w=" + width + "&q=85";

export const photos = {
  hero: {
    src: unsplash("photo-1773549760309-9ed383225d68", 1800),
    alt: "Warm sunlight falling through a sculptural concrete architectural passage",
    source: "https://unsplash.com/photos/modern-architectural-passage-with-sunlight-and-shadows-XnAubvnRnYU",
    photographer: "Anastashia Nadya Angkasa",
  },
  courtyard: {
    src: unsplash("photo-1783315943625-6c00dc4b265b", 1600),
    alt: "An overhead view into a quiet modern concrete courtyard with planting and warm sunlight",
    source: "https://unsplash.com/photos/minimalist-concrete-courtyard-with-white-furniture-plants-and-geometric-shadows-poEga0PVyPs",
    photographer: "Miguel Picq",
  },
  corridor: {
    src: unsplash("photo-1759300631898-c07422768bb5", 2000),
    alt: "A dramatic monochrome concrete corridor illuminated by natural light",
    source: "https://unsplash.com/photos/concrete-hallway-with-dramatic-light-and-shadow-Nmr7gGlfOXg",
    photographer: "Johnny Ho",
  },
  gallery: {
    src: unsplash("photo-1767584949720-0d8369a4ada5", 1500),
    alt: "Sculptural forms displayed in a minimalist contemporary gallery",
    source: "https://unsplash.com/photos/modern-sculptures-in-a-minimalist-exhibition-space-lfYJqoe1c7g",
    photographer: "GONG TY",
  },
  stone: {
    src: unsplash("photo-1772218330476-55d3ac7427c5", 1400),
    alt: "A calm still life of coral, stone and dark natural rock arranged on marble",
    source: "https://unsplash.com/photos/coral-and-stones-stacked-on-marble-slabs-tZazecUVh7w",
    photographer: "Maria Lupan",
  },
  sunlight: {
    src: unsplash("photo-1763238273638-3264cf27298a", 1500),
    alt: "Low sunlight reflecting across the floor of a quiet modern interior",
    source: "https://unsplash.com/photos/sunlight-reflecting-on-a-concrete-floor-indoors-1RDclPFRD2w",
    photographer: "Liana S",
  },
  blinds: {
    src: unsplash("photo-1758416497419-8104d03ddd6c", 1500),
    alt: "Morning sunlight and long linear shadows across a modern interior",
    source: "https://unsplash.com/photos/sunlight-streams-through-blinds-onto-modern-interior-architecture-jPfQE8paD04",
    photographer: "Fumiaki Hayashi",
  },
  mountain: {
    src: unsplash("photo-1759816671674-b0d233903533", 2200),
    alt: "A mountain ridge rising above clouds in warm light at sunset",
    source: "https://unsplash.com/photos/une-vue-sur-une-montagne-couverte-de-brouillard-atCOAzc9v3g",
    photographer: "Unsplash contributor",
  },
  mist: {
    src: unsplash("photo-1519511899740-3cb0171dbcb0", 1800),
    alt: "A rocky mountain and trees emerging through golden morning mist",
    source: "https://unsplash.com/photos/gray-rocky-mountain-with-trees-during-golden-hour-photo-51TpweqbK0E",
    photographer: "Johannes Plenio",
  },
  sunlitHall: {
    src: unsplash("photo-1772223480849-11c5ec6d78ef", 1600),
    alt: "A minimalist concrete hallway with timber benches and sharp sunlight patterns",
    source: "https://unsplash.com/photos/modern-concrete-hallway-with-benches-and-sunlight-patterns-ZdayRryFQj0",
    photographer: "Adam Roye",
  },
  modernHouse: {
    src: unsplash("photo-1487958449943-2429e8be8625", 1600),
    alt: "A contemporary architectural exterior framed by clean geometric forms",
    source: "https://unsplash.com/s/photos/modern-minimalist-architecture",
    photographer: "Unsplash contributor",
  },
  sculpturalBuilding: {
    src: unsplash("photo-1511818966892-d7d671e672a2", 1600),
    alt: "Sculptural modern architecture with bold concrete lines and a geometric silhouette",
    source: "https://unsplash.com/s/photos/sculptural-modern-architecture",
    photographer: "Unsplash contributor",
  },
  quietInterior: {
    src: unsplash("photo-1600607687939-ce8a6c25118c", 1600),
    alt: "A quiet contemporary interior with natural materials and soft daylight",
    source: "https://unsplash.com/s/photos/minimalist-interior-natural-light",
    photographer: "Unsplash contributor",
  },
};

export const galleryItems = [
  {
    id: "01",
    title: "A quieter passage",
    category: "Architecture",
    image: photos.hero,
    layout: "gallery-card--one",
  },
  {
    id: "02",
    title: "Spaces that breathe",
    category: "Perspective",
    image: photos.courtyard,
    layout: "gallery-card--two",
  },
  {
    id: "03",
    title: "The art of stillness",
    category: "Sculpture",
    image: photos.stone,
    layout: "gallery-card--three",
  },
  {
    id: "04",
    title: "Light, held in a room",
    category: "Interiors",
    image: photos.sunlight,
    layout: "gallery-card--four",
  },
  {
    id: "05",
    title: "Lines in the morning",
    category: "Light & Shadow",
    image: photos.blinds,
    layout: "gallery-card--five",
  },
  {
    id: "06",
    title: "An open composition",
    category: "Art & Space",
    image: photos.gallery,
    layout: "gallery-card--six",
  },
  {
    id: "07",
    title: "The geometry of arrival",
    category: "Architecture",
    image: photos.sunlitHall,
    layout: "gallery-card--seven",
  },
  {
    id: "08",
    title: "A softer horizon",
    category: "Landscape",
    image: photos.mountain,
    layout: "gallery-card--eight",
  },
  {
    id: "09",
    title: "Form in the open air",
    category: "Structure",
    image: photos.sculpturalBuilding,
    layout: "gallery-card--nine",
  },
  {
    id: "10",
    title: "Room for quiet",
    category: "Interiors",
    image: photos.quietInterior,
    layout: "gallery-card--ten",
  },
];
