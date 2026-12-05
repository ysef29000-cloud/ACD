// The hero object: a glossy black liquid ring (the "restart loop",
// echoing the circular arrow in the ACD logo) with droplets that orbit
// and melt into it. One droplet is ACD red, the only colour on it. Ray-marched in one WebGL fragment shader on a
// transparent background so it can float over the giant word.

const VERT = `
attribute vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }
`;

const FRAG = `
precision highp float;
uniform vec2 u_res;
uniform float u_time;
uniform vec2 u_mouse;

mat2 rot(float a) { float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }

float smin(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
  return mix(b, a, h) - k * h * (1.0 - h);
}

vec3 q0(vec3 p) {
  float t = u_time;
  vec3 q = p;
  q.yz *= rot(1.05 + 0.18 * sin(t * 0.4) - u_mouse.y * 0.35);
  q.xy *= rot(-0.35 + 0.1 * sin(t * 0.27));
  q.xz *= rot(t * 0.32 + u_mouse.x * 0.6);
  return q;
}

// distance to the black ring + black droplets (x) and to the red droplet (y)
vec2 parts(vec3 p) {
  float t = u_time;
  vec3 q = q0(p);
  float ang = atan(q.z, q.x);
  float wob = 0.045 * sin(ang * 3.0 + t * 1.6) + 0.03 * sin(ang * 5.0 - t * 1.2);
  vec2 tq = vec2(length(q.xz) - 0.66, q.y);
  float ring = length(tq) - (0.25 + wob);

  float a2 = -t * 0.55 + 2.4;
  vec3 c2 = vec3(cos(a2) * 1.02, -0.05 * sin(t), sin(a2) * 1.02);
  float d2 = length(q - c2) - 0.11;

  float a3 = t * 0.45 + 4.2;
  vec3 c3 = vec3(cos(a3) * 0.5, -0.32 + 0.06 * sin(t * 2.1), sin(a3) * 0.5);
  float d3 = length(q - c3) - 0.09;

  float black = smin(ring, d2, 0.24);
  black = smin(black, d3, 0.2);

  float a1 = t * 0.8;
  vec3 c1 = vec3(cos(a1) * 0.66, 0.34 + 0.08 * sin(t * 1.7), sin(a1) * 0.66);
  float red = length(q - c1) - 0.15;
  return vec2(black, red);
}

float map(vec3 p) {
  vec2 d = parts(p);
  return smin(d.x, d.y, 0.2);
}

vec3 normalAt(vec3 p) {
  const vec2 e = vec2(0.0015, -0.0015);
  return normalize(
    e.xyy * map(p + e.xyy) + e.yyx * map(p + e.yyx) +
    e.yxy * map(p + e.yxy) + e.xxx * map(p + e.xxx));
}

// soft studio: bright softbox above, a strip light on the side, warm floor bounce
vec3 env(vec3 r) {
  float top = smoothstep(0.55, 0.95, r.y);
  float strip = smoothstep(0.12, 0.0, abs(r.x + 0.55)) * smoothstep(-0.2, 0.4, r.y);
  float floorB = smoothstep(0.0, -0.8, r.y);
  return vec3(1.0) * top * 1.15 + vec3(1.0) * strip * 0.95 + vec3(0.35) * floorB * 0.35;
}

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * u_res) / min(u_res.x, u_res.y);
  vec3 ro = vec3(0.0, 0.0, 3.1);
  vec3 rd = normalize(vec3(uv * 1.05, -1.6));

  float t = 0.0;
  float dmin = 10.0;
  bool hit = false;
  for (int i = 0; i < 90; i++) {
    vec3 p = ro + rd * t;
    float d = map(p);
    dmin = min(dmin, d / max(t, 0.5));
    if (d < 0.0012) { hit = true; break; }
    t += d * 0.9;
    if (t > 6.0) break;
  }

  float px = 2.2 / min(u_res.x, u_res.y);
  if (!hit) {
    // anti-aliased silhouette edge
    float edge = 1.0 - smoothstep(0.0, px, dmin);
    gl_FragColor = vec4(0.04, 0.04, 0.05, edge * 0.85);
    return;
  }

  vec3 p = ro + rd * t;
  vec3 n = normalAt(p);
  vec3 v = -rd;
  vec3 L = normalize(vec3(-0.6 + u_mouse.x * 0.4, 0.8 + u_mouse.y * 0.3, 0.7));
  vec3 H = normalize(L + v);

  float diff = clamp(dot(n, L), 0.0, 1.0);
  float wrap = clamp(dot(n, L) * 0.5 + 0.5, 0.0, 1.0);
  float spec = pow(clamp(dot(n, H), 0.0, 1.0), 90.0);
  float fres = pow(1.0 - clamp(dot(n, v), 0.0, 1.0), 3.0);
  float ao = clamp(map(p + n * 0.12) / 0.12, 0.35, 1.0);

  vec2 pd = parts(p);
  float redness = clamp(0.5 + 0.5 * (pd.x - pd.y) / 0.12, 0.0, 1.0);

  // black lacquer with a red droplet melting into it
  vec3 deep = mix(vec3(0.005, 0.005, 0.007), vec3(0.30, 0.0, 0.02), redness);
  vec3 base = mix(vec3(0.045, 0.045, 0.05), vec3(0.80, 0.02, 0.06), redness);
  vec3 col = mix(deep, base, wrap);
  col *= 0.6 + 0.6 * diff;
  col *= ao;
  col += vec3(1.0, 0.18, 0.2) * pow(1.0 - clamp(dot(n, v), 0.0, 1.0), 1.6) * 0.18 * redness;
  col += env(reflect(rd, n)) * mix(0.22 + 0.9 * fres, 0.12 + 0.75 * fres, redness);
  col += vec3(1.0) * spec * 1.3;

  gl_FragColor = vec4(col, 1.0);
}
`;

