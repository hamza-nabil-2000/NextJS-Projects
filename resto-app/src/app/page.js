"use client";

import CustomerHeader from "./_components/CustomerHeader";
import Footer from "./_components/Footer";
import ResultsPagination from "./_components/ResultsPagination";
import RequireCustomer from "./_components/RequireCustomer";
import { useEffect, useRef, useState } from "react";
import {
  LuArrowUpRight,
  LuCheck,
  LuChevronDown,
  LuMail,
  LuMapPin,
  LuPhone,
  LuSearch,
  LuSearchX,
  LuUtensils,
} from "react-icons/lu";
import { useRouter } from "next/navigation";

const restaurantsPerPage = 8;

function Home() {
  const [locations, setLocations] = useState([]);
  const [restaurants, setRestaurants] = useState([]);
  const [page, setPage] = useState(1);
  const [resultsStatus, setResultsStatus] = useState("loading");
  const [selectedLocation, setSelectedLocation] = useState("");
  const [restaurantSearch, setRestaurantSearch] = useState("");
  const [cityPickerOpen, setCityPickerOpen] = useState(false);
  const cityTrigger = useRef(null);
  const cityPicker = useRef(null);
  const router = useRouter();
  const totalPages = Math.ceil(restaurants.length / restaurantsPerPage);
  const firstRestaurant = (page - 1) * restaurantsPerPage;
  const visibleRestaurants = restaurants.slice(
    firstRestaurant,
    firstRestaurant + restaurantsPerPage,
  );

  useEffect(() => {
    loadLocations();
  }, []);

  const loadLocations = async () => {
    let response = await fetch("/api/customer/locations");
    response = await response.json();
    if (response.success) {
      setLocations(response.result);
    }
  };

  useEffect(() => {
    const controller = new AbortController();
    const query = new URLSearchParams();
    if (selectedLocation) query.set("location", selectedLocation);
    const name = restaurantSearch.trim();
    if (name) query.set("restaurant", name);
    const search = query.toString();
    const url = search ? `/api/customer?${search}` : "/api/customer";

    const loadRestaurants = async () => {
      setResultsStatus("loading");

      try {
        const response = await fetch(url, { signal: controller.signal });
        if (!response.ok) throw new Error("Restaurant request failed");

        const data = await response.json();
        if (!data.success) throw new Error("Restaurant request failed");
        if (controller.signal.aborted) return;

        setRestaurants(data.result);
        setResultsStatus("ready");
      } catch {
        if (!controller.signal.aborted) setResultsStatus("error");
      }
    };

    loadRestaurants();
    return () => controller.abort();
  }, [selectedLocation, restaurantSearch]);

  useEffect(() => {
    if (!cityPickerOpen) return;

    const handleOutsidePointer = (event) => {
      if (!cityPicker.current?.contains(event.target)) {
        setCityPickerOpen(false);
      }
    };

    document.addEventListener("pointerdown", handleOutsidePointer);
    return () =>
      document.removeEventListener("pointerdown", handleOutsidePointer);
  }, [cityPickerOpen]);

  const closeCityPicker = () => {
    cityTrigger.current?.focus();
    setCityPickerOpen(false);
  };

  return (
    <div className="home-customer-page">
      <CustomerHeader />
      <main>
        <section className="home-hero" aria-labelledby="home-heading">
          <div className="home-hero-inner">
            <div className="home-hero-content">
              <h1 id="home-heading">
                Find Your Next <em>Favorite Meal</em>
              </h1>
              <p>
                Explore local restaurants and discover what’s cooking in your
                city.
              </p>

              <div className="home-hero-controls">
                <div
                  ref={cityPicker}
                  className="home-city-picker"
                  onBlur={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget)) {
                      setCityPickerOpen(false);
                    }
                  }}
                  onKeyDown={(event) => {
                    if (event.key === "Escape" && cityPickerOpen) {
                      event.preventDefault();
                      closeCityPicker();
                    }
                  }}
                >
                  <button
                    ref={cityTrigger}
                    type="button"
                    className="home-hero-field home-city-trigger"
                    aria-label={
                      selectedLocation
                        ? `City: ${selectedLocation}`
                        : "Select a city"
                    }
                    aria-expanded={cityPickerOpen}
                    aria-controls="city-options"
                    onClick={() => setCityPickerOpen(!cityPickerOpen)}
                  >
                    <LuMapPin aria-hidden="true" />
                    <span>{selectedLocation || "Select a city"}</span>
                    <LuChevronDown
                      className="home-hero-chevron"
                      aria-hidden="true"
                    />
                  </button>

                  <ul
                    id="city-options"
                    className="home-city-options"
                    hidden={!cityPickerOpen}
                  >
                    {["", ...locations].map((city) => (
                      <li key={city}>
                        <button
                          type="button"
                          aria-pressed={city === selectedLocation}
                          onClick={() => {
                            setSelectedLocation(city);
                            setPage(1);
                            closeCityPicker();
                          }}
                        >
                          <span>
                            <LuMapPin aria-hidden="true" />
                            {city || "All cities"}
                          </span>
                          {city === selectedLocation && (
                            <LuCheck aria-hidden="true" />
                          )}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>

                <label className="home-hero-field">
                  <LuSearch aria-hidden="true" />
                  <input
                    type="search"
                    value={restaurantSearch}
                    onChange={(event) => {
                      setRestaurantSearch(event.target.value);
                      setPage(1);
                    }}
                    aria-label="Search restaurants"
                    placeholder="Search restaurants"
                  />
                </label>
              </div>
            </div>
          </div>
        </section>

        <section className="home-restaurant-section" aria-label="Restaurants">
          <div className="home-restaurant-directory">
            {resultsStatus === "loading" && (
              <>
                <p className="home-restaurant-loading-status" role="status">
                  <LuUtensils aria-hidden="true" />
                  Loading restaurants…
                </p>
                <div className="home-restaurant-grid" aria-hidden="true">
                  {[1, 2].map((card) => (
                    <div
                      key={card}
                      className="home-restaurant-card home-restaurant-skeleton"
                    >
                      <div className="home-restaurant-card-header">
                        <span className="home-restaurant-icon" />
                        <div className="home-restaurant-skeleton-heading">
                          <span className="home-restaurant-skeleton-line" />
                          <span className="home-restaurant-skeleton-line" />
                        </div>
                      </div>
                      <div className="home-restaurant-contacts">
                        <span className="home-restaurant-skeleton-line" />
                        <span className="home-restaurant-skeleton-line" />
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
            {resultsStatus === "error" && (
              <p role="status">
                Couldn’t load restaurants. Try refreshing the page.
              </p>
            )}
            {resultsStatus === "ready" && restaurants.length === 0 && (
              <div className="home-restaurant-empty" role="status">
                <div className="home-restaurant-empty-icon">
                  <LuSearchX aria-hidden="true" />
                </div>
                <h2>
                  No restaurants found
                  {selectedLocation ? ` in ${selectedLocation}` : ""}
                </h2>
                {restaurantSearch.trim() || selectedLocation ? (
                  <p>
                    {restaurantSearch.trim()
                      ? "Try a different restaurant name or clear your search."
                      : "Try another city or select All cities."}
                  </p>
                ) : null}
              </div>
            )}
            {resultsStatus === "ready" && restaurants.length > 0 && (
              <ul className="home-restaurant-grid">
                {visibleRestaurants.map((item) => (
                  <li key={item._id} className="home-restaurant-card">
                    <div className="home-restaurant-card-header">
                      <span className="home-restaurant-icon">
                        <LuUtensils aria-hidden="true" />
                      </span>
                      <div>
                        <h3>
                          <button
                            type="button"
                            className="home-restaurant-details"
                            onClick={() =>
                              router.push(
                                `/explore/${encodeURIComponent(item.name)}/${encodeURIComponent(item._id)}`,
                              )
                            }
                          >
                            <span>{item.name}</span>
                            <LuArrowUpRight aria-hidden="true" />
                          </button>
                        </h3>
                        <p className="home-restaurant-address">
                          <LuMapPin aria-hidden="true" />
                          <span>
                            {[item.address, item.city]
                              .filter(Boolean)
                              .join(", ")}
                          </span>
                        </p>
                      </div>
                    </div>

                    <div className="home-restaurant-contacts">
                      <a href={`tel:${item.contact}`}>
                        <LuPhone aria-hidden="true" />
                        <span>{item.contact}</span>
                      </a>
                      <a href={`mailto:${item.email}`}>
                        <LuMail aria-hidden="true" />
                        <span>{item.email}</span>
                      </a>
                    </div>
                  </li>
                ))}
              </ul>
            )}
            {resultsStatus === "ready" && (
              <ResultsPagination
                page={page}
                totalPages={totalPages}
                firstResult={firstRestaurant + 1}
                lastResult={firstRestaurant + visibleRestaurants.length}
                resultCount={restaurants.length}
                resultLabel="restaurants"
                label="Restaurant pagination"
                onPageChange={setPage}
              />
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default function Page() {
  return (
    <RequireCustomer>
      <Home />
    </RequireCustomer>
  );
}
