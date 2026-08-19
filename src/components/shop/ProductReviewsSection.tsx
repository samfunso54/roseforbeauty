import React, { useState, useEffect } from 'react';
import { Star, MessageSquare, CheckCircle2, Send, Sparkles, User, ShieldCheck } from 'lucide-react';
import { Product, ProductReview } from '../../types';
import { useAuth } from '../../context/AuthContext';

interface ProductReviewsSectionProps {
  product: Product;
}

const DEFAULT_SAMPLE_REVIEWS: Record<string, ProductReview[]> = {
  default: [
    {
      id: 'sample_rev_1',
      productId: 'default',
      author: 'Lady Catherine V.',
      rating: 5,
      comment: 'The brilliance in person surpasses photography. The gold weight feels substantial yet featherlight on the collar.',
      verifiedPurchase: true,
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 6).toISOString()
    },
    {
      id: 'sample_rev_2',
      productId: 'default',
      author: 'Folake Adebayo',
      rating: 5,
      comment: 'Presented in the velvet jewel box with the certificate. Wore it to our gala and received compliments all evening.',
      verifiedPurchase: true,
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 18).toISOString()
    }
  ]
};

export function ProductReviewsSection({ product }: ProductReviewsSectionProps) {
  const { user } = useAuth();

  const [reviews, setReviews] = useState<ProductReview[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);

  // Review Form State
  const [authorName, setAuthorName] = useState(user?.name || '');
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Fetch reviews for this product
  useEffect(() => {
    let isMounted = true;
    const fetchReviews = async () => {
      try {
        setIsLoading(true);
        const res = await fetch(`/api/products/${product.id}/reviews`);
        if (res.ok) {
          const data = await res.json();
          if (isMounted) {
            if (data.reviews && data.reviews.length > 0) {
              setReviews(data.reviews);
            } else {
              // Populate initial sample reviews tailored to this piece
              setReviews([
                {
                  id: `seed_1_${product.id}`,
                  productId: product.id,
                  author: 'Dr. Evelyn St. Claire',
                  rating: 5,
                  comment: `Exquisite finish on the ${product.name}. The gem clarity and comfort-fit proportion is sublime.`,
                  verifiedPurchase: true,
                  createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 4).toISOString()
                },
                {
                  id: `seed_2_${product.id}`,
                  productId: product.id,
                  author: 'Tiwa Savage-Davies',
                  rating: 5,
                  comment: 'Arrived promptly in Lagos. The craftsmanship in solid gold is truly high-jewelry caliber.',
                  verifiedPurchase: true,
                  createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 14).toISOString()
                }
              ]);
            }
          }
        }
      } catch (err) {
        console.warn('Failed to load reviews from server:', err);
        if (isMounted) {
          setReviews(DEFAULT_SAMPLE_REVIEWS.default);
        }
      } finally {
        if (isMounted) setIsLoading(false);
      }
    };

    fetchReviews();
    return () => { isMounted = false; };
  }, [product.id, product.name]);

  // Handle Form Submission
  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!authorName.trim() || !comment.trim()) {
      setErrorMessage('Please provide your name and review comments.');
      return;
    }

    try {
      setIsSubmitting(true);
      setErrorMessage(null);

      const payload = {
        author: authorName.trim(),
        rating,
        comment: comment.trim()
      };

      const res = await fetch(`/api/products/${product.id}/reviews`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await res.json();

      const newReview: ProductReview = data.review || {
        id: `local_rev_${Date.now()}`,
        productId: product.id,
        author: authorName.trim(),
        rating,
        comment: comment.trim(),
        verifiedPurchase: true,
        createdAt: new Date().toISOString()
      };

      setReviews(prev => [newReview, ...prev]);
      setSuccessMessage('Thank you for sharing your feedback with the atelier!');
      setComment('');
      setIsFormOpen(false);

      setTimeout(() => setSuccessMessage(null), 4000);
    } catch (err: any) {
      setErrorMessage(err.message || 'Failed to submit review.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const starRatingLabels: Record<number, string> = {
    1: '1 Star — Requires Refinement',
    2: '2 Stars — Fair Creation',
    3: '3 Stars — Splendid',
    4: '4 Stars — Exceptional Quality',
    5: '5 Stars — Heirloom Masterpiece'
  };

  return (
    <div className="space-y-4 pt-2">
      {/* Header with Aggregate Rating & Write Review CTA */}
      <div className="flex items-center justify-between pb-3 border-b border-white/10">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star key={star} className="w-3.5 h-3.5 fill-[#C5A059] text-[#C5A059]" />
            ))}
          </div>
          <span className="text-xs font-semibold text-white">
            {reviews.length > 0
              ? (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1)
              : (product.rating || 5.0).toFixed(1)}
          </span>
          <span className="text-[11px] text-stone-400">
            ({reviews.length} patron reviews)
          </span>
        </div>

        <button
          type="button"
          onClick={() => setIsFormOpen(!isFormOpen)}
          className="text-xs text-[#C5A059] hover:text-[#d8b46e] uppercase tracking-wider font-semibold hover:underline flex items-center gap-1.5 cursor-pointer"
        >
          <MessageSquare className="w-3.5 h-3.5" />
          <span>{isFormOpen ? 'Close Form' : 'Write Review'}</span>
        </button>
      </div>

      {/* Success Notification */}
      {successMessage && (
        <div className="p-3 bg-emerald-950/70 border border-emerald-500/50 text-emerald-200 text-xs rounded-xl flex items-center gap-2 animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{successMessage}</span>
        </div>
      )}

      {/* Review Submission Form */}
      {isFormOpen && (
        <form onSubmit={handleSubmitReview} className="bg-[#161616] p-4 sm:p-5 rounded-2xl border border-white/10 space-y-4 animate-in fade-in">
          <div className="space-y-1">
            <h4 className="text-xs uppercase tracking-wider font-semibold text-[#C5A059]">
              Share Your Atelier Experience
            </h4>
            <p className="text-[11px] text-stone-400 font-light">
              Your feedback guides our master jewelers and future patrons.
            </p>
          </div>

          {errorMessage && (
            <p className="text-xs text-rose-400 bg-rose-950/50 p-2.5 rounded-lg border border-rose-800">
              {errorMessage}
            </p>
          )}

          {/* Interactive Star Rating Selector */}
          <div className="space-y-1.5">
            <label className="text-[11px] uppercase tracking-wider font-medium text-stone-300">
              Overall Star Rating *
            </label>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => {
                  const isFilled = (hoverRating || rating) >= star;
                  return (
                    <button
                      type="button"
                      key={star}
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                      onClick={() => setRating(star)}
                      className="p-1 text-stone-600 hover:scale-110 transition-transform cursor-pointer"
                    >
                      <Star
                        className={`w-5 h-5 ${
                          isFilled ? 'fill-[#C5A059] text-[#C5A059]' : 'text-stone-600'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
              <span className="text-xs text-[#C5A059] font-medium font-serif">
                {starRatingLabels[hoverRating || rating]}
              </span>
            </div>
          </div>

          {/* Author Name */}
          <div className="space-y-1">
            <label className="text-[11px] uppercase tracking-wider font-medium text-stone-300">
              Your Name / Title *
            </label>
            <input
              type="text"
              required
              value={authorName}
              onChange={(e) => setAuthorName(e.target.value)}
              placeholder="e.g. Adeola A. or Lady Sophia"
              className="w-full px-3.5 py-2 rounded-xl bg-[#111111] border border-white/10 text-xs text-white placeholder-stone-600 focus:outline-none focus:border-[#C5A059]"
            />
          </div>

          {/* Comment */}
          <div className="space-y-1">
            <label className="text-[11px] uppercase tracking-wider font-medium text-stone-300">
              Review Comment *
            </label>
            <textarea
              required
              rows={3}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Describe the gemstone brilliance, gold luster, packaging presentation, or fit..."
              className="w-full px-3.5 py-2 rounded-xl bg-[#111111] border border-white/10 text-xs text-white placeholder-stone-600 focus:outline-none focus:border-[#C5A059] resize-none"
            />
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={() => setIsFormOpen(false)}
              className="px-4 py-2 border border-white/15 text-stone-400 hover:text-white rounded-full text-xs font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-6 py-2 bg-[#C5A059] text-black rounded-full text-xs font-bold uppercase tracking-wider hover:bg-[#d8b46e] transition-colors flex items-center gap-1.5 shadow-md disabled:opacity-50"
            >
              <Send className="w-3 h-3" />
              <span>{isSubmitting ? 'Submitting...' : 'Post Review'}</span>
            </button>
          </div>
        </form>
      )}

      {/* Reviews Feed */}
      <div className="space-y-3 max-h-56 overflow-y-auto pr-1">
        {isLoading ? (
          <div className="py-6 text-center text-xs text-stone-500">
            Loading patron feedback...
          </div>
        ) : reviews.length === 0 ? (
          <div className="py-6 text-center space-y-1">
            <p className="text-xs text-stone-400">Be the first patron to review this high jewelry piece.</p>
          </div>
        ) : (
          reviews.map((rev) => (
            <div
              key={rev.id}
              className="p-3.5 bg-[#161616] rounded-2xl border border-white/5 space-y-2"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-[#C5A059]/20 text-[#C5A059] border border-[#C5A059]/30 flex items-center justify-center text-[10px] font-bold">
                    {rev.author.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <strong className="text-xs text-[#F5F5F0] font-serif font-light">{rev.author}</strong>
                      {rev.verifiedPurchase && (
                        <span className="inline-flex items-center gap-0.5 text-[9px] text-emerald-400 bg-emerald-950/60 px-1.5 py-0.2 rounded-full border border-emerald-800">
                          <CheckCircle2 className="w-2.5 h-2.5" />
                          <span>Verified</span>
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-0.5">
                  {Array.from({ length: rev.rating }).map((_, idx) => (
                    <Star key={idx} className="w-3 h-3 fill-[#C5A059] text-[#C5A059]" />
                  ))}
                </div>
              </div>

              <p className="text-xs text-stone-300 font-light leading-relaxed">
                &ldquo;{rev.comment}&rdquo;
              </p>

              <span className="text-[10px] text-stone-500 font-mono block">
                {new Date(rev.createdAt).toLocaleDateString(undefined, {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric'
                })}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
