// 1. Oddiy ro‘yxat chiqarish

// Maqsad: mapping bilan ishlashni mustahkamlash.
// Topshiriq:
// songs degan massiv berilgan bo‘lsin:
// Bu massivni map orqali ekranga <li> elementlar shaklida chiqar.

// const songs = ["Yalla", "Bolalar", "Shoxrux", "Sevara"];

// function App() {
//   return (
//   <div>
//     {songs.map((el) => {
//       return (
//         <div>
//           <ul>
//             <li>{el}</li>
//           </ul>
//         </div>
//       )
//     })}
//   </div>
//   )
// }

// export default App



// 2. Props orqali ma’lumot uzatish

// Maqsad: propsni ishlatish.
// Topshiriq:
// UserCard degan component yarat. U name va age propslarini qabul qiladi.
// App componentda 3 ta UserCardni turli foydalanuvchilar bilan chiqarsin.

// import UserCard from "./components/User.Card"

// function App() {
//   return (
//     <div>
//       <UserCard name="Ali" age="20" />
//       <UserCard name="Laylo" age="19" />
//       <UserCard name="Qulpiniso" age="55" />
//     </div>
//   )
// }

// export default App



// 3. Shartli render (conditional rendering)

// Maqsad: if yoki ternary operator orqali elementlarni yashirish/ko‘rsatish.
// Topshiriq:
// isLoggedIn degan true/false qiymat bor.
// Agar true bo‘lsa — “Xush kelibsiz, foydalanuvchi!” yozuvi chiqsin.
// Agar false bo‘lsa — “Iltimos, tizimga kiring!” yozuvi chiqsin.

// const LoggedIn = false;

// function App() {
//   return (
//     <div>
//       {LoggedIn ? (<h1>Hush kelibsiz</h1>) : (<h1>Tizimga kiring</h1>)}
//     </div>
//   )
// }

// export default App




// 4. Children bilan ishlash

// Maqsad: props.childrenni tushunish.
// Topshiriq:
// Card degan component yarat.
// U ichiga yozilgan har qanday elementni (children) o‘z ichida ko‘rsatsin.

// import UserCard from "./components/User.Card"

// function App() {
//   return (
//     <div>
//       <UserCard>
//         <h2>Hello World</h2>
//         <p>Bu card ichidagi matn</p>
//       </UserCard>
//     </div>
//   )
// }

// export default App




// 5. Ro‘yxatdan foydalanuvchi tanlash

// Maqsad: mapping + conditional rendering.
// Topshiriq:
// users massivini chiqargin.
// Har bir foydalanuvchi ustiga bosilganda, uning selected holatini o‘zgartir.
// Agar selected bo‘lsa, ism yonida “✅” chiqsin.

// const users = [{selected: true, name: "Ali",}, {selected: false, name: "Laylo"}, {selected: true, name: "Javohir"}]

// function App() {
//   return (
//     <div>
//       {users.map((el) => {
//         return (
//           el.selected ? (<p>✅{el.name}</p>) : (<p>{el.name}</p>)
//         )
//       })}
//     </div>
//   )
// }

// export default App




// 6. Children va props kombinatsiyasi

// Maqsad: children + propsni birgalikda ishlatish.
// Topshiriq:
// AlertBox componentini yarat:

// type propsi (success, error, warning) bo‘lsin

// ichiga yozilgan children matnini chiqaradi

// type ga qarab fon rangi o‘zgarsin (masalan, yashil, qizil, sariq)

// import UserCard from "./components/User.Card"

// function App() {
//   return (
//     <div>
//       <UserCard type="success">
//         <p>Malumot saqlandi!</p>
//       </UserCard>
//     </div>
//   )
// }

// export default App





// 7. Bo‘sh massiv uchun shartli render

// Maqsad: mapping + conditional rendering mashqi.
// Topshiriq:
// Agar products massiv bo‘sh bo‘lsa — “Hozircha mahsulot yo‘q 😢” deb chiqsin.
// Agar bo‘sh bo‘lmasa — map bilan mahsulotlarni chiqarsin.

// const products = ["olma","nok","uzum"];

// function App() {
//   return (
//     <div>
//       {products ? products.map((el) => {
//         return (
//           <p>{el}</p>
//         )
//       }) : (<p>Mahsulot yoq</p>)}
//     </div>
//   )
// }

// export default App




// 8. Commentlar tizimi (nested children)

// Maqsad: children orqali ichma-ich elementlar ishlatish.
// Topshiriq:
// Comment component yarat.
// U foydalanuvchi ismi va matnini chiqaradi.
// Agar ichida boshqa Comment bo‘lsa — u “javob sifatida” pastda chiqsin.

// import UserCard from "./components/User.Card"

// function App() {
//   return (
//     <div>
//      <UserCard name="Ali" text="Salom">
//       <UserCard name="Laylo" text="Hush kelibsiz"/>
//      </UserCard>
//     </div>
//   )
// }

// export default App





// 9. Dynamic rendering (conditional + map + props)

// Maqsad: barcha mavzularni birlashtirish.
// Topshiriq:
// TodoList component yarat:

// Har bir tododa title va completed bor

// completed bo‘lsa — ustiga chizilgan bo‘lsin

// Ro‘yxat bo‘sh bo‘lsa — “Hali vazifalar yo‘q!” chiqsin

// TodoItem degan alohida componentga props orqali ma’lumot uzat

// const todos = [
//   { title: "React organish", completed: true },
//   { title: "Kitob oqish", completed: false },
//   { title: "Sport bilan shugullanish", completed: true }
// ]

// function App() {
//   return (
//     <div>
//       {todos.map((el) => {
//         return (
//           el.completed ? (<p>✅{el.title}</p>) : (<p>{el.title}</p>)
//         )
//       })}
//     </div>
//   )
// }

// export default App




// 10. Dynamic card rendering with children

// Maqsad: props, children, conditional rendering va mappingni birlashtirish.
// Topshiriq:
// CardList componenti cards massivini qabul qiladi.
// Har bir Card quyidagi tarkibda chiqadi:

// title

// description

// Agar highlighted: true bo‘lsa — Cardga maxsus class qo‘shilsin (highlighted)

// Card ichidagi children orqali button yoki boshqa elementlar uzatiladi.
