/*
TRONG JAVASCRIPT ĐẶC BIỆT LÀ KHI LÀM VIỆC VỚI REACT
CHÚNG TA THƯỜNG XUYÊN PHẢI GỌI API ĐỂ LẤY DỮ LIỆU TỪ SEVER
MÀ DỮ LIỆU TỪ API KHÔNG PHẢI LÚC NÀO CŨNG CÓ SẴN NGAY LẬP TỨC MÀ NÓ ĐẾN BẤT ĐỒNG BỘ
(GIỐNG NHƯ KIỂU GỌI API NHƯNG PHẢI ĐỢI MỘT CHÚT MỚI SỬ DỤNG ĐƯỢC)
VẤN ĐỂ ĐẾN KHI TRONG LÚC DỮ LIỆU CHƯA KỊP TRẢ VỀ MÀ MÌNH CỐ TRUY CẬP VÀO NÓ ỨNG DỤNG CÓ THỂ BỊ LỖI



*/

const data = fetchData(); // phải đợi một chút mới có kết quả

// VÍ DỤ data có dạng {person: {name: "Trang"}}
console.log(data.person.name); // muốn lấy kết quả từ data ngay
// nhưng trong thực tế API không phải lúc nào cũng trả về như mình nghĩ
// có thể vì mạng chậm hay sever lỗi hoặc dữ liệu bị thiếu
// việc cố chấp lấy kết quả như vậy sẽ làm cho app bị sập, lỗi

// VÌ LÍ DO ĐÓ CHO NÊN JAVASCRIPT ĐÃ CHO CÚ PHÁP CHO TRƯỜNG HỢP NÀY GỌI LÀ OPTIONAL CHAINING
console.log(data?.peron?.name);
// cú pháp là thêm dấu chấm hỏi phía bên tay trái dấu '.'
// cú pháp này có nghĩa là
// chỉ truy cập person nếu data có tồn tại
// và chỉ truy cập name nếu data có tồn tại
// nếu một phần nào trong cú pháp này là null thì javascript không ném lỗi mà chỉ trả về "không tìm thấy"
// kết quả là ứng dụng vẫn chạy không bị dừng lại khi dữ liệu chưa kịp trả về
// ngoài ra optional chaining cho phép developer xâm nhập vào sâu vào dữ liệu mà vẫn an toàn tuyệt đối
// VÍ DỤ
data?.user?.profile?.image?.url;
