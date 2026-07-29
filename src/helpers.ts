import clsx, { ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { products } from "./data/products";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function findProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug)
}

export function timestamp() {
  return new Date().toLocaleString("pt-BR", {
    timeZone: "America/Sao_Paulo",
    dateStyle: "short",
    timeStyle: "short",
  });
}