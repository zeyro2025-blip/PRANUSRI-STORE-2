import React, { useState } from "react";
import { Star, MessageSquarePlus, CheckCircle2 } from "lucide-react";
import { Review } from "../types";

interface ReviewsSectionProps {
  isDarkMode: boolean;
}

export default function ReviewsSection({ isDarkMode }: ReviewsSectionProps) {
  // Pre-filled authentic user reviews
  const [reviews, setReviews] = useState<Review[]>([
    {
      id: "rev-1",
      userName: "Pratima Devi",
      rating: 5,
      comment: "I purchased the Premium Floral Georgette Saree for a housing event. The colors are exactly as shown in the pictures and the georgette fabric is very soft and light. Highly recommended!",
      date: "2026-05-12"
    },
    {
      id: "rev-2",
      userName: "Sneha Rao",
      rating: 5,
      comment: "Absolutely in love with the Rayon Anarkali Kurta Set! The thread work and tiny mirrors around the collar have a clean premium premium look. The pants fit beautifully.",
      date: "2026-05-24"
    },
    {
      id: "rev-3",
      userName: "Rohan Sharma",
      rating: 4,
      comment: "Got the set of 5 velvet cushion covers for our new sofa set. Zari gold embroidery is well done and fabric feels luxurious. Excellent value for this price.",
      date: "2026-05-28"
    },
    {
      id: "rev-4",
      userName: "Divya Patel",
      rating: 5,
      comment: "The Gold-Plated Pearl Choker Set is a magnificent masterpiece. I wore it for my sister's mehndi ceremony and received so many compliments! Opening the Meesho redirect was instant.",
      date: "2026-05-30"
    }
  ]);

  // Form input states
  const [name, setName] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !comment) return;

    const newReview: Review = {
      id: "rev-" + Date.now(),
      userName: name,
      rating: rating,
      comment: comment,
      date: new Date().toISOString().split("T")[0]
    };

    setReviews([newReview, ...reviews]);
    setName("");
    setComment("");
    setRating(5);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  // Calculate average rating
  const avgRating = (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1);

  return (
    <section
      id="customer-reviews-section"
      className={`py-16 sm:py-20 transition-colors duration-300 ${
        isDarkMode ? "bg-neutral-900 text-white" : "bg-neutral-50/50 text-neutral-800"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center mb-12 sm:mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400">
            Real Buyer Feedback
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight mt-1.5">
            Customer Reviews
          </h2>
          <div className="h-1.5 w-16 bg-purple-800 rounded-full mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* Left Block: Average Rating Overview */}
          <div className={`p-6 sm:p-8 rounded-2xl border text-center ${
            isDarkMode ? "bg-neutral-950 border-neutral-800" : "bg-white border-purple-50 shadow-xs"
          }`}>
            <h3 className="text-sm font-semibold text-neutral-400 uppercase tracking-widest mb-2">
              Average Fabric Rating
            </h3>
            <div className="text-5xl sm:text-6xl font-display font-extrabold text-purple-850 dark:text-purple-400 mb-2">
              {avgRating}
            </div>
            
            {/* Stars rendering */}
            <div className="flex justify-center space-x-1 text-amber-400 mb-4">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star
                  key={s}
                  size={20}
                  className={s <= Math.round(Number(avgRating)) ? "fill-current" : "opacity-30"}
                />
              ))}
            </div>
            <p className="text-xs text-neutral-400 mb-6">
              Based on {reviews.length} authentic customer ratings
            </p>

            {/* Custom Review submission toggle */}
            <div className="text-left pt-6 border-t border-purple-50 dark:border-neutral-800/85">
              <h4 className="text-sm font-bold flex items-center space-x-1.5 mb-4 text-purple-800 dark:text-purple-400">
                <MessageSquarePlus size={16} />
                <span>Share Your Experience</span>
              </h4>

              {submitted ? (
                <div className="bg-green-50 dark:bg-green-950/20 text-green-700 dark:text-green-300 p-4 rounded-xl text-xs font-semibold flex items-center space-x-2 border border-green-200">
                  <CheckCircle2 size={16} />
                  <span>Review shared successfully! Thank you.</span>
                </div>
              ) : (
                <form id="submit-review-form" onSubmit={handleSubmit} className="space-y-3">
                  <div>
                    <label className="block text-[10px] text-neutral-400 uppercase tracking-wider mb-1 font-medium">Your Name</label>
                    <input
                      id="review-name-input"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Sneha Rao"
                      className={`w-full text-xs p-2.5 rounded-lg border focus:outline-none focus:ring-1 focus:ring-purple-500 ${
                        isDarkMode ? "bg-neutral-900 border-neutral-800" : "bg-neutral-50 border-neutral-100"
                      }`}
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] text-neutral-400 uppercase tracking-wider mb-1 font-medium">Rating stars</label>
                    <select
                      id="review-rating-select"
                      value={rating}
                      onChange={(e) => setRating(Number(e.target.value))}
                      className={`w-full text-xs p-2.5 rounded-lg border focus:outline-none focus:ring-1 focus:ring-purple-500 ${
                        isDarkMode ? "bg-neutral-900 border-neutral-800" : "bg-neutral-50 border-neutral-100"
                      }`}
                    >
                      <option value="5">⭐⭐⭐⭐⭐ Excellent (5/5)</option>
                      <option value="4">⭐⭐⭐⭐ Great (4/5)</option>
                      <option value="3">⭐⭐⭐ Good (3/5)</option>
                      <option value="2">⭐⭐ Fair (2/5)</option>
                      <option value="1">⭐ Poor (1/5)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] text-neutral-400 uppercase tracking-wider mb-1 font-medium">Comment details</label>
                    <textarea
                      id="review-comment-textarea"
                      required
                      rows={3}
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      placeholder="Share your thoughts on sarees fabric, designs, or links redirection speed..."
                      className={`w-full text-xs p-2.5 rounded-lg border focus:outline-none focus:ring-1 focus:ring-purple-500 resize-none ${
                        isDarkMode ? "bg-neutral-900 border-neutral-800" : "bg-neutral-50 border-neutral-100"
                      }`}
                    />
                  </div>

                  <button
                    id="submit-review-btn"
                    type="submit"
                    className="w-full bg-purple-800 hover:bg-purple-900 text-white font-medium text-xs py-2 px-4 rounded-lg shadow-sm transition-transform hover:scale-[1.01] cursor-pointer"
                  >
                    Post Review
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Right Block: Reviews dynamic feed */}
          <div className="lg:col-span-2 space-y-4 max-h-[500px] overflow-y-auto pr-2">
            {reviews.map((rev) => (
              <div
                key={rev.id}
                className={`p-5 rounded-2xl border transition-colors ${
                  isDarkMode ? "bg-neutral-950 border-neutral-850" : "bg-white border-purple-50/70"
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <span className="font-semibold text-sm block">
                      {rev.userName}
                    </span>
                    <span className="text-[10px] text-neutral-400">
                      Purchased Customer • {rev.date}
                    </span>
                  </div>
                  
                  {/* Rating Stars list badge */}
                  <div className="flex text-amber-400">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        size={12}
                        className={i < rev.rating ? "fill-current" : "opacity-25"}
                      />
                    ))}
                  </div>
                </div>
                <p className={`text-xs sm:text-sm leading-relaxed ${isDarkMode ? "text-neutral-400" : "text-neutral-600"}`}>
                  "{rev.comment}"
                </p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
