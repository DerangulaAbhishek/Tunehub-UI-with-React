import React, { useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Pay = () => {
  const amount = 100;
  const navigate = useNavigate();

  // Fetch correct id
  const userId = Number(localStorage.getItem("id"));

  console.log("User ID from localStorage:", userId);

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    document.body.appendChild(script);
  }, []);

  const handlePayment = async () => {
    try {
      const orderResponse = await axios.post(
        "http://localhost:8080/api/payment/createOrder",
        { amount, currency: "INR" }
      );

      const { orderId, amount: orderAmount, currency, key } =
        orderResponse.data;

      const options = {
        key,
        amount: orderAmount,
        currency,
        name: "TuneHub Premium",
        description: "Premium subscription",
        order_id: orderId,

        handler: async function (response) {
          try {
            const verifyResponse = await axios.post(
              "http://localhost:8080/api/payment/verify",
              {
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
              }
            );

            if (verifyResponse.data.status === "success") {
              console.log("Sending userId to backend:", userId);

              // Update premium in DB
              await axios.post(
                "http://localhost:8080/api/payment/updatePremium",
                { userId: userId }
              );

              // ⭐ Update role locally
              localStorage.setItem("role", "customer-premium");

              alert("🎉 Premium activated successfully!");

              // ⭐ Redirect to premium page
              navigate("/customerHome");

            } else {
              alert("❌ Payment verification failed.");
            }
          } catch (error) {
            console.error("Verification error:", error);
            alert("Verification failed!");
          }
        },

        theme: { color: "#1DB954" },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();

    } catch (error) {
      console.error("Payment error:", error);
      alert("Payment failed. Try again.");
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Upgrade to TuneHub Premium</h1>
      <p style={styles.subtitle}>Enjoy ad-free music and exclusive features.</p>
      <button onClick={handlePayment} style={styles.button}>
        Pay ₹500
      </button>
    </div>
  );
};

const styles = {
  container: {
    fontFamily: "Poppins, sans-serif",
    backgroundColor: "#121212",
    color: "white",
    textAlign: "center",
    padding: "4rem",
    height: "100vh",
  },
  title: { color: "#1DB954", fontSize: "28px", marginBottom: "10px" },
  subtitle: { fontSize: "18px", color: "#ddd", marginBottom: "20px" },
  button: {
    padding: "0.8rem 2rem",
    fontSize: "18px",
    fontWeight: "600",
    background: "linear-gradient(45deg, #007bff, #00d4ff)",
    border: "none",
    borderRadius: "8px",
    color: "white",
    cursor: "pointer",
  },
};

export default Pay;
