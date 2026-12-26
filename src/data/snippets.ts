// Snippets copied verbatim from each project's repo (some are private): if they change there, they have to be copied again.
import type { CodeSnippet } from "../lib/types.ts";

export const snippets = {
  claudeConfig: [
    {
      title: "Every guard has to pass 309 cases",
      explanation:
        "The test runs the real hooks against a list of commands and secrets. It fails if something dangerous gets through, and also if something harmless is blocked.",
      file: "tests/redteam.test.mjs",
      code: `test("red-team: no case slips through and none is a false positive", () => {
  const leaks = [], fakes = [];
  let n = 0;
  const check = (expected, status, label) => {
    n++;
    const blocks = status === 2;
    if (expected === "block" && !blocks) leaks.push(label);
    if (expected === "allow" && blocks) fakes.push(label);
  };
  for (const [hook, expected, command] of read("commands.tsv")) {
    check(expected, runCommand(hook, { command: command }), \`\${hook}: \${command}\`);
  }
  for (const [filePath, expected, content] of read("secrets.tsv")) {
    check(expected, runCommand("no-secret-leak.sh", { file_path: filePath, content: expand(content) }), \`\${filePath}: \${content}\`);
  }
  console.log(\`\${n} cases, \${leaks.length} leaks, \${fakes.length} false positives\`);
  if (leaks.length) console.log("LEAKS:\\n  " + leaks.join("\\n  "));
  if (fakes.length) console.log("FALSE POSITIVES:\\n  " + fakes.join("\\n  "));
  assert.equal(leaks.length, 0);
  assert.equal(fakes.length, 0);
});`
    },
    {
      title: "Blocking only what loses work",
      explanation:
        "git restore . throws away your changes, but with --staged it only unstages them. The hook tells them apart instead of blocking both.",
      file: "hooks/git-safety.sh",
      code: `if echo "$bare" | grep -qP "\${G}restore\\\\s+(-\\\\S+\\\\s+)*(--\\\\s+)?\\\\.(\\\\s|\\$|[;&|])"; then
  # restore --staged . only unstages; with --worktree/-W it does discard
  if ! echo "$bare" | grep -qP "\${G}restore\\\\s.*(--staged|\\\\s-S\\\\b)" || echo "$bare" | grep -qP "\${G}restore\\\\s.*(--worktree|\\\\s-W\\\\b)"; then
    echo "Blocked: git restore . discards all changes" >&2
    exit 2
  fi
fi`
    },
    {
      title: "Finding secrets without breaking tests",
      explanation:
        "Test and example files skip the generic patterns, which would match made-up values. Real key formats (AWS, GitHub, Anthropic…) are blocked everywhere.",
      file: "hooks/lib/secret-patterns",
      code: `find_secret() {
  local i g
  for i in "\${!SECRET_REGEXES[@]}"; do
    if [[ "\${2:-}" == providers-only ]]; then
      for g in "\${SECRET_GENERIC_IDX[@]}"; do [[ $g == "$i" ]] && continue 2; done
    fi
    if grep -qP -e "\${SECRET_REGEXES[$i]}" <<<"$1"; then
      echo "\${SECRET_LABELS[$i]}"; return 0
    fi
  done
  return 1
}`
    }
  ],
  showroom: [
    {
      title: "Measuring color the way eyes do",
      explanation:
        "Hex values are converted to CIELAB, where the distance between two colors matches how different they look. Matching clothes to a palette builds on this.",
      file: "src/lib/color.ts",
      code: `export function lab(hex: string | undefined): Lab {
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
      title: "Naming a color family",
      explanation:
        "Lightness, chroma and hue decide the family of a garment. It is a pure function that runs on the device, with no AI involved.",
      file: "src/lib/color.ts",
      code: `export function family(hex: string | undefined): Family {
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
  unveil: [
    {
      title: "Spreading the tones of a burnt sky",
      explanation:
        "An almost white sky squeezes its clouds into a few levels. This solves a one-dimensional optimal transport with a bounded slope: tones spread where the photo has most of them, without exaggerating noise.",
      file: "engine/src/math.rs",
      code: `pub fn transport_curve(histogram: &mut [f64], max_slope: f64, passes: usize, from: f32, to: f32) -> Plane {
    let bins = histogram.len() - 1;
    let total: f64 = histogram.iter().sum();
    let limit = total / bins as f64 * max_slope;
    for _ in 0..passes {
        let mut excess = 0.0;
        for v in histogram.iter_mut().filter(|v| **v > limit) {
            excess += *v - limit;
            *v = limit;
        }
        histogram.iter_mut().for_each(|v| *v += excess / (bins + 1) as f64);
    }
    let mut sum = 0.0;
    histogram
        .iter()
        .enumerate()
        .map(|(k, v)| {
            sum += v;
            let even = k as f64 / bins as f64;
            let share = if total > 0.0 { sum / total } else { even };
            from + (to - from) * (0.45 * even + 0.55 * share) as f32
        })
        .collect()
}`
    },
    {
      title: "Telling dust from the sky behind it",
      explanation:
        "A dust spot is darker than everything around it. Averaging opposite points cancels the gradient of the sky, so what is left is the spot itself, and it has to show in every direction.",
      file: "engine/src/dust.rs",
      code: `fn darkness(&self, blurred: &[f32], x: usize, y: usize, r: f32) -> Option<(f32, f32, f32)> {
    const DIRECTIONS: usize = 8;
    let centre = blurred[y * self.w + x];
    let (mut sum, mut min, mut max) = (0.0, f32::INFINITY, f32::NEG_INFINITY);
    for k in 0..DIRECTIONS {
        let v = self.opposite(blurred, x, y, PI * k as f32 / DIRECTIONS as f32, r * 2.0)? - centre;
        sum += v;
        min = min.min(v);
        max = max.max(v);
    }
    Some((sum / DIRECTIONS as f32, min, max - min))
}`
    },
    {
      title: "Lending a photo to Rust",
      explanation:
        "The TypeScript side copies the pixels into WebAssembly memory, runs an operation and then gives the memory back.",
      file: "src/engine/index.ts",
      code: `function withPhoto<T>(photo: Pixels, use: (pointer: number) => T): T {
  const { length } = photo.data;
  const pointer = rust.reserve(length);
  new Uint8Array(rust.memory.buffer, pointer, length).set(photo.data);
  try {
    return use(pointer);
  } finally {
    rust.release(pointer, length);
  }
}`
    }
  ],
  jobOfferFinder: [
    {
      title: "Blocking SSRF where it matters",
      explanation:
        "Importing an offer means the server opens a link chosen by the user. The check runs inside the DNS lookup of the connection itself, so a public name that resolves to a private IP is rejected.",
      file: "src/lib/import/network.ts",
      code: `function safeLookup(resolver: Resolver, allowPrivate: boolean) {
  return (
    host: string,
    options: dns.LookupOptions,
    cb: (err: Error | null, a?: string | dns.LookupAddress[], f?: number) => void,
  ) => {
    resolver(host)
      .then((ips) => {
        if (ips.length === 0) throw new DownloadError("That address was not found.");
        if (!allowPrivate && ips.some(isPrivate))
          throw new DownloadError("That address is not allowed.");
        if (options.all)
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
      title: "Validating the link first",
      explanation:
        "Only http and https, no embedded credentials and only the standard ports. Every redirect goes through this function again.",
      file: "src/lib/import/network.ts",
      code: `export function validUrl(text: string, anyPort = false): URL {
  let u: URL;
  try {
    u = new URL(text);
  } catch {
    throw new DownloadError("That does not look like a link.");
  }
  if (u.protocol !== "http:" && u.protocol !== "https:")
    throw new DownloadError("The link has to start with http or https.");
  if (u.username || u.password)
    throw new DownloadError("The link cannot include a username or password.");
  if (!anyPort && u.port && u.port !== (u.protocol === "https:" ? "443" : "80"))
    throw new DownloadError("That port is not allowed.");
  return u;
}`
    }
  ],
  financeTracker: [
    {
      title: "Deriving a key that never leaves the browser",
      explanation:
        "PBKDF2 turns the password into a non-exportable AES-GCM key. The server never receives the password or the key.",
      file: "src/data/encryption.ts",
      code: `async function derive(password: string, salt: Uint8Array<ArrayBuffer>, iterations: number): Promise<CryptoKey> {
  const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveKey'])
  return crypto.subtle.deriveKey(
    { name: 'PBKDF2', salt, iterations, hash: 'SHA-256' },
    base,
    { name: 'AES-GCM', length: 256 },
    false, // the key cannot be exported from the browser
    ['encrypt', 'decrypt'],
  )
}`
    },
    {
      title: "Encrypting on every save",
      explanation:
        "Each save uses a new initialization vector, and the envelope version and user are authenticated along with the data, so tampering makes decryption fail.",
      file: "src/data/encryption.ts",
      code: `export async function encrypt(vaultKey: VaultKey, value: unknown, user?: string): Promise<Envelope> {
  const iv = crypto.getRandomValues(new Uint8Array(12))
  const data = new TextEncoder().encode(JSON.stringify(value))
  const encrypted = new Uint8Array(
    await crypto.subtle.encrypt(
      { name: 'AES-GCM', iv, additionalData: associatedData(ENVELOPE_VERSION, user) },
      vaultKey.key,
      data,
    ),
  )
  return {
    version: ENVELOPE_VERSION,
    sal: vaultKey.sal,
    iteraciones: vaultKey.iteraciones,
    iv: toBase64(iv),
    cifrado: toBase64(encrypted),
  }
}`
    },
    {
      title: "A money rule as a pure function",
      explanation:
        "Rules that set a limit share this function: numbers in, status out. That makes them easy to test without a browser or a database.",
      file: "src/domain/rules.ts",
      code: `function capRule(base: Omit<Rule, 'progress' | 'level' | 'status' | 'detail'>): Rule {
  const { current, target } = base
  const level: Level = current <= target ? 'ok' : current <= target * (1 + TOLERANCE) ? 'aviso' : 'mal'
  return {
    ...base,
    progress: ratio(current, target),
    level,
    status: { ok: 'Good', aviso: 'At the limit', mal: 'Over', info: '' }[level],
    detail: current <= target ? \`\${fmt(round(target - current))} left\` : \`Over by \${fmt(round(current - target))}\`,
  }
}`
    }
  ]
} satisfies Record<string, CodeSnippet[]>;
