
const path = require("path")
const HtmlWebpackPlugin = require("html-webpack-plugin")
const { watchFile } = require("fs")

module.exports = {
    mode: "development",
    entry: "./src/logic/index.js",
    output: {
        filename: "main.js",
        path: path.resolve(__dirname, "dist"),
        clean: true,
    },
    plugins: [
        new HtmlWebpackPlugin({
            template: "./src/templates/template.html",
        })
    ],
    module: {
        rules: [
            {
                test: /\.css$/i,
                use: ["style-loader", "css-loader"]
            },
            {
                test: /\.html$/i,
                loader: "html-loader",
            },
            {
                test: /\.(png|jpeg|jpg)$/i,
                type: "asset/resource"
            }
        ],
    },
    devtool: "eval-source-map",
    devServer: { watchFiles: "./src/templates/template.html"},
};