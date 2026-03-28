import React from "React";
// SỬ DỤNG HÀM map() trong mảng
//  CÁCH IN BẢNG THỦ CÔNG
function App() {
  return (
    <div>
      <h1>Danh sách tên: </h1>
      <h2>Hoa</h2>
      <h2>Kiên</h2>
      <h2>Thư</h2>
    </div>
  );
}

// CÁCH LÀM NHANH VÀ LINH HOẠT HƠN
const names = ["Hoa", "Kiên", "Thư"];
function App() {
  return (
    <div>
      <h1>Danh sách tên:</h1>
      {names.map((names, index) => (
        <p key={index}>{names}</p>
      ))}
    </div>
  );
}
// logic của thuật toán này
// ta có một mảng chứa tên của các thành viên trong mảng names
// {
//   names.map((name, index) => <p key={index}>{name}</p>);
// }
// tênmảng.map(()=>())
// bên trong hàm map() sẽ chạy một hàm mũi tên ẩn danh
// đối với hàm này có 2 tham số là name và index
// names là giá trị của phần tử hiện tại
// và index chính là vị trí của phần tử trong mảng
// ví dụ lần đầu chạy thì names:"Hoa" và index:0

// LƯU Ý
// TA DÙNG NGOẶC () THÌ KHÔNG CẦN VIẾT CHỮ RETURN NHƯNG CHỈ ÁP DỤNG KHI SỬ DỤNG HÀM MŨI TÊN
// TA DÙNG NGOẶC {} THÌ PHẢI VIẾT CHỮ RETURN ĐỂ TRẢ VỀ KẾT QUẢ VỚI HÀM THƯỜNG
