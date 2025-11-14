import { mount, unmount } from "svelte";
import App from "./popup/App.svelte";

export default defineContentScript({
  matches: ["*://*.x.com/*"],
  cssInjectionMode: "ui",

  async main(ctx) {
    const ui = await createShadowRootUi(ctx, {
      name: "focus-ui",
      position: "inline",
      anchor: "body",

      onMount: (container) => {
        container.classList.add(
          "absolute",
          "left-0",
          "top-0",
          "w-100",
          "h-screen",
          "z-999"
        );
        return mount(App, { target: container });
      },
      onRemove: (app) => {
        unmount(app!);
      },
    });

    ui.mount();
  },
});
