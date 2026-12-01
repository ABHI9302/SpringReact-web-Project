import React from "react";
import { Link } from "react-router-dom";
import { IoCloseOutline } from "react-icons/io5";
import { useAuth } from "../../context/AuthContext";
import { createOrder } from "../../api/api";

const Popup = ({ orderPopup, handleOrderPopup, selectedProduct }) => {
  const { user } = useAuth();
  const [address, setAddress] = React.useState("");
  const [status, setStatus] = React.useState({ type: "", message: "" });
  const [sending, setSending] = React.useState(false);

  // clear old messages every time the popup is opened
  React.useEffect(() => {
    if (orderPopup) setStatus({ type: "", message: "" });
  }, [orderPopup]);

  const onSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setStatus({ type: "", message: "" });
    try {
      const order = await createOrder({
        name: user.name,
        email: user.email,
        address,
        productId: selectedProduct ? selectedProduct.id : null,
      });
      const id = order?.id ?? order?.order?.id;
      setStatus({
        type: "ok",
        message: id ? `Order placed! Your order id is ${id}` : "Order placed!",
      });
      setAddress("");
    } catch (err) {
      setStatus({ type: "error", message: err.message });
    } finally {
      setSending(false);
    }
  };

  if (!orderPopup) return null;

  return (
    <div className="h-screen w-screen fixed top-0 left-0 bg-black/50 z-50 backdrop-blur-sm">
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-6 shadow-md bg-white dark:bg-gray-900 rounded-xl duration-200 w-[300px] sm:w-[400px]">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-semibold">Order Now</h1>
          <button onClick={handleOrderPopup} aria-label="Close" className="cursor-pointer">
            <IoCloseOutline className="text-2xl" />
          </button>
        </div>

        {!user ? (
          // Not logged in -> ask to login first
          <div className="mt-4 text-center">
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Please login or create an account to place an order.
            </p>
            <div className="flex justify-center gap-3">
              <Link to="/login" onClick={handleOrderPopup} className="bg-primary text-white px-6 py-2 rounded-full">
                Login
              </Link>
              <Link to="/register" onClick={handleOrderPopup} className="border border-primary text-primary px-6 py-2 rounded-full">
                Sign up
              </Link>
            </div>
          </div>
        ) : (
          <>
            {selectedProduct && (
              <p className="text-sm text-gray-500 mt-1">
                {selectedProduct.title} - ${selectedProduct.price}
              </p>
            )}
            <p className="text-sm mt-3">
              Ordering as <b>{user.name}</b> ({user.email})
            </p>

            <form onSubmit={onSubmit} className="mt-3">
              <input
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                type="text"
                placeholder="Delivery address"
                className="form-input"
                required
              />

              {status.message && (
                <p className={`text-sm mb-3 ${status.type === "ok" ? "text-green-600" : "text-red-500"}`}>
                  {status.message}
                </p>
              )}

              <div className="flex justify-center">
                <button
                  type="submit"
                  disabled={sending}
                  className="bg-primary text-white py-2 px-8 rounded-full cursor-pointer hover:scale-105 duration-300 disabled:opacity-60"
                >
                  {sending ? "Placing..." : "Place Order"}
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default Popup;
