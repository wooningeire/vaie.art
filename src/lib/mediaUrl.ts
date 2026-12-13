const localMediaBase = "/media";
const mediaBase = import.meta.env.PROD
    ? "https://vaieart.b-cdn.net" // use cdn in prod
    : localMediaBase; // otherwise use local


export const mediaUrl = (path: string) => path.startsWith(`${localMediaBase}/`)
    ? `${mediaBase}${path.slice(localMediaBase.length)}`
    : path;
