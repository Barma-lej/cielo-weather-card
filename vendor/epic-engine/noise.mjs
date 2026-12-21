// Bakes the engine's seamless 96^3 RGBA8 noise volume: R is value-noise fBm, GBA are Worley
// cells at three frequencies. Deterministic and self-contained: the card runs it in a worker
// from its source text, so the body must not reference anything outside itself.
export function bakeCells() {
  let seed = 773134;
  const random = () => ((seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296);
  const N = 96;
  const coords = new Float64Array(N);
  for (let i = 0; i < N; i++) coords[i] = (i + 0.5) / N;

  // Value-noise lattices with precomputed index and smoothstep tables.
  const fTables = [4, 8, 16, 32].map((n) => {
    const a = new Float32Array(n * n * n);
    for (let i = 0; i < a.length; i++) a[i] = random();
    const c0 = new Int32Array(N);
    const c1 = new Int32Array(N);
    const u = new Float64Array(N);
    for (let t = 0; t < N; t++) {
      const p = coords[t] * n;
      const i = p | 0;
      const d = p - i;
      c0[t] = i;
      c1[t] = i + 1 === n ? 0 : i + 1;
      u[t] = d * d * (3 - 2 * d);
    }
    return { n, a, c0, c1, u };
  });

  // Worley 3D lattices padded by one wrapped cell on each side to eliminate modulo in the inner loop.
  const wTables = [5, 11, 23].map((n) => {
    const a = new Float32Array(n * n * n * 3);
    for (let i = 0; i < a.length; i++) a[i] = random();
    const s = n + 2;
    const pad = new Float32Array(s * s * s * 3);
    for (let z = -1; z <= n; z++) {
      const wz = (z + n) % n;
      for (let y = -1; y <= n; y++) {
        const wy = (y + n) % n;
        for (let x = -1; x <= n; x++) {
          const wx = (x + n) % n;
          const src = 3 * (wx + n * (wy + n * wz));
          const dst = 3 * (x + 1 + s * (y + 1 + s * (z + 1)));
          pad[dst] = a[src];
          pad[dst + 1] = a[src + 1];
          pad[dst + 2] = a[src + 2];
        }
      }
    }
    const pos = new Float64Array(N);
    const cell = new Int32Array(N);
    for (let t = 0; t < N; t++) {
      const p = coords[t] * n;
      pos[t] = p;
      cell[t] = p | 0;
    }
    return { s, pad, pos, cell };
  });

  const evalF = (ft, x, y, z) => {
    const n = ft.n, a = ft.a;
    const i0 = ft.c0[x], i1 = ft.c1[x], u = ft.u[x];
    const j0 = ft.c0[y], j1 = ft.c1[y], v = ft.u[y];
    const k0 = ft.c0[z], k1 = ft.c1[z], w = ft.u[z];
    const z0 = n * k0, z1 = n * k1;
    const y00 = n * (j0 + z0), y10 = n * (j1 + z0);
    const y01 = n * (j0 + z1), y11 = n * (j1 + z1);
    const a000 = a[i0 + y00], l00 = a000 + u * (a[i1 + y00] - a000);
    const a010 = a[i0 + y10], l10 = a010 + u * (a[i1 + y10] - a010);
    const a001 = a[i0 + y01], l01 = a001 + u * (a[i1 + y01] - a001);
    const a011 = a[i0 + y11], l11 = a011 + u * (a[i1 + y11] - a011);
    const m0 = l00 + v * (l10 - l00);
    const m1 = l01 + v * (l11 - l01);
    return m0 + w * (m1 - m0);
  };

  const evalW = (wt, x, y, z) => {
    const s = wt.s, pad = wt.pad;
    const px0 = wt.pos[x], py0 = wt.pos[y], pz0 = wt.pos[z];
    const ci = wt.cell[x], cj = wt.cell[y], ck = wt.cell[z];
    let r = 1;
    for (let c = ck - 1; c <= ck + 1; ++c) {
      const cz = s * (c + 1);
      const dz = c - pz0;
      for (let b = cj - 1; b <= cj + 1; ++b) {
        const by = s * (b + 1 + cz);
        const dy = b - py0;
        let q = 3 * (ci + by);
        for (let d = ci - 1; d <= ci + 1; ++d, q += 3) {
          const ex = d - px0 + pad[q];
          const ey = dy + pad[q + 1];
          const ez = dz + pad[q + 2];
          const dist = ex * ex + ey * ey + ez * ez;
          if (dist < r) r = dist;
        }
      }
    }
    return 1 - Math.sqrt(r);
  };

  const f0 = fTables[0], f1 = fTables[1], f2 = fTables[2], f3 = fTables[3];
  const w0 = wTables[0], w1 = wTables[1], w2 = wTables[2];
  const data = new Uint8ClampedArray(N * N * N * 4);
  for (let z = 0, idx = 0; z < N; z++) {
    for (let y = 0; y < N; y++) {
      for (let x = 0; x < N; x++) {
        data[idx++] = (0.58 * evalF(f0, x, y, z) + 0.25 * evalF(f1, x, y, z) + 0.12 * evalF(f2, x, y, z) + 0.05 * evalF(f3, x, y, z)) * 255;
        data[idx++] = evalW(w0, x, y, z) * 255;
        data[idx++] = evalW(w1, x, y, z) * 255;
        data[idx++] = evalW(w2, x, y, z) * 255;
      }
    }
  }
  return data;
}
