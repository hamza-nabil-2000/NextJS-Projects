import CustomerHeader from "../_components/CustomerHeader";
import Footer from "../_components/Footer";
import UserSignUp from "../_components/UserSignUp";

const UserAuth = () => {
  return (
    <div className="user-auth-page">
      <CustomerHeader />
      <main className="container">
        <h1>User</h1>
        <UserSignUp />
      </main>
      <Footer />
    </div>
  );
};

export default UserAuth;
