"use client";

import CustomerHeader from "@/app/_components/CustomerHeader";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

const Page = () => {
  const { name, id } = useParams();
  const [restaurantDetails, setRestaurantDetails] = useState();
  const [foodItems, setFoodItems] = useState([]);

  useEffect(() => {
    loadRestaurantDetails();
  }, []);

  const loadRestaurantDetails = async () => {
    let response = await fetch("/api/customer/" + id);
    response = await response.json();
    if (response.success) {
      setRestaurantDetails(response.details);
      setFoodItems(response.foodItems);
    }
  };

  return (
    <div>
      <CustomerHeader />
      <div className="restaurant-page-banner">
        <h1>{decodeURI(name)}</h1>
      </div>

      <div>
        <h3>{restaurantDetails?.contact}</h3>
        <h3>{restaurantDetails?.city}</h3>
        <h3>{restaurantDetails?.address}</h3>
        <h3>{restaurantDetails?.email}</h3>
      </div>

      <div>
        {foodItems.map((item) => (
          <div>
            <div>{item.name}</div>
            <div>{item.price}</div>
            <div>{item.description}</div>
            <img style={{ width: 100 }} src={item.img_path} alt="" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Page;
