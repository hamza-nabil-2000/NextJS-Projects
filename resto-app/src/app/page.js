"use client";

import styles from "./page.module.css";
import CustomerHeader from "./_components/CustomerHeader";
import Footer from "./_components/Footer";
import { useEffect, useState } from "react";

export default function Home() {
  const [locations, setLocations] = useState([]);
  const [selectedLocation, setSelectedLocation] = useState("");
  const [showLocation, setShowLocation] = useState(false);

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

  const handleListItem = (item) => {
    setSelectedLocation(item);
    setShowLocation(false);
  };

  return (
    <div className={styles.customerPage}>
      <CustomerHeader />
      <main>
        <div className="main-page-banner">
          <h1>Food Delivery App</h1>
          <div className="customer-input-wrapper">
            <input
              type="text"
              value={selectedLocation}
              onClick={() => setShowLocation(true)}
              readOnly
              className="select-input"
              placeholder="Select Place"
            />

            <ul className="location-list">
              {showLocation &&
                locations.map((item) => (
                  <li key={item} onClick={() => handleListItem(item)}>
                    {item}
                  </li>
                ))}
            </ul>

            <input
              type="text"
              className="search-input"
              placeholder="Enter Food or Restaurant Name"
            />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
