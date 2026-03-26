import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import SwiperCore from "swiper";
import { Navigation } from "swiper/modules";
import "swiper/css/bundle";
import {
  FaArrowDown,
  FaArrowLeft,
  FaArrowRight,
  FaArrowUp,
  FaClock,
  FaMapMarkerAlt,
  FaShare,
} from "react-icons/fa";
import Rating from "@mui/material/Rating";
import { useSelector } from "react-redux";
import RatingCard from "./RatingCard";
import { showAlert } from "../utils/customAlert";
import "./styles/Package.css";

const Package = () => {
  SwiperCore.use([Navigation]);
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
  const [copied, setCopied] = useState(false);
  const [ratingsData, setRatingsData] = useState({
    rating: 0,
    review: "",
    packageId: params?.id,
    userRef: currentUser?._id,
    username: currentUser?.username,
    userProfileImg: currentUser?.avatar,
  });
  const [packageRatings, setPackageRatings] = useState([]);
  const [ratingGiven, setRatingGiven] = useState(false);

  const getPackageData = async () => {
    try {
      setLoading(true);
      const res = await fetch(`/api/package/get-package-data/${params?.id}`);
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

  const giveRating = async () => {
    checkRatingGiven();
    if (ratingGiven) {
      showAlert("You already submitted your rating!", "warning");
      return;
    }
    if (ratingsData.rating === 0 && ratingsData.review === "") {
      showAlert("At least 1 field is required!", "warning");
      return;
    }
    if (
      ratingsData.rating === 0 &&
      ratingsData.review === "" &&
      !ratingsData.userRef
    ) {
      showAlert("All fields are required!", "warning");
      return;
    }
    try {
      setLoading(true);
      
      const payload = {
        ...ratingsData,
        userRef: currentUser?._id,
        username: currentUser?.username,
        userProfileImg: currentUser?.avatar || "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png",
      };
      
      const res = await fetch("/api/rating/give-rating", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (data?.success) {
        setLoading(false);
        showAlert(data?.message || "Rating submitted successfully!", "success");
        getPackageData();
        getRatings();
        checkRatingGiven();
      } else {
        setLoading(false);
        showAlert(data?.message || "Something went wrong!", "error");
      }
    } catch (error) {
      console.log(error);
      showAlert("Failed to submit rating", "error");
    }
  };

  const getRatings = async () => {
    try {
      const res = await fetch(`/api/rating/get-ratings/${params.id}/4`);
      const data = await res.json();
      if (data) {
        setPackageRatings(data);
      } else {
        setPackageRatings("No ratings yet!");
      }
    } catch (error) {
      console.log(error);
    }
  };

  const checkRatingGiven = async () => {
    try {
      const res = await fetch(
        `/api/rating/rating-given/${currentUser?._id}/${params?.id}`
      );
      const data = await res.json();
      setRatingGiven(data?.given);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (params.id) {
      getPackageData();
      getRatings();
    }
    if (currentUser) {
      checkRatingGiven();
    }
  }, [params.id, currentUser]);

  return (
    <div className="package-page-container page-content">
      {loading && (
        <p className="text-center font-semibold" id="loading">
          Loading...
        </p>
      )}
      {error && (
        <div className="flex flex-col w-full items-center gap-2">
          <p className="text-center text-red-700">Something went wrong!</p>
          <Link
            className="bg-slate-600 text-white p-3 py-2 rounded-lg w-min"
            to="/"
          >
            Back
          </Link>
        </div>
      )}
      {packageData && !loading && !error && (
        <>
          <div className="package-hero-section">
            <Swiper navigation>
              {packageData?.packageImages.map((imageUrl, i) => (
                <SwiperSlide key={i}>
                  <div
                    className="h-[500px]"
                    style={{
                      background: `url(${imageUrl}) center no-repeat`,
                      backgroundSize: "cover",
                    }}
                  ></div>
                </SwiperSlide>
              ))}
            </Swiper>
            <div className="package-nav-buttons">
              <button className="package-nav-btn" onClick={() => navigate("/")}>
                <FaArrowLeft className="text-slate-600" />
              </button>
              <button
                className="package-nav-btn"
                onClick={() => {
                  navigator.clipboard.writeText(window.location.href);
                  setCopied(true);
                  setTimeout(() => setCopied(false), 2000);
                }}
              >
                <FaShare className="text-slate-600" />
              </button>
            </div>
            {copied && (
              <p className="fixed top-[120px] right-[5%] z-10 rounded-md bg-slate-100 p-2">
                Link copied!
              </p>
            )}
          </div>

          <div className="package-content-wrapper">
            <div className="package-main-card">
              <div className="package-header">
                <h1 className="package-title">{packageData?.packageName}</h1>
                
                <p className="package-location">
                  <FaMapMarkerAlt />
                  {packageData?.packageDestination}
                </p>

                {(+packageData?.packageDays > 0 || +packageData?.packageNights > 0) && (
                  <p className="package-duration">
                    <FaClock />
                    {+packageData?.packageDays > 0 &&
                      (+packageData?.packageDays > 1
                        ? packageData?.packageDays + " Days"
                        : packageData?.packageDays + " Day")}
                    {+packageData?.packageDays > 0 &&
                      +packageData?.packageNights > 0 &&
                      " - "}
                    {+packageData?.packageNights > 0 &&
                      (+packageData?.packageNights > 1
                        ? packageData?.packageNights + " Nights"
                        : packageData?.packageNights + " Night")}
                  </p>
                )}

                {packageData?.packageTotalRatings > 0 && (
                  <div className="package-rating-display">
                    <Rating
                      value={packageData?.packageRating || 0}
                      readOnly
                      precision={0.1}
                    />
                    <p>({packageData?.packageTotalRatings})</p>
                  </div>
                )}

                <div className="package-price-section">
                  {packageData?.packageOffer ? (
                    <>
                      <span className="package-original-price">
                        ${packageData?.packagePrice}
                      </span>
                      <span className="package-discount-price">
                        ${packageData?.packageDiscountPrice}
                      </span>
                      <span className="package-discount-badge">
                        {Math.floor(
                          ((+packageData?.packagePrice -
                            +packageData?.packageDiscountPrice) /
                            +packageData?.packagePrice) *
                            100
                        )}
                        % Off
                      </span>
                    </>
                  ) : (
                    <span className="package-discount-price">
                      ${packageData?.packagePrice}
                    </span>
                  )}
                </div>
              </div>

              <div className="package-description">
                {packageData?.packageDescription.length > 280 ? (
                  <>
                    <span id="desc">
                      {packageData?.packageDescription.substring(0, 150)}...
                    </span>
                    <button
                      id="moreBtn"
                      className="package-read-more-btn"
                      onClick={() => {
                        document.getElementById("desc").innerText =
                          packageData?.packageDescription;
                        document.getElementById("moreBtn").style.display = "none";
                        document.getElementById("lessBtn").style.display = "flex";
                      }}
                    >
                      Read More <FaArrowDown />
                    </button>
                    <button
                      id="lessBtn"
                      className="package-read-more-btn"
                      style={{ display: "none" }}
                      onClick={() => {
                        document.getElementById("desc").innerText =
                          packageData?.packageDescription.substring(0, 150) + "...";
                        document.getElementById("lessBtn").style.display = "none";
                        document.getElementById("moreBtn").style.display = "flex";
                      }}
                    >
                      Read Less <FaArrowUp />
                    </button>
                  </>
                ) : (
                  <>{packageData?.packageDescription}</>
                )}
              </div>

              <button
                type="button"
                onClick={() => {
                  if (currentUser) {
                    navigate(`/booking/${params?.id}`);
                  } else {
                    navigate("/login");
                  }
                }}
                className="package-book-btn"
              >
                Book Now
              </button>
            </div>

            <div className="package-details-section">
              <div className="package-detail-item">
                <h4 className="package-detail-title">Accommodation</h4>
                <p className="package-detail-text">{packageData?.packageAccommodation}</p>
              </div>

              <div className="package-detail-item">
                <h4 className="package-detail-title">Activities</h4>
                <p className="package-detail-text">{packageData?.packageActivities}</p>
              </div>

              <div className="package-detail-item">
                <h4 className="package-detail-title">Meals</h4>
                <p className="package-detail-text">{packageData?.packageMeals}</p>
              </div>

              <div className="package-detail-item">
                <h4 className="package-detail-title">Transportation</h4>
                <p className="package-detail-text">{packageData?.packageTransportation}</p>
              </div>
            </div>

            <div className="package-rating-section">
              {packageRatings && (
                <>
                  <h4 className="package-rating-title">Rating & Reviews</h4>
                  {currentUser && !ratingGiven && (
                    <div className="package-rating-form">
                      <Rating
                        name="simple-controlled"
                        value={ratingsData?.rating}
                        onChange={(e, newValue) => {
                          setRatingsData({
                            ...ratingsData,
                            rating: newValue,
                          });
                        }}
                      />
                      <textarea
                        className="package-rating-textarea"
                        rows={3}
                        placeholder="Share your experience..."
                        value={ratingsData?.review}
                        onChange={(e) => {
                          setRatingsData({
                            ...ratingsData,
                            review: e.target.value,
                          });
                        }}
                      ></textarea>
                      <button
                        disabled={
                          (ratingsData.rating === 0 &&
                            ratingsData.review === "") ||
                          loading
                        }
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          giveRating();
                        }}
                        className="package-rating-submit-btn"
                      >
                        {loading ? "Submitting..." : "Submit Review"}
                      </button>
                    </div>
                  )}
                  <div className="package-ratings-grid">
                    <RatingCard packageRatings={packageRatings} />
                    {packageData.packageTotalRatings > 4 && (
                      <button
                        onClick={() => navigate(`/package/ratings/${params?.id}`)}
                        className="package-view-all-btn"
                      >
                        View All <FaArrowRight />
                      </button>
                    )}
                  </div>
                </>
              )}
              {(!currentUser || currentUser === null) && (
                <button
                  onClick={() => navigate("/login")}
                  className="package-rate-login-btn"
                >
                  Login to Rate Package
                </button>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Package;
