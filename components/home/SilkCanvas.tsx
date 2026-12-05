"use client";

import React, { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

const VERTEX_SHADER = `
  attribute vec2 a_position;
  void main() {
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

// Photorealistic flowing burgundy silk fragment shader with diagonal folds & champagne-gold satin sheen
const FRAGMENT_SHADER = `
  precision mediump float;
  uniform vec2 u_resolution;
  uniform float u_time;

  // Smooth value noise for organic silk micro-ripples
  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float silkHeight(vec2 uv, float t) {
    // Diagonal fabric orientation
    float diag = uv.x * 0.72 + uv.y * 0.68;
    float cross = uv.x * -0.55 + uv.y * 0.83;

    // Large flowing folds
    float f1 = sin(diag * 5.2 - t * 0.28 + sin(cross * 2.1 + t * 0.14) * 1.15);
    float f2 = sin(diag * 9.5 + t * 0.19 + cos(cross * 3.4 - t * 0.11) * 0.85) * 0.45;
    float f3 = sin(cross * 4.0 - t * 0.15) * 0.25;

    // Subtle organic micro-creases
    float n = noise(uv * 3.2 + vec2(t * 0.06, -t * 0.04)) * 0.35;

    return f1 * 0.55 + f2 + f3 + n;
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / u_resolution.xy;
    float aspect = u_resolution.x / max(u_resolution.y, 1.0);
    vec2 p = vec2(uv.x * aspect, uv.y);

    float t = u_time;
    float eps = 0.008;

    float h = silkHeight(p, t);
    float hx = silkHeight(p + vec2(eps, 0.0), t);
    float hy = silkHeight(p + vec2(0.0, eps), t);

    vec3 normal = normalize(vec3((h - hx) / eps * 0.22, (h - hy) / eps * 0.22, 1.0));
    vec3 viewDir = vec3(0.0, 0.0, 1.0);

    // Studio key light slowly drifting across folds
    vec3 lightDir = normalize(vec3(0.55 + sin(t * 0.18) * 0.18, 0.65 + cos(t * 0.15) * 0.12, 0.75));
    vec3 halfVec = normalize(lightDir + viewDir);

    float diff = max(dot(normal, lightDir), 0.0);
    float spec = pow(max(dot(normal, halfVec), 0.0), 26.0);
    float fresnel = pow(1.0 - max(dot(normal, viewDir), 0.0), 2.5);

    // Deep Heritage Maroon & Wine-Red Silk Palette
    vec3 deepShadow = vec3(0.11, 0.015, 0.04);      // #1C040A
    vec3 heritageMaroon = vec3(0.478, 0.059, 0.180); // #7A0F2E
    vec3 wineHighlight = vec3(0.62, 0.10, 0.24);
    vec3 champagneGold = vec3(0.831, 0.686, 0.216);  // #D4AF37

    vec3 col = mix(deepShadow, heritageMaroon, smoothstep(-0.6, 0.9, diff));
    col = mix(col, wineHighlight, pow(diff, 2.2) * 0.55);

    // Satin specular sheen + soft champagne-gold rim on selected folds
    col += wineHighlight * spec * 0.42;
    col += champagneGold * spec * 0.28;
    col += champagneGold * fresnel * 0.12;

    // Calm dark negative space on the left for editorial headline legibility
    float leftCalm = smoothstep(0.0, 0.62, uv.x);
    col *= mix(0.48, 1.0, leftCalm);

    // Subtle studio vignette
    float vig = 1.0 - dot(uv - 0.5, uv - 0.5) * 0.55;
    col *= clamp(vig, 0.55, 1.0);

    gl_FragColor = vec4(col, 1.0);
  }
`;

export default function SilkCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    if (shouldReduceMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", {
      alpha: false,
      antialias: false,
      powerPreference: "low-power",
    });

    if (!gl) {
      setWebglFailed(true);
      return;
    }

    const compileShader = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vs = compileShader(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) {
      setWebglFailed(true);
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      setWebglFailed(true);
      return;
    }

    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      setWebglFailed(true);
      return;
    }

    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const resLoc = gl.getUniformLocation(program, "u_resolution");
    const timeLoc = gl.getUniformLocation(program, "u_time");

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const width = Math.floor(canvas.clientWidth * dpr);
      const height = Math.floor(canvas.clientHeight * dpr);
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, width, height);
      }
    };

    resize();
    window.addEventListener("resize", resize);

    let rafId = 0;
    const start = performance.now();

    const render = (now: number) => {
      const elapsed = (now - start) * 0.001;
      gl.uniform2f(resLoc, canvas.width, canvas.height);
      gl.uniform1f(timeLoc, elapsed);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.deleteBuffer(buffer);
    };
  }, [shouldReduceMotion]);

  if (shouldReduceMotion || webglFailed) {
    return (
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[#2A0510]"
        style={{
          backgroundImage:
            "radial-gradient(ellipse at 75% 35%, rgba(122, 15, 46, 0.9) 0%, rgba(42, 5, 16, 0.98) 65%), linear-gradient(135deg, rgba(212, 175, 55, 0.12) 0%, transparent 45%)",
        }}
      />
    );
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full block"
    />
  );
}
