import type { Configuration } from 'webpack'
import type { IWebpackOptions } from "./types";
import { output } from "./output";
import { plugins } from "./plugins";
import { loaders } from "./loaders";
import { resolvers } from "./resolvers";
import { devServer } from "./devServer";

export function buildConfig (options: IWebpackOptions): Configuration {
  const isDev = options.mode === 'development';
  return {
    mode: options.mode,
    entry: options.paths.entry,
    output: output(options),
    plugins: plugins(options),
    module: { rules: loaders(options) },
    resolve: resolvers(options),
    devtool: isDev ? 'eval-cheap-module-source-map' : false,
    devServer: isDev ? devServer(options) : undefined,
    performance: {
      maxEntrypointSize: 300000,
      maxAssetSize: 300000
    }
  }
}
