import MiniCssExtractPlugin from "mini-css-extract-plugin";
import type { IWebpackOptions } from "./types";

export const loaders = ({ mode }: IWebpackOptions) => {
  const isDev = mode === 'development';
  return [
    {
      test: /\.s?css$/,
      use: [
        isDev ? 'style-loader' : MiniCssExtractPlugin.loader,
        "css-loader",
        {
          loader: 'postcss-loader',
          options: {
            postcssOptions: {
              plugins: ['autoprefixer'],
            },
          },
        },
        "sass-loader",
      ],
    },
    {
      test: /\.[jt]sx?$/,
      exclude: /node_modules/,
      include: [/src/],
      use: {
        loader: 'esbuild-loader',
        options: {
          loader: 'tsx',
          target: 'es2015',
        },
      },
    },
    {
      test: /\.(png|svg|jpg|jpeg|gif)$/i,
      type: 'asset/resource',
    },
    {
      test: /\.(woff|woff2|eot|ttf|otf)$/i,
      type: 'asset/resource',
    },
  ]
}
