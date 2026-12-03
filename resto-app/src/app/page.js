import styles from "./page.module.css";
import CustomerHeader from "./_components/CustomerHeader";
import Footer from "./_components/Footer";

export default function Home() {
  return (
    <div className={styles.customerPage}>
      <CustomerHeader />
      <main>
        <h1>Food Delivery App</h1>
      </main>
      <Footer />
    </div>
  );
}
