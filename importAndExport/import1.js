// import export
// CÁCH IMPORT THÔNG THƯỜNG
const axios = require("axios");
// CÁCH CHIA SẺ THÔNG TIN TỪ FILE HIỆN TẠI SANG MỘT FILE KHÁC
// CÚ PHÁP THÔNG THƯỜNG
module.exports = axios;

// CÚ PHÁP HIÊN ĐẠI HƠN KHI IMPORT VÀ EXPORT
// EXPORTS
// CÓ 2 LOẠI EXPORTS LÀ DEFAULT EXPORT VÀ NAMED EXPORT
// DEFAULT EXPORT
// nghĩa là thêm từ default sau export
// ví dụ muốn export một compaunant tên là Page thì viết như bên dưới

// compaunant Page
const Page = () => {
  return <div>explore</div>;
};

// default export compaunant Page
export default Page;
// named export compaunant Page
export { Page };
