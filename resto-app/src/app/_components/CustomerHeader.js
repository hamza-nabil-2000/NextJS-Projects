import Link from "next/link";

const CustomerHeader = () => {
  return (
    <header className="header-wrapper">
      <div className="logo">
        <Link href="/" aria-label="Home">
          <img
            style={{ width: 100 }}
            src="/header.png"
            alt="Food Delivery Logo"
          />
        </Link>
      </div>
      <ul>
        <li>
          <Link href="/">Home</Link>
        </li>
        <li>
          <Link href="/">Login</Link>
        </li>
        <li>
          <Link href="/">SignUp</Link>
        </li>
        <li>
          <Link href="/">Cart(0)</Link>
        </li>
        <li>
          <Link href="/restaurant">Add Restaurant</Link>
        </li>
      </ul>
    </header>
  );
};

export default CustomerHeader;
