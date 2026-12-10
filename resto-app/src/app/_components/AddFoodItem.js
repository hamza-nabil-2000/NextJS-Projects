import { useState } from "react";
import { LuPlus } from "react-icons/lu";

const AddFoodItems = (props) => {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [path, setPath] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState(false);

  const handleAddFoodItem = async () => {
    console.log(name, price, path, description);
    if (!name || !path || !price || !description) {
      setError(true);
      return false;
    } else {
      setError(false);
    }
    let resto_id;
    const restaurantData = JSON.parse(localStorage.getItem("restaurantUser"));
    if (restaurantData) {
      resto_id = restaurantData._id;
    }
    let response = await fetch("/api/restaurant/foods", {
      method: "POST",
      body: JSON.stringify({
        name,
        price,
        img_path: path,
        description,
        resto_id,
      }),
    });
    response = await response.json();
    if (response.success) {
      alert("Food Item Added Successfully!!");
      props.setAddItem(false);
    } else {
      alert("Food Item Not Added!!");
    }
  };

  return (
    <div className="container">
      <h1>Add New Food Item</h1>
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
          onClick={handleAddFoodItem}
        >
          <LuPlus aria-hidden="true" />
          Add Food Item
        </button>
      </div>
    </div>
  );
};

export default AddFoodItems;
