//   Mã bất đồng bộ trong javascript
// thông thường các dòng code sẽ chạy theo thứ tự từ trên xuống dưới và gần như là ngay lập tức

const name = "Mtikcode";
console.log(name);
// giống như file bên dưới chỉ cần gõ node MaBatDongBo/promise.js là được kết quả trả về là "Mtikcode" ngay
/* 
NHƯNG KHI GỌI API TỪ SEVER THÌ KHÁC 
CHẲNG HẠN KHI VÀO APP YOUTUBE TRÌNH DUYỆT KHÔNG HIỆN VIDEO NGAY
MÀ NÓ PHẢI GỬI YÊU CẦU LÊN MÁY CHỦ CỦA YOUTUBE ĐỢI MÁY CHỦ PHẢN HỒI RỒI NGƯỜI XEM MỚI CÓ DỮ LIỆU DỂ SỬ DỤNG
VÀ TỐC ĐỘ GỌI API CÓ THỂ BỊ ẢNH HƯỞNG BỞI NHIỀU THỨ 
NHƯ MẠNG CHẬM, SEVER Ở XA, DỮ LIỆU QUÁ NHIỀU 


*/
// VÍ DỤ ĐANG LÀM MỘT APP XEM PHIM VÀ PHẢI GỌI API ĐỂ LẤY DỮ LIỆU CỦA PHIM BẰNG ĐOẠN CODE BÊN DƯỚI
// const listOfMovies = fetch("https://ghitliapi.vercel.app/films");
// Ở HÀM NÀY fetch() là hàm có sẵn trong trình duyệt dùng để gửi request lên SEVER
// DÒNG LINK https://ghitliapi.vercel.app/films ĐƯỢC GỌI LÀ API
// HIỂU ĐƠN GIẢN API LÀ MỘT ĐỊA CHỈ TRÊN INTERNET MÀ BẢN THÂN CÓ THỂ GỬI YÊU CẦU ĐẾN
// TA SẼ LẤY DỮ LIỆU RA THỬ BẰNG HÀM SAU
// console.log(listOfMovies);
// KẾT QUẢ TRẢ VỀ CỦA ĐOẠN CODE TRÊN LÀ Promise { <pending> }
/*
ĐIỀU NÀY GIỐNG HỆT NHƯ BẠN ĐẾN MỘT QUÁN CÀ PHÊ VÀ ORDER(REQUEST QUA HÀM fetch()) MỘT LY CÀ PHÊ(DATA) NÀO ĐÓ
NHƯNG TẠI THỜI ĐIỂM ORDER BẠN KHÔNG THỂ NHẬN MÓN CÀ PHÊ BẠN GỌI NGAY LẬP TỨC
MÀ THAY VÀO ĐÓ NHÂN VIÊN (SEVER) SẼ ĐƯA CHO BẠN MỘT CÁI THẺ PHÁT TÍN HIỆU(PROMISE)
KHI NÀO LÀM XONG MÓN CÀ PHÊ TẤM THẺ ĐẤY SẼ PHÁT TÍN HIỆU CHO BẠN BIẾT

*/
/*
TRONG JAVASCRIPT TƯƠNG TỰ NHƯ VẬY 
KHI BẠN GỌI HÀM FETCH() JAVASCRIPT KHÔNG ĐỢI DỮ LIỆU TRẢ VỀ RỒI MỚI CHẠY TIẾP
MÀ THAY VÀO ĐÓ NÓ TRẢ VỀ MỘT THỨ TÊN LÀ PROMISE(LỜI HỨA)
VÀ NÓ HỨA RẰNG KHI NÀO CÓ DỮ LIỆU NÓ SẼ BÁO CHO BẠN 
SAU ĐÓ JAVASCRIPT VẪN SẼ TIẾP TỤC CHẠY NHỮNG DÒNG TIẾP THEO

*/

/*
NÓI TÓM LẠI BẤT CỨ KHI NÀO GỌI API HOẶC THỰC HIỆN NHỮNG THAO TÁC TỐN THỜI GIAN MÀ
KHÔNG BIẾT LÚC NÀO HOÀN THÀNH THÌ BẠN ĐANG LÀM VIỆC VỚI MÃ BẤT ĐỒNG BỘ
*/

/* 
PROMISE LÀ MỘT ĐỐI TƯỢNG ĐẠI DIỆN CHO MỘT GIÁ TRỊ SẼ CÓ TRONG TƯƠNG LAI
MỘT PROMISE SẼ CÓ 3 TRẠNG THÁI: PENDING(ĐANG CHỜ), FULLFILLED(ĐÃ XONG), REJECT(LỖI)

*/

