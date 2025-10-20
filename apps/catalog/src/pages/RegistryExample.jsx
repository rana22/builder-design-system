import React from "react";
import { UI_REGISTRY } from "../ui-registry";

export default function RegistryExample() {
  const Cmp = UI_REGISTRY["Button"];        // dynamic lookup
  return <Cmp label="Click me" variant="neutral" />;
}
