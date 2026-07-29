import type { LocalBusinessAddress } from "./address";

// --- Organization ---

export interface OrganizationJsonLdInput {
  name: string;
  url: string;
  logo: string;
  sameAs?: string[];
}

export function buildOrganizationJsonLd(input: OrganizationJsonLdInput): object {
  const { name, url, logo, sameAs } = input;

  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name,
    url,
    logo,
  };

  if (sameAs && sameAs.length > 0) {
    schema.sameAs = sameAs;
  }

  return schema;
}

// --- BreadcrumbList ---

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export function buildBreadcrumbJsonLd(items: BreadcrumbItem[]): object {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

// --- LocalBusiness ---

export interface LocalBusinessJsonLdInput {
  name: string;
  url: string;
  telephone: string;
  address: LocalBusinessAddress | null;
}

export function buildLocalBusinessJsonLd(
  input: LocalBusinessJsonLdInput
): object | null {
  const { name, url, telephone, address } = input;

  if (address === null) {
    console.warn(
      "[buildLocalBusinessJsonLd] address is null — LocalBusiness schema not generated."
    );
    return null;
  }

  const {
    streetAddress,
    addressLocality,
    addressRegion,
    postalCode,
    addressCountry,
  } = address;

  if (
    streetAddress === "" ||
    addressLocality === "" ||
    addressRegion === "" ||
    postalCode === "" ||
    addressCountry === ""
  ) {
    console.warn(
      "[buildLocalBusinessJsonLd] address has one or more empty fields — LocalBusiness schema not generated."
    );
    return null;
  }

  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name,
    url,
    telephone,
    address: {
      "@type": "PostalAddress",
      streetAddress,
      addressLocality,
      addressRegion,
      postalCode,
      addressCountry,
    },
  };
}
