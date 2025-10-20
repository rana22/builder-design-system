import React, { useEffect, useState } from "react";
import ReactDOM from "react-dom/client";
import { builder, Builder, BuilderComponent } from "@builder.io/react";
import "./builder-register.js";

builder.init(import.meta.env.VITE_BUILDER_API_KEY);

function Page() {
  const [content, setContent] = useState(null);
  const urlPath = window.location.pathname || "/";
  useEffect(() => {
    builder
      .get("page", { userAttributes: { urlPath } }) // fetch by current path
      .promise()
      .then(setContent)
      .catch(console.error);
  }, [urlPath]);

  // Render Builder in edit/preview even if content is null (best practice)
  if (!content && !Builder.isEditing && !Builder.isPreviewing) {
    return <div>Not found</div>;
  }

  return (
    <div>
      <p>produce</p>
      <BuilderComponent model="page" content={content} />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<Page />);