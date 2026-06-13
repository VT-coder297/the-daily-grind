"use client";

import { useState, useMemo } from "react";
import { Search, X } from "lucide-react";

type MenuItem = {
  name: string;
  desc: string;
  price: string;
  badge?: string;
};

type Category = {
  id: string;
  label: string;
  items: MenuItem[];
};

type PairingInfo = {
  suggestion: string;
  reason: string;
};

// Claude-reasoned pairings: each drink matched to food by flavor profile alignment —
// boldness vs. richness, acidity vs. sweetness, body vs. texture.
// Food items reverse-paired to the drink that best complements their dominant note.
const pairings: Record<string, PairingInfo> = {
  // Espresso Bar → Food
  "Espresso":               { suggestion: "Almond Croissant",     reason: "Bold crema and buttery almond frangipane are a timeless match." },
  "Americano":              { suggestion: "Morning Bun",          reason: "The clean pull lets the cinnamon-orange spiral take center stage." },
  "Cappuccino":             { suggestion: "Morning Bun",          reason: "A classic Italian instinct — milky foam and sweet pastry belong together." },
  "Flat White":             { suggestion: "Almond Croissant",     reason: "Tight ristretto cuts right through the buttery frangipane." },
  "Cortado":                { suggestion: "Banana Bread",         reason: "The softened espresso meets its match in dense chocolate-banana warmth." },
  "Latte":                  { suggestion: "Banana Bread",         reason: "Both smooth, comforting, and built for a slow morning." },
  "Macchiato":              { suggestion: "Almond Croissant",     reason: "A bold shot with just a kiss of foam deserves a buttery counterpart." },
  "Signature Dirty Chai":   { suggestion: "Morning Bun",          reason: "Cinnamon and spice echo every warm note of the morning bun." },
  "Maple Oat Latte":        { suggestion: "Morning Bun",          reason: "Maple and cinnamon — two ingredients made for each other." },
  // Pour-Over & Drip → Food
  "House Drip":             { suggestion: "Yogurt Parfait",       reason: "Clean and reliable coffee deserves something equally fresh and light." },
  "Single Origin Pour-Over":{ suggestion: "Almond Croissant",     reason: "Complex coffees deserve a pastry with equal depth." },
  "Ethiopia Yirgacheffe":   { suggestion: "Morning Bun",          reason: "Bergamot and jasmine lift the citrus zest in the morning bun." },
  "Colombia Huila":         { suggestion: "Banana Bread",         reason: "Stone fruit sweetness and chocolate chips — a natural harmony." },
  "Guatemalan Antigua":     { suggestion: "Almond Croissant",     reason: "Dark chocolate and toasted walnut echo the almond's richness." },
  // Cold Drinks → Food
  "Cold Brew":              { suggestion: "Banana Bread",         reason: "Both carry a deep, slow-roasted character without any bitterness." },
  "Nitro Cold Brew":        { suggestion: "Almond Croissant",     reason: "Creamy draught texture is the perfect match for buttery frangipane." },
  "Iced Latte":             { suggestion: "Morning Bun",          reason: "Cold and clean espresso meets the warmth of cinnamon and orange." },
  "Iced Caramel Latte":     { suggestion: "Banana Bread",         reason: "Caramel and chocolate banana — an indulgent afternoon combination." },
  "Cold Brew Float":        { suggestion: "Almond Croissant",     reason: "Ice cream in coffee is already dessert. The croissant makes it ceremonial." },
  "Cold Brew Flight":       { suggestion: "Yogurt Parfait",       reason: "A flavor exploration calls for something fresh and palate-resetting." },
  // Tea & Other → Food
  "Matcha Latte":           { suggestion: "Yogurt Parfait",       reason: "Both earthy, clean, and light — a morning ritual in two courses." },
  "Masala Chai":            { suggestion: "Morning Bun",          reason: "Cardamom and ginger in the chai are made for cinnamon sugar." },
  "London Fog":             { suggestion: "Almond Croissant",     reason: "Earl Grey and almond is a very classic, very correct afternoon pairing." },
  "Hot Chocolate":          { suggestion: "Banana Bread",         reason: "Dark chocolate meets chocolate chips — deep, cozy, and inevitable." },
  "Sparkling Water":        { suggestion: "Yogurt Parfait",       reason: "Crisp carbonation and fresh fruit — both refresh without apology." },
  // Food → Drinks (reverse pairings)
  "Almond Croissant":       { suggestion: "Ethiopia Yirgacheffe", reason: "Floral citrus notes lift almond frangipane into something extraordinary." },
  "Morning Bun":            { suggestion: "Signature Dirty Chai", reason: "Cinnamon, spice, and orange zest — the chai makes it complete." },
  "Avocado Toast":          { suggestion: "Americano",            reason: "A savory, grounded breakfast deserves a clean, no-nonsense coffee." },
  "Banana Bread":           { suggestion: "Colombia Huila",       reason: "Stone fruit brightness echoes the sweetness of banana and chocolate." },
  "Yogurt Parfait":         { suggestion: "Matcha Latte",         reason: "Light, fresh, and earthy — together they make the perfect gentle morning." },
  "Grab & Go Sandwich":     { suggestion: "House Drip",           reason: "The reliable daily sandwich meets the reliable daily coffee. Perfect." },
};

