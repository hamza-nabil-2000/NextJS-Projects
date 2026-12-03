"use client";
import { useEffect, useState } from "react";

const FoodItemList = () => {
  const [foodItems, setFoodItems] = useState([]);
  useEffect(() => {
    loadFoodItems();
  }, []);

  const loadFoodItems = async () => {
    const restaurantData = JSON.parse(localStorage.getItem("restaurantUser"));
    const resto_id = restaurantData._id;
    let response = await fetch("/api/restaurant/foods/" + resto_id);
    response = await response.json();
    if (response.success) {
      setFoodItems(response.result);
    } else {
      alert("Food Item List not Loading...");
    }
  };

  const deleteFoodItem = async (id) => {
    let response = await fetch("/api/restaurant/foods/" + id, {
      method: "DELETE",
    });
    response = await response.json();
    if (response.success) {
      loadFoodItems();
    } else {
      alert("Food Item not Deleted...");
    }
  };

  return (
    <div>
      <h1>Food Items</h1>
      <table>
        <thead>
          <tr>
            <th>S.No</th>
            <th>Name</th>
            <th>Price</th>
            <th>Description</th>
            <th>Image</th>
            <th>Operations</th>
          </tr>
        </thead>
        <tbody>
          {foodItems &&
            foodItems.map((item, key) => (
              <tr key={key}>
                <td>{key + 1}</td>
                <td>{item.name}</td>
                <td>Rs. {Number(item.price).toLocaleString("en-PK")}</td>
                <td>{item.description}</td>
                <td>
                  <img src={item.img_path} alt="" />
                </td>
                <td>
                  <button onClick={() => deleteFoodItem(item._id)}>
                    Delete
                  </button>
                  <button>Edit</button>
                </td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
};

export default FoodItemList;
