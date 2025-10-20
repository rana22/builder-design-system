// apps/catalog/src/pages/Example.jsx
import React from "react";
import { Button } from "@acme/ui";

export default function Example() {
  return (
    <div>
      <h2>Direct import</h2>
      <Button label="Save" variant="primary" onClick={() => alert("Saved")} />
    </div>
  );
}