const categories: Category[] = [
  {
    id: "espresso",
    label: "Espresso Bar",
    items: [
      { name: "Espresso", desc: "A rich, concentrated shot crowned with golden crema — bold up front, sweetly lingering at the end.", price: "$3.25 / $3.75" },
      { name: "Americano", desc: "Espresso pulled long over hot water — all the complexity of our house blend, without the intensity.", price: "$4.00" },
      { name: "Cappuccino", desc: "Equal thirds espresso, steamed milk, and pillowy microfoam in a perfectly balanced, velvety classic.", price: "$5.00" },
      { name: "Flat White", desc: "Two tight ristretto shots wrapped in silky whole milk — small, strong, and dangerously easy to drink.", price: "$5.50" },
      { name: "Cortado", desc: "Espresso and warm milk in equal measure, softening the bite into something beautifully round and nuanced.", price: "$4.75" },
      { name: "Latte", desc: "A generous pour of steamed milk over a double shot, elevated with house-made seasonal syrups.", price: "$5.50" },
      { name: "Macchiato", desc: "Two bold espresso shots with just a kiss of foam — powerful, direct, and over too soon.", price: "$4.25" },
      { name: "Signature Dirty Chai", desc: "House-spiced chai and a pulled double shot collide into a warming, caffeinated masterpiece you'll return for daily.", price: "$6.50", badge: "Staff Pick" },
      { name: "Maple Oat Latte", desc: "Real maple syrup and oat milk steamed with cinnamon — it tastes exactly like a slow, unhurried Sunday morning.", price: "$6.00", badge: "Seasonal" },
    ],
  },
  {
    id: "pourover",
    label: "Pour-Over & Drip",
    items: [
      { name: "House Drip", desc: "Our medium-roast house blend brewed fresh every 30 minutes — bright, clean, and endlessly drinkable.", price: "$3.50" },
      { name: "Single Origin Pour-Over", desc: "A slow, deliberate pour that coaxes out the full character of wherever these beans called home — ask what's on bar today.", price: "$6.00" },
      { name: "Ethiopia Yirgacheffe", desc: "Bergamot, jasmine, and vivid citrus zest in every cup — this light roast will completely change how you think about coffee.", price: "$6.50" },
      { name: "Colombia Huila", desc: "Brown sugar sweetness, ripe stone-fruit brightness, and a finish so smooth you'll be ordering a second before you finish the first.", price: "$6.00" },
      { name: "Guatemalan Antigua", desc: "Dark chocolate, toasted walnut, and a gentle wisp of smoke that settles long and warm on the palate.", price: "$6.00" },
    ],
  },
  {
    id: "cold",
    label: "Cold Drinks",
    items: [
      { name: "Cold Brew", desc: "Steeped low-and-slow for 12 hours until silky and bold — all the depth of espresso, none of the bitterness.", price: "$5.50" },
      { name: "Nitro Cold Brew", desc: "Nitrogen-charged cold brew cascading from the tap with a creamy, draught-beer texture that's closer to dessert than coffee.", price: "$6.00", badge: "Popular" },
      { name: "Iced Latte", desc: "A double shot pulled over ice with just enough cold milk to soften it — clean, cold, and completely unfussy.", price: "$5.50" },
      { name: "Iced Caramel Latte", desc: "House caramel, espresso, and oat milk over ice — the kind of indulgent afternoon treat you stop lying to yourself about.", price: "$6.00" },
      { name: "Cold Brew Float", desc: "A scoop of vanilla bean ice cream slowly melting into cold brew — the most civilized way to have both.", price: "$7.50", badge: "Seasonal" },
      { name: "Cold Brew Flight", desc: "Three 3oz side-by-side pours show you exactly how origin and roast level shape every single sip.", price: "$9.00", badge: "Popular" },
    ],
  },
  {
    id: "tea",
    label: "Tea & Other",
    items: [
      { name: "Matcha Latte", desc: "Ceremonial-grade matcha whisked smooth and folded into steamed oat milk — earthy, subtly sweet, and genuinely calming.", price: "$5.75" },
      { name: "Masala Chai", desc: "Our house-spiced black tea simmered with ginger and cardamom, then finished with honey and gently steamed whole milk.", price: "$5.25" },
      { name: "London Fog", desc: "Earl Grey and real vanilla syrup dissolved into warm, steamed milk — a quietly perfect afternoon in a cup.", price: "$5.25" },
      { name: "Hot Chocolate", desc: "Real dark chocolate melted into whole milk with a pinch of sea salt that deepens every single sip.", price: "$5.00" },
      { name: "Sparkling Water", desc: "House-carbonated and served plain or brightened with a squeeze of fresh citrus — crisp, clean, and free of guilt.", price: "$2.50" },
    ],
  },
  {
    id: "food",
    label: "Food",
    items: [
      { name: "Almond Croissant", desc: "Twice-baked with buttery almond frangipane and golden toasted flakes — flaky outside, soft and deeply rich inside.", price: "$4.50" },
      { name: "Morning Bun", desc: "A laminated cinnamon-sugar spiral with a bright hit of orange zest — these are gone before 9am, so don't sleep on it.", price: "$4.00" },
      { name: "Avocado Toast", desc: "Smashed avocado on thick-cut sourdough with a jammy soft egg and everything seasoning — simple and honestly stunning.", price: "$9.00" },
      { name: "Banana Bread", desc: "Dense, moist, and loaded with dark chocolate chips — a thick slice that actually tastes like someone's grandmother made it.", price: "$3.75" },
      { name: "Yogurt Parfait", desc: "Local honey and seasonal fruit layered over whole-milk yogurt with house granola — fresh and light without feeling like a compromise.", price: "$7.50" },
      { name: "Grab & Go Sandwich", desc: "A rotating daily build on fresh-baked bread — ask the bar what's on today, it has never once disappointed.", price: "$8.50" },
    ],
  },
];

