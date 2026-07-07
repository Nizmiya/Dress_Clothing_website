export type Product = {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  category: string;
  occasion: string;
  image: string;
  hoverImage: string;
  badge?: string;
  colors: string[];
  rating: number;
  reviews: number;
};

export type Occasion = {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  href: string;
};

export const occasions: Occasion[] = [
  {
    id: "wedding",
    title: "Wedding Guest",
    subtitle: "Elegant looks for every ceremony",
    image:
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&q=80",
    href: "#wedding",
  },
  {
    id: "cocktail",
    title: "Cocktail Hour",
    subtitle: "Statement pieces after dark",
    image:
      "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=800&q=80",
    href: "#cocktail",
  },
  {
    id: "work",
    title: "Office Chic",
    subtitle: "Polished & effortlessly refined",
    image:
      "https://images.unsplash.com/photo-1572804013309-59a23b1e471f?w=800&q=80",
    href: "#work",
  },
  {
    id: "vacation",
    title: "Vacation Mode",
    subtitle: "Breezy styles for sun-soaked days",
    image:
      "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=800&q=80",
    href: "#vacation",
  },
];

export const products: Product[] = [
  {
    id: "1",
    name: "Silk Midi Wrap Dress",
    price: 89,
    originalPrice: 118,
    category: "Dresses",
    occasion: "Cocktail",
    image:
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&q=80",
    hoverImage:
      "https://images.unsplash.com/photo-1572804013309-59a23b1e471f?w=600&q=80",
    badge: "Bestseller",
    colors: ["#4A1942", "#C9A962", "#2D2A26"],
    rating: 4.8,
    reviews: 234,
  },
  {
    id: "2",
    name: "Linen Blazer Set",
    price: 124,
    category: "Sets",
    occasion: "Work",
    image:
      "https://images.unsplash.com/photo-1572804013309-59a23b1e471f?w=600&q=80",
    hoverImage:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600&q=80",
    badge: "New",
    colors: ["#E8DDD4", "#2D2A26", "#8B7355"],
    rating: 4.6,
    reviews: 89,
  },
  {
    id: "3",
    name: "Floral Maxi Gown",
    price: 98,
    category: "Dresses",
    occasion: "Wedding",
    image:
      "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=600&q=80",
    hoverImage:
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&q=80",
    colors: ["#F4E4E0", "#4A1942", "#C9A962"],
    rating: 4.9,
    reviews: 412,
  },
  {
    id: "4",
    name: "Satin Slip Dress",
    price: 72,
    originalPrice: 96,
    category: "Dresses",
    occasion: "Cocktail",
    image:
      "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=600&q=80",
    hoverImage:
      "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=600&q=80",
    badge: "Sale",
    colors: ["#C9A962", "#4A1942", "#FFFFFF"],
    rating: 4.7,
    reviews: 156,
  },
  {
    id: "5",
    name: "Pleated Tiered Skirt",
    price: 58,
    category: "Skirts",
    occasion: "Casual",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600&q=80",
    hoverImage:
      "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=600&q=80",
    colors: ["#F4E4E0", "#2D2A26"],
    rating: 4.5,
    reviews: 67,
  },
  {
    id: "6",
    name: "Embroidered Kaftan",
    price: 110,
    category: "Resort",
    occasion: "Vacation",
    image:
      "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=600&q=80",
    hoverImage:
      "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=600&q=80",
    badge: "Trending",
    colors: ["#FFFFFF", "#C9A962", "#4A1942"],
    rating: 4.8,
    reviews: 198,
  },
  {
    id: "7",
    name: "Structured Mini Dress",
    price: 84,
    category: "Dresses",
    occasion: "Cocktail",
    image:
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600&q=80",
    hoverImage:
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&q=80",
    colors: ["#2D2A26", "#4A1942"],
    rating: 4.6,
    reviews: 112,
  },
  {
    id: "8",
    name: "Wide-Leg Palazzo Pants",
    price: 68,
    category: "Bottoms",
    occasion: "Work",
    image:
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&q=80",
    hoverImage:
      "https://images.unsplash.com/photo-1572804013309-59a23b1e471f?w=600&q=80",
    colors: ["#E8DDD4", "#2D2A26", "#8B7355"],
    rating: 4.4,
    reviews: 45,
  },
];

export const styleStories = [
  {
    id: "1",
    title: "The Art of Layering",
    excerpt: "Master transitional dressing with textures that tell a story.",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900&q=80",
    readTime: "4 min read",
  },
  {
    id: "2",
    title: "Golden Hour Glamour",
    excerpt: "Curated evening looks inspired by sunset palettes.",
    image:
      "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=900&q=80",
    readTime: "3 min read",
  },
  {
    id: "3",
    title: "Minimalist Wardrobe",
    excerpt: "Five pieces, infinite combinations for the modern woman.",
    image:
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=900&q=80",
    readTime: "5 min read",
  },
];

export const trendItems = [
  "Silk slip dresses trending +340%",
  "Champagne gold is the color of the season",
  "Wrap silhouettes dominating weddings",
  "Linen sets up 28% this week",
  "Midi lengths outselling mini 2:1",
];