type Mouse = { x: number; y: number; tx: number; ty: number };

export function initShape(wrap: HTMLElement, mouse: Mouse, reduced: boolean): () => void {
  const canvas = wrap.querySelector("canvas");
  const gl = canvas?.getContext("webgl", { antialias: false, premultipliedAlpha: false, alpha: true });
  if (!canvas || !gl) {
    wrap.classList.add("shape--fallback");
    return () => {};
  }

  const compile = (type: number, src: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
  };
  const vs = compile(gl.VERTEX_SHADER, VERT);
  const fs = compile(gl.FRAGMENT_SHADER, FRAG);
  if (!vs || !fs) {
    wrap.classList.add("shape--fallback");
    return () => {};
  }
  const prog = gl.createProgram()!;
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  gl.useProgram(prog);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, "a_pos");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  const uRes = gl.getUniformLocation(prog, "u_res");
  const uTime = gl.getUniformLocation(prog, "u_time");
  const uMouse = gl.getUniformLocation(prog, "u_mouse");

  const start = performance.now();
  let visible = true;
  let raf = 0;

  const draw = (time: number) => {
    gl.uniform1f(uTime, time);
    gl.uniform2f(uMouse, mouse.x, mouse.y);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  const resize = () => {
    // ray marching is costly: cap the pixel ratio
    const dpr = Math.min(window.devicePixelRatio || 1, 1.6);
    const { width, height } = wrap.getBoundingClientRect();
    canvas.width = Math.max(1, Math.round(width * dpr));
    canvas.height = Math.max(1, Math.round(height * dpr));
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(uRes, canvas.width, canvas.height);
    draw(4);
  };

  const loop = () => {
    if (visible) draw((performance.now() - start) / 1000 + 4);
    raf = requestAnimationFrame(loop);
  };

  const shapeRO = new ResizeObserver(resize);
  shapeRO.observe(wrap);
  const shapeIO = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
  shapeIO.observe(wrap);
  resize();
  if (!reduced) raf = requestAnimationFrame(loop);

  return () => {
    cancelAnimationFrame(raf);
    shapeRO.disconnect();
    shapeIO.disconnect();
  };
}
