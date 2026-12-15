import { useEffect, useRef } from "react";

const VERT = `
attribute vec2 a;
void main() {
  gl_Position = vec4(a, 0.0, 1.0);
}
`;

const FRAG = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}

float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  mat2 m = mat2(1.6, 1.2, -1.2, 1.6);
  for (int i = 0; i < 5; i++) {
    v += a * noise(p);
    p = m * p;
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / min(uRes.x, uRes.y);
  float t = uTime * 0.16;

  vec2 q = vec2(fbm(p * 1.4 + t), fbm(p * 1.4 + vec2(5.2, 1.3) - t));
  vec2 r = vec2(
    fbm(p * 1.4 + 3.0 * q + vec2(1.7, 9.2) + t * 1.5),
    fbm(p * 1.4 + 3.0 * q + vec2(8.3, 2.8) - t * 1.2)
  );
  float f = fbm(p * 1.4 + 3.0 * r);

  vec3 c1 = vec3(0.018, 0.022, 0.055); 
  vec3 c2 = vec3(0.050, 0.140, 0.550);
  vec3 c3 = vec3(0.450, 0.100, 0.800); 
  vec3 c5 = vec3(0.800, 0.120, 0.500); 

  vec3 col = mix(c1, c2, smoothstep(0.15, 0.65, f));
  col = mix(col, c3, smoothstep(0.35, 0.95, length(q)) * 0.85);
  col = mix(col, c5, smoothstep(0.55, 1.0, r.y) * smoothstep(0.3, 0.8, f) * 0.8);
  col *= 0.75 + 1.5 * f * f;

  col *= 1.0 - 0.55 * smoothstep(0.4, 1.1, length(uv - 0.5) * 1.25);

  col += (hash(gl_FragCoord.xy + fract(uTime)) - 0.5) / 180.0;

  gl_FragColor = vec4(col, 1.0);
}
`;

function compile(
  gl: WebGLRenderingContext,
  type: number,
  src: string
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, src);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.error(gl.getShaderInfoLog(shader));
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

type GradientBackgroundProps = {
  scale?: number;
  speed?: number;
  className?: string;
};
 
export default function GradientBackground({
  scale = 0.6,
  speed = 0.5,
  className,
}: GradientBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", { antialias: false, alpha: false });
    if (!gl) return; 

    const vs = compile(gl, gl.VERTEX_SHADER, VERT);
    const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
    const program = gl.createProgram();
    if (!vs || !fs || !program) return;

    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error(gl.getProgramInfoLog(program));
      return;
    }
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW
    );
    const loc = gl.getAttribLocation(program, "a");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(program, "uRes");
    const uTime = gl.getUniformLocation(program, "uTime");

    const resize = () => {
      const w = Math.max(1, Math.floor(canvas.clientWidth * scale));
      const h = Math.max(1, Math.floor(canvas.clientHeight * scale));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
    };

    const draw = (t: number) => {
      resize();
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, t);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const start = performance.now();
    let raf = 0;

    const loop = (now: number) => {
      draw(((now - start) / 1000) * speed + 30);
      raf = requestAnimationFrame(loop);
    };

    const run = () => {
      cancelAnimationFrame(raf);
      if (reduceMotion.matches) {
        draw(40);
      } else {
        raf = requestAnimationFrame(loop);
      }
    };

    const onResize = () => {
      if (reduceMotion.matches) draw(40);
    };

    window.addEventListener("resize", onResize);
    reduceMotion.addEventListener("change", run);
    run();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      reduceMotion.removeEventListener("change", run);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [scale, speed]);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        width: "100%",
        height: "100%",
        display: "block",
        zIndex: -1,
        background:
          "radial-gradient(120% 120% at 30% 20%, #1a0f3d 0%, #0b1030 45%, #05060f 100%)",
      }}
    />
  );
}