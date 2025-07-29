import { CardElement, useElements, useStripe } from "@stripe/react-stripe-js";
import { useQuery } from "@tanstack/react-query";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import UseAxiosSecure from "../Hooks/UseAxiosSecure";
import UseAuth from "../Hooks/UseAuth";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const PaymentForm = () => {
  const stripe = useStripe();
  const elements = useElements();
  const axiosSecure = UseAxiosSecure();
  const { user } = UseAuth();

  const { id } = useParams();
  const [error, setError] = useState("");
  const [clientSecret, setClientSecret] = useState("");
  const [processing, setProcessing] = useState(false);
  const [paymentCompleted, setPaymentCompleted] = useState(false);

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
        .catch((err) => {
          console.error(err);
          toast.error("Failed to initialize payment");
        });
    }
  }, [ProductInfo, axiosSecure]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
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

    // Create payment method
    const { error: methodError } = await stripe.createPaymentMethod({
      type: "card",
      card,
    });

    if (methodError) {
      setError(methodError.message);
      setProcessing(false);
      toast.error(methodError.message);
      return;
    }

    // Confirm payment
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
      toast.error(confirmError.message);
      return;
    }

    if (paymentIntent.status === "succeeded") {
      setPaymentCompleted(true);
      toast.success("✅ Payment successful!");

      // Save order to database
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
          toast.success("✅ Order placed successfully!");
        }
      } catch (err) {
        console.error("Error saving order:", err);
        toast.error("Payment succeeded but failed to save order details");
      }
    }

    setProcessing(false);
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
        <span className="ml-3 text-gray-600">Loading payment details...</span>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 px-4">
      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-lg">
        <h2 className="text-2xl font-semibold text-center mb-6">Payment Form</h2>
        
        <div className="text-center mb-6">
          <p className="text-gray-600 mb-2">Product: {ProductInfo.name}</p>
          <p className="text-lg font-bold text-blue-700">
            Amount: ${ProductInfo.pricePerUnit}
          </p>
        </div>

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
            disabled={!stripe || !clientSecret || processing || paymentCompleted}
            className={`w-full py-3 rounded-md font-semibold text-white transition ${
              paymentCompleted
                ? "bg-green-600 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700"
            } ${
              (!stripe || !clientSecret || processing) && "opacity-50 cursor-not-allowed"
            }`}
          >
            {processing
              ? "Processing..."
              : paymentCompleted
              ? "Payment Successful"
              : "Pay Now"}
          </button>

          {error && (
            <div className="text-red-500 text-center text-sm mt-2">{error}</div>
          )}
        </form>
      </div>
    </div>
  );
};

export default PaymentForm;