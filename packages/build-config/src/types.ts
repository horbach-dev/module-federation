interface IPaths {
  src: string;
  entry: string;
  html: string;
  output: string;
}

export interface IWebpackOptions {
  port: number;
  paths: IPaths;
  mode: 'development' | 'production';
  withAnalyzer?: boolean;
  globalVariables: Record<string, any>
}
