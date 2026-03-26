import React, { useEffect, useState } from "react";
import { FaClock, FaMapMarkerAlt } from "react-icons/fa";
import { useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router";
import DropIn from "braintree-web-drop-in-react";
import axios from "axios";
import "../styles/Booking.css";
import { showAlert } from "../../utils/customAlert";

const Booking = () => {
  const { currentUser } = useSelector((state) => state.user);
  const params = useParams();
  const navigate = useNavigate();
  const [packageData, setPackageData] = useState({
    packageName: "",
    packageDescription: "",
    packageDestination: "",
    packageDays: 1,
    packageNights: 1,
    packageAccommodation: "",
    packageTransportation: "",
    packageMeals: "",
    packageActivities: "",
    packagePrice: 500,
    packageDiscountPrice: 0,
    packageOffer: false,
    packageRating: 0,
    packageTotalRatings: 0,
    packageImages: [],
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [bookingData, setBookingData] = useState({
    totalPrice: 0,
    packageDetails: null,
    buyer: null,
    persons: 1,
    date: null,
  });
  const [clientToken, setClientToken] = useState("");
  const [instance, setInstance] = useState("");
  const [currentDate, setCurrentDate] = useState("");

  const getPackageData = async () => {
    try {
      setLoading(true);
      const res = await fetch(
        `/api/package/get-package-data/${params?.packageId}`
      );
      const data = await res.json();
      if (data?.success) {
        setPackageData({
          packageName: data?.packageData?.packageName,
          packageDescription: data?.packageData?.packageDescription,
          packageDestination: data?.packageData?.packageDestination,
          packageDays: data?.packageData?.packageDays,
          packageNights: data?.packageData?.packageNights,
          packageAccommodation: data?.packageData?.packageAccommodation,
          packageTransportation: data?.packageData?.packageTransportation,
          packageMeals: data?.packageData?.packageMeals,
          packageActivities: data?.packageData?.packageActivities,
          packagePrice: data?.packageData?.packagePrice,
          packageDiscountPrice: data?.packageData?.packageDiscountPrice,
          packageOffer: data?.packageData?.packageOffer,
          packageRating: data?.packageData?.packageRating,
          packageTotalRatings: data?.packageData?.packageTotalRatings,
          packageImages: data?.packageData?.packageImages,
        });
        setLoading(false);
      } else {
        setError(data?.message || "Something went wrong!");
        setLoading(false);
      }
    } catch (error) {
      console.log(error);
    }
  };

  //get paymentgateway token
  const getToken = async () => {
    try {
      const { data } = await axios.get(`/api/package/braintree/token`);
      if (data?.clientToken) {
        setClientToken(data?.clientToken);
      } else {
        setClientToken("DIRECT_BOOKING");
      }
    } catch (error) {
      console.log(error);
      setClientToken("DIRECT_BOOKING");
    }
  };
  useEffect(() => {
    getToken();
  }, [currentUser]);

  //handle payment & book package
  const handleBookPackage = async () => {
    if (
      bookingData.packageDetails === "" ||
      bookingData.totalPrice <= 0 ||
      bookingData.persons <= 0 ||
      bookingData.date === ""
    ) {
      showAlert("All fields are required!", "warning");
      return;
    }
    try {
      setLoading(true);
      let paymentNonce = null;
      
      console.log("Sending booking data:", { ...bookingData, paymentNonce });
      
      if (clientToken !== "DIRECT_BOOKING" && instance) {
        const result = await instance.requestPaymentMethod();
        paymentNonce = result.nonce;
      }
      
      const res = await fetch(`/api/booking/book-package/${params?.packageId}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ ...bookingData, paymentNonce }),
      });
      const data = await res.json();
      if (data?.success) {
        setLoading(false);
        showAlert(data?.message || "Package booked successfully!", "success");
        navigate(`/profile/${currentUser?.user_role === 1 ? "admin" : "user"}`);
      } else {
        setLoading(false);
        showAlert(data?.message || "Booking failed", "error");
      }
    } catch (error) {
      console.log(error);
      setLoading(false);
      showAlert("Booking failed. Please try again.", "error");
    }
  };

  useEffect(() => {
    if (params?.packageId) {
      getPackageData();
    }
    let date = new Date().toISOString().substring(0, 10);
    let d = date.substring(0, 8) + (parseInt(date.substring(8)) + 1);
    setCurrentDate(d);
  }, [params?.packageId]);

  useEffect(() => {
    if (packageData && params?.packageId) {
      setBookingData({
        ...bookingData,
        packageDetails: params?.packageId,
        buyer: currentUser?._id || "000000000000000000000000",
        totalPrice: packageData?.packageDiscountPrice
          ? packageData?.packageDiscountPrice * bookingData?.persons
          : packageData?.packagePrice * bookingData?.persons,
      });
    }
  }, [packageData, params]);

  return (
    <div className="booking-container">
      <div className="booking-card">
        <h1 className="booking-title">Book Package</h1>
        {/* user info */}
        <div className="w-full flex flex-wrap justify-center gap-6">
          <div className="user-info-section">
            <div className="user-info-card">
              <div className="form-group">
                <label htmlFor="username" className="form-label">
                  Username:
                </label>
                <input
                  type="text"
                  id="username"
                  className="form-input"
                  value={currentUser.username}
                  disabled
                />
              </div>
              <div className="form-group">
                <label htmlFor="email" className="form-label">
                  Email:
                </label>
                <input
                  type="email"
                  id="email"
                  className="form-input"
                  value={currentUser.email}
                  disabled
                />
              </div>
              <div className="form-group">
                <label htmlFor="address" className="form-label">
                  Address:
                </label>
                <textarea
                  maxLength={200}
                  type="text"
                  id="address"
                  className="form-input resize-none"
                  value={currentUser.address}
                  disabled
                />
              </div>
              <div className="form-group">
                <label htmlFor="phone" className="form-label">
                  Phone:
                </label>
                <input
                  type="text"
                  id="phone"
                  className="form-input"
                  value={currentUser.phone}
                  disabled
                />
              </div>
            </div>
          </div>
          {/* package info */}
          <div className="package-info-section">
            <div className="package-info-card">
              <div className="flex flex-wrap gap-4 mb-4">
                <img
                  className="package-image"
                  src={packageData.packageImages[0]}
                  alt="Package image"
                />
                <div>
                  <p className="package-name">
                    {packageData.packageName}
                  </p>
                  <p className="package-location">
                    <FaMapMarkerAlt /> {packageData.packageDestination}
                  </p>
                  {/* days & nights */}
                  {(+packageData.packageDays > 0 ||
                    +packageData.packageNights > 0) && (
                    <p className="package-duration">
                      <FaClock />
                      {+packageData.packageDays > 0 &&
                        (+packageData.packageDays > 1
                          ? packageData.packageDays + " Days"
                          : packageData.packageDays + " Day")}
                      {+packageData.packageDays > 0 &&
                        +packageData.packageNights > 0 &&
                        " - "}
                      {+packageData.packageNights > 0 &&
                        (+packageData.packageNights > 1
                          ? packageData.packageNights + " Nights"
                          : packageData.packageNights + " Night")}
                    </p>
                  )}
                </div>
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="date">
                  Select Date:
                </label>
                <input
                  type="date"
                  min={currentDate !== "" ? currentDate : ""}
                  id="date"
                  className="date-input"
                  onChange={(e) => {
                    setBookingData({ ...bookingData, date: e.target.value });
                  }}
                />
              </div>
              {/* price */}
              <div className="price-display">
                Price:
                {packageData.packageOffer ? (
                  <>
                    <span className="original-price">
                      ${packageData.packagePrice}
                    </span>{" "}
                    <span className="discount-price">
                      ${packageData.packageDiscountPrice}
                    </span>
                    <span className="discount-badge">
                      {Math.floor(
                        ((+packageData.packagePrice -
                          +packageData.packageDiscountPrice) /
                          +packageData.packagePrice) *
                          100
                      )}
                      % Off
                    </span>
                  </>
                ) : (
                  <span className="discount-price">
                    ${packageData.packagePrice}
                  </span>
                )}
              </div>
              {/* person counter */}
              <div className="person-counter">
                <button
                  className="counter-btn"
                  onClick={() => {
                    if (bookingData.persons > 1) {
                      setBookingData({
                        ...bookingData,
                        persons: (bookingData.persons -= 1),
                        totalPrice: packageData.packageDiscountPrice
                          ? packageData.packageDiscountPrice *
                            bookingData.persons
                          : packageData.packagePrice * bookingData.persons,
                      });
                    }
                  }}
                >
                  -
                </button>
                <input
                  value={bookingData.persons}
                  disabled
                  type="text"
                  className="counter-input"
                />
                <button
                  className="counter-btn"
                  onClick={() => {
                    if (bookingData.persons < 10) {
                      setBookingData({
                        ...bookingData,
                        persons: (bookingData.persons += 1),
                        totalPrice: packageData.packageDiscountPrice
                          ? packageData.packageDiscountPrice *
                            bookingData.persons
                          : packageData.packagePrice * bookingData.persons,
                      });
                    }
                  }}
                >
                  +
                </button>
              </div>
              <div className="total-price">
                Total Price:
                <span className="discount-price">
                  {" "}$
                  {packageData.packageDiscountPrice
                    ? packageData.packageDiscountPrice * bookingData.persons
                    : packageData.packagePrice * bookingData.persons}
                </span>
              </div>
              <div className="payment-section">
                <p className="payment-title">
                  Payment:
                  {!clientToken && " Loading..."}
                </p>
                {clientToken === "DIRECT_BOOKING" && (
                  <p className="payment-warning">
                    Payment gateway not configured. Payment at destination.
                  </p>
                )}
                {clientToken && clientToken !== "DIRECT_BOOKING" ? (
                  <>
                    {instance && (
                      <p className="payment-warning">
                        Don't use your original card details! (This is not the production build)
                      </p>
                    )}
                    <DropIn
                      options={{
                        authorization: clientToken,
                        paypal: {
                          flow: "vault",
                        },
                      }}
                      onInstance={(instance) => setInstance(instance)}
                    />
                    <button
                      className="book-btn"
                      onClick={handleBookPackage}
                      disabled={loading || !currentUser?.address || !bookingData.date || !instance}
                    >
                      {loading && <span className="loading-spinner"></span>}
                      {loading ? "Processing..." : "Book Now"}
                    </button>
                  </>
                ) : (
                  <button
                    className="book-btn"
                    onClick={handleBookPackage}
                    disabled={loading || !currentUser?.address || !bookingData.date}
                  >
                    {loading && <span className="loading-spinner"></span>}
                    {loading ? "Processing..." : "Book Now"}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Booking;
