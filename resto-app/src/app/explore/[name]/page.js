"use client";

import CustomerHeader from "@/app/_components/CustomerHeader";
import Footer from "@/app/_components/Footer";
import ResultsPagination from "@/app/_components/ResultsPagination";
import RequireCustomer from "@/app/_components/RequireCustomer";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import {
  LuArrowLeft,
  LuCheck,
  LuMail,
  LuMapPin,
  LuMinus,
  LuPhone,
  LuPlus,
  LuTrash2,
  LuUtensils,
} from "react-icons/lu";

const itemsPerPage = 4;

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

function RestaurantDetails() {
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
  const quantityInCart = (itemId) =>
    cartStorage.filter((item) => item?._id === itemId).length;
  const [removeCartData, setRemoveCartData] = useState();
  const [cartFeedback, setCartFeedback] = useState(null);
  const confirmedFeedback =
    cartFeedback &&
    cartFeedback.restaurantId === id &&
    quantityInCart(cartFeedback.itemId) === cartFeedback.quantity
      ? cartFeedback
      : null;

  useEffect(() => {
    if (!cartFeedback) return;

    const timeout = window.setTimeout(() => setCartFeedback(null), 3200);
    return () => window.clearTimeout(timeout);
  }, [cartFeedback]);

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

  const changeQuantity = (item, change, button, all = false) => {
    const added = change > 0;
    if (!added) {
      setRemoveCartData({ id: item._id, all });
    } else {
      setCartData({ ...item, restaurantName: restaurantDetails?.name ?? name });
      setRemoveCartData(undefined);
    }

    setCartFeedback({
      restaurantId: id,
      itemId: item._id,
      itemName: item.name,
      added,
      quantity: all ? 0 : quantityInCart(item._id) + change,
    });

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ringColor = added ? "rgb(21 128 61 / 32%)" : "rgb(180 35 24 / 32%)";
    button.animate(
      [
        { scale: "0.97", boxShadow: `0 0 0 0 ${ringColor}` },
        { scale: "1.02", boxShadow: `0 0 0 5px ${ringColor}`, offset: 0.55 },
        { scale: "1", boxShadow: "0 0 0 10px transparent" },
      ],
      { duration: 300, easing: "ease-out" },
    );
  };

  return (
    <>
      <CustomerHeader
        cartData={cartData}
        onCartChange={setCartStorage}
        removeCartData={removeCartData}
      />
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
                {visibleItems.map((item) => {
                  const quantity = quantityInCart(item._id);

                  return (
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
                          <span className="explore-price">
                            Rs. {item.price}
                          </span>
                        </div>
                        {item.description && <p>{item.description}</p>}
                        <div className="explore-card-footer">
                          {quantity > 1 && (
                            <button
                              type="button"
                              className="explore-remove"
                              aria-label={`Remove one portion of ${item.name}`}
                              onClick={(event) =>
                                changeQuantity(item, -1, event.currentTarget)
                              }
                            >
                              <LuMinus aria-hidden="true" />
                              Remove One
                            </button>
                          )}
                          {quantity > 0 && (
                            <button
                              type="button"
                              className="explore-remove"
                              aria-label={`Remove all portions of ${item.name} from cart`}
                              onClick={(event) =>
                                changeQuantity(
                                  item,
                                  -1,
                                  event.currentTarget,
                                  true,
                                )
                              }
                            >
                              <LuTrash2 aria-hidden="true" />
                              Remove from Cart
                            </button>
                          )}
                          <button
                            type="button"
                            className="explore-add"
                            aria-label={`Add one portion of ${item.name}`}
                            onClick={(event) =>
                              changeQuantity(item, 1, event.currentTarget)
                            }
                          >
                            <LuPlus aria-hidden="true" />
                            {quantity > 0
                              ? `Add another (${quantity} in cart)`
                              : "Add to Cart"}
                          </button>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <div className="explore-empty">
                <span className="explore-empty-icon" aria-hidden="true">
                  <LuUtensils />
                </span>
                <h2>No Menu Items Yet</h2>
                <Link href="/" className="explore-empty-link button-secondary">
                  <LuArrowLeft aria-hidden="true" />
                  Browse Restaurants
                </Link>
              </div>
            )}
            <ResultsPagination
              page={page}
              totalPages={totalPages}
              firstResult={firstItem + 1}
              lastResult={firstItem + visibleItems.length}
              resultCount={foodItems.length}
              resultLabel="food items"
              label="Menu pagination"
              showSinglePage
              onPageChange={setPage}
            />
          </section>
        </div>
      </main>
      <div className="explore-cart-status" role="status" aria-atomic="true">
        {confirmedFeedback && (
          <div
            key={`${confirmedFeedback.itemId}-${confirmedFeedback.quantity}`}
            className="explore-cart-toast"
            data-tone={confirmedFeedback.added ? "success" : "danger"}
          >
            <span className="explore-cart-toast-icon" aria-hidden="true">
              {confirmedFeedback.added ? <LuCheck /> : <LuTrash2 />}
            </span>
            <div>
              <strong>
                {confirmedFeedback.added
                  ? "Added to cart"
                  : "Removed from cart"}
              </strong>
              <p>{confirmedFeedback.itemName}</p>
            </div>
          </div>
        )}
      </div>
      <Footer />
    </>
  );
}

export default function Page() {
  return (
    <RequireCustomer>
      <RestaurantDetails />
    </RequireCustomer>
  );
}
