import { makeRouteHandler } from "@keystatic/next/route-handler";
import config from "@root/keystatic.config";

export const { POST, GET } = makeRouteHandler({ config });
