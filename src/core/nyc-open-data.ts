import createApiQuery from "./utils/create-api-query";

export const metadataUrl = "https://data.cityofnewyork.us/api/views/metadata/v1/tvpp-9vvx.json";

export function eventsUrl() {
  const query = createApiQuery({ limit: "100" });
  return encodeURI(`https://data.cityofnewyork.us/resource/tvpp-9vvx.json${query}`);
}
