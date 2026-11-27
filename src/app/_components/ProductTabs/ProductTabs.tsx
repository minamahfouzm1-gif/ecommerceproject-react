"use client";

import type { FormEvent } from "react";
import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  FaStar,
  FaRegStar,
  FaTruck,
  FaFileLines,
  FaXmark,
  FaPen,
  FaArrowRotateLeft,
} from "react-icons/fa6";
import { FaCheck, FaRegUser } from "react-icons/fa";
import { RiShieldCheckLine } from "react-icons/ri";

interface ProductTabsProps {
  productId: string;
  description: string;
  category: string;
  brand: string;
  price: number;
  quantity: number;
  sold: number;
  ratingsAverage: number;
  ratingsQuantity: number;
}

interface Review {
  _id?: string;
  id?: string;
  review?: string;
  content?: string;
  rating?: number;
  createdAt?: string;
  user?: unknown;
  name?: string;
  [key: string]: unknown;
}

interface ReviewsResponse {
  success?: boolean;
  message?: string;
  isAuthenticated?: boolean;
  data?: unknown;
  ratingsAverage?: number;
  ratingsQuantity?: number;
}

type Tab = "details" | "reviews" | "shipping";

function getObject(value: unknown): Record<string, unknown> | null {
  if (value && typeof value === "object" && !Array.isArray(value)) {
    return value as Record<string, unknown>;
  }

  return null;
}

function getNumber(value: unknown): number | undefined {
  return typeof value === "number" && Number.isFinite(value)
    ? value
    : undefined;
}

function getReviewName(review: Review): string {
  const user = getObject(review.user);
  const createdBy = getObject(review.createdBy);

  const name = review.name ?? user?.name ?? createdBy?.name ?? user?.username;

  return typeof name === "string" && name.trim() ? name : "Anonymous Customer";
}

function getReviewText(review: Review): string {
  const value = review.review ?? review.content ?? review.comment;

  return typeof value === "string" ? value : "";
}

function getReviewId(review: Review, index: number): string {
  const id = review._id ?? review.id;

  return typeof id === "string" ? id : `review-${index}`;
}

