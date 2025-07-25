import React, { useEffect, useState } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { useParams } from 'react-router';
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { toast } from 'react-toastify';
import UseAxiosSecure from '../Hooks/UseAxiosSecure';
import UseAuth from '../Hooks/UseAuth';

const Update = () => {
  const { id } = useParams(); // URL থেকে product ID
  const axiosSecure = UseAxiosSecure();
  const [loading, setLoading] = useState(true);
  const { user } = UseAuth();

  const {
    register,
    handleSubmit,
    control,
    setValue,
    reset,
    watch,
    formState: { errors }
  } = useForm({
    defaultValues: {
      prices: [] // Prices field এর জন্য ডিফল্ট ভ্যালু
    }
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "prices"
  });

  // প্রোডাক্ট লোড করা এবং ফর্ম রিসেট করা
  useEffect(() => {
    if (id) {
      axiosSecure.get(`/products/${id}`)
        .then(res => {
          const product = res.data;

          // যদি product.date থাকে, তাহলে সেটা Date অবজেক্টে কনভার্ট করা
          if (product.date) {
            product.date = new Date(product.date);
          }

          // যদি prices এর date স্ট্রিং হয়, তাহলে প্রতিটা date কে Date অবজেক্টে রূপান্তর করতে পারেন
          if (product.prices && Array.isArray(product.prices)) {
            product.prices = product.prices.map(price => ({
              ...price,
              // prices এর date ফরম্যাট যদি string হয়, সেটা Date object এ রূপান্তর
              date: price.date ? price.date : new Date()
            }));
          } else {
            product.prices = [];
          }

          reset(product);
          setLoading(false);
        })
        .catch(err => {
          console.error(err);
          toast.error("Failed to load product");
          setLoading(false);
        });
    }
  }, [id, reset, axiosSecure]);

  const onSubmit = (data) => {
    // Date কে ISO string এ কনভার্ট করে API তে পাঠানো
    const updatedData = {
      ...data,
      date: data.date instanceof Date ? data.date.toISOString() : data.date,
      prices: data.prices.map(price => ({
        ...price,
        // ensure price.date is string in ISO date format (YYYY-MM-DD)
        date: price.date instanceof Date ? price.date.toISOString().split("T")[0] : price.date
      }))
    };

    axiosSecure.put(`/products/${id}`, updatedData)
      .then(res => {
        toast.success("✅ Product updated successfully!");
      })
      .catch(error => {
        console.error("Update error:", error.response ? error.response.data : error.message);
        toast.error("❌ Failed to update");
      });
  };

  if (loading) return <div className="text-center mt-10">Loading...</div>;

  // DatePicker এর জন্য ফর্ম থেকে date ওয়াচ করা
  const dateValue = watch("date") || new Date();

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white shadow-xl rounded-2xl mt-10">
      <h2 className="text-3xl font-bold mb-6 text-center text-purple-600">
        📝 Update Product
      </h2>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="label">📧 Vendor Email</label>
            <input
              {...register("vendor")}
              readOnly
              className="input input-bordered w-full"
              defaultValue={user?.email}
            />
          </div>
          <div>
            <label className="label">🧑 Vendor Name</label>
            <input
              type="text"
              {...register("vendorName")}
              readOnly
              className="input input-bordered w-full"
              defaultValue={user?.displayName}
            />
          </div>
        </div>

        <div>
          <label className="label">🏪 Market Name</label>
          <input
            {...register("marketName", { required: true })}
            className="input input-bordered w-full"
          />
          {errors.marketName && <p className="text-red-500">Required</p>}
        </div>

        <div>
          <label className="label">📅 Date</label>
          <DatePicker
            selected={dateValue}
            onChange={(date) => setValue("date", date)}
            className="input input-bordered w-full"
            dateFormat="yyyy-MM-dd"
          />
        </div>

        <div>
          <label className="label">📝 Market Description</label>
          <textarea
            {...register("marketDescription", { required: true })}
            className="textarea textarea-bordered w-full"
          />
          {errors.marketDescription && <p className="text-red-500">Required</p>}
        </div>

        <div>
          <label className="label">🥦 Item Name</label>
          <input
            {...register("itemName", { required: true })}
            className="input input-bordered w-full"
          />
          {errors.itemName && <p className="text-red-500">Required</p>}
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
            className="input input-bordered w-full"
          />
        </div>

        <div>
          <label className="label">💵 Price per Unit</label>
          <input
            {...register("pricePerUnit", { required: true })}
            className="input input-bordered w-full"
          />
          {errors.pricePerUnit && <p className="text-red-500">Required</p>}
        </div>

        <div>
          <label className="label">💵 Price & Date History</label>
          <div className="space-y-3">
            {fields.map((item, index) => (
              <div key={item.id} className="flex gap-3 items-center">
                <input
                  type="date"
                  {...register(`prices.${index}.date`)}
                  className="input input-bordered w-1/2"
                  // react-hook-form ফিল্ডে ডিফল্ট ভ্যালু থাকলে সেটা স্বয়ংক্রিয় দেখাবে
                />
                <input
                  type="number"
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
              onClick={() => {
                // নতুন প্রাইস এজ করার সময় আজকের তারিখ (YYYY-MM-DD ফরম্যাটে)
                const todayDate = new Date().toISOString().split("T")[0];
                append({ date: todayDate, price: "" });
              }}
            >
              ➕ Add Price
            </button>
          </div>
        </div>

        <div>
          <label className="label">📝 Item Description</label>
          <textarea
            {...register("itemDescription")}
            className="textarea textarea-bordered w-full"
          />
        </div>

        <div className="text-center">
          <button
            type="submit"
            className="btn bg-gradient-to-r from-blue-500 to-green-500 text-white w-full text-lg"
          >
            🔁 Update Product
          </button>
        </div>
      </form>
    </div>
  );
};

export default Update;
