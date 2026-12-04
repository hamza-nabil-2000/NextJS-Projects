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
  LuUtensils,
} from "react-icons/lu";

export default function Home() {
  const [locations, setLocations] = useState([]);
  const [restaurants, setRestaurants] = useState([]);
  const [selectedLocation, setSelectedLocation] = useState("");
  const [cityPickerOpen, setCityPickerOpen] = useState(false);
  const cityTrigger = useRef(null);
  const cityPicker = useRef(null);

  useEffect(() => {
    loadLocations();
    loadRestaurants();
  }, []);

  const loadLocations = async () => {
    let response = await fetch("/api/customer/locations");
    response = await response.json();
    if (response.success) {
      setLocations(response.result);
    }
  };

  const loadRestaurants = async (location) => {
    let response = await fetch("/api/customer");
    response = await response.json();
    if (response.success) {
      setRestaurants(response.result);
    }
  };

  useEffect(() => {
    if (!cityPickerOpen) return;

    const handleOutsidePointer = (event) => {
      if (!cityPicker.current?.contains(event.target)) {
        setCityPickerOpen(false);
      }
    };

    document.addEventListener("pointerdown", handleOutsidePointer);
    return () => document.removeEventListener("pointerdown", handleOutsidePointer);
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
                    aria-label={selectedLocation ? `City: ${selectedLocation}` : "Select a city"}
                    aria-expanded={cityPickerOpen}
                    aria-controls="city-options"
                    onClick={() => setCityPickerOpen(!cityPickerOpen)}
                  >
                    <LuMapPin aria-hidden="true" />
                    <span>{selectedLocation || "Select a city"}</span>
                    <LuChevronDown className={styles.heroChevron} aria-hidden="true" />
                  </button>

                  <ul id="city-options" className={styles.cityOptions} hidden={!cityPickerOpen}>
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
                          {city === selectedLocation && <LuCheck aria-hidden="true" />}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>

                <label className={styles.heroField}>
                  <LuSearch aria-hidden="true" />
                  <input
                    type="search"
                    aria-label="Search dishes or restaurants"
                    placeholder="Search dishes or restaurants"
                  />
                </label>
              </div>
            </div>
          </div>
        </section>

        {restaurants.length > 0 && (
          <section
            className={styles.restaurantSection}
            aria-labelledby="restaurants-heading"
          >
            <div className={styles.restaurantDirectory}>
              <ul className={styles.restaurantGrid}>
                {restaurants.map((item) => (
                  <li key={item._id} className={styles.restaurantCard}>
                    <div className={styles.restaurantCardHeader}>
                      <span className={styles.restaurantIcon}>
                        <LuUtensils aria-hidden="true" />
                      </span>
                      <div>
                        <h3>{item.name}</h3>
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
            </div>
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
}
