import React, { useState, useEffect } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import UseAxiosSecure from "../Hooks/UseAxiosSecure";
import { toast } from "react-toastify";
import UseAuth from "../Hooks/UseAuth";

export default function AddProductForm() {
  const { user } = UseAuth();
  const axiosSecure = UseAxiosSecure();

  const {
    register,
    handleSubmit,
    control,
    setValue,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: {
      date: new Date(),
      status: "pending",
      prices: [{ date: new Date().toISOString().split("T")[0], price: "" }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "prices",
  });

  const [selectedDate, setSelectedDate] = useState(new Date());

  // Set vendor email and vendor name on user load
  useEffect(() => {
    if (user) {
      setValue("vendor", user.email);
      setValue("vendorName", user.displayName);
    }
  }, [user, setValue]);

  const onSubmit = (data) => {
    console.log("Submitted data:", data);
    axiosSecure
      .post(`/products`, data)
      .then((res) => {
        console.log(res);
        if (res.data.insertedId) {
          toast.success("Product successfully added");
        }
      })
      .catch((error) => {
        console.log(error);
      });
  };

  return (
    <div className="relative max-w-3xl mx-auto mt-10 p-1 rounded-3xl overflow-hidden bg-gradient-to-tr from-green-300 via-blue-500 to-purple-600 shadow-xl">
      <div className="relative z-10 bg-base-100/90 backdrop-blur-xl rounded-3xl p-8">
        <h2 className="text-3xl font-bold mb-8 text-center text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-green-500">
          🛒 Add Market Product
        </h2>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Vendor Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="label">📧 Vendor Email</label>
              <input
                type="email"
                readOnly
                {...register("vendor")}
                className="input input-bordered w-full rounded-xl border-2 border-neutral/20 focus:ring-2 focus:ring-primary transition"
              />
            </div>
            <div>
              <label className="label">🧑‍🌾 Vendor Name</label>
              <input
                type="text"
                readOnly
                {...register("vendorName")}
                className="input input-bordered w-full rounded-xl border-2 border-neutral/20"
              />
            </div>
          </div>

          {/* Market Info */}
          <div>
            <label className="label">🏪 Market Name</label>
            <input
              {...register("marketName", { required: true })}
              placeholder="e.g., Bogura Market"
              className="input input-bordered w-full rounded-xl border-2 border-neutral/20 focus:ring-2 focus:ring-primary transition"
            />
            {errors.marketName && (
              <p className="text-error text-sm">Market name is required</p>
            )}
          </div>

          <div>
            <label className="label">📅 Date</label>
            <DatePicker
              selected={selectedDate}
              onChange={(date) => {
                setSelectedDate(date);
                setValue("date", date);
              }}
              className="input input-bordered w-full rounded-xl border-2 border-neutral/20"
            />
          </div>

          <div>
            <label className="label">📝 Market Description</label>
            <textarea
              {...register("marketDescription", { required: true })}
              placeholder="Where is it located, when established, etc."
              className="textarea textarea-bordered w-full rounded-xl border-2 border-neutral/20"
            />
            {errors.marketDescription && (
              <p className="text-error text-sm">Market description is required</p>
            )}
          </div>

          {/* Item Info */}
          <div>
            <label className="label">🥦 Item Name</label>
            <input
              {...register("itemName", { required: true })}
              placeholder="e.g., Onion"
              className="input input-bordered w-full rounded-xl border-2 border-neutral/20 focus:ring-2 focus:ring-primary transition"
            />
            {errors.itemName && (
              <p className="text-error text-sm">Item name is required</p>
            )}
          </div>

          <div>
            <label className="label">📄 Status</label>
            <input
              {...register("status")}
              readOnly
              className="input input-bordered w-full bg-base-200 rounded-xl"
            />
          </div>

          <div>
            <label className="label">🖼️ Product Image</label>
            <input
              {...register("image")}
              type="text"
              placeholder="Image URL or upload below"
              className="input input-bordered w-full rounded-xl"
            />
          </div>

          {/* Price per unit */}
          <div>
            <label className="label">💵 Price per Unit</label>
            <input
              {...register("pricePerUnit", { required: true })}
              type="text"
              placeholder="e.g., ৳30/kg"
              className="input input-bordered w-full rounded-xl border-2 border-neutral/20"
            />
            {errors.pricePerUnit && (
              <p className="text-error text-sm">Price per unit is required</p>
            )}
          </div>

          {/* Price & Date List */}
          <div>
            <label className="label">💵 Price & Date History</label>
            <div className="space-y-3">
              {fields.map((item, index) => (
                <div key={item.id} className="flex gap-3 items-center">
                  <input
                    type="date"
                    {...register(`prices.${index}.date`)}
                    className="input input-bordered rounded-full px-4 w-1/2"
                  />
                  <input
                    type="number"
                    placeholder="Price"
                    {...register(`prices.${index}.price`, { required: true })}
                    className="input input-bordered rounded-full px-4 w-1/2"
                  />
                  <button
                    type="button"
                    className="btn btn-circle btn-error text-white"
                    onClick={() => remove(index)}
                  >
                    ✖
                  </button>
                </div>
              ))}
              <button
                type="button"
                className="btn btn-outline btn-primary btn-sm mt-2 rounded-xl"
                onClick={() =>
                  append({
                    date: new Date().toISOString().split("T")[0],
                    price: "",
                  })
                }
              >
                ➕ Add Price
              </button>
            </div>
          </div>

          <div>
            <label className="label">📝 Item Description</label>
            <textarea
              {...register("itemDescription")}
              placeholder="Fresh, organic, etc."
              className="textarea textarea-bordered w-full rounded-xl border-2 border-neutral/20"
            />
          </div>

          <div className="text-center">
            <button
              type="submit"
              className="btn bg-gradient-to-r from-green-400 via-blue-500 to-purple-600 text-white hover:scale-105 transition-all duration-200 w-full text-lg rounded-xl shadow-md"
            >
              ✅ Submit Product
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
