// import { defineConfig } from "vite";
// import react from "@vitejs/plugin-react";
// import tailwindcss from "@tailwindcss/vite";
// import path from "path";

// export default defineConfig({
//   plugins: [react(), tailwindcss()],
//   resolve: {
//     alias: {
//       "@": path.resolve(__dirname, "./src"),
//     },
//   },
//   build: {
//     lib: {
//       entry: path.resolve(__dirname, "src/index.ts"),
//       name: "EaseUI",
//       fileName: (format) => `easeui.${format}.js`,
//     },
//     cssCodeSplit: true,
//     rollupOptions: {
//       external: ["react", "react-dom"],
//       output: {
//         globals: {
//           react: "React",
//           "react-dom": "ReactDOM",
//         },
//       },
//     },
//   },
// });

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";

export default defineConfig(({ mode }) => {
  const isDocsBuild = mode === "docs";

  return {
    plugins: [react(), tailwindcss()],

    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },

    build: isDocsBuild
      ? {
          // Normal Vite application build for Vercel
          outDir: "dist",
        }
      : {
          // Library build for npm
          lib: {
            entry: path.resolve(__dirname, "src/index.ts"),
            name: "EaseUI",
            fileName: (format) => `easeui.${format}.js`,
          },

          cssCodeSplit: true,

          rollupOptions: {
            external: ["react", "react-dom"],

            output: {
              globals: {
                react: "React",
                "react-dom": "ReactDOM",
              },
            },
          },
        },
  };
});