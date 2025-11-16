import React, { useEffect } from "react";
import axios from "axios";

const Pay = () => {
  const amount = 100; // ₹1 = 100 paise

  // ✅ Use correct localStorage key "id" (NOT "userId")
  const userId = Number(localStorage.getItem("id")); 

  console.log("User ID from localStorage:", userId); // Debug

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onload = () => console.log("Razorpay script loaded successfully");
    script.onerror = () => console.error("Razorpay script failed to load");
    document.body.appendChild(script);
  }, []);

  const handlePayment = async () => {
    try {
      // 1️⃣ Create order
      const orderResponse = await axios.post(
        "http://localhost:8080/api/payment/createOrder",
        { amount, currency: "INR" }
      );

      if (orderResponse.data.error) {
        alert("Order creation failed");
        return;
      }

      const { orderId, amount: orderAmount, currency, key } =
        orderResponse.data;

      // 2️⃣ Razorpay options
      const options = {
        key,
        amount: orderAmount,
        currency,
        name: "TuneHub Premium",
        description: "Premium subscription",
        order_id: orderId,

        handler: async function (response) {
          try {
            // 3️⃣ Verify payment signature
            const verifyResponse = await axios.post(
              "http://localhost:8080/api/payment/verify",
              {
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
              }
            );

            if (verifyResponse.data.status === "success") {
              console.log("Sending userId to backend:", userId); // Debug

              // 4️⃣ Update premium in DB
              await axios.post(
                "http://localhost:8080/api/payment/updatePremium",
                { userId: 652 }
              );

              alert("🎉 Premium activated successfully!");
              window.location.reload();
            } else {
              alert("❌ Payment verification failed.");
            }
          } catch (error) {
            console.error("Payment verification error:", error);
            alert("Verification failed!");
          }
        },

        theme: { color: "#1DB954" },
      };

      if (!window.Razorpay) {
        alert("Razorpay not loaded. Refresh page!");
        return;
      }

      const rzp = new window.Razorpay(options);
      rzp.open();

      rzp.on("payment.failed", () => {
        alert("❌ Payment failed!");
      });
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
        Pay ₹1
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
