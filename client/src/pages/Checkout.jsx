import { useEffect, useState, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Container from "../components/Container";
import PriceFormat from "../components/PriceFormat";
import toast from "react-hot-toast";
import {
  FaCheckCircle,
  FaCreditCard,
  FaMoneyBillWave,
  FaClock,
  FaMapMarkerAlt,
  FaUser,
  FaEnvelope,
  FaPhone,
  FaArrowLeft,
  FaSpinner,
  FaLock,
  FaMobileAlt,
  FaQrcode,
  FaCopy,
} from "react-icons/fa";

const Checkout = () => {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [paymentStep, setPaymentStep] = useState("selection"); // 'selection', 'card', 'processing'
  const [selectedMethod, setSelectedMethod] = useState("upi");
  const [upiSubMode, setUpiSubMode] = useState("qr"); // "qr" or "id"
  const [upiIdInput, setUpiIdInput] = useState("");
  const [checkoutVpaCopied, setCheckoutVpaCopied] = useState(false);
  const [cardForm, setCardForm] = useState({
    cardNumber: "",
    expiry: "",
    cvv: "",
    cardholderName: "",
  });

  const fetchOrderDetails = useCallback(async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await fetch(
        `http://localhost:8000/api/order/user/${orderId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      const data = await response.json();
      if (data.success) {
        setOrder(data.order);
      } else {
        toast.error("Order not found");
        navigate("/orders");
      }
    } catch (error) {
      console.error("Error fetching order:", error);
      toast.error("Failed to load order details");
      navigate("/orders");
    } finally {
      setLoading(false);
    }
  }, [orderId, navigate]);

  useEffect(() => {
    if (orderId) {
      fetchOrderDetails();
    }
  }, [orderId, fetchOrderDetails]);

  const handleConfirmOrder = async () => {
    setProcessingPayment(true);
    try {
      const token = localStorage.getItem("token");

      if (selectedMethod === "upi") {
        if (upiSubMode === "id" && !upiIdInput.trim()) {
          toast.error("Please enter your UPI ID");
          setProcessingPayment(false);
          return;
        }

        const vpaValue = upiSubMode === "id" ? upiIdInput.trim() : "click2buy@upi";

        const res = await fetch("http://localhost:8000/api/payment/verify-upi-qr", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            orderId: order._id,
            referenceId: `UPI_${Date.now()}`,
            vpa: vpaValue,
          }),
        });
        const data = await res.json();
        if (data.success) {
          toast.success("UPI payment successful!");
          navigate(`/payment-success?order_id=${order._id}&payment_intent=upi_direct`);
        } else {
          toast.error(data.message || "UPI payment failed");
        }
      } else if (selectedMethod === "card") {
        if (
          !cardForm.cardNumber ||
          !cardForm.expiry ||
          !cardForm.cvv ||
          !cardForm.cardholderName
        ) {
          toast.error("Please fill in all card details");
          setProcessingPayment(false);
          return;
        }

        const res = await fetch("http://localhost:8000/api/payment/process-mock-payment", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ orderId: order._id }),
        });
        const data = await res.json();
        if (data.success) {
          toast.success("Card payment successful!");
          navigate(`/payment-success?order_id=${order._id}&payment_intent=card_direct`);
        } else {
          toast.error(data.message || "Card payment failed");
        }
      } else if (selectedMethod === "cod") {
        toast.success("Order confirmed with Cash on Delivery!");
        navigate(`/payment-success?order_id=${order._id}&payment_intent=cod`);
      }
    } catch (error) {
      console.error("Payment error:", error);
      toast.error("Error processing payment");
    } finally {
      setProcessingPayment(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "confirmed":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "shipped":
        return "bg-purple-100 text-purple-800 border-purple-200";
      case "delivered":
        return "bg-green-100 text-green-800 border-green-200";
      case "cancelled":
        return "bg-red-100 text-red-800 border-red-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getPaymentStatusColor = (status) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "paid":
        return "bg-green-100 text-green-800 border-green-200";
      case "failed":
        return "bg-red-100 text-red-800 border-red-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-gray-900 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading order details...</p>
        </div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Order Not Found
          </h2>
          <p className="text-gray-600 mb-4">
            The requested order could not be found.
          </p>
          <button
            onClick={() => navigate("/orders")}
            className="bg-gray-900 text-white px-6 py-2 rounded-md hover:bg-gray-800 transition-colors"
          >
            View All Orders
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <Container className="py-8">
          <div className="flex items-center gap-3 mb-4">
            <FaCheckCircle className="w-8 h-8 text-green-600" />
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Order Confirmation
              </h1>
              <p className="text-gray-600">Order ID: #{order._id}</p>
            </div>
          </div>
        </Container>
      </div>

      <Container className="py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Order Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Order Status */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Order Status
              </h2>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center space-x-2">
                  <span className="text-sm font-medium text-gray-700">
                    Order Status:
                  </span>
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(
                      order.status
                    )}`}
                  >
                    {order.status.charAt(0).toUpperCase() +
                      order.status.slice(1)}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-sm font-medium text-gray-700">
                    Payment:
                  </span>
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getPaymentStatusColor(
                      order.paymentStatus
                    )}`}
                  >
                    {order.paymentStatus.charAt(0).toUpperCase() +
                      order.paymentStatus.slice(1)}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <FaClock className="w-4 h-4 text-gray-500" />
                  <span className="text-sm text-gray-600">
                    Placed on {new Date(order.date).toLocaleDateString()}
                  </span>
                </div>
              </div>
            </div>

            {/* Order Items */}
            <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-xl font-semibold text-gray-900">
                  Order Items
                </h2>
              </div>
              <div className="divide-y divide-gray-200">
                {order.items.map((item, index) => {
                  const productName =
                    item.productName ||
                    item.name ||
                    item.productId?.name ||
                    "Product";

                  const productImage =
                    item.productImage ||
                    item.image ||
                    item.productId?.images?.[0] ||
                    item.productId?.image ||
                    "/placeholder.png";

                  const price = Number(
                    item.price !== undefined && item.price !== null
                      ? item.price
                      : item.productId?.price !== undefined && item.productId?.price !== null
                      ? item.productId.price
                      : 0
                  );

                  const quantity = Number(item.quantity || 1);
                  const subtotal = Number(
                    item.subtotal !== undefined && item.subtotal !== null
                      ? item.subtotal
                      : price * quantity
                  );

                  return (
                    <div key={index} className="p-6 flex items-center space-x-4">
                      <div className="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                        {productImage && (
                          <img
                            src={productImage}
                            alt={productName}
                            className="w-full h-full object-cover"
                          />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-lg font-medium text-gray-900 truncate">
                          {productName}
                        </h3>
                        <p className="text-sm text-gray-600">
                          Quantity: {quantity}
                        </p>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-semibold text-gray-900">
                          <PriceFormat amount={price} />
                        </div>
                        <div className="text-sm text-gray-600">
                          Total: <PriceFormat amount={subtotal} />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Delivery Address */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <FaMapMarkerAlt className="w-5 h-5" />
                Delivery Address
              </h2>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <FaUser className="w-4 h-4 text-gray-500" />
                  <span className="text-gray-900">
                    {order.address.firstName} {order.address.lastName}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <FaEnvelope className="w-4 h-4 text-gray-500" />
                  <span className="text-gray-600">{order.address.email}</span>
                </div>
                {order.address.phone && (
                  <div className="flex items-center gap-2">
                    <FaPhone className="w-4 h-4 text-gray-500" />
                    <span className="text-gray-600">{order.address.phone}</span>
                  </div>
                )}
                <div className="flex items-start gap-2">
                  <FaMapMarkerAlt className="w-4 h-4 text-gray-500 mt-0.5" />
                  <div className="text-gray-600">
                    <p>{order.address.street}</p>
                    <p>
                      {order.address.city}, {order.address.state}{" "}
                      {order.address.zipcode}
                    </p>
                    <p>{order.address.country}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Payment Section */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg border border-gray-200 p-6 sticky top-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">
                Payment
              </h2>

              {/* Order Summary */}
              <div className="space-y-3 mb-6 pb-6 border-b border-gray-200">
                <div className="flex justify-between">
                  <span className="text-gray-600">
                    Subtotal ({order.items.length} items)
                  </span>
                  <span className="font-medium">
                    <PriceFormat amount={order.amount} />
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Shipping</span>
                  <span className="font-medium text-green-600">Free</span>
                </div>
                <div className="flex justify-between text-lg font-semibold">
                  <span className="text-gray-900">Total</span>
                  <span className="text-gray-900">
                    <PriceFormat amount={order.amount} />
                  </span>
                </div>
              </div>

              {/* Payment Options */}
              {order.paymentStatus === "pending" && (
                <div className="space-y-4">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">
                    Payment Method
                  </h3>

                  {/* UPI Option */}
                  <div
                    onClick={() => setSelectedMethod("upi")}
                    className={`border-2 rounded-xl p-4 cursor-pointer transition-all ${
                      selectedMethod === "upi"
                        ? "border-blue-600 bg-blue-50/50 shadow-sm"
                        : "border-gray-200 hover:border-gray-300 bg-white"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="paymentMethodRadio"
                        checked={selectedMethod === "upi"}
                        onChange={() => setSelectedMethod("upi")}
                        className="w-4 h-4 text-blue-600 focus:ring-blue-500 cursor-pointer"
                      />
                      <FaMobileAlt className="w-5 h-5 text-purple-600" />
                      <span className="font-semibold text-gray-900">UPI</span>
                    </div>

                    {selectedMethod === "upi" && (
                      <div className="mt-3 pl-7 space-y-3" onClick={(e) => e.stopPropagation()}>
                        <div className="flex gap-2 p-1 bg-gray-100 rounded-lg w-fit">
                          <button
                            type="button"
                            onClick={() => setUpiSubMode("qr")}
                            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
                              upiSubMode === "qr"
                                ? "bg-white text-blue-600 shadow-sm"
                                : "text-gray-600 hover:text-gray-900"
                            }`}
                          >
                            <FaQrcode className="w-3.5 h-3.5" />
                            <span>Scan QR Code</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setUpiSubMode("id")}
                            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
                              upiSubMode === "id"
                                ? "bg-white text-blue-600 shadow-sm"
                                : "text-gray-600 hover:text-gray-900"
                            }`}
                          >
                            <FaMobileAlt className="w-3.5 h-3.5" />
                            <span>Enter UPI ID</span>
                          </button>
                        </div>

                        {upiSubMode === "qr" ? (
                          <div className="bg-white rounded-xl border border-gray-200 p-4 text-center max-w-xs shadow-sm">
                            <p className="text-xs text-gray-600 mb-2 font-medium">
                              Scan with GPay, PhonePe, Paytm, or any UPI App
                            </p>
                            <div className="inline-block p-2 bg-white rounded-lg border border-gray-200 shadow-inner">
                              <img
                                src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(
                                  `upi://pay?pa=click2buy@upi&pn=Click2Buy%20Store&am=${order.amount}&cu=INR&tn=Order%20${order._id}`
                                )}`}
                                alt="UPI QR Code"
                                className="w-40 h-40 object-contain mx-auto"
                              />
                            </div>
                            <div className="mt-3 flex items-center justify-between bg-gray-50 px-3 py-1.5 rounded-md border text-xs">
                              <span className="font-mono text-gray-700">click2buy@upi</span>
                              <button
                                type="button"
                                onClick={() => {
                                  navigator.clipboard?.writeText("click2buy@upi");
                                  setCheckoutVpaCopied(true);
                                  toast.success("UPI ID copied!");
                                  setTimeout(() => setCheckoutVpaCopied(false), 2000);
                                }}
                                className="text-blue-600 hover:text-blue-800 font-semibold flex items-center gap-1"
                              >
                                <FaCopy className="w-3 h-3" />
                                {checkoutVpaCopied ? "Copied" : "Copy"}
                              </button>
                            </div>
                          </div>
                        ) : (
                          <input
                            type="text"
                            value={upiIdInput}
                            onChange={(e) => setUpiIdInput(e.target.value)}
                            placeholder="Enter your UPI ID (e.g. yourname@upi)"
                            className="w-full text-sm px-3.5 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white font-mono"
                          />
                        )}
                      </div>
                    )}
                  </div>

                  {/* Credit / Debit Card Option */}
                  <div
                    onClick={() => setSelectedMethod("card")}
                    className={`border-2 rounded-xl p-4 cursor-pointer transition-all ${
                      selectedMethod === "card"
                        ? "border-blue-600 bg-blue-50/50 shadow-sm"
                        : "border-gray-200 hover:border-gray-300 bg-white"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="paymentMethodRadio"
                        checked={selectedMethod === "card"}
                        onChange={() => setSelectedMethod("card")}
                        className="w-4 h-4 text-blue-600 focus:ring-blue-500 cursor-pointer"
                      />
                      <FaCreditCard className="w-5 h-5 text-blue-600" />
                      <span className="font-semibold text-gray-900">
                        Credit / Debit Card
                      </span>
                    </div>

                    {selectedMethod === "card" && (
                      <div className="mt-3 pl-7 space-y-2.5">
                        <input
                          type="text"
                          value={cardForm.cardNumber}
                          onChange={(e) =>
                            setCardForm({ ...cardForm, cardNumber: e.target.value.slice(0, 19) })
                          }
                          placeholder="Card Number (•••• •••• •••• 4242)"
                          className="w-full text-sm px-3.5 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white font-mono"
                        />
                        <div className="grid grid-cols-2 gap-2">
                          <input
                            type="text"
                            value={cardForm.expiry}
                            onChange={(e) =>
                              setCardForm({ ...cardForm, expiry: e.target.value.slice(0, 5) })
                            }
                            placeholder="MM/YY"
                            className="text-sm px-3.5 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white font-mono"
                          />
                          <input
                            type="password"
                            value={cardForm.cvv}
                            onChange={(e) =>
                              setCardForm({ ...cardForm, cvv: e.target.value.slice(0, 4) })
                            }
                            placeholder="CVV"
                            className="text-sm px-3.5 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white font-mono"
                          />
                        </div>
                        <input
                          type="text"
                          value={cardForm.cardholderName}
                          onChange={(e) =>
                            setCardForm({ ...cardForm, cardholderName: e.target.value })
                          }
                          placeholder="Cardholder Name"
                          className="w-full text-sm px-3.5 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
                        />
                      </div>
                    )}
                  </div>

                  {/* Cash on Delivery Option */}
                  <div
                    onClick={() => setSelectedMethod("cod")}
                    className={`border-2 rounded-xl p-4 cursor-pointer transition-all ${
                      selectedMethod === "cod"
                        ? "border-blue-600 bg-blue-50/50 shadow-sm"
                        : "border-gray-200 hover:border-gray-300 bg-white"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="paymentMethodRadio"
                        checked={selectedMethod === "cod"}
                        onChange={() => setSelectedMethod("cod")}
                        className="w-4 h-4 text-blue-600 focus:ring-blue-500 cursor-pointer"
                      />
                      <FaMoneyBillWave className="w-5 h-5 text-green-600" />
                      <span className="font-semibold text-gray-900">
                        Cash on Delivery
                      </span>
                    </div>
                  </div>

                  {/* Action Buttons: Back + Place Order */}
                  <div className="pt-4 flex items-center gap-3">
                    <button
                      onClick={() => navigate("/cart")}
                      type="button"
                      className="flex items-center justify-center gap-2 px-5 py-3 border border-gray-300 rounded-xl text-gray-700 hover:bg-gray-50 transition-colors font-medium text-sm"
                    >
                      <FaArrowLeft className="w-3.5 h-3.5" />
                      <span>Back</span>
                    </button>

                    <button
                      onClick={handleConfirmOrder}
                      disabled={processingPayment}
                      type="button"
                      className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-6 rounded-xl transition-all shadow-md flex items-center justify-center gap-2 disabled:opacity-75 cursor-pointer text-base"
                    >
                      {processingPayment ? (
                        <>
                          <FaSpinner className="w-5 h-5 animate-spin" />
                          <span>Processing...</span>
                        </>
                      ) : (
                        <span>Place Order</span>
                      )}
                    </button>
                  </div>
                </div>
              )}

              {order.paymentStatus === "paid" && (
                <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                  <div className="flex items-center gap-3">
                    <FaCheckCircle className="w-6 h-6 text-green-600" />
                    <div>
                      <h4 className="font-semibold text-green-800">
                        Payment Completed
                      </h4>
                      <p className="text-sm text-green-700">
                        Your payment has been processed successfully
                      </p>
                    </div>
                  </div>
                </div>
              )}

              <div className="mt-6 pt-6 border-t border-gray-200">
                <button
                  onClick={() => navigate("/orders")}
                  className="w-full bg-gray-100 text-gray-900 py-3 px-4 rounded-lg hover:bg-gray-200 transition-colors font-medium"
                >
                  View All Orders
                </button>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default Checkout;
