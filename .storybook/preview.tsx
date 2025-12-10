import type { Preview } from "@storybook/react";
import * as React from "react";
import "../app/globals.css";

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    backgrounds: {
      disable: true,
    },
  },
  globalTypes: {
    theme: {
      name: "Theme",
      description: "Global theme for components",
      defaultValue: "light",
      toolbar: {
        icon: "paintbrush",
        items: [
          { value: "light", title: "Light" },
          { value: "dark", title: "Dark" },
        ],
        dynamicTitle: true,
      },
    },
  },
  decorators: [
    (Story, context) => {
      const theme = context.globals.theme || "light";
      const isFullscreen = context.parameters.layout === "fullscreen";

      // Toggle dark class on document root - Catalyst/Tailwind handles the rest
      React.useLayoutEffect(() => {
        const root = document.documentElement;
        root.classList.toggle("dark", theme === "dark");
      }, [theme]);

      return (
        <div
          className={`flex min-h-screen w-full flex-col bg-white dark:bg-zinc-900 ${isFullscreen ? "" : "p-4"}`}
        >
          <div className="m-auto">
            <Story />
          </div>
        </div>
      );
    },
  ],
};

export default preview;
