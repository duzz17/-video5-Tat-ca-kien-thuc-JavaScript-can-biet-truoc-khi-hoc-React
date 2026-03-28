// CÁCH VIẾT TOÁN TỬ BA NGÔI THÔNG THƯỜNG
const age = 20;
if (age >= 18) {
  console.log("bạn đã đủ 18 tuổi!");
} else {
  console.log("Bạn chưa đủ 18 tuổi để xem nội dung này!");
}

// NGOÀI RA TA CÓ THỂ VIẾT NHANH GỌN DỄ HIỂU VÀ CHÍNH XÁC HƠN BẰNG CÁCH SAU
console.log(
  (age = 18
    ? "Bạn đã đủ 18 tuổi để xem nội dung này!"
    : "Bạn chưa đủ 18 tuổi để xem nội dung này!"),
);

// VÍ DỤ THỰC TẾ
// ĐỐI VỚI TRƯỜNG HỢP NÀY NẾU isLoggedIn là true cho nên sẽ hiện nút đăng nhập
// còn nếu isLoggedIn là false thì sẽ hiện
function App() {
  const isLoggedIn = true;
  return (
    <div>
      {isLoggedIn ? <button>Đăng Xuất</button> : <button>Đăng Nhập</button>}
    </div>
  );
}

// Ngoài ra còn có toán tử and (&&)
// được sử dụng như sau
// nếu như vế bên trái của and có giá trị là truthy thì hàm sẽ hiện nút đăng nhập bên dưới
// ngược lại giá trị là falsy thì hàm sẽ bị bỏ qua
function LoggIn() {
  const isLoggedIn = true;
  return isLoggedIn && <button>Đăng Nhập</button>;
}

// ngoài ra còn toán tử OR (||)
// được sử dụng như sau:
// nếu như vế bên trái của || là false thì react sẽ render nút đăng nhập
function LoggIn() {
  const isLoggedIn = true;
  return isLoggedIn || <button>Đăng Nhập</button>;
}

// thêm một toán tử nữa là ??
// nhìn ví dụ bên dưới để hiểu hơn
// đối với toán tử này vế bên phải của ?? chạy
// nếu vế bên trái của hàm có giá trị là null hoặc undefined còn khi vế bên trái là những giá trị khác thì nó sẽ
// render ra chính giá trị của vế trái
// TRƯỜNG HỢP 1
function LoggIn2() {
  const isLoggedIn = false;
  return isLoggedIn ?? <button>Đăng Nhập</button>;
}
// trường hợp 1 sẽ render ra FALSE

// TRƯỜNG HỢP 2
function LoggIn() {
  const isLoggedIn = null;
  return isLoggedIn ?? <button>Đăng Nhập</button>;
}
// TRƯỜNG HỢP 2 SẼ RENDER RA NÚT ĐĂNG NHẬP
// TRƯỜNG HỢP 3
function LoggIn() {
  const isLoggedIn = undefined;
  return isLoggedIn ?? <button>Đăng Nhập</button>;
}
