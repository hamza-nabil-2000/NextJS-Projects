"use client";

import RestaurantHeader from "@/app/_components/RestaurantHeader";
import AddFoodItems from "@/app/_components/AddFoodItem";
import { useState } from "react";
import { FiGrid, FiPlus } from "react-icons/fi";
import FoodItemList from "@/app/_components/FoodItemList";

const Dashboard = () => {
  const [addItem, setAddItem] = useState(false);

  return (
    <div>
      <RestaurantHeader />
      <div
        className="dashboard-actions"
        role="group"
        aria-label="Restaurant views"
      >
        <button
          type="button"
          aria-pressed={addItem}
          onClick={() => setAddItem(true)}
        >
          <FiPlus aria-hidden="true" />
          Add Food
        </button>
        <button
          type="button"
          aria-pressed={!addItem}
          onClick={() => setAddItem(false)}
        >
          <FiGrid aria-hidden="true" />
          List of Foods
        </button>
      </div>
      {addItem ? <AddFoodItems setAddItem={setAddItem} /> : <FoodItemList />}
    </div>
  );
};

export default Dashboard;
