import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { manageQuantity, removeItem } from "./Redux/slice";
import { HiOutlineTrash } from "react-icons/hi";

const SelectedItems = () => {
  const cartItems = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  const calculateTotal = () => {
    return cartItems.items
      .reduce(
        (sum, item) =>
          sum + (item.quantity ? item.price * item.quantity : item.price),
        0,
      )
      .toFixed(2);
  };

  return (
    <div className="container mx-auto px-4 py-10">
      {/* Main Container: Replaced fixed width with max-width and responsive margin */}
      <div className="bg-white shadow-2xl shadow-blue-900/10 rounded-3xl p-6 md:p-10 max-w-4xl mx-auto border border-gray-100">
        <h2 className="text-2xl font-bold mb-8 text-gray-800">Shopping Cart</h2>

        {cartItems?.items.length === 0 ? (
          <p className="text-center py-10 text-gray-500 font-medium">
            Your cart is empty.
          </p>
        ) : (
          <div className="space-y-6">
            {cartItems?.items.map((item) => (
              <div
                key={item.id}
                className="pb-6 border-b border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-6"
              >
                {/* Product Info Group */}
                <div className="flex items-center gap-4 w-full sm:w-auto">
                  <img
                    className="w-20 h-20 md:w-24 md:h-24 object-cover rounded-2xl shadow-sm"
                    src={item.thumbnail}
                    alt={item.title}
                  />
                  <div>
                    <p className="font-bold text-gray-800 text-lg leading-tight">
                      {item.title}
                    </p>
                    <p className="text-sm text-gray-400 uppercase tracking-wider">
                      {item.brand}
                    </p>
                    <p className="text-blue-600 font-bold mt-1 sm:hidden">
                      $
                      {item.quantity
                        ? (item.price * item.quantity).toFixed(2)
                        : item.price}
                    </p>
                  </div>
                </div>

                {/* Controls Group */}
                <div className="flex flex-row items-center justify-between w-full sm:w-auto gap-4 md:gap-8">
                  {/* Quantity Input */}
                  <div className="flex items-center gap-2">
                    <label className="text-xs font-bold text-gray-400 uppercase hidden md:block">
                      Qty
                    </label>
                    <input
                      onChange={(e) =>
                        dispatch(
                          manageQuantity({
                            id: item.id,
                            quantity: parseInt(e.target.value),
                          }),
                        )
                      }
                      className="w-16 h-10 border-2 border-gray-100 rounded-xl px-2 text-center font-bold focus:border-blue-500 focus:outline-none transition-colors"
                      type="number"
                      min="1"
                      value={item.quantity || 1}
                    />
                  </div>

                  {/* Price & Remove */}
                  <div className="text-right flex items-center gap-4">
                    <p className="hidden sm:block font-bold text-xl text-gray-800 w-24">
                      $
                      {item.quantity
                        ? (item.price * item.quantity).toFixed(2)
                        : item.price}
                    </p>
                    <button
                      onClick={() => dispatch(removeItem(item))}
                      className="p-3 text-red-500 hover:bg-red-50 hover:scale-110 rounded-xl transition-all cursor-pointer group"
                      title="Remove Item"
                    >
                      <HiOutlineTrash
                        size={24}
                        className="group-hover:rotate-12 transition-transform"
                      />
                    </button>
                  </div>
                </div>
              </div>
            ))}

            {/* Total Section */}
            <div className="mt-10 p-6 bg-gray-50 rounded-2xl flex flex-col sm:flex-row justify-between items-center gap-4">
              <span className="text-gray-500 font-medium italic">
                Shipping and taxes calculated at checkout.
              </span>
              <div className="text-right">
                <p className="text-sm text-gray-400 font-bold uppercase tracking-widest">
                  Grand Total
                </p>
                <p className="text-3xl font-black text-green-600">
                  ${calculateTotal()}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SelectedItems;
