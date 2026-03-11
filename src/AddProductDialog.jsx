import {
  Description,
  Dialog,
  DialogBackdrop,
  DialogPanel,
  DialogTitle,
} from "@headlessui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { ProductSchema } from "./Schema";

export default function AddProductDialog() {
  let [isOpen, setIsOpen] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(ProductSchema) });
  console.log(errors);
  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="bg-blue-500 cursor-pointer mr-7 text-white p-3 rounded-sm font-bold"
      >
        +ADD PRODUCT
      </button>
      <Dialog
        open={isOpen}
        onClose={() => setIsOpen(false)}
        className="relative z-50"
      >
        <DialogBackdrop className="fixed inset-0 bg-black/30" />

        <div className="fixed inset-0 flex w-screen items-center justify-center p-4">
          <DialogPanel className="max-w-lg space-y-4 bg-white p-12">
            <DialogTitle className="font-bold">ADD NEW PRODUCTS :</DialogTitle>

            <form
              className="flex flex-col gap-2.5"
              onSubmit={handleSubmit((data) => console.log(data))}
            >
              <label htmlFor="">Title</label>
              <input
                className="hover:outline-blue-600 outline-1 rounded-md p-1"
                placeholder="title"
                {...register("title")}
              />
              {errors?.title && <p>{errors?.title?.message}</p>}

              <label htmlFor="">Brand</label>
              <input
                placeholder="brand"
                {...register("brand")}
                className="hover:outline-blue-600 outline-1 rounded-md p-1"
              />
              {errors?.brand && <p>{errors?.brand?.message}</p>}

              <label htmlFor="">Price</label>
              <input
                placeholder="price"
                {...register("price")}
                className="hover:outline-blue-600 outline-1 rounded-md p-1"
              />
              {errors?.price && <p>{errors.price.message}</p>}

              <label htmlFor="">Choose photo</label>
              <input
                type="file"
                {...register("thumbnail")}
                className="hover:outline-blue-600 cursor-pointer outline-1 rounded-md p-1"
              />

              <button
                className="bg-blue-500 p-3 rounded-sm text-white fonb"
                type="submit"
              >
                Submit Data
              </button>
            </form>

            <div className="flex gap-4">
              <button
                className="cursor-pointer"
                onClick={() => setIsOpen(false)}
              >
                Deactivate
              </button>
              <button
                className="cursor-pointer"
                onClick={() => setIsOpen(false)}
              >
                Cancel
              </button>
            </div>
          </DialogPanel>
        </div>
      </Dialog>
    </>
  );
}
