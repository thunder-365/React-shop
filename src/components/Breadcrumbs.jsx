import { Link, useLocation } from "react-router-dom";

const routeNames = {
  "": "Главная",
  shop: "Магазин",
  about: "О бренде",
  contacts: "Контакты",
  cart: "Корзина",
  
};

export default function Breadcrumbs() {
  const location = useLocation();
  const pathnames = location.pathname.split("/").filter(x => x);

  return (
    <nav className="">
      <Link to="/" className="">{routeNames[""]}</Link>
      {pathnames.map((segment, index) => {
        const routeTo = `/${pathnames.slice(0, index + 1).join("/")}`;
        const isLast = index === pathnames.length - 1;

        return (
          <span key={segment} className="">
            →
            {isLast ? (
              <span className="">{routeNames[segment] || segment}</span>
            ) : (
              <Link to={routeTo} className="">
                {routeNames[segment] || segment}
              </Link>
            )}
          </span>
        );
      })}
    </nav>
  );
}
