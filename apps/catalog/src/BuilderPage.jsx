import React, { useEffect, useState } from "react";
import { useLocation, useParams } from "react-router-dom";
import { builder, Builder, BuilderComponent } from "@builder.io/react";
import "./builder-register.js";

// init once (already done elsewhere is fine)
builder.init(import.meta.env.VITE_BUILDER_API_KEY);

export default function BuilderPage({ model = "page" }) {
  const { pathname } = useLocation();
  const params = useParams(); // useful if you target by route params in Builder
  const [content, setContent] = useState(null);

  useEffect(() => {
    let mounted = true;
    builder
      .get(model, { userAttributes: { urlPath: pathname, ...params } })
      .promise()
      .then((res) => mounted && setContent(res))
      .catch(console.error);
    return () => { mounted = false; };
  }, [model, pathname, JSON.stringify(params)]);

  if (!content && !Builder.isEditing && !Builder.isPreviewing) {
    return (
      <div style={{ padding: 16 }}>
        App running — no Builder content for <code>{pathname}</code> yet.
      </div>
    );
  }
  return <BuilderComponent model={model} content={content} />;
}
