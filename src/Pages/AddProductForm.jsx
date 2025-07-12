import React, { useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

export default function AddProductForm() {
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

  const onSubmit = (data) => {
    console.log("Submitted data:", data);
  };

  return (
    <div className="max-w-3xl mx-auto mt-10 p-6 bg-base-100 shadow-xl rounded-2xl">
      <h2 className="text-2xl font-bold mb-6 text-center">🛒 Add Market Product</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Vendor Info - read only */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="label">📧 Vendor Email</label>
            <input type="email" readOnly value="vendor@example.com" {...register('vendor')} className="input input-bordered w-full" />
          </div>
          <div>
            <label className="label">🧑‍🌾 Vendor Name</label>
            <input type="text" readOnly value="Mr. Farmer" className="input input-bordered w-full" />
          </div>
        </div>

        {/* Market Info */}
        <div>
          <label className="label">🏪 Market Name</label>
          <input
            {...register("marketName", { required: true })}
            className="input input-bordered w-full"
            placeholder="e.g., Bogura Market"
          />
          {errors.marketName && <span className="text-error text-sm">Market name is required</span>}
        </div>

        <div>
          <label className="label">📅 Date</label>
          <DatePicker
            selected={selectedDate}
            onChange={(date) => {
              setSelectedDate(date);
              setValue("date", date);
            }}
            className="input input-bordered w-full"
          />
        </div>

        <div>
          <label className="label">📝 Market Description</label>
          <textarea
            {...register("marketDescription", { required: true })}
            className="textarea textarea-bordered w-full"
            placeholder="Where is it located, when established, etc."
          />
          {errors.marketDescription && (
            <span className="text-error text-sm">Market description is required</span>
          )}
        </div>

        {/* Item Info */}
        <div>
          <label className="label">🥦 Item Name</label>
          <input
            {...register("itemName", { required: true })}
            className="input input-bordered w-full"
            placeholder="e.g., Onion"
          />
          {errors.itemName && <span className="text-error text-sm">Item name is required</span>}
        </div>

        <div>
          <label className="label">📄 Status</label>
          <input
            {...register("status")}
            readOnly
            className="input input-bordered w-full bg-base-200"
          />
        </div>

        <div>
          <label className="label">🖼️ Product Image</label>
          <input
            {...register("image")}
            type="text"
            placeholder="Image URL or upload below"
            className="input input-bordered w-full"
          />
        </div>

        <div>
          <input
            type="file"
            className="file-input file-input-bordered w-full"
            onChange={(e) =>
              setValue("image", URL.createObjectURL(e.target.files[0]))
            }
          />
        </div>

        <div>
          <label className="label">💵 Price per Unit</label>
          <input
            {...register("pricePerUnit", { required: true })}
            type="text"
            placeholder="e.g., ৳30/kg"
            className="input input-bordered w-full"
          />
        </div>

        {/* Price & Date List */}
        <div>
          <label className="label">💵 Price & Date History</label>
          <div className="space-y-3">
            {fields.map((item, index) => (
              <div key={item.id} className="flex gap-2">
                <input
                  type="date"
                  {...register(`prices.${index}.date`)}
                  className="input input-bordered w-1/2"
                />
                <input
                  type="number"
                  placeholder="Price"
                  {...register(`prices.${index}.price`, { required: true })}
                  className="input input-bordered w-1/2"
                />
                <button
                  type="button"
                  className="btn btn-error btn-sm"
                  onClick={() => remove(index)}
                >
                  ✖
                </button>
              </div>
            ))}
            <button
              type="button"
              className="btn btn-outline btn-primary btn-sm mt-2"
              onClick={() =>
                append({ date: new Date().toISOString().split("T")[0], price: "" })
              }
            >
              ➕ Add Price
            </button>
          </div>
        </div>

        {/* Item Notes */}
        <div>
          <label className="label">📝 Item Description</label>
          <textarea
            {...register("itemDescription")}
            placeholder="Fresh, organic, etc."
            className="textarea textarea-bordered w-full"
          />
        </div>

        <div className="text-center">
          <button type="submit" className="btn btn-success w-full text-lg">
            ✅ Submit Product
          </button>
        </div>
      </form>
    </div>
  );
}