/*
có thể tạo đối tượng promise bằng cách 
const promise = new Promise();
và bên trong hàm sẽ nhận vào 2 tham số là resolve và reject
const promise = new Promise((resolve, reject) =>{
    logic
    })
    bên trong hàm này
    ta sẽ gọi tham số resolve khi mọi thứ thành công
    và reject khi có lỗi xảy ra
*/
// const promise = new Promise((resolve, reject) => {
//   if (name == "Mtikcode") {
//     resolve("đúng tên là: " + name);
//   } else {
//     reject("sai ten. ten la : " + name);
//   }
// });
// TRÊN THỰC TẾ NGƯỜI TA SẼ SỬ DỤNG HÀM NÀY KHI TRÌNH DUYỆT KẾT NỐI ĐƯỢC VỚI SEVER
// SAU KHI TẠO ĐƯỢC ĐỐI TƯỢNG PROMISE TA CÓ THỂ SỬ DỤNG 2 HÀM SAU
// THEN()     HÀM NÀY SẼ CHẠY KHI PROMISE THÀNH CÔNG
// CATCH()     HÀM NÀY SẼ CHẠY KHI PROMISE THẤT BẠI
// promise
//   .then((data) => {
//     console.log(data);
//   })
//   .catch((error) => {
//     console.log(error);
//   });

// const listOfMovies1 = fetch("https://ghibliapi.vercel.app/films")
//   .then((response) => response.json())
//   .then((data) => {
//     console.log(data);
//   })
//   .catch((error) => {
//     console.log(error);
//   });
/*
VIỆC SỬ DỤNG CÂU LỆNH THEN() ĐỂ XỬ LÝ ĐỐI TƯỢNG PROMISE CHỈ THƯỜNG ĐƯỢC SỬ DỤNG KHI THỰC HIỆN 1 BƯỚC
CÒN KHI CÓ NHIỀU THAO TÁC NỐI TIẾP NHAU RẤT KHÓ SỬ DỤNG VÀ SỬA LỖI
CHO NÊN TA SỬ DỤNG ASYNC ĐỂ XỬ LÝ VẤN ĐỀ NÀY
*/
// fetchData("https://...........")
//   .then((data) => {})
//   .then((data) => {})
//   .then((data) => {})
//   .then((data) => {})
//   .then((data) => {})
//   .catch((error) => {});

//   VIỆC SỬ DỤNG NHƯ NÀY LÀ QUÁ DÀI DÒNG
//   THAY VÀO ĐÓ TA SỬ DỤNG ASYNC VÀ AWAIT
const fetchData = async () => {
  try {
    const res = await fetch("https://ghibliapi.vercel.app/films");
    const data = await res.json();
    console.log(data);
  } catch (error) {
    console.log(error);
  }
};
fetchData();

// THÊM NỮA KHI XỬ LÝ CODE BẤT ĐỒNG BỘ PHẢI SỬ DỤNG TRY CATCH ĐỂ TRÁNH NHỮNG LỖI KHÓ XỬ LÝ
// NGOÀI RA CHỈ SỬ DỤNG "AWAIT" KHI CÓ CÚ PHÁP "ASYNC"
// THÊM NỮA BẤT KÌ HÀM SỬ DỤNG "ASYNC" NÀO CŨNG TRẢ VỀ PROMISE KỂ CẢ KHI TRẢ VỀ 1 GIÁ TRỊ ĐƠN GIẢN

// THÊM HÀM  allSettled()
async function runAll() {
  const getData1 = () => fetch(url1).then((res) => res.json());
  const getData2 = () => fetch(url2).then((res) => res.json());

  //   chạy tuần tự
  //   const data1 = await getData1();
  //   const data2 = await getData1();

  //   chạy song song nhiều cái code bất đồng bộ cùng một lúc
  //   và chương trình sẽ tiếp tục khi tất cả promise hoàn tất
  // cách này cực kì hiệu quả khi ta muốn gọi 2 API song song không phụ thuộc kết quả của nhau
  const results = await Promise.allSettled([getData1(), getData2()]);

  results.forEach((results) => {
    if (results.status === "fulfilled") {
      console.log("du lieu: ", results.value);
    } else {
      console.warn("Loi: ", results.reason);
    }
  });
}
