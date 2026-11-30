const FoodItemList = () => {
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
          <tr>
            <td>1</td>
            <td>Pizza</td>
            <td>300</td>
            <td>Best Seller Pizza</td>
            <td>Image</td>
            <td>
              <button>Delete</button>
              <button>Edit</button>
            </td>
          </tr>

          <tr>
            <td>1</td>
            <td>Pizza</td>
            <td>300</td>
            <td>Best Seller Pizza</td>
            <td>Image</td>
            <td>
              <button>Delete</button>
              <button>Edit</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default FoodItemList;
