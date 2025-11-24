import path from "path";
import { buildConfig } from "@packages/build-config";
import webpack from "webpack";
import jsonPackage from './package.json';

type TEnv = {
  mode?: "development" | "production";
  withAnalyzer?: boolean;
  port?: number;
}

export default ({ mode = 'development', withAnalyzer, port = 8082 }: TEnv) => {
  const config = buildConfig({
    mode,
    withAnalyzer,
    port,
    globalVariables: {
      __CONFIG__: {
        value: 1,
        label: 'one'
      }
    },
    paths: {
      src: path.resolve('./src'),
      entry: path.resolve('./src/index.tsx'),
      output: path.resolve('./build'),
      html: path.resolve('./public/index.html'),
    },
  })

  config.plugins?.push(new webpack.container.ModuleFederationPlugin({
    name: 'second',
    filename: 'remoteEntry.js',
    exposes: {
      './Router': './src/app/Router.tsx',
    },
    shared: {
      ...jsonPackage.dependencies,
      react: {
        eager: true,
        requiredVersion: jsonPackage.dependencies.react,
      },
      'react-router-dom': {
        eager: true,
        requiredVersion: jsonPackage.dependencies['react-router-dom'],
      },
      'react-dom': {
        eager: true,
        requiredVersion: jsonPackage.dependencies['react-dom'],
      }
    }
  }))

  return config
}
