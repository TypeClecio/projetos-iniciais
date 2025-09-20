import { postData } from "../../global/postData.js";
import { getProductId } from "./request.js";

async function unload({ visitors = 0, interested = 0 }) {
  if (!visitors || !interested) return;

  const data = {
    page: {
      visitors: (visitors += 1),
      interested: interested,
    },
  };
  const method = "PATCH";
  const endpoint = `http://localhost:3000/products/${ getProductId() }`;

  await postData(method, endpoint, data);
}

export { unload };
