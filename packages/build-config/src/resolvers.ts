import type { Configuration } from 'webpack'
import type { IWebpackOptions } from "./types";

export const resolvers = (options: IWebpackOptions): Configuration['resolve'] => {
  return {
    extensions: ['.tsx', '.ts', '.js'],
    alias: {
      '@': options.paths.src
    }
  }
}
