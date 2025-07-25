import { CardElement, useElements, useStripe } from "@stripe/react-stripe-js";
import { useQuery } from "@tanstack/react-query";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import UseAxiosSecure from "../Hooks/UseAxiosSecure";
import UseAuth from "../Hooks/UseAuth";

const PaymentForm = () => {
  const stripe = useStripe();
  const elements = useElements();
  const axiosSecure = UseAxiosSecure();
  const { user } = UseAuth();

  const { id } = useParams();
  const [error, setError] = useState("");
  const [clientSecret, setClientSecret] = useState("");
  const [processing, setProcessing] = useState(false);
  const [success, setSuccess] = useState("");

  const { isLoading, data: ProductInfo = {} } = useQuery({
    queryKey: ["product", id],
    queryFn: async () => {
      const res = await axiosSecure.get(`/products/${id}`);
      return res.data;
    },
  });

  useEffect(() => {
    if (ProductInfo?.pricePerUnit) {
      axiosSecure
        .post("/create-payment-intent", { price: ProductInfo.pricePerUnit })
        .then((res) => {
          setClientSecret(res.data.clientSecret);
        })
        .catch((err) => console.error(err));
    }
  }, [ProductInfo, axiosSecure]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setProcessing(true);

    if (!stripe || !elements) {
      setProcessing(false);
      return;
    }

    const card = elements.getElement(CardElement);
    if (!card) {
      setProcessing(false);
      return;
    }

    const { error: methodError } = await stripe.createPaymentMethod({
      type: "card",
      card,
    });

    if (methodError) {
      setError(methodError.message);
      setProcessing(false);
      return;
    }

    const { error: confirmError, paymentIntent } =
      await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: card,
          billing_details: {
            name: user?.displayName || "Customer",
            email: user?.email || "customer@example.com",
          },
        },
      });

    if (confirmError) {
      setError(confirmError.message);
      setProcessing(false);
      return;
    }

    if (paymentIntent.status === "succeeded") {
      setSuccess("✅ Payment successful!");
      console.log("💸 PaymentIntent:", paymentIntent);

      // 📝 অর্ডার MongoDB তে পাঠানো
      const orderData = {
        userEmail: user?.email,
        productId: id,
        itemName: ProductInfo.itemName,
        marketName: ProductInfo.marketName,

        productName: ProductInfo.name,
        price: ProductInfo.pricePerUnit,
        transactionId: paymentIntent.id,
        status: "paid",
        orderTime: new Date().toISOString(),
      };

      try {
        const res = await axiosSecure.post("/orders", orderData);
        if (res.data?.insertedId || res.data?.acknowledged) {
          setSuccess("✅ Payment successful! Order placed successfully.");
          console.log("✅ Order saved in DB:", res.data);
        } else {
          console.warn("⚠️ Payment succeeded but order not saved.");
        }
      } catch (err) {
        console.error("❌ Error saving order to DB:", err);
        setError("Payment succeeded but failed to save order.");
      }
    }

    setProcessing(false);
  };

  if (isLoading) return <p className="text-center mt-10">⏳ Loading...</p>;

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 px-4">
      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-lg">
        <h2 className="text-2xl font-semibold text-center mb-6">
          Payment form
        </h2>
        <p className="text-center text-gray-600 mb-4">
          Product: {ProductInfo.name}
        </p>
        <p className="text-center text-lg font-bold text-blue-700 mb-6">
          Amount: ${ProductInfo.pricePerUnit}
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="border border-gray-300 rounded-md p-4">
            <CardElement
              options={{
                style: {
                  base: {
                    fontSize: "16px",
                    color: "#424770",
                    "::placeholder": { color: "#aab7c4" },
                  },
                  invalid: { color: "#9e2146" },
                },
              }}
            />
          </div>

          <button
            type="submit"
            disabled={!stripe || !clientSecret || processing}
            className="w-full bg-blue-600 text-white font-semibold py-2 rounded-md hover:bg-blue-700 transition"
          >
            {processing ? "Processing..." : "Pay Now"}
          </button>

          {error && <div className="text-red-500 text-sm">{error}</div>}
          {success && <div className="text-green-600 text-sm">{success}</div>}
        </form>
      </div>
    </div>
  );
};

export default PaymentForm;
