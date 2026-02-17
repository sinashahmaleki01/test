
import { Routes, Route, Link } from "react-router-dom";
import { useState } from "react";
import { Component } from "react";

// const BookData = [
//   {
//     name: "Ibn Sina",
//     src: "./1.jpg"
//   },
//   {
//     name: "fih ma fih",
//     src: "./fih-ma-fih.jpg"
//   }
// ]



// function App() {
//   const isOpen = true;
//   return (
//     <>
//       <div>
//         {
//           BookData.map((book, index) => (
//             <Book
//               key={index}
//               name={book.name}
//               src={book.src}
//             />

//           ))
//         }
//         <div>{isOpen && <p>isopen</p> }</div>
//       </div>
//     </>
//   )
// }


// function Book({ name, src }) {
//   return (
//     <div>
//       <div>{name}</div>
//       <img src={src} alt="" />
//     </div>
//   )
// }



import BookData from './data.json'



function App() {

  return (
    <>
      {
        BookData.map((book) => (
          
          <Book name = {book.name} src = {book.src} />
          
        ) )

      }
    </>
  )

}


function Book({ name, src }) {


  return (
    <>

      <h2> {name} </h2>
      <img src={src} />
     
    </>
  )
}








export default App;


