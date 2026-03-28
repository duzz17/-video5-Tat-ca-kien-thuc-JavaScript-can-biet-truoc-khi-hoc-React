// hàm filter
// TA CÓ MỘT MẢNG CÁCH THÔNG TIN CỦA STAFF
const staff = [
  { name: "Mai", onVacation: true },
  { name: "Khoa", onVacation: false },
  { name: "Linh", onVacation: false },
  { name: "Hà", onVacation: true },
];

// ĐỂ CÓ THỂ LỌC DANH SÁCH NHỮNG THÀNH VIÊN CÓ onVacation: false ta dùng như sau
// bước 1 tạo một biến là availStaff để lưu những thành viên có onVacation : false
// sau đó ta muốn lọc ở mảng staff ta dùng cú pháp    staff.filter();
// đối với mỗi phần tử trong mảng nó sẽ chạy vào mảng mà mình truyền vào
// mỗi phần tử được tạm lưu vào biến (person)
// và đối với mỗi person nó kiểm tra điều kiện bằng cách person.onVacation == false
// nếu điều kiện đúng person này sẽ giữ lại trong mảng availStaff
// còn nếu điều kiện sai sẽ bị bỏ qua
// trong thực tế thường được sử dụng để lọc sản phẩm, xóa những person không đủ điều kiện trong mảng
const availStaff = staff.filter((person) => person.onVacation == false);
