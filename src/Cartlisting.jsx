import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addItem, removeItem } from "./Redux/slice";
import AddProductDialog from "./AddProductDialog";

const Cartlisting = () => {
  const cartItems = useSelector((state) => state.cart);
  const [api, setApi] = useState();
  const dispatch = useDispatch();

  useEffect(() => {
    const getData = async () => {
      try {
        const response = await fetch("https://dummyjson.com/products");
        const json = await response.json();
        setApi(json);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };
    getData();
  }, []);

  return (
    <div className="container mx-auto px-4">
      {/* Header section with Dialog */}

      {/* Responsive Grid:
         - grid-cols-1: 1 column on mobile (default)
         - sm:grid-cols-2: 2 columns on small tablets
         - md:grid-cols-3: 3 columns on tablets/small laptops
         - lg:grid-cols-4: 4 columns on large desktops
      */}
      <div className="main shadow-black shadow-lg py-5">
        <div className="flex justify-end my-6">
          <AddProductDialog />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-4 md:p-10  rounded-lg">
          {api?.products ? (
            api.products.map((item) => {
              const isItemInCart = cartItems.items.find(
                (caItem) => caItem.id === item.id,
              );

              return (
                <div
                  key={item.id}
                  className="bg-white border border-gray-100 shadow-md hover:shadow-lg transition-shadow rounded-lg flex flex-col overflow-hidden"
                >
                  {/* Image Container - Fixed Aspect Ratio */}
                  <div className="w-full h-48 bg-gray-100 flex items-center justify-center p-2">
                    <img
                      src={item.thumbnail}
                      alt={item.title}
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>

                  {/* Content Container */}
                  <div className="p-4 flex flex-col grow">
                    <h3 className="font-bold text-gray-800 line-clamp-1">
                      {item.title}
                    </h3>
                    <p className="text-sm text-gray-500 mb-1">{item.brand}</p>
                    <p className="text-lg font-semibold text-blue-600 mb-4">
                      ${item.price}
                    </p>

                    {/* Push button to bottom */}
                    <div className="mt-auto">
                      {isItemInCart ? (
                        <button
                          onClick={() => dispatch(removeItem(item))}
                          className="w-full bg-red-600 hover:bg-red-700 transition-colors cursor-pointer py-2 px-4 text-white font-bold rounded-md text-sm"
                        >
                          REMOVE FROM CART
                        </button>
                      ) : (
                        <button
                          onClick={() => dispatch(addItem(item))}
                          className="w-full bg-blue-500 hover:bg-blue-600 transition-colors cursor-pointer py-2 px-4 text-white font-bold rounded-md text-sm"
                        >
                          ADD TO CART
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="col-span-full text-center py-10">
              Loading products...
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Cartlisting;
