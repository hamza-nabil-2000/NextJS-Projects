"use client";

import { useRouter } from "next/navigation";
import { use, useState, useEffect } from "react";
import { LuArrowLeft, LuSave } from "react-icons/lu";

const EditFoodItems = ({ params }) => {
  const { id } = use(params);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [path, setPath] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState(false);
  const router = useRouter();

  useEffect(() => {
    handleLoadFoodItem();
  }, [id]);

  const handleLoadFoodItem = async () => {
    let response = await fetch("/api/restaurant/foods/edit/" + id);
    response = await response.json();
    if (response.success) {
      setName(response.result.name);
      setPrice(response.result.price);
      setPath(response.result.img_path);
      setDescription(response.result.description);
    } else {
      alert("Food Item not Loading...");
    }
  };

  const handleEditFoodItem = async () => {
    if (!name || !path || !price || !description) {
      setError(true);
      return false;
    } else {
      setError(false);
    }
    console.log(name, price, path, description);

    let response = await fetch("/api/restaurant/foods/edit/" + id, {
      method: "PUT",
      body: JSON.stringify({
        name,
        price,
        img_path: path,
        description,
      }),
    });
    response = await response.json();
    if (response.success) {
      router.push("../dashboard");
    } else {
      alert("Food Item not Updated...");
    }
  };

  return (
    <div className="container">
      <h1>Update Food Item</h1>
      <div className="input-wrapper">
        <input
          type="text"
          className="input-field"
          placeholder="Enter Food Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        {error && !name && (
          <span className="input-error">Please Enter Valid Food Name</span>
        )}
      </div>
      <div className="input-wrapper">
        <div className="price-input">
          <span className="currency-label">Rs.</span>

          <input
            type="number"
            className="input-field"
            placeholder="Enter Price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            min="0"
          />
        </div>
        {error && !price && (
          <span className="input-error">Please Enter Valid Food Price</span>
        )}
      </div>
      <div className="input-wrapper">
        <input
          type="text"
          className="input-field"
          placeholder="Enter Image Path"
          value={path}
          onChange={(e) => setPath(e.target.value)}
        />

        {error && !path && (
          <span className="input-error">Please Enter Valid Food Path</span>
        )}
      </div>
      <div className="input-wrapper">
        <textarea
          placeholder="Enter Description"
          className="input-field"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          onInput={(e) => {
            const element = e.currentTarget;
            element.style.height = "auto";
            element.style.height =
              element.scrollHeight +
              (element.offsetHeight - element.clientHeight) +
              "px";
          }}
          rows={1}
          wrap="soft"
        />

        {error && !description && (
          <span className="input-error">
            Please Enter Valid Food Description
          </span>
        )}
      </div>
      <div className="input-wrapper">
        <button
          type="button"
          className="button form-action-button button-primary"
          onClick={handleEditFoodItem}
        >
          <LuSave aria-hidden="true" />
          Update Food Item
        </button>
      </div>
      <div className="input-wrapper">
        <button
          type="button"
          className="button form-action-button button-secondary"
          onClick={() => router.push("../dashboard")}
        >
          <LuArrowLeft aria-hidden="true" />
          Back to Food Item List
        </button>
      </div>
      ``
    </div>
  );
};

export default EditFoodItems;
