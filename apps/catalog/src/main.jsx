// import React, { useEffect, useState } from "react";
// import ReactDOM from "react-dom/client";
// import { builder, Builder, BuilderComponent } from "@builder.io/react";


// builder.init(import.meta.env.VITE_BUILDER_API_KEY);

// function Page() {
//   const [content, setContent] = useState(null);
//   const urlPath = window.location.pathname || "/";
//   useEffect(() => {
//     builder
//       .get("page", { userAttributes: { urlPath } }) // fetch by current path
//       .promise()
//       .then(setContent)
//       .catch(console.error);
//   }, [urlPath]);

//   // Render Builder in edit/preview even if content is null (best practice)
//   if (!content && !Builder.isEditing && !Builder.isPreviewing) {
//     return <div>Not found</div>;
//   }

//   return (
//       <div>
//         <p>Catalog</p>
//         <BuilderComponent model="page" content={content} />
//       </div>
//     );
// }

// ReactDOM.createRoot(document.getElementById("root")).render(<Page />);
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import BuilderPage from "./BuilderPage.jsx";
import "./builder-register.js";

function App() {
  return (
    <BrowserRouter /* basename="/optional-basepath" */>
      <Routes>
        {/* Home / landing */}
        <Route path="/" element={<BuilderPage model="page" />} />

        {/* Design system pages (two examples) */}
        <Route path="/design-system" element={<BuilderPage model="page" />} />
        <Route path="/design-system/:name" element={<BuilderPage model="page" />} />

        {/* Catch-all → Builder-managed pages */}
        <Route path="/*" element={<BuilderPage model="page" />} />

        {/* Or redirect unknowns to home (pick one approach) */}
        {/* <Route path="*" element={<Navigate to="/" replace />} /> */}
      </Routes>
    </BrowserRouter>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