function formatReviewDate(date?: string): string {
  if (!date) return "";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return "";

  return parsedDate.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function RatingStars({
  rating,
  size = "text-sm",
}: {
  rating: number;
  size?: string;
}) {
  const safeRating = Math.max(0, Math.min(5, rating || 0));

  return (
    <div className={`flex items-center gap-0.5 text-[#fcc800] ${size}`}>
      {Array.from({ length: 5 }, (_, index) => (
        <span key={index}>
          {index < Math.round(safeRating) ? <FaStar /> : <FaRegStar />}
        </span>
      ))}
    </div>
  );
}

export default function ProductTabs({
  productId,
  description,
  category,
  brand,
  price,
  quantity,
  sold,
  ratingsAverage,
  ratingsQuantity,
}: ProductTabsProps) {
  const [activeTab, setActiveTab] = useState<Tab>("details");

  const [reviews, setReviews] = useState<Review[]>([]);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoadingReviews, setIsLoadingReviews] = useState(true);

  const [averageRating, setAverageRating] = useState(ratingsAverage || 0);
  const [reviewCount, setReviewCount] = useState(ratingsQuantity || 0);

  const [showReviewForm, setShowReviewForm] = useState(false);
  const [selectedRating, setSelectedRating] = useState(0);
  const [feedback, setFeedback] = useState("");
  const [sortBy, setSortBy] = useState("relevant");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const loadReviews = useCallback(
    async (updateStats = true) => {
      try {
        setIsLoadingReviews(true);

        const response = await fetch(`/api/products/${productId}/reviews`, {
          method: "GET",
          cache: "no-store",
        });

        const result = (await response.json()) as ReviewsResponse;

        if (!response.ok) {
          throw new Error(result.message || "Failed to load reviews.");
        }

        setIsAuthenticated(Boolean(result.isAuthenticated));

        const dataObject = getObject(result.data);

        const possibleLists = [
          Array.isArray(result.data) ? result.data : null,
          Array.isArray(dataObject?.reviews) ? dataObject.reviews : null,
          Array.isArray(dataObject?.data) ? dataObject.data : null,
          Array.isArray(dataObject?.results) ? dataObject.results : null,
        ];

        const reviewList = possibleLists.find((item) => item !== null) ?? [];

        setReviews(reviewList as Review[]);

        if (updateStats) {
          const average =
            getNumber(result.ratingsAverage) ??
            getNumber(dataObject?.ratingsAverage) ??
            getNumber(dataObject?.averageRating);

          const count =
            getNumber(result.ratingsQuantity) ??
            getNumber(dataObject?.ratingsQuantity) ??
            getNumber(dataObject?.totalReviews) ??
            getNumber(dataObject?.total);

          if (average !== undefined) setAverageRating(average);
          if (count !== undefined) setReviewCount(count);
        }
      } catch (error) {
        setErrorMessage(
          error instanceof Error
            ? error.message
            : "Something went wrong while loading reviews.",
        );
      } finally {
        setIsLoadingReviews(false);
      }
    },
    [productId],
  );

  useEffect(() => {
    void loadReviews();
  }, [loadReviews]);

  const sortedReviews = useMemo(() => {
    const copiedReviews = [...reviews];

    if (sortBy === "newest") {
      return copiedReviews.sort((a, b) => {
        const dateA = new Date(a.createdAt ?? 0).getTime();
        const dateB = new Date(b.createdAt ?? 0).getTime();

        return dateB - dateA;
      });
    }

    if (sortBy === "highest") {
      return copiedReviews.sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0));
    }

    return copiedReviews;
  }, [reviews, sortBy]);

  async function handleSubmitReview(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setErrorMessage("");
    setSuccessMessage("");

    if (!selectedRating) {
      setErrorMessage("Please select your rating.");
      return;
    }

    if (!feedback.trim()) {
      setErrorMessage("Please write your feedback.");
      return;
    }

    try {
      setIsSubmitting(true);

      const response = await fetch(`/api/products/${productId}/reviews`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          review: feedback.trim(),
          rating: selectedRating,
        }),
      });

      const result = (await response.json()) as ReviewsResponse;

      if (!response.ok || result.success === false) {
        throw new Error(result.message || "Failed to submit your review.");
      }

      const nextCount = reviewCount + 1;
      const nextAverage =
        nextCount > 0
          ? (averageRating * reviewCount + selectedRating) / nextCount
          : selectedRating;

      await loadReviews(false);

      setReviewCount(nextCount);
      setAverageRating(Number(nextAverage.toFixed(1)));

      setFeedback("");
      setSelectedRating(0);
      setShowReviewForm(false);
      setSuccessMessage("Your review has been submitted successfully.");
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="mt-14 overflow-hidden rounded-lg bg-white shadow-[0_1px_2px_-1px_rgba(0,0,0,0.1),0_1px_3px_rgba(0,0,0,0.1)]">
      {/* Tabs Navigation */}
      <div className="flex items-center overflow-x-auto border-b border-[#e5e7eb]">
        <button
          type="button"
          onClick={() => setActiveTab("details")}
          className={`flex shrink-0 cursor-pointer items-center gap-2 px-6 py-4 text-base font-medium transition-colors ${
            activeTab === "details"
              ? "bg-[#f0fdf4] text-[#16a34a]"
              : "text-[#9ca3af] hover:bg-[#f9fafb] hover:text-[#364153]"
          }`}
        >
          <FaFileLines />
          Product Details
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("reviews")}
          className={`flex shrink-0 cursor-pointer items-center gap-2 px-6 py-4 text-base font-medium transition-colors ${
            activeTab === "reviews"
              ? "bg-[#f0fdf4] text-[#16a34a]"
              : "text-[#9ca3af] hover:bg-[#f9fafb] hover:text-[#364153]"
          }`}
        >
          <FaRegStar />
          Reviews ({reviewCount})
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("shipping")}
          className={`flex shrink-0 cursor-pointer items-center gap-2 px-6 py-4 text-base font-medium transition-colors ${
            activeTab === "shipping"
              ? "bg-[#f0fdf4] text-[#16a34a]"
              : "text-[#9ca3af] hover:bg-[#f9fafb] hover:text-[#364153]"
          }`}
        >
          <FaTruck />
          Shipping & Returns
        </button>
      </div>

      {/* Product Details Tab */}
      {activeTab === "details" && (
        <div className="p-6">
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-3">
              <h2 className="text-lg font-semibold text-[#101828]">
                About this Product
              </h2>

              <p className="text-base leading-7 text-[#4a5565]">
                {description}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="rounded-lg bg-[#f9fafb] p-4">
                <h3 className="text-base font-medium text-[#101828]">
                  Product Information
                </h3>

                <ul className="mt-3 space-y-3 text-sm">
                  {[
                    ["Category", category],
                    ["Brand", brand],
                    ["Price", `${price} EGP`],
                    ["Quantity in Stock", `${quantity} items`],
                    ["Sold", `${sold} items`],
                  ].map(([label, value]) => (
                    <li
                      key={label}
                      className="flex items-center justify-between gap-3"
                    >
                      <span className="text-[#6a7282]">{label}:</span>

                      <span className="text-right font-semibold text-[#101828]">
                        {value}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-lg bg-[#f9fafb] p-4">
                <h3 className="text-base leading-6 font-medium text-[#101828]">
                  Highlights & Guarantees
                </h3>

                <ul className="mt-3 space-y-2.5 text-sm leading-5">
                  {[
                    "100% Genuine & Authentic Guarantee",
                    "30-Day Money-Back Guarantee",
                    "Fast & Secure Packaging",
                    "Quality Tested",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <FaCheck className="shrink-0 text-[#25d511]" />
                      <span className="text-[#4a5565]">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Reviews Tab */}
      {activeTab === "reviews" && (
        <div className="p-6">
          {/* Reviews Summary */}
          <div className="flex flex-col justify-between gap-5 rounded-2xl bg-[#f9fafb] p-5 sm:flex-row sm:items-center">
            <div>
              <div className="flex items-center gap-3">
                <span className="text-4xl font-bold text-[#101828]">
                  {averageRating.toFixed(1)}
                </span>

                <div className="flex flex-col gap-1">
                  <RatingStars rating={averageRating} size="text-lg" />

                  <span className="text-sm text-[#6a7282]">
                    Based on {reviewCount} customer reviews
                  </span>
                </div>
              </div>
            </div>

            {isAuthenticated ? (
              <button
                type="button"
                onClick={() => {
                  setShowReviewForm((previous) => !previous);
                  setErrorMessage("");
                  setSuccessMessage("");
                }}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-green-700 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand/90"
              >
                <FaPen />
                {showReviewForm ? "Close Review Form" : "Write a Review"}
              </button>
            ) : (
              <Link
                href="/signin"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-green-100 px-5 py-3 text-center text-sm font-semibold text-green-700 transition-colors hover:bg-brand/90"
              >
                <FaRegUser /> Sign in to write a review
              </Link>
            )}
          </div>

          {/* Messages */}
          {errorMessage && (
            <p className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">
              {errorMessage}
            </p>
          )}

          {successMessage && (
            <p className="mt-4 rounded-lg bg-green-50 px-4 py-3 text-sm text-green-700">
              {successMessage}
            </p>
          )}

          {/* Write Review Form */}
          {isAuthenticated && showReviewForm && (
            <form
              onSubmit={handleSubmitReview}
              className="mt-6 flex flex-col gap-4 rounded-2xl border border-[#bbf7d0] bg-[#f0fdf4]/50 p-5 shadow-xs"
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-lg font-semibold text-[#101828]">
                  Write a Customer Review
                </h3>

                <button
                  type="button"
                  onClick={() => setShowReviewForm(false)}
                  aria-label="Close review form"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#6a7282] transition-colors hover:bg-white hover:text-[#101828]"
                >
                  <FaXmark />
                </button>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#364153]">
                  Your Rating
                </label>

                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }, (_, index) => {
                    const starValue = index + 1;

                    return (
                      <button
                        key={starValue}
                        type="button"
                        aria-label={`Rate ${starValue} stars`}
                        onClick={() => setSelectedRating(starValue)}
                        className="cursor-pointer text-2xl text-[#fcc800] transition-transform hover:scale-110"
                      >
                        {starValue <= selectedRating ? (
                          <FaStar />
                        ) : (
                          <FaRegStar />
                        )}
                      </button>
                    );
                  })}

                  <span className="ml-2 text-sm text-[#6a7282]">
                    {selectedRating > 0
                      ? `${selectedRating} out of 5`
                      : "Select your rating"}
                  </span>
                </div>
              </div>

              <div>
                <label
                  htmlFor="review-feedback"
                  className="mb-2 block text-sm font-semibold text-[#364153]"
                >
                  Your Feedback
                </label>

                <textarea
                  id="review-feedback"
                  rows={3}
                  required
                  value={feedback}
                  onChange={(event) => setFeedback(event.target.value)}
                  placeholder="What did you like or dislike about this product?"
                  className="w-full resize-y rounded-lg border border-[#d1d5dc] bg-white px-4 py-3 text-sm text-[#101828] outline-none transition-colors placeholder:text-[#9ca3af] focus:border-brand focus:ring-2 focus:ring-brand/10"
                />
              </div>

              <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => {
                    setShowReviewForm(false);
                    setSelectedRating(0);
                    setFeedback("");
                  }}
                  className="cursor-pointer rounded-lg border border-[#d1d5dc] bg-white px-5 py-2.5 text-sm font-semibold text-[#4a5565] transition-colors hover:bg-[#f9fafb]"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={isSubmitting || !selectedRating || !feedback.trim()}
                  className="cursor-pointer rounded-lg bg-green-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand/90 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmitting ? "Submitting..." : "Submit Review"}
                </button>
              </div>
            </form>
          )}

          {/* Reviews List Header */}
          <div className="mt-8 flex flex-col justify-between gap-3 border-b border-[#e5e7eb] pb-4 sm:flex-row sm:items-center">
            <h3 className="text-lg font-semibold text-[#101828]">
              Customer Reviews
            </h3>

            <select
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value)}
              className="w-full rounded-lg border border-[#e5e7eb] bg-white px-3 py-2 text-sm text-[#364153] outline-none focus:border-brand sm:w-auto"
            >
              <option value="relevant">Most relevant</option>
              <option value="newest">Newest</option>
              <option value="highest">Highest rating</option>
            </select>
          </div>

          {/* Reviews */}
          {isLoadingReviews ? (
            <div className="py-12 text-center text-sm text-[#6a7282]">
              Loading reviews...
            </div>
          ) : sortedReviews.length === 0 ? (
            <div className="py-12 text-center">
              <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-[#f0fdf4] text-2xl text-brand">
                <FaStar />
              </div>

              <h4 className="font-semibold text-[#101828]">No reviews yet</h4>

              <p className="mt-1 text-sm text-[#6a7282]">
                Be the first to share your experience with this product.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-[#e5e7eb]">
              {sortedReviews.map((review, index) => {
                const name = getReviewName(review);
                const reviewText = getReviewText(review);
                const rating = review.rating ?? 0;

                return (
                  <article
                    key={getReviewId(review, index)}
                    className="flex gap-4 py-6"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#dcfce7] text-base font-bold text-[#15803d]">
                      {name.charAt(0).toUpperCase()}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                        <div>
                          <h4 className="font-semibold text-[#101828]">
                            {name}
                          </h4>

                          <p className="mt-0.5 text-xs text-[#9ca3af]">
                            {formatReviewDate(review.createdAt)}
                          </p>
                        </div>

                        <RatingStars rating={rating} />
                      </div>

                      <p className="mt-3 text-sm leading-6 text-[#4a5565]">
                        {reviewText}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Shipping & Returns Tab */}
      {activeTab === "shipping" && (
        <div className="p-6">
          <div className="animate-in flex flex-col gap-6 duration-200 fade-in">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="flex flex-col gap-4 rounded-lg border border-[#dcfce7] bg-[#f0fdf4] p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-600 text-white shadow-xs">
                    <FaTruck />
                  </div>
                  <h3 className="text-base leading-6 font-bold text-[#101828]">
                    Shipping Information
                  </h3>
                </div>
                <ul className="space-y-2.5 text-sm leading-5 font-medium text-[#364153]">
                  <li className="flex items-center gap-2">
                    <FaCheck className="text-green-600 font-light" />
                    <span>Free shipping on orders over 500 EGP</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <FaCheck className="text-green-600 font-light" />
                    <span>Standard delivery: 3-5 business days</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <FaCheck className="text-green-600 font-light" />
                    <span>Next day delivery available in Cairo & Giza</span>
                  </li>
                </ul>
              </div>
              <div className="flex flex-col gap-4 rounded-lg border border-[#e5e7eb] bg-[#f9fafb] p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#101828] text-white shadow-xs">
                    <FaArrowRotateLeft />
                  </div>
                  <h3 className="text-base leading-6 font-bold text-[#101828]">
                    Returns & Exchanges
                  </h3>
                </div>
                <ul className="space-y-2.5 text-sm leading-5 font-medium text-[#364153]">
                  <li className="flex items-center gap-2">
                    <FaCheck className="text-green-600 font-light" />
                    <span>30 days hassle-free return policy</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <FaCheck className="text-green-600 font-light" />
                    <span>Item must be unused and in original packaging</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <FaCheck className="text-green-600 font-light" />
                    <span>Instant refund to your original payment method</span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-lg border border-[#e5e7eb] p-4">
              <RiShieldCheckLine className="text-3xl text-green-700"/>
              <div>
                <h4 className="text-sm leading-5 font-semibold text-[#101828]">
                  Buyer Protection Guarantee
                </h4>
                <p className="text-xs leading-4 font-medium text-[#6a7282]">
                  Get full refund if the item is not as described or is not
                  delivered within the promised timeframe.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
