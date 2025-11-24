import webpack, { type Configuration } from 'webpack'
import HTMLWebpackPlugin from "html-webpack-plugin";
import MiniCssExtractPlugin from "mini-css-extract-plugin";
import ReactRefreshWebpackPlugin from '@pmmmwh/react-refresh-webpack-plugin'
import { BundleAnalyzerPlugin } from "webpack-bundle-analyzer";
import { type IWebpackOptions } from "./types";

export const plugins = ({
  paths,
  mode,
  withAnalyzer,
  globalVariables
}: IWebpackOptions): Configuration['plugins'] => {
  const isDev = mode === 'development';
  const isProd = mode === 'production';
  const plugins: Configuration['plugins'] = [
    new HTMLWebpackPlugin({
      template: paths.html,
      publicPath: '/'
    })
  ]

  const globalVariablesKeys = Object.keys(globalVariables);

  if (isProd) {
    plugins.push(
      new MiniCssExtractPlugin({
        filename: '[name]-[contenthash].css',
        ignoreOrder: true,
      })
    );
  }

  if (isDev) {
    plugins.push(
      new ReactRefreshWebpackPlugin(),
      new webpack.HotModuleReplacementPlugin(),
    )
  }

  if (globalVariablesKeys.length) {
    plugins.push(
      new webpack.DefinePlugin(
        globalVariablesKeys.reduce((a, v) => {
          return { ...a, [v]: JSON.stringify(globalVariables[v]) };
        }, {})
      )
    )
  }

  if (withAnalyzer) {
    plugins.push(new BundleAnalyzerPlugin())
  }

  return plugins
}
