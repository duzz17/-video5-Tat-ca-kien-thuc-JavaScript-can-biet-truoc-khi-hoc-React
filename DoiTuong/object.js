// object - Đối Tượng
// CÚ PHÁP CỦA ĐỐI TƯỢNG
// VÍ DỤ VỀ CON MÈO
const cat = {
  name: "doraemon",
  age: 4,
  breed: "bengal",
};

// cách tạo một object cat2 với các thuộc tính gần giống với cat
const cat2 = {
  ...cat,
  breed: "angle",
};
// với mảng cũng như vậy
const nums = [1, 2, 3, 4];
const nums2 = [...nums, 5, 6, 7, 8, 9];
// tạo đối tượng dog
const dog = {
  name: "mic",
  age: 6,
  breed: "saw",
};
// CÁCH LẤY TỪNG GIÁ TRỊ CỦA OBJECT mèo RA BÊN NGOÀI
const name = cat.name;
const age = cat.age;
const breed = cat.breed;
// CÁCH VIẾT NGẮN GỌN NHẤT NHƯNG TƯƠNG TỰ
const { name1, age2, breed3 } = dog;

// CÚ PHÁP RÚT GỌN KHI TẠO OBJECT KHI CÓ CẶP KEYVALUE GIỐNG NHAU THÌ VIẾT NHƯ SAU
let chân = 2;
const people = {
  name: "Duc nguyen",
  tall: 165,
  chân,
  dream: "player football",
};
// ngoài ra nếu tạo đối tượng có data với kiểu dữ liệu dạng boolean thì không cần ghi
// còn nếu có dữ liệu là false thì bắt buộc phải ghi
const dog1 = {
  name: "mic",
  age: 6,
  good,
  //   với trường hợp này kiểu dữ liệu boolean là true
  bad: false,
  //   với trường hợp này kiểu dữ liệu boolean là false
};