const badgeColors: Record<string, string> = {
  "Staff Pick": "bg-[#3D2B1F] text-[#9EC8B8]",
  "Seasonal":   "bg-[#4A7265] text-[#F5F5DC]",
  "Popular":    "bg-[#6B4F3A] text-[#F5F5DC]",
};

export default function MenuPage() {
  const [activeTab, setActiveTab] = useState("espresso");
  const [query, setQuery] = useState("");

  const trimmed = query.trim().toLowerCase();

  const searchResults = useMemo(() => {
    if (!trimmed) return null;
    return categories
      .map((cat) => ({
        ...cat,
        items: cat.items.filter(
          (item) =>
            item.name.toLowerCase().includes(trimmed) ||
            item.desc.toLowerCase().includes(trimmed)
        ),
      }))
      .filter((cat) => cat.items.length > 0);
  }, [trimmed]);

  const totalResults = searchResults?.reduce((n, c) => n + c.items.length, 0) ?? 0;
  const activeCategory = categories.find((c) => c.id === activeTab)!;

  return (
    <div className="max-w-6xl mx-auto px-6 py-16">

      {/* Header */}
      <div className="mb-10 animate-fade-in-up">
        <p className="text-[#4A7265] text-xs uppercase tracking-widest mb-2">What we serve</p>
        <h1 className="font-display text-4xl md:text-5xl font-extrabold text-[#3D2B1F]">Our Menu</h1>
        <p className="mt-3 text-[#6B4F3A] max-w-xl">
          Everything made to order. Milk alternatives available for all espresso and tea drinks at no extra charge.
        </p>
      </div>

      {/* Search bar */}
      <div className="relative mb-8 max-w-md">
        <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8A7060] pointer-events-none" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search drinks & food…"
          className="w-full bg-[#E8E6C8] border border-[#D5D2A8] rounded-full pl-10 pr-10 py-3 text-sm text-[#3D2B1F] placeholder:text-[#8A7060] focus:outline-none focus:border-[#4A7265] transition-colors"
        />
        {query && (
          <button
            onClick={() => setQuery("")}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8A7060] hover:text-[#3D2B1F] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A7265] rounded-full"
            aria-label="Clear search"
          >
            <X size={15} />
          </button>
        )}
      </div>

      {/* ── Search results ── */}
      {searchResults !== null ? (
        <div>
          <p className="text-sm text-[#6B4F3A] mb-8">
            {totalResults === 0
              ? `No results for "${query}"`
              : `${totalResults} result${totalResults !== 1 ? "s" : ""} for "${query}"`}
          </p>

          {totalResults === 0 ? (
            <div className="py-20 text-center text-[#8A7060]">
              <p className="text-4xl mb-3">☕</p>
              <p className="font-display font-bold text-[#3D2B1F] text-lg">Nothing found</p>
              <p className="text-sm mt-1">Try a different keyword, or browse the categories below.</p>
              <button
                onClick={() => setQuery("")}
                className="mt-4 text-sm text-[#4A7265] hover:underline"
              >
                Clear search
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-10">
              {searchResults.map((cat) => (
                <div key={cat.id}>
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#4A7265] mb-4">
                    {cat.label}
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {cat.items.map((item) => (
                      <MenuCard key={item.name} item={item} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        /* ── Browse by category ── */
        <>
          {/* Sticky tabs */}
          <div className="sticky top-16 z-40 -mx-6 mb-10 bg-[#F5F5DC]/95 backdrop-blur-sm border-b border-[#D5D2A8]">
            <div className="flex flex-wrap gap-2 px-6 py-3">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveTab(cat.id)}
                  className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A7265] focus-visible:ring-offset-1 ${
                    activeTab === cat.id
                      ? "bg-[#3D2B1F] text-[#F5F5DC] shadow-sm"
                      : "bg-[#E8E6C8] text-[#6B4F3A] hover:bg-[#D5D2A8] hover:-translate-y-0.5"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {activeCategory.items.map((item) => (
              <MenuCard key={item.name} item={item} />
            ))}
          </div>
        </>
      )}

      <p className="mt-14 text-xs text-[#8A7060] text-center">
        Menu and pricing subject to change. Please inform your barista of any allergies.
      </p>
    </div>
  );
}

function MenuCard({ item }: { item: MenuItem }) {
  const pairing = pairings[item.name];
  const [cursor, setCursor] = useState<{ x: number; y: number } | null>(null);

  return (
    <div
      className="relative flex justify-between items-start gap-4 p-5 rounded-2xl border border-[#D5D2A8] bg-[#F5F5DC] hover:border-[#4A7265]/50 hover:-translate-y-1 hover:shadow-md transition-all duration-200"
      onMouseMove={(e) => pairing && setCursor({ x: e.clientX, y: e.clientY })}
      onMouseLeave={() => setCursor(null)}
    >
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1.5 flex-wrap">
          <h3 className="font-display font-bold text-[#3D2B1F]">{item.name}</h3>
          {item.badge && (
            <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${badgeColors[item.badge]}`}>
              {item.badge}
            </span>
          )}
          {pairing && (
            <span className="hidden md:inline text-[11px] font-semibold text-[#4A7265] opacity-50 select-none">
              ✦ pairs well
            </span>
          )}
        </div>
        <p className="text-sm text-[#6B4F3A] leading-relaxed">{item.desc}</p>
        {/* Mobile: always-visible pairing (no hover on touch) */}
        {pairing && (
          <p className="md:hidden mt-2 pt-2 border-t border-[#D5D2A8]/60 text-xs text-[#4A7265]">
            ✦ Try with:{" "}
            <span className="font-semibold text-[#3D2B1F]">{pairing.suggestion}</span>
          </p>
        )}
      </div>
      <span className="text-sm font-bold text-[#3D2B1F] shrink-0 pt-0.5 whitespace-nowrap">{item.price}</span>

      {/* Desktop: cursor-following tooltip */}
      {pairing && cursor && (
        <div
          className="fixed z-50 pointer-events-none hidden md:block"
          style={{ top: cursor.y - 48, left: cursor.x + 20 }}
        >
          <div className="bg-[#3D2B1F] text-[#F5F5DC] rounded-xl px-4 py-3 shadow-xl max-w-[230px] border border-[#6B4F3A]/60">
            <p className="text-[10px] uppercase tracking-widest text-[#9EC8B8] mb-1">✦ Smart Suggestion</p>
            <p className="font-display font-bold text-sm leading-tight mb-1.5">{pairing.suggestion}</p>
            <p className="text-xs text-[#C4BEA0] leading-snug">{pairing.reason}</p>
          </div>
        </div>
      )}
    </div>
  );
}
