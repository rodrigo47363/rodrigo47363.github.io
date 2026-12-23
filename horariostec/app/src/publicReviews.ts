export type PublicReviewProfile = {
  name: string;
  departments: string[];
  source_url: string;
  overall_score: string | null;
  rating_count: string | null;
};

export type PublicReviewSnapshot = {
  teachers: PublicReviewProfile[];
  departments: Array<{ name: string }>;
  teacher_profile_count: number;
  comment_count: number;
};

declare global {
  interface Window {
    __HORARIOSTEC_REVIEW_SNAPSHOT__?: PublicReviewSnapshot;
  }
}

const REVIEW_LOAD_ERROR = "No se pudo cargar el archivo de reseñas públicas.";

export async function loadPublicReviewSnapshot(): Promise<PublicReviewSnapshot> {
  // fetch() is blocked for file:// URLs, so load the classic-script copy.
  if (typeof window !== "undefined" && window.location.protocol === "file:") {
    if (window.__HORARIOSTEC_REVIEW_SNAPSHOT__) {
      return window.__HORARIOSTEC_REVIEW_SNAPSHOT__;
    }
    await new Promise<void>((resolve, reject) => {
      const script = document.createElement("script");
      script.src = `${import.meta.env.BASE_URL}data/reviews-snapshot.js`;
      script.onload = () => resolve();
      script.onerror = () => reject(new Error(REVIEW_LOAD_ERROR));
      document.head.appendChild(script);
    });
    if (!window.__HORARIOSTEC_REVIEW_SNAPSHOT__) {
      throw new Error(REVIEW_LOAD_ERROR);
    }
    return window.__HORARIOSTEC_REVIEW_SNAPSHOT__;
  }
  const response = await fetch(
    `${import.meta.env.BASE_URL}data/haztuhorario_reviews_2026-12-21.json`,
  );
  if (!response.ok) {
    throw new Error(REVIEW_LOAD_ERROR);
  }
  return (await response.json()) as PublicReviewSnapshot;
}
