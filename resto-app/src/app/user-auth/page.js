import CustomerHeader from "../_components/CustomerHeader";
import Footer from "../_components/Footer";
import UserSignUp from "../_components/UserSignUp";

export default function UserAuth() {
  return (
    <div className="user-auth-page">
      <CustomerHeader />
      <main className="container">
        <h1 className="restaurant-auth-title">Customer Account</h1>
        <h2 className="restaurant-auth-heading">Sign Up</h2>
        <UserSignUp />
      </main>
      <Footer />
    </div>
  );
}
