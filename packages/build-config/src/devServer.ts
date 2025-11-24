import type { Configuration } from  'webpack-dev-server'
import type { IWebpackOptions } from "./types";

export const devServer = ({ port }: IWebpackOptions): Configuration => {
  return {
    port,
    open: true,
    historyApiFallback: true,
    hot: true,
  }
}
