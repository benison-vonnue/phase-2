import { readFile, writeFile } from "node:fs/promises";
import { HTTPError, TicketJSON } from "./types";

export const fetchJSON = async () => {
  try {
    const file = await readFile(`./tickets.json`, "utf8");
    return JSON.parse(file);
  } catch (e) {
    throw new HTTPError("Internal Server Error", 500);
  }
};

export const updateJSON = async (data: TicketJSON) => {
  try {
    const promise = await writeFile("./tickets.json", JSON.stringify(data));
    return promise;
  } catch (e) {
    throw new HTTPError("Internal Server Error", 500);
  }
};
