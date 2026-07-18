import { useState } from "react";
import { menus } from "../../constants";
import { GrRadialSelected } from "react-icons/gr";
import { FaShoppingCart } from "react-icons/fa";
import { useDispatch } from "react-redux";
import { addItems } from "../../redux/slices/cartSlice";

const MenuContainer = () => {
  const [selected, setSelected] = useState(menus[0]);
  const [itemCount, setItemCount] = useState(0);
  const [itemId, setItemId] = useState();
  const dispatch = useDispatch();

  const increment = (id) => {
    setItemId(id);
    if (itemCount >= 4) return;
    setItemCount((prev) => prev + 1);
  };

  const decrement = (id) => {
    setItemId(id);
    if (itemCount <= 0) return;
    setItemCount((prev) => prev - 1);
  };

  const handleAddToCart = (item) => {
    if (itemCount === 0) return;
    dispatch(
      addItems({
        id: new Date().getTime(),
        name: item.name,
        pricePerQuantity: item.price,
        quantity: itemCount,
        price: item.price * itemCount,
      })
    );
    setItemCount(0);
  };

  return (
    <div data-aos="fade-up">
      {/* Category Grid */}
      <div className="grid grid-cols-4 gap-4 px-8 py-2">
        {menus.map((menu) => (
          <div
            key={menu.id}
            className="flex flex-col items-start justify-between p-4 rounded-xl h-[90px] cursor-pointer shadow-sm transition-all hover:shadow-md"
            style={{ backgroundColor: menu.bgColor }}
            onClick={() => {
              setSelected(menu);
              setItemId(0);
              setItemCount(0);
            }}
          >
            <div className="flex items-center justify-between w-full">
              <h1 className="text-white text-sm font-heading font-semibold">
                {menu.icon} {menu.name}
              </h1>
              {selected.id === menu.id && (
                <GrRadialSelected className="text-white/70" size={16} />
              )}
            </div>
            <p className="text-white/70 text-xs font-body">{menu.items.length} Items</p>
          </div>
        ))}
      </div>

      <hr className="border-border mx-8 my-3" />

      {/* Items Grid */}
      <div className="grid grid-cols-4 gap-4 px-8 py-2 max-h-[calc(100vh-380px)] overflow-y-scroll custom-scrollbar">
        {selected?.items.map((item) => (
          <div
            key={item.id}
            className="flex flex-col items-start justify-between p-4 rounded-xl border border-border bg-white hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between w-full">
              <h1 className="text-secondary font-body font-semibold text-sm">
                {item.name}
              </h1>
              <button
                onClick={() => handleAddToCart(item)}
                className="bg-primary/10 text-primary p-2 rounded-lg hover:bg-primary hover:text-white transition-colors"
              >
                <FaShoppingCart size={16} />
              </button>
            </div>
            <div className="flex items-center justify-between w-full mt-3">
              <p className="text-secondary font-heading font-bold text-base">₹{item.price}</p>
              <div className="flex items-center justify-between border border-border rounded-lg px-3 py-1.5 gap-3 bg-white">
                <button
                  onClick={() => decrement(item.id)}
                  className="text-primary font-bold text-lg hover:text-primary-dark"
                >
                  &minus;
                </button>
                <span className="text-secondary font-body text-sm font-medium min-w-[16px] text-center">
                  {itemId === item.id ? itemCount : "0"}
                </span>
                <button
                  onClick={() => increment(item.id)}
                  className="text-primary font-bold text-lg hover:text-primary-dark"
                >
                  &#43;
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MenuContainer;
