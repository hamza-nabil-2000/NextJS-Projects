"use client";

import CustomerHeader from "@/app/_components/CustomerHeader";
import Footer from "@/app/_components/Footer";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import {
  LuMail,
  LuMapPin,
  LuPhone,
  LuPlus,
  LuTrash2,
  LuUtensils,
} from "react-icons/lu";

const itemsPerPage = 9;

async function fetchMenu(id, signal) {
  try {
    const response = await fetch(`/api/customer/${encodeURIComponent(id)}`, {
      signal,
    });
    const data = response.ok ? await response.json() : null;
    return data?.success ? { ...data, id } : { id, error: true };
  } catch {
    return { id, error: true };
  }
}

const Page = () => {
  const { name, id } = useParams();
  const [menu, setMenu] = useState(null);
  const [page, setPage] = useState(1);
  const currentMenu = menu?.id === id ? menu : null;
  const isLoading = Boolean(id && !currentMenu);
  const restaurantDetails = currentMenu?.details;
  const foodItems = currentMenu?.foodItems ?? [];
  const totalPages = Math.ceil(foodItems.length / itemsPerPage);
  const firstItem = (page - 1) * itemsPerPage;
  const visibleItems = foodItems.slice(firstItem, firstItem + itemsPerPage);
  const { address, city, contact, email } = restaurantDetails ?? {};
  const location = [address, city].filter(Boolean).join(", ");
  const [cartData, setCartData] = useState();
  const [cartStorage, setCartStorage] = useState([]);
  const cartIds = cartStorage.map((item) => item?._id);

  useEffect(() => {
    return loadRestaurantDetails();
  }, [id]);

  const loadRestaurantDetails = () => {
    if (!id) return;

    const controller = new AbortController();
    const minimumWait = new Promise((resolve) => setTimeout(resolve, 1000));

    Promise.all([fetchMenu(id, controller.signal), minimumWait]).then(
      ([result]) => {
        if (!controller.signal.aborted) {
          setPage(1);
          setMenu(result);
        }
      },
    );

    return () => controller.abort();
  };

  const addToCart = (item) => {
    setCartData({ ...item });
  };

  return (
    <>
      <CustomerHeader cartData={cartData} onCartChange={setCartStorage} />
      <main className="explore-page">
        <div className="explore-hero">
          <div className="explore-container">
            <h1>{restaurantDetails?.name ?? name}</h1>
          </div>
        </div>

        <div className="explore-container">
          {(location || contact || email) && (
            <ul className="explore-details" aria-label="Restaurant details">
              {location && (
                <li>
                  <LuMapPin aria-hidden="true" />
                  <div>
                    <span className="explore-detail-label">Address</span>
                    <span>{location}</span>
                  </div>
                </li>
              )}
              {contact && (
                <li>
                  <LuPhone aria-hidden="true" />
                  <div>
                    <span className="explore-detail-label">Phone</span>
                    <a href={`tel:${contact}`}>{contact}</a>
                  </div>
                </li>
              )}
              {email && (
                <li>
                  <LuMail aria-hidden="true" />
                  <div>
                    <span className="explore-detail-label">Email</span>
                    <a href={`mailto:${email}`}>{email}</a>
                  </div>
                </li>
              )}
            </ul>
          )}

          <section className="explore-menu" aria-label="Menu">
            {isLoading ? (
              <>
                <p className="explore-status" role="status">
                  <LuUtensils aria-hidden="true" />
                  Loading food items…
                </p>
                <div className="explore-grid" aria-hidden="true">
                  {[1, 2, 3].map((card) => (
                    <div className="explore-card" key={card}>
                      <div className="explore-media explore-thumbnail">
                        <LuUtensils />
                      </div>
                      <div className="explore-card-body explore-lines">
                        <span />
                        <span />
                        <span />
                      </div>
                    </div>
                  ))}
                </div>
              </>
            ) : currentMenu?.error ? (
              <p className="explore-status" role="status">
                Couldn’t load food items. Try refreshing the page.
              </p>
            ) : foodItems.length > 0 ? (
              <ul className="explore-grid">
                {visibleItems.map((item) => (
                  <li key={item._id} className="explore-card">
                    <div className="explore-media" aria-hidden="true">
                      <LuUtensils />
                      {item.img_path && (
                        <img
                          src={item.img_path}
                          alt=""
                          loading="lazy"
                          onError={(event) => {
                            event.currentTarget.hidden = true;
                          }}
                        />
                      )}
                    </div>
                    <div className="explore-card-body">
                      <div className="explore-card-heading">
                        <h3>{item.name}</h3>
                        <span className="explore-price">Rs. {item.price}</span>
                      </div>
                      {item.description && <p>{item.description}</p>}
                      <div className="explore-card-footer">
                        {cartIds.includes(item._id) ? (
                          <button type="button" className="explore-remove">
                            <LuTrash2 aria-hidden="true" />
                            Remove from Cart
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => addToCart(item)}
                            className="explore-add"
                          >
                            <LuPlus aria-hidden="true" />
                            Add to Cart
                          </button>
                        )}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="explore-status">No food items on the menu yet.</p>
            )}
            {totalPages > 1 && (
              <nav className="explore-pagination" aria-label="Menu pagination">
                <button
                  type="button"
                  disabled={page === 1}
                  onClick={() => setPage(page - 1)}
                >
                  Previous
                </button>
                <span role="status">
                  Page {page} of {totalPages}
                </span>
                <button
                  type="button"
                  disabled={page === totalPages}
                  onClick={() => setPage(page + 1)}
                >
                  Next
                </button>
              </nav>
            )}
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default Page;
