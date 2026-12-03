/* Кодирование и декодирование персонажа для публичной ссылки (#s=...) */

function bytesToBase64Url(bytes) {
  let bin = "";
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    bin += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function base64UrlToBytes(str) {
  const b64 = str.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((str.length + 3) % 4);
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes;
}

async function streamTransform(bytes, streamCtor) {
  const ds = new streamCtor("gzip");
  const writer = ds.writable.getWriter();
  const [buf] = await Promise.all([
    new Response(ds.readable).arrayBuffer(),
    writer.write(bytes).then(() => writer.close()),
  ]);
  return new Uint8Array(buf);
}

export function stripLocalAvatarForShare(char) {
  const copy = JSON.parse(JSON.stringify(char));
  let hadLocalAvatar = false;
  const av = copy?.data?.avatar;
  if (av && typeof av === "object") {
    for (const k of ["jpeg", "webp", "png"]) {
      if (typeof av[k] === "string" && av[k].startsWith("data:")) {
        delete av[k];
        hadLocalAvatar = true;
      }
    }
    if (!Object.keys(av).length) {
      delete copy.data.avatar;
    }
  } else if (typeof av === "string" && av.startsWith("data:")) {
    delete copy.data.avatar;
    hadLocalAvatar = true;
  }
  return { strippedChar: copy, hadLocalAvatar };
}

export async function encodeShareChar(char) {
  const { strippedChar, hadLocalAvatar } = stripLocalAvatarForShare(char);
  const json = JSON.stringify(strippedChar);
  const rawBytes = new TextEncoder().encode(json);

  let token;
  if (typeof CompressionStream !== "undefined") {
    const compressed = await streamTransform(rawBytes, CompressionStream);
    token = "z" + bytesToBase64Url(compressed);
  } else {
    token = "j" + bytesToBase64Url(rawBytes);
  }

  const base =
    typeof window !== "undefined"
      ? (window.location.origin && window.location.origin !== "null"
          ? `${window.location.origin}${window.location.pathname}`
          : window.location.href.split("#")[0].split("?")[0])
      : "";

  return {
    url: `${base}#s=${token}`,
    token,
    hadLocalAvatar,
  };
}

export async function decodeShareToken(token) {
  if (!token || typeof token !== "string") throw new Error("Пустая ссылка");
  const prefix = token[0];
  const payload = token.slice(1);
  const bytes = base64UrlToBytes(payload);

  let rawBytes;
  if (prefix === "z") {
    if (typeof DecompressionStream === "undefined") {
      throw new Error("Ваш браузер не поддерживает распаковку ссылки");
    }
    rawBytes = await streamTransform(bytes, DecompressionStream);
  } else if (prefix === "j") {
    rawBytes = bytes;
  } else {
    throw new Error("Неверный формат ссылки");
  }

  const json = new TextDecoder().decode(rawBytes);
  const obj = JSON.parse(json);
  if (!obj || typeof obj !== "object" || !obj.data) {
    throw new Error("Повреждённые данные персонажа");
  }
  return obj;
}

export function getShareTokenFromLocation() {
  if (typeof window === "undefined") return null;
  const h = window.location.hash || "";
  if (h.startsWith("#s=")) return h.slice(3).trim() || null;
  const q = new URLSearchParams(window.location.search).get("s");
  return q ? q.trim() : null;
}

export function clearShareHash() {
  if (typeof window === "undefined") return;
  if (window.location.hash && window.location.hash.startsWith("#s=")) {
    try {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    } catch {
      window.location.hash = "";
    }
  }
}
