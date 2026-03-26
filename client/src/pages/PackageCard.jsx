import { Rating } from "@mui/material";
import React, { useEffect, useState } from "react";
import { FaClock } from "react-icons/fa";
import { Link } from "react-router-dom";
import "../styles/packageAnimations.css";

const PackageCard = ({ packageData }) => {
  return (
    <Link to={`/package/${packageData._id}`} className="w-full package-card">
      <div className="w-full bg-white border-2 border-gray-100 flex flex-col items-center p-4 rounded-lg shadow-lg overflow-hidden hover:border-purple-300 hover:shadow-2xl transition-all duration-300">
        <div className="package-card-image-container w-full relative">
          <img
            className="package-card-image w-full h-[220px] rounded-lg object-cover"
            src={packageData.packageImages[0]}
            alt={packageData.packageName}
          />
        </div>
        {packageData.packageOffer && (
          <div className="offer-badge-bar">🎉 Special Offer</div>
        )}
        <div className="w-full flex flex-col my-3">
          <p className="font-bold text-xl capitalize w-full truncate mb-1 text-gray-800">
            {packageData.packageName}
          </p>
          <p className="destination-text text-lg capitalize font-semibold mb-2">
            {packageData.packageDestination}
          </p>
          {(+packageData.packageDays > 0 || +packageData.packageNights > 0) && (
            <p className="flex text-base items-center gap-2 text-gray-600 mb-3">
              <FaClock className="text-purple-500" />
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
          {/* price & rating */}
          <div className="flex flex-wrap justify-between items-center mt-auto pt-2 border-t border-gray-100">
            {packageData.packageTotalRatings > 0 && (
              <div className="rating-container">
                <Rating
                  value={packageData.packageRating}
                  size="small"
                  readOnly
                  precision={0.1}
                  sx={{
                    '& .MuiRating-iconFilled': {
                      color: '#fbbf24',
                    },
                  }}
                />
                <span className="text-sm text-gray-600 ml-1">
                  ({packageData.packageTotalRatings})
                </span>
              </div>
            )}
            <div className="price-container">
              {packageData.packageOffer && packageData.packageDiscountPrice ? (
                <div className="flex items-center gap-2">
                  <span className="original-price text-gray-500 text-sm">
                    ${packageData.packagePrice}
                  </span>
                  <span className="discount-price">
                    ${packageData.packageDiscountPrice}
                  </span>
                </div>
              ) : (
                <p className="font-bold text-green-600 text-xl">
                  ${packageData.packagePrice}
                </p>
              )}
            </div>
          </div>
          {/* price & rating */}
        </div>
      </div>
    </Link>
  );
};

export default PackageCard;
