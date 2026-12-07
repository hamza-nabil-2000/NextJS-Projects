"use client";

import styles from "./page.module.css";
import CustomerHeader from "./_components/CustomerHeader";
import Footer from "./_components/Footer";
import { useEffect, useRef, useState } from "react";
import {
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

export default function Home() {
  const [locations, setLocations] = useState([]);
  const [restaurants, setRestaurants] = useState([]);
  const [resultsStatus, setResultsStatus] = useState("loading");
  const [selectedLocation, setSelectedLocation] = useState("");
  const [restaurantSearch, setRestaurantSearch] = useState("");
  const [cityPickerOpen, setCityPickerOpen] = useState(false);
  const cityTrigger = useRef(null);
  const cityPicker = useRef(null);
  const router = useRouter();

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
    <div className={styles.customerPage}>
      <CustomerHeader />
      <main>
        <section className={styles.hero} aria-labelledby="home-heading">
          <div className={styles.heroInner}>
            <div className={styles.heroContent}>
              <h1 id="home-heading">
                Find Your Next <em>Favorite Meal</em>
              </h1>
              <p>
                Explore local restaurants and discover what’s cooking in your
                city.
              </p>

              <div className={styles.heroControls}>
                <div
                  ref={cityPicker}
                  className={styles.cityPicker}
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
                    className={`${styles.heroField} ${styles.cityTrigger}`}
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
                      className={styles.heroChevron}
                      aria-hidden="true"
                    />
                  </button>

                  <ul
                    id="city-options"
                    className={styles.cityOptions}
                    hidden={!cityPickerOpen}
                  >
                    {["", ...locations].map((city) => (
                      <li key={city}>
                        <button
                          type="button"
                          aria-pressed={city === selectedLocation}
                          onClick={() => {
                            setSelectedLocation(city);
                            closeCityPicker();
                          }}
                        >
                          <span>{city || "All cities"}</span>
                          {city === selectedLocation && (
                            <LuCheck aria-hidden="true" />
                          )}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>

                <label className={styles.heroField}>
                  <LuSearch aria-hidden="true" />
                  <input
                    type="search"
                    value={restaurantSearch}
                    onChange={(event) =>
                      setRestaurantSearch(event.target.value)
                    }
                    aria-label="Search restaurants"
                    placeholder="Search restaurants"
                  />
                </label>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.restaurantSection} aria-label="Restaurants">
          <div className={styles.restaurantDirectory}>
            {resultsStatus === "loading" && (
              <>
                <p className={styles.restaurantLoadingStatus} role="status">
                  <LuUtensils aria-hidden="true" />
                  Loading restaurants…
                </p>
                <div className={styles.restaurantGrid} aria-hidden="true">
                  {[1, 2].map((card) => (
                    <div
                      key={card}
                      className={`${styles.restaurantCard} ${styles.restaurantSkeleton}`}
                    >
                      <div className={styles.restaurantCardHeader}>
                        <span className={styles.restaurantIcon} />
                        <div className={styles.restaurantSkeletonHeading}>
                          <span className={styles.restaurantSkeletonLine} />
                          <span className={styles.restaurantSkeletonLine} />
                        </div>
                      </div>
                      <div className={styles.restaurantContacts}>
                        <span className={styles.restaurantSkeletonLine} />
                        <span className={styles.restaurantSkeletonLine} />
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
              <div className={styles.restaurantEmpty} role="status">
                <div className={styles.restaurantEmptyIcon}>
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
              <ul className={styles.restaurantGrid}>
                {restaurants.map((item) => (
                  <li key={item._id} className={styles.restaurantCard}>
                    <div className={styles.restaurantCardHeader}>
                      <span className={styles.restaurantIcon}>
                        <LuUtensils aria-hidden="true" />
                      </span>
                      <div>
                        <h3>
                          <button
                            type="button"
                            className={styles.restaurantDetails}
                            onClick={() =>
                              router.push(
                                `/explore/${encodeURIComponent(item.name)}/${encodeURIComponent(item._id)}`,
                              )
                            }
                          >
                            {item.name}
                          </button>
                        </h3>
                        <p className={styles.restaurantAddress}>
                          <LuMapPin aria-hidden="true" />
                          <span>
                            {[item.address, item.city]
                              .filter(Boolean)
                              .join(", ")}
                          </span>
                        </p>
                      </div>
                    </div>

                    <div className={styles.restaurantContacts}>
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
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
