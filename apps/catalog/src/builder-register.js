import { Builder } from "@builder.io/react";
import ComponentDemo from "./ComponentDemo";

Builder.registerComponent(ComponentDemo, {
  name: "Component Demo",
  inputs: [
    // { name: "componentName", type: "string", enum: UI_NAMES, defaultValue: "Button" },
    { name: "props", type: "object", defaultValue: { label: "Click me" } },
    { name: "showFrame", type: "boolean", defaultValue: true }
  ]
});

// (Optional) expose UI components directly for quick drag-drop:
// import { Button, Card } from "@acme/ui";
// console.log("[builder] registering UI Button");
// Builder.registerComponent(Button, {
//   name: "UI Button",
//   inputs: [
//     { name: "label", type: "text", defaultValue: "Click me" },
//     { name: "variant", type: "string", enum: ["primary","neutral"], defaultValue: "primary" }
//   ]
// });

// Builder.registerComponent(Card, {
//   name: "UI Card",
//   inputs: [
//     { name: "title", type: "text", defaultValue: "Card" },
//     { name: "children", type: "uiBlocks" }
//   ]
// });
