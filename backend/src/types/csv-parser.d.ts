declare module "csv-parser" {
  import { Transform } from "stream";

  interface Options {
    separator?: string;
    headers?: boolean | string[];
    skipLines?: number;
    maxRowBytes?: number;
    mapHeaders?: (args: { header: string; index: number }) => string;
    mapValues?: (args: { header: string; index: number; value: any }) => any;
  }

  function csvParser(options?: Options): Transform;

  export = csvParser;
}
