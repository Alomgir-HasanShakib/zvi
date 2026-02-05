// import React from "react";
// import { Link } from "react-router-dom";
// import logo from "../../assets/logo/1714770644226.jpeg";
// const Signup = () => {
//   const handleSubmit = (e) => {
//     e.preventDefault();
//     const form = new FormData(e.currentTarget);
//     const name = form.get("name");
//     const email = form.get("email");
//     const password = form.get("password");
//     const confirmPass = form.get("confirmPass");
//     const postUserData = {
//       name,
//       email,
//       password,
//     };
//     console.log(postUserData);
//     // fetch("", {
//     //   method: "PUSH",
//     //   headers: { "content-type": "application/json" },
//     //   body: JSON.stringify(postUserData),
//     // })
//     //   .then((res) => res.json())
//     //   .then((data) => {
//     //     if (data > 0) {
//     //       alert("success");
//     //     }
//     //   });
//   };
//   return (
//     <div className="flex min-h-screen items-center justify-center bg-gray-100">
//       {/* Container */}
//       <div className="flex flex-col-reverse md:flex-row w-full max-w-4xl overflow-hidden rounded-lg bg-white shadow-md">
//         {/* Left Side */}
//         <div className="flex md:w-1/2 flex-col items-center justify-center p-10">
//           <img src="" alt="Logo" className="mb-4 h-16 w-16" />
//           <h1 className="mb-6 text-2xl font-bold text-gray-700">
//             Stelleronix Signup Panel
//           </h1>
//           <form onSubmit={handleSubmit} className="w-full">
//             {/* Full Name */}
//             <div className="mb-4">
//               <label
//                 htmlFor="name"
//                 className="block text-sm font-semibold text-gray-600"
//               >
//                 Full Name
//               </label>
//               <input
//                 name="name"
//                 type="text"
//                 id="name"
//                 className="w-full rounded border border-gray-300 px-4 py-2 text-sm focus:border-blue-400 focus:outline-none focus:ring"
//                 placeholder="Your Full Name"
//               />
//             </div>

//             {/* Email */}
//             <div className="mb-4">
//               <label
//                 htmlFor="email"
//                 className="block text-sm font-semibold text-gray-600"
//               >
//                 Email
//               </label>
//               <input
//                 name="email"
//                 type="email"
//                 id="email"
//                 className="w-full rounded border border-gray-300 px-4 py-2 text-sm focus:border-blue-400 focus:outline-none focus:ring"
//                 placeholder="demoemail@example.com"
//               />
//             </div>

//             {/* Password */}
//             <div className="mb-4">
//               <label
//                 htmlFor="password"
//                 className="block text-sm font-semibold text-gray-600"
//               >
//                 Password
//               </label>
//               <input
//                 name="password"
//                 type="password"
//                 id="password"
//                 className="w-full rounded border border-gray-300 px-4 py-2 text-sm focus:border-blue-400 focus:outline-none focus:ring"
//                 placeholder="type your Password"
//               />
//             </div>

//             {/* Confirm Password */}
//             <div className="mb-6">
//               <label
//                 htmlFor="confirmPassword"
//                 className="block text-sm font-semibold text-gray-600"
//               >
//                 Confirm Password
//               </label>
//               <input
//                 name="confirmPass"
//                 type="password"
//                 id="confirmPassword"
//                 className="w-full rounded border border-gray-300 px-4 py-2 text-sm focus:border-blue-400 focus:outline-none focus:ring"
//                 placeholder="Confirm Password"
//               />
//             </div>

//             {/* Signup Button */}
//             <button
//               type="submit"
//               className="w-full rounded bg-blue-500 px-4 py-2 text-sm font-bold text-white hover:bg-blue-600 focus:outline-none focus:ring"
//             >
//               SIGN UP
//             </button>
//           </form>

//           {/* Already have an account */}
//           <p className="mt-4 text-md text-gray-600">
//             Already have an account?{" "}
//             <Link
//               to={`/signIn`}
//               className="text-blue-500 hover:underline focus:outline-none font-bold"
//             >
//               SignIn
//             </Link>
//           </p>
//         </div>

//         {/* Right Side */}
//         <div className=" md:w-1/2 bg-blue-300 flex flex-col items-center justify-center p-10">
//           <img
//             src="https://via.placeholder.com/200"
//             alt="Illustration"
//             className="h-40 w-40"
//           />
//           <h2 className="mt-4 text-xl font-bold text-blue-500">
//             Join the Community!
//           </h2>
//           <p className="mt-2 text-center text-sm text-blue-500">
//             Create your account to unlock all features.
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Signup;
