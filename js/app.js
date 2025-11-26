// MASALA SHARTI:
// data massivida har bir element: { name: "Ali", value: "123abc456" }
// Siz value dan faqat raqamlarni chiqaring (replace() + regex yoki filter),
// raqamlarni Number ga o'tkazing (parseInt),
// va {name, numericValue} formatida qaytaring.
// extractNumbers nomli funksiya yozing.
// =====================================================
//
// TUSHUNTIRISH:
// 1. map() yordamida value dan raqamlarni chiqaring (replace(/[a-z]/g, "")).
// 2. parseInt() bilan Number ga o'tkazing.
// 3. {name, numericValue} formatida massiv qaytaring.
//
// Ishlatiladigan metodlar: map(), replace() + regex, parseInt(), Object literal.
// INPUT (misol):
// const data35 = [
//   { name: "Ali", value: "123abc456" },
//   { name: "Gulsara", value: "789xyz012" },
// ];

// // CODE SNIPPET (YOZILMAYDI â€” siz yozing):
// function extractNumbers(data) {
// return data.map((item) => {            => map HOF calback qabul qiladi va item db nom berdim. Agar nom bermasam callback ishlamaydi.

// const onlyNumbers = item.value.replace(/[^0-9]/g, "");     => /[^0-9] buni vazifasi 0 dan 9 gacha bolgan raqamlar qabul qladi.
//                                                               g esa  matnni hamma joyidan qidiradi

//     const numericValue = parseInt(onlyNumbers);

//     return {
//       name: item.name,                      => name eski qiymatni oladi
//       numericValue: numericValue,           => ajratib olgan raqamlarim
//     };
//   });
// }

// console.log(extractNumbers(data35));        => funksiya (data 35)massivni qabul qildi va manga yangi massiv qaytarib berdi.
