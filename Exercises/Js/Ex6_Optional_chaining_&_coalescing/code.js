async function fetchSwiggyRestaurants() {
  const response = await fetch(
    "https://www.swiggy.com/dapi/restaurants/list/v5?lat=18.9581934&lng=72.8320729&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING",
    {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
      },
    }
  );

  if (
    response.status !== 200
  ) //another condition to check response (!response.ok)
  {
    throw new Error(`HTTP error! Status: ${response.status}`);
  }

  const res = await response.json();
  const cards = res?.data?.cards ?? [];

  // Locate the card holding gridElements.infoWithStyle.restaurants without hardcoding an index
  const restaurantCard = cards.find(
    (c) => c?.card?.card?.gridElements?.infoWithStyle?.restaurants
  );

  const firstRestaurantName =
    restaurantCard?.card?.card?.gridElements?.infoWithStyle?.restaurants?.[0]
      ?.info?.name;

  console.log(firstRestaurantName ?? "No restaurant is online");
  //   console.log(null ?? "No restaurant is online");
}

const swiggy = fetchSwiggyRestaurants();

export { fetchSwiggyRestaurants, swiggy };
