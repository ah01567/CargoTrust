import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

const interruptedMediaMessage = "The play() request was interrupted because the media was removed from the document";

function isInterruptedMediaError(value: unknown) {
  if (value instanceof Error) {
    return value.message.includes(interruptedMediaMessage);
  }

  return typeof value === "string" && value.includes(interruptedMediaMessage);
}

window.addEventListener("unhandledrejection", (event) => {
  if (isInterruptedMediaError(event.reason)) {
    event.preventDefault();
  }
});

window.addEventListener("error", (event) => {
  if (isInterruptedMediaError(event.error) || event.message.includes(interruptedMediaMessage)) {
    event.preventDefault();
  }
});

const nativeMediaPlay = HTMLMediaElement.prototype.play;

HTMLMediaElement.prototype.play = function playWithScannerTeardownGuard() {
  const playRequest = nativeMediaPlay.call(this);

  return playRequest.catch((error) => {
    if (isInterruptedMediaError(error)) {
      return;
    }

    throw error;
  });
};

createRoot(document.getElementById("root")!).render(<App />);
