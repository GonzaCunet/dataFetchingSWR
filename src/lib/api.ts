const BASEURL = "www.vercel.gonza/miejercicio";
export async function fetchAPI(input: any) {
  const url = BASEURL + input;
  const checkToken = localStorage.getItem("token");
  if (!checkToken) {
    throw Error("Unauthorized");
  }
  const response = await fetch(url, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${checkToken}`,
    },
  });
  if (response.status >= 200 || response.status < 300) {
    return response.json();
  }
  throw Error("Error in request");
}
