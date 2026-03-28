// Sử dụng default export khi muốn export 1 thông tin duy nhất
export default function add(a, b) {
  return a + b;
}
// sử dụng named export khi muốn export nhiều thông tin, nhiều biến,...
export const partnerLogos = [
  { fileName: "constco.png", alt: "Costco Logo" },
  { fileName: "constco2.png", alt: "Costco1 Logo" },
  { fileName: "constco3.png", alt: "Costco2 Logo" },
];
