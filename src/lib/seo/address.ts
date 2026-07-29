export interface LocalBusinessAddress {
  streetAddress: string;
  addressLocality: string;
  addressRegion: string;
  postalCode: string;
  addressCountry: string;
}

export const COMPANY_ADDRESS: LocalBusinessAddress = {
  streetAddress: "Rua Paula Bueno, 1140, Sala 21",
  addressLocality: "Campinas",
  addressRegion: "SP",
  postalCode: "13076-061",
  addressCountry: "BR",
};
