import { App } from "@capacitor/app";
import { Capacitor } from "@capacitor/core";
import "../src/main.js";

// Android's hardware/gesture back dismisses a panel before leaving the office.
if (Capacitor.getPlatform() === "android") {
  App.addListener("backButton", () => {
    const dialog = document.querySelector("dialog[open]");
    if (dialog) dialog.close();
    else App.minimizeApp();
  });
}
