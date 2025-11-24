import path from "path";
import webpack, { type Configuration } from "webpack";
import { buildConfig } from "@packages/build-config";
import jsonPackage from './package.json'

type TEnv = {
  mode?: "development" | "production";
  withAnalyzer?: boolean;
  port?: number;
  FIRST_SERVICE_URL: string;
  SECOND_SERVICE_URL: string;
}

export default ({
  mode = 'development',
  withAnalyzer,
  port = 8080,
  FIRST_SERVICE_URL = 'http://localhost:8081',
  SECOND_SERVICE_URL = 'http://localhost:8082',
}: TEnv) => {
  const config: Configuration = buildConfig({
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
    name: 'host',
    filename: 'remoteEntry.js',
    remotes: {
      first: `first@${FIRST_SERVICE_URL}/remoteEntry.js`,
      second: `second@${SECOND_SERVICE_URL}/remoteEntry.js`,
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
