"use client";
import { useState } from "react";
import { shopItems } from "@/lib/mock-data";
import { ShoppingBag, Coins } from "lucide-react";

const categories = ["All", "theme", "border", "layout", "badge"] as const;
const rarityBadge: Record<string, string> = {
  common: "bg-gray-100 text-gray-600",
  rare: "bg-blue-100 text-blue-700",
  legendary: "bg-yellow-100 text-yellow-700",
};

export default function ShopPage() {
  const [category, setCategory] = useState<string>("All");
  const [owned, setOwned] = useState<string[]>([]);
  const [coins] = useState(450);

  const filtered = shopItems.filter((i) => category === "All" || i.category === category);

  function purchase(id: string) {
    setOwned((prev) => prev.includes(id) ? prev : [...prev, id]);
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-yellow-100 rounded-xl flex items-center justify-center">
            <ShoppingBag className="w-5 h-5 text-yellow-600" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Customize Your Profile</h1>
            <p className="text-gray-500 text-sm">Spend SkillCoins to personalize your presence</p>
          </div>
        </div>
        <div className="flex items-center gap-2 bg-yellow-50 border border-yellow-200 px-4 py-2 rounded-xl">
          <span className="text-lg">💰</span>
          <div>
            <p className="text-sm font-bold text-gray-900">{coins} SkillCoins</p>
            <p className="text-xs text-yellow-600 hover:underline cursor-pointer">Earn More</p>
          </div>
        </div>
      </div>

      {/* Category tabs */}
      <div className="flex gap-2 mb-8 overflow-x-auto pb-1">
        {categories.map((c) => (
          <button key={c} onClick={() => setCategory(c)} className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-colors ${category === c ? "bg-indigo-600 text-white" : "bg-white border border-gray-200 text-gray-600 hover:bg-gray-50"}`}>
            {c.charAt(0).toUpperCase() + c.slice(1)}s
          </button>
        ))}
      </div>

      {/* Earn coins info */}
      <div className="bg-gradient-to-r from-indigo-50 to-violet-50 border border-indigo-100 rounded-2xl p-5 mb-8">
        <h3 className="font-semibold text-gray-900 mb-3 text-sm">How to Earn SkillCoins</h3>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {[
            { label: "Complete profile", coins: "+50" },
            { label: "Complete internship", coins: "+200" },
            { label: "Get recommendation", coins: "+100" },
            { label: "Refer a friend", coins: "+75" },
            { label: "100% quiz score", coins: "+25" },
          ].map((e) => (
            <div key={e.label} className="bg-white rounded-xl p-3 text-center border border-white shadow-sm">
              <p className="text-lg font-bold text-indigo-600">{e.coins}</p>
              <p className="text-xs text-gray-500 mt-0.5">{e.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Products Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((item) => {
          const isOwned = owned.includes(item.id);
          return (
            <div key={item.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden card-hover relative">
              {isOwned && (
                <div className="absolute top-3 right-3 bg-green-500 text-white text-xs font-bold px-2 py-0.5 rounded-full z-10">
                  Owned
                </div>
              )}

              {/* Preview */}
              <div className="h-28 w-full" style={{ background: item.preview.startsWith("linear") ? item.preview : item.preview }} />

              <div className="p-4">
                <div className="flex items-start justify-between mb-1">
                  <h3 className="font-semibold text-gray-900 text-sm">{item.name}</h3>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${rarityBadge[item.rarity]}`}>{item.rarity}</span>
                </div>
                <p className="text-xs text-gray-500 mb-3 leading-relaxed">{item.description}</p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <span>💰</span>
                    <span className="font-bold text-gray-900">{item.price}</span>
                    <span className="text-xs text-gray-400">coins</span>
                  </div>
                  <button
                    onClick={() => purchase(item.id)}
                    disabled={isOwned || coins < item.price}
                    className={`text-xs px-3 py-1.5 rounded-lg font-medium transition-colors ${isOwned ? "bg-gray-100 text-gray-400 cursor-default" : coins < item.price ? "bg-gray-100 text-gray-400 cursor-not-allowed" : "bg-indigo-600 hover:bg-indigo-700 text-white"}`}
                  >
                    {isOwned ? "Equipped" : coins < item.price ? "Not enough" : "Purchase"}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
