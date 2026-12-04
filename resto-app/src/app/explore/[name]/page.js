const Page = async ({ params }) => {
  const { name } = await params;
  return (
    <div>
      <div className="restaurant-page-banner">
        <h1>{decodeURI(name)}</h1>
      </div>
    </div>
  );
};

export default Page;
