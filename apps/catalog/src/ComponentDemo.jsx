import React from "react";
import { Button } from "@builder.io/react";

export default function ComponentDemo({ componentName="Button", props={}, showFrame=true }) {
  const Cmp = Button;
  if (!Cmp) return <div>Unknown component: {componentName}</div>;
  return (
    <div style={ showFrame ? { border:"1px solid #eee", padding:16, borderRadius:8 } : {} }>
      <Cmp {...props} />
    </div>
  );
}
