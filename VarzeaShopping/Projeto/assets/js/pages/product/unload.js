import { postData } from "../../global/postData.js";
import { getProductId } from "./request.js";

async function unload({ visitors = 1, interested = 1 }) {
  if (!visitors || !interested) return;

  const data = {
    page: {
      visitors: (visitors += 1),
      interested: interested,
    },
  };
  const method = "PATCH";
  const endpoint = `http://192.168.1.2:3000/products/${ getProductId() }`;

  await postData(method, endpoint, data);
}

export { unload };
