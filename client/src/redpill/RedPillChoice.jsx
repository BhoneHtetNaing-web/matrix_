// RedPillChoice.jsx
export default function RedPillChoice({ onChooseRed, onChooseBlue }) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center bg-black text-green-400 z-50">
      <h1 className="text-4xl mb-10">Choose your destiny</h1>
      <div className="flex gap-10">
        <button
          className="px-6 py-3 bg-red-600 rounded hover:bg-red-800 transition"
          onClick={onChooseRed}
        >
          🔴 Take the Red Pill
        </button>
        <button
          className="px-6 py-3 bg-blue-600 rounded hover:bg-blue-800 transition"
          onClick={onChooseBlue}
        >
          🔵 Take the Blue Pill
        </button>
      </div>
    </div>
  );
}

// import { useEffect } from 'react';

// export default function RedPillChoice({ onChoose }) {
//   useEffect(() => {
//     document.body.classList.add("fade-in");
//   }, []);

//   return (
//     <div className="flex flex-col items-center justify-center h-screen text-green-400" style={{ textAlign: "center", paddingTop: "20vh" }}>
//       <h1 className="text-3xl mb-10">Choose your destiny.</h1>

//       <div className="flex gap-10" style={{ marginTop: 40 }}>
//         <button
//           className="px-6 py-3 bg-red-600 rounded"
//           onClick={() => onChoose("red")}
//           style={{
//             background: "red",
//             color: "black",
//             padding: "15px 40px",
//             marginRight: 20,
//             fontWeight: "bold",
//             cursor: "pointer",
//           }}
//         >
//           🔴 TAKE RED PILL
//         </button>

//         <button
//          className="px-6 py-3 bg-blue-600 rounded"
//           onClick={() => onChoose("blue")}
//           style={{
//             background: "blue",
//             color: "white",
//             padding: "15px 40px",
//             fontWeight: "bold",
//             cursor: "pointer",
//           }}
//         >
//           🔵 TAKE BLUE PILL
//         </button>
//       </div>
//     </div>
//   );
// }
