// arrow function - hàm mũi tên
// CÁCH ĐẶT TÊN TRUYỀN THỐNG
function abc() {
  // logic
}

// CÁCH VIẾT THEO HÀM MŨI TÊN
const abc = () => {
  // logic
};
// // arrow function - hàm mũi tên
// CÁCH ĐẶT TÊN TRUYỀN THỐNG
function abc() {
  // logic
}

// VÍ DỤ
<button
  onClick={
    () => {
      console.log("clicked!");
    }
    //phần ()=>{console.log('clicked!')}    trong đoạn trên được gọi là hàm ẩn danh không có tên
  }
>
  Click me
</button>;
