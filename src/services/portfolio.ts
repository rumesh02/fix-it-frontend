import { apiRequest, jsonBody } from "@/lib/api";
import type { PortfolioDetails, PortfolioItem } from "@/types/profile";

const AUTH = { auth: true } as const;
const BASE = "/api/workers/me/portfolio";

/** Most photos one portfolio item may have (the API checks this too). */
export const MAX_PORTFOLIO_PHOTOS = 8;

export const listPortfolio = () => apiRequest<PortfolioItem[]>(BASE, {}, AUTH);

export function createPortfolioItem(details: PortfolioDetails, images: File[]) {
  const form = new FormData();
  Object.entries(details).forEach(([key, value]) => {
    if (value) form.append(key, value);
  });
  images.forEach((image) => form.append("images", image));
  return apiRequest<PortfolioItem>(BASE, { method: "POST", body: form }, AUTH);
}

export const updatePortfolioItem = (id: number, details: PortfolioDetails) =>
  apiRequest<PortfolioItem>(`${BASE}/${id}`, jsonBody("PUT", details), AUTH);

export const deletePortfolioItem = (id: number) =>
  apiRequest<null>(`${BASE}/${id}`, { method: "DELETE" }, AUTH);

export function addPortfolioImages(id: number, images: File[]) {
  const form = new FormData();
  images.forEach((image) => form.append("images", image));
  return apiRequest<PortfolioItem>(
    `${BASE}/${id}/images`,
    { method: "POST", body: form },
    AUTH,
  );
}

export const removePortfolioImage = (id: number, imageId: number) =>
  apiRequest<PortfolioItem>(
    `${BASE}/${id}/images/${imageId}`,
    { method: "DELETE" },
    AUTH,
  );
