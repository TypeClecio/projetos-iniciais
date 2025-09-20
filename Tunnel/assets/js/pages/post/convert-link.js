/* Captura de ID Video em diferentes formatos de URL
-----------------------------------------------------------------------------------------------------------------------------*/

function linkToID(url) {
  if (url.includes("?v=")) {
    const result = url.split("?v=")[1]?.slice(0, 11) ?? false;
    return result.length === 11 ? result : false;
  } else if (url.includes("?si=")) {
    const result = url.split("/")[3]?.split("?si=")[0]?.slice(0, 11) ?? false;
    return result.length === 11 ? result : false;
  } else {
    return false;
  }
}

export { linkToID };
