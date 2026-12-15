export async function generateMetadata({ params }) {
  const { name } = await params;

  return {
    title: `${name} Menu`,
  };
}

export default function RestaurantLayout({ children }) {
  return children;
}
