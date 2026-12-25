// Fragmentos copiados tal cual de los repos (privados) de cada app: si cambian allí, hay que volver a copiarlos.
import type { Fragmento } from "../lib/tipos.ts";

export const fragmentos = {
  showroom: [
    {
      titulo: "Measuring color the way eyes do",
      explicacion:
        "Hex values are converted to CIELAB, where the distance between two colors matches how different they look. Matching clothes to a palette builds on this.",
      fichero: "src/lib/color.ts",
      codigo: `export function lab(hex: string | undefined): Lab {
  const c = rgb(hex).map((v) => {
    v /= 255;
    return v > 0.04045 ? Math.pow((v + 0.055) / 1.055, 2.4) : v / 12.92;
  });
  const x = (c[0] * 0.4124 + c[1] * 0.3576 + c[2] * 0.1805) / 0.95047;
  const y = c[0] * 0.2126 + c[1] * 0.7152 + c[2] * 0.0722;
  const z = (c[0] * 0.0193 + c[1] * 0.1192 + c[2] * 0.9505) / 1.08883;
  const f = (t: number) => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116);
  return [116 * f(y) - 16, 500 * (f(x) - f(y)), 200 * (f(y) - f(z))];
}

export function dist(a: string, b: string): number {
  const p = lab(a),
    q = lab(b);
  return Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]);
}`
    },
    {
      titulo: "Naming a color family",
      explicacion:
        "Lightness, chroma and hue decide the family of a garment. It is a pure function that runs on the device, with no AI involved.",
      fichero: "src/lib/color.ts",
      codigo: `export function familia(hex: string | undefined): Familia {
  const [L, A, B] = lab(hex),
    C = Math.hypot(A, B);
  let h = (Math.atan2(B, A) * 180) / Math.PI;
  if (h < 0) h += 360;
  if (C < 9) return L > 90 ? "blanco" : L > 78 ? "claro" : L < 22 ? "negro" : "gris";
  if (L > 82 && C < 26 && h > 50 && h < 110) return "claro";
  if (C < 40 && h >= 30 && h < 95 && L < 72) return "marron";
  if (L < 22 && C < 20) return "negro";
  if (h >= 345 || h < 35) return L > 70 ? "rosa" : L < 40 ? "vino" : "rojizo";
  if (h < 75) return "rojizo";
  if (h < 105) return "amarillo";
  if (h < 200) return "verde";
  if (h < 285) return "azul";
  return L > 65 ? "rosa" : L < 40 ? "vino" : "morado";
}`
    }
  ],
  jobOfferFinder: [
    {
      titulo: "Blocking SSRF where it matters",
      explicacion:
        "Importing an offer means the server opens a link chosen by the user. The check runs inside the DNS lookup of the connection itself, so a public name that resolves to a private IP is rejected.",
      fichero: "src/lib/importar/red.ts",
      codigo: `function lookupSeguro(resolver: Resolver, permitirPrivadas: boolean) {
  return (
    host: string,
    opciones: dns.LookupOptions,
    cb: (err: Error | null, a?: string | dns.LookupAddress[], f?: number) => void,
  ) => {
    resolver(host)
      .then((ips) => {
        if (ips.length === 0) throw new ErrorDescarga("No se ha encontrado esa dirección.");
        if (!permitirPrivadas && ips.some(esPrivada))
          throw new ErrorDescarga("Esa dirección no está permitida.");
        if (opciones.all)
          cb(
            null,
            ips.map((address) => ({ address, family: net.isIP(address) })),
          );
        else cb(null, ips[0], net.isIP(ips[0]));
      })
      .catch((e) => cb(e instanceof Error ? e : new Error(String(e))));
  };
}`
    },
    {
      titulo: "Validating the link first",
      explicacion:
        "Only http and https, no embedded credentials and only the standard ports. Every redirect goes through this function again.",
      fichero: "src/lib/importar/red.ts",
      codigo: `export function urlValida(texto: string, cualquierPuerto = false): URL {
  let u: URL;
  try {
    u = new URL(texto);
  } catch {
    throw new ErrorDescarga("Eso no parece un enlace.");
  }
  if (u.protocol !== "http:" && u.protocol !== "https:")
    throw new ErrorDescarga("El enlace tiene que empezar por http o https.");
  if (u.username || u.password)
    throw new ErrorDescarga("El enlace no puede llevar usuario ni contraseña.");
  if (!cualquierPuerto && u.port && u.port !== (u.protocol === "https:" ? "443" : "80"))
    throw new ErrorDescarga("Ese puerto no está permitido.");
  return u;
}`
    }
  ],
  financeTracker: [
    {
      titulo: "Deriving a key that never leaves the browser",
      explicacion:
        "PBKDF2 turns the password into a non-exportable AES-GCM key. The server never receives the password or the key.",
      fichero: "src/data/cifrado.ts",
      codigo: `async function derivar(contrasena: string, sal: Uint8Array<ArrayBuffer>, iteraciones: number): Promise<CryptoKey> {
  const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(contrasena), 'PBKDF2', false, [
    'deriveKey',
  ])
  return crypto.subtle.deriveKey(
    { name: 'PBKDF2', salt: sal, iterations: iteraciones, hash: 'SHA-256' },
    base,
    { name: 'AES-GCM', length: 256 },
    false, // la clave no se puede exportar desde el navegador
    ['encrypt', 'decrypt'],
  )
}`
    },
    {
      titulo: "Encrypting on every save",
      explicacion:
        "Each save uses a new initialization vector, and the envelope version and user are authenticated along with the data, so tampering makes decryption fail.",
      fichero: "src/data/cifrado.ts",
      codigo: `export async function cifrar(llave: Llave, valor: unknown, usuario?: string): Promise<Sobre> {
  const iv = crypto.getRandomValues(new Uint8Array(12))
  const datos = new TextEncoder().encode(JSON.stringify(valor))
  const cifrado = new Uint8Array(
    await crypto.subtle.encrypt(
      { name: 'AES-GCM', iv, additionalData: datosAdicionales(VERSION_SOBRE, usuario) },
      llave.clave,
      datos,
    ),
  )
  return {
    version: VERSION_SOBRE,
    sal: llave.sal,
    iteraciones: llave.iteraciones,
    iv: aBase64(iv),
    cifrado: aBase64(cifrado),
  }
}`
    },
    {
      titulo: "A money rule as a pure function",
      explicacion:
        "Rules that set a limit share this function: numbers in, status out. That makes them easy to test without a browser or a database.",
      fichero: "src/domain/reglas.ts",
      codigo: `function tope(base: Omit<Regla, 'progreso' | 'nivel' | 'estado' | 'detalle'>): Regla {
  const { actual, objetivo } = base
  const nivel: Nivel = actual <= objetivo ? 'ok' : actual <= objetivo * (1 + TOLERANCIA) ? 'aviso' : 'mal'
  return {
    ...base,
    progreso: ratio(actual, objetivo),
    nivel,
    estado: { ok: 'Bien', aviso: 'Al límite', mal: 'Te pasas', info: '' }[nivel],
    detalle:
      actual <= objetivo
        ? \`Te quedan \${fmt(redondear(objetivo - actual))}\`
        : \`Te pasas \${fmt(redondear(actual - objetivo))}\`,
  }
}`
    }
  ]
} satisfies Record<string, Fragmento[]>;
