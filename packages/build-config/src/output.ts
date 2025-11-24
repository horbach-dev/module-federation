import type { IWebpackOptions } from "./types";

export const output = ({ paths, mode }: IWebpackOptions) => {
  const isDev = mode === 'development'
  return {
    path: paths.output,
    filename: isDev ? '[name].js' : '[name]-[contenthash].js',
    clean: true,
  }
}
