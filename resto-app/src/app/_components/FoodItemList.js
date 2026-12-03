"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { FiEdit2, FiTrash2 } from "react-icons/fi";

const FoodItemList = () => {
  const [foodItems, setFoodItems] = useState([]);
  const router = useRouter();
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
    <div className="food-items">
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
                  <div className="food-item-actions">
                    <button
                      onClick={() => router.push("dashboard/" + item._id)}
                      type="button"
                      className="food-item-edit"
                    >
                      <FiEdit2 aria-hidden="true" />
                      Edit
                    </button>
                    <button
                      type="button"
                      className="food-item-delete"
                      onClick={() => deleteFoodItem(item._id)}
                    >
                      <FiTrash2 aria-hidden="true" />
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
};

export default FoodItemList;
