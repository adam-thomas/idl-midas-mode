import path from "node:path";
import { fileURLToPath } from "url";
import webpack from "webpack";


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


export default (env: { production: boolean }): webpack.Configuration => {
  return {
    entry: path.resolve(__dirname, "js/main.tsx"),
    mode: env.production ? "production" : "development",
    module: {
      rules: [
        {
          test: /\.css$/,
          use: [
            {
              loader: "style-loader", // creates style nodes from JS strings
            },
            {
              loader: "css-loader", // translates CSS into CommonJS
            },
          ],
        },
        {
          test: /\.(js|ts|tsx)?$/,
          use: "ts-loader",
          exclude: /node_modules/,
        },
      ],
    },
    resolve: {
      extensions: [".tsx", ".ts", ".js"],
    },
    output: {
      filename: "main.js",
      path: path.resolve(__dirname, "build"),
    },
    plugins: [
      new webpack.EnvironmentPlugin({
        base_path: (
          env.production
            ? "https://adam-thomas.github.io/idl-midas-mode"
            : "file://" + path.resolve(__dirname, "index.html")
        ),
        allow_unsafe_file_access: !env.production,
      })
    ],
    watch: !env.production,
  }
};
