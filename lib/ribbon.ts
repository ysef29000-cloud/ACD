// Red, ribbed, slowly morphing 3D-looking shape rendered by one WebGL
// fragment shader. The background is transparent, so the shape can sit
// on top of text and cast a soft shadow onto it.

const VERT = `
attribute vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }
`;

const FRAG = `
precision highp float;
uniform vec2 u_res;
uniform float u_time;
uniform vec2 u_mouse;

vec3 permute(vec3 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }
float snoise(vec2 v) {
  const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
  vec2 i = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod(i, 289.0);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
  m = m * m; m = m * m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
  vec3 g;
  g.x = a0.x * x0.x + h.x * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

float shapeDist(vec2 q, float t) {
  float n1 = snoise(q * 1.1 + vec2(t * 0.06, t * 0.045));
  float n2 = snoise(q * 2.3 - vec2(t * 0.05, -t * 0.03));
  return length(q * vec2(1.0, 1.08)) + 0.17 * n1 + 0.05 * n2;
}

void main() {
  vec2 q = (gl_FragCoord.xy - 0.5 * u_res) / min(u_res.x, u_res.y) * 2.0;
  float t = u_time;
  float R = 0.74;
  float aa = 3.0 / min(u_res.x, u_res.y);

  float d = shapeDist(q, t);
  float mask = 1.0 - smoothstep(R - aa, R + aa, d);

  // soft drop shadow cast down-right onto whatever is behind
  float ds = shapeDist(q - vec2(0.06, -0.10), t);
  float shadow = (1.0 - smoothstep(R - 0.18, R + 0.16, ds)) * 0.22;

  float r = clamp(d / R, 0.0, 1.0);
  float z = sqrt(max(0.0, 1.0 - r * r));
  vec3 N = normalize(vec3(q * 0.9, z + 0.08));

  float warp = 0.10 * snoise(q * 1.7 + vec2(-t * 0.04, t * 0.05)) + 0.05 * sin(q.x * 2.6 + t * 0.35);
  float ph = (q.y * 0.95 + q.x * 0.22 - 0.60 * z + warp) * 58.0;
  float rib = sin(ph);
  vec3 Nr = normalize(N + vec3(0.0, cos(ph) * 0.65, cos(ph) * 0.1));

  vec3 L = normalize(vec3(-0.45 + u_mouse.x * 0.5, 0.55 + u_mouse.y * 0.4, 0.85));
  float diff = clamp(dot(Nr, L), 0.0, 1.0);
  float spec = pow(clamp(dot(reflect(-L, Nr), vec3(0.0, 0.0, 1.0)), 0.0, 1.0), 28.0);

  vec3 deep = vec3(0.26, 0.0, 0.02);
  vec3 base = vec3(0.749, 0.0, 0.039);   // ACD red #BF000A
  vec3 hi   = vec3(1.0, 0.30, 0.34);

  vec3 col = mix(deep, base, smoothstep(0.0, 0.75, diff));
  col = mix(col, hi, pow(diff, 4.0) * 0.55);
  col *= mix(0.45, 1.0, smoothstep(-1.0, -0.35, rib));
  col += spec * vec3(1.0, 0.86, 0.87) * 0.75;
  col *= mix(0.55, 1.0, smoothstep(0.0, 0.4, z));

  vec3 shadowCol = vec3(0.14, 0.12, 0.13);
  float alpha = max(mask, shadow * (1.0 - mask));
  vec3 rgb = mix(shadowCol, col, mask);
  gl_FragColor = vec4(rgb, alpha);
}
`;

type Mouse = { x: number; y: number; tx: number; ty: number };

export function initRibbon(wrap: HTMLElement, mouse: Mouse, reduced: boolean): () => void {
  const canvas = wrap.querySelector("canvas");
  const gl = canvas?.getContext("webgl", { antialias: true, premultipliedAlpha: false, alpha: true });
  if (!canvas || !gl) {
    wrap.classList.add("ribbon--fallback");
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
    wrap.classList.add("ribbon--fallback");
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
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const { width, height } = wrap.getBoundingClientRect();
    canvas.width = Math.max(1, Math.round(width * dpr));
    canvas.height = Math.max(1, Math.round(height * dpr));
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(uRes, canvas.width, canvas.height);
    draw(8);
  };

  const loop = () => {
    if (visible) draw((performance.now() - start) / 1000 + 8);
    raf = requestAnimationFrame(loop);
  };

  const ribbonRO = new ResizeObserver(resize);
  ribbonRO.observe(wrap);
  const ribbonIO = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
  ribbonIO.observe(wrap);
  resize();
  if (!reduced) raf = requestAnimationFrame(loop);

  return () => {
    cancelAnimationFrame(raf);
    ribbonRO.disconnect();
    ribbonIO.disconnect();
  };
}
