import styles from "./page.module.css";
import CustomerHeader from "./_components/CustomerHeader";
import Footer from "./_components/Footer";

export default function Home() {
  return (
    <div className={styles.customerPage}>
      <CustomerHeader />
      <main>
        <div className="main-page-banner">
          <h1>Food Delivery App</h1>
          <div className="customer-input-wrapper">
            <input
              type="text"
              className="select-input"
              placeholder="Select Place"
            />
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
