// gộp hàm compaunant tên là Name và default export
export default function Name() {
  return <div>Name</div>;
}

// gộp hàm compaunant tên là Class và named export
export const Class = () => {
  return <div>Class</div>;
};
// Cách import khi default export là
// export default function add(a, b) {
//   return a + b;
// }
import add from "./cachSuDungCacLoaiExport.js";
// Cách import khi named export là
// export const partnerLogos = [
//   { fileName: "constco.png", alt: "Costco Logo" },
//   { fileName: "constco2.png", alt: "Costco1 Logo" },
//   { fileName: "constco3.png", alt: "Costco2 Logo" },
// ];
import { partnerLogos } from "./cachSuDungCacLoaiExport.js";
