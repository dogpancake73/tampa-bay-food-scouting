
"use client";

import { useState } from "react";

type Restaurant = {
  name: string;
  rating: string;
  location: string;
  type: string;
  median_entree_price_usd: string;
  notes: string;
};

function numericValue(value: string): number {
  const parsed = Number.parseFloat(String(value).replace(/[^0-9.-]/g, ""));
  return Number.isFinite(parsed) ? parsed : 0;
}

export default function RestaurantList({
  restaurants,
}: {
  restaurants: Restaurant[];
}) {
  const [search, setSearch] = useState("");
  const [selectedType, setSelectedType] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("");
  const [minimumRating, setMinimumRating] = useState("");
  const [maximumPrice, setMaximumPrice] = useState("");
  const [ratingSort, setRatingSort] = useState("descending");

  const types = Array.from(
    new Set(restaurants.map((restaurant) => restaurant.type).filter((value) => value.trim() !== ""))
  ).sort();

  const locations = Array.from(
    new Set(restaurants.map((restaurant) => restaurant.location).filter((value) => value.trim() !== ""))
  ).sort();

  const filteredRestaurants = restaurants
    .filter((restaurant) => {
      const searchableText = [
        restaurant.name,
        restaurant.location,
        restaurant.type,
        restaurant.notes,
      ]
        .join(" ")
        .toLowerCase();

      const matchesSearch = searchableText.includes(search.toLowerCase());
      const matchesType =
        selectedType === "" || restaurant.type === selectedType;
      const matchesLocation =
        selectedLocation === "" || restaurant.location === selectedLocation;
      const matchesRating =
        minimumRating === "" ||
        numericValue(restaurant.rating) >= Number(minimumRating);
      const matchesPrice =
        maximumPrice === "" ||
        (restaurant.median_entree_price_usd.trim() !== "" &&
          numericValue(restaurant.median_entree_price_usd) <= Number(maximumPrice));

      return (
        matchesSearch &&
        matchesType &&
        matchesLocation &&
        matchesRating &&
        matchesPrice
      );
    })
    .sort((a, b) => {
      const ratingDifference =
        ratingSort === "descending"
          ? numericValue(b.rating) - numericValue(a.rating)
          : numericValue(a.rating) - numericValue(b.rating);

      if (ratingDifference !== 0) return ratingDifference;

      return a.name.localeCompare(b.name);
    });

  function clearFilters() {
    setSearch("");
    setSelectedType("");
    setSelectedLocation("");
    setMinimumRating("");
    setMaximumPrice("");
  }

  return (
    <>
      <div className="mb-8 space-y-4">
        <input
          type="text"
          placeholder="Search restaurants, cuisine, locations..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          className="w-full rounded-xl border border-stone-300 bg-white px-5 py-4 text-base shadow-sm outline-none focus:border-orange-600 focus:ring-2 focus:ring-orange-100"
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <select
            value={selectedType}
            onChange={(event) => setSelectedType(event.target.value)}
            className="w-full rounded-lg border border-stone-300 bg-white px-4 py-3 text-sm"
          >
            <option value="">All cuisines / types</option>
            {types.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>

          <select
            value={selectedLocation}
            onChange={(event) => setSelectedLocation(event.target.value)}
            className="w-full rounded-lg border border-stone-300 bg-white px-4 py-3 text-sm"
          >
            <option value="">All locations</option>
            {locations.map((location) => (
              <option key={location} value={location}>
                {location}
              </option>
            ))}
          </select>

          <select
            value={minimumRating}
            onChange={(event) => setMinimumRating(event.target.value)}
            className="w-full rounded-lg border border-stone-300 bg-white px-4 py-3 text-sm"
          >
            <option value="">Any rating</option>
            <option value="5">5 points</option>
            <option value="4">4 points and up</option>
            <option value="3">3 points and up</option>
            <option value="2">2 points and up</option>
            <option value="1">1 point and up</option>
          </select>

          <input
            type="number"
            min="0"
            placeholder="Max entrée price ($)"
            value={maximumPrice}
            onChange={(event) => setMaximumPrice(event.target.value)}
            className="w-full rounded-lg border border-stone-300 bg-white px-4 py-3 text-sm"
          />

          <select
            value={ratingSort}
            onChange={(event) => setRatingSort(event.target.value)}
            className="w-full rounded-lg border border-stone-300 bg-white px-4 py-3 text-sm"
          >
            <option value="descending">Highest to lowest rating</option>
            <option value="ascending">Lowest to highest rating</option>
          </select>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-stone-500">
            Showing {filteredRestaurants.length} of {restaurants.length} spots
          </p>

          <button
            onClick={clearFilters}
            className="text-sm font-semibold text-orange-700 hover:text-orange-900"
          >
            Clear all filters
          </button>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filteredRestaurants.map((restaurant, index) => (
          <article
            key={`${restaurant.name}-${index}`}
            className="rounded-xl border border-stone-200 bg-white p-5 shadow-sm"
          >
            <div className="flex items-start justify-between gap-3">
              <h3 className="text-xl font-bold">{restaurant.name}</h3>

              {restaurant.rating && (
                <span className="shrink-0 rounded-full bg-orange-100 px-3 py-1 text-sm font-bold text-orange-800">
                  {restaurant.rating}/5
                </span>
              )}
            </div>

            {restaurant.type && (
              <p className="mt-3 text-sm font-semibold text-orange-700">
                {restaurant.type}
              </p>
            )}

            {restaurant.location && (
              <p className="mt-2 text-sm text-stone-600">
                {restaurant.location}
              </p>
            )}

            {restaurant.median_entree_price_usd && (
              <p className="mt-3 text-sm text-stone-700">
                Median entrée: ${restaurant.median_entree_price_usd}
              </p>
            )}

            {restaurant.notes && (
              <p className="mt-4 border-t border-stone-100 pt-4 text-sm leading-6 text-stone-600">
                {restaurant.notes}
              </p>
            )}
          </article>
        ))}
      </div>

      {filteredRestaurants.length === 0 && (
        <p className="py-12 text-center text-stone-500">
          No restaurants found. Try changing your search or filters.
        </p>
      )}
    </>
  );
}
