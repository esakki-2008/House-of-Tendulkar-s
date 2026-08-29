/* ============================================================
   REVIEWS — trust section rendered from central data.
   Paraphrased themes only. No fabricated names or quotations.
   ============================================================ */

export function initReviews() {
  const wrap = document.getElementById("reviewsGrid");
  if (!wrap || typeof HOT === "undefined") return;

  wrap.innerHTML = HOT.reviewThemes
    .map(
      (r) => `
      <article class="review-card">
        <p class="review-card__theme">${r.theme}</p>
        <p class="review-card__text">${r.text}</p>
      </article>`
    )
    .join("");
}
