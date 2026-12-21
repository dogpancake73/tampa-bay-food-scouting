import fs from "fs";
import path from "path";
import Papa from "papaparse";
import RestaurantList from "./restaurant-list";

type Restaurant = {
  name: string;
  rating: string;
  location: string;
  type: string;
  median_entree_price_usd: string;
  notes: string;
};

export default function Home() {
  const csvPath = path.join(process.cwd(), "data", "restaurants.csv");
  const csv = fs.readFileSync(csvPath, "utf8");

  const restaurants = Papa.parse<Restaurant>(csv, {
    header: true,
    skipEmptyLines: true,
  }).data.filter((restaurant) => restaurant.name);

  return (
    <main className="min-h-screen bg-[#ecebf3] text-[#342a21]">
      <header className="border-b border-[#342a21]/10 bg-[#ecebf3]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-5 sm:px-8">
          <a href="#" className="leading-tight">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#71816d]">
              Tampa Bay
            </p>
            <h1 className="text-xl font-black tracking-tight sm:text-2xl">
              FOOD SCOUTING
            </h1>
          </a>

          <a
            href="#directory"
            className="rounded-full bg-[#71816d] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#596a55]"
          >
            Explore spots
          </a>
        </div>
      </header>

      {/* Simple green welcome banner */}
      <section className="bg-[#71816d]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-10 sm:px-8 sm:py-14">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-white/80">
            Your local guide to eating around Tampa Bay
          </p>

          <p className="text-sm font-semibold text-white/80">
            {restaurants.length} restaurants and counting
          </p>
        </div>
      </section>

      {/* Restaurant directory */}
      <section id="directory" className="bg-white">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20">
          <div className="mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#71816d]">
              Find your next favorite
            </p>

            <h2 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">
              The restaurant directory
            </h2>

            <p className="mt-4 max-w-2xl leading-7 text-[#342a21]/65">
              Browse the spots, check out their rating tiers, and find
              something worth eating. Search and filter the directory to find
              exactly what you're looking for.
            </p>
          </div>

          <RestaurantList restaurants={restaurants} />
        </div>
      </section>

      <footer className="bg-[#342a21] text-[#ecebf3]">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-9 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div>
            <p className="text-sm font-black tracking-wider">
              TAMPA BAY FOOD SCOUTING
            </p>

            <p className="mt-1 text-xs text-[#ecebf3]/60">
              A growing guide to eating around Tampa Bay.
            </p>
          </div>

          <p className="text-xs text-[#ecebf3]/60">
            Good food is worth finding.
          </p>
        </div>
      </footer>
    </main>
  );
}