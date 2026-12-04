import CustomerHeader from "@/app/_components/CustomerHeader";

const Page = async ({ params }) => {
  const { name } = await params;
  return (
    <div>
      <CustomerHeader />
      <div className="restaurant-page-banner">
        <h1>{decodeURI(name)}</h1>
      </div>
    </div>
  );
};

export default Page;
