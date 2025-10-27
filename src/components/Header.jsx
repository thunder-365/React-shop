import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

const menuStyle = `
  hover:text-[rgba(110,156,159,1)] 
  hover:font-bold
  font-raleway
  font-normal
  text-[15px]
  leading-[140%]
  tracking-[0.02em]
`;

export default function Header() {

  const cart = useSelector((state) => state.cart.cart);

  return (
    <header className="h-[79px] flex justify-center items-start mt-[29px]">
      <nav className="flex justify-between items-center relative">
        <img
          src="/images/Shop.png"
          alt="Logo"
          className="w-[70px] h-[70px] object-contain p-0 m-0"
        />
        <div className="flex gap-[45px] items-center ml-[25px]">
          <Link to="/" className={`${menuStyle} w-[90px] text-center`}>
            Главная
          </Link>
          <Link to="/shop" className={`${menuStyle} w-[90px] text-center`}>
            Магазин
          </Link>
          <Link to="/about" className={`${menuStyle} w-[90px] text-center`}>
            О бренде
          </Link>
          <Link to="/contacts" className={`${menuStyle} w-[90px] text-center`}>
            Контакты
          </Link>
        </div>

        <div className="flex gap-4 ml-[75px]">
          <img
            src="/images/Phone.png"
            alt="Phone"
            className="w-[27px] h-[27px]"
          />
          <div>+7 (495) 823-54-12</div>
        </div>

        <div className="ml-[50px] relative">
          <Link to="/cart">
            <img
              src="/images/Cart.png"
              alt="Cart"
              className="w-[40px] h-[40px] object-contain"
            />

            {cart.length > 0 && (
              <div
                className="absolute top-0 right-0 w-[18px] h-[18px] rounded-full flex items-center justify-center text-white text-[12px]"
                style={{
                  backgroundColor: "rgba(153, 142, 120, 1)",
                  transform: "translate(40%, -40%)",
                }}
              >
                {cart.length}
              </div>
            )}
          </Link>
        </div>
      </nav>
    </header>
  );
}
