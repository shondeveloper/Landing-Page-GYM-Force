import { useEffect, useRef } from "react";
import * as THREE from "three";

const vertexShader = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position, 1.0);
}
`;

const ditherFragmentShader = `
precision highp float;
varying vec2 vUv;
uniform sampler2D uTexture1;
uniform sampler2D uTexture2;
uniform float uTime;
uniform float uProgress;
uniform vec2 uResolution;
uniform float uVisualAspect;
uniform vec2 uMouse;

void main() {
  vec2 uv = vUv - 0.5;
  float aspect = uVisualAspect;
  vec2 aspectUv = uv;
  aspectUv.x *= aspect;

  float t1 = uTime * 0.00028;
  float t2 = uTime * 0.00025;

  vec2 n1 = vec2(sin(t1), cos(t1 * 0.5)) * 0.3;
  vec2 n2 = vec2(cos(t2 * 0.8), sin(t2 * 1.2)) * 0.3;

  float b1 = texture2D(uTexture1, vUv + n1).r;
  float b2 = texture2D(uTexture2, vUv + n2).r;
  float base = b1 + b2;

  float dist = length(aspectUv) * 2.0;
  float circle = smoothstep(1.0, 0.0, dist);
  circle *= pow(base, 1.2);

  float progressAngle = uProgress * 3.14159 * 2.0;
  mat2 rotate = mat2(
    cos(progressAngle), -sin(progressAngle),
    sin(progressAngle), cos(progressAngle)
  );
  vec2 rotUv = rotate * aspectUv;

  float morph = sin(rotUv.x * 12.0 + uProgress * 6.28318) * 0.5 + 0.5;
  morph *= smoothstep(0.8, 0.2, dist);
  float organic = morph * base;

  float final_val = mix(circle, organic, uProgress);
  final_val += sin(uProgress * 3.14159) * 0.3;

  float dithered = step(0.5, final_val);

  gl_FragColor = vec4(dithered, dithered, dithered, 1.0);
}
`;

const postFragmentShader = `
precision highp float;
varying vec2 vUv;
uniform sampler2D uTexture;
uniform float uTime;
uniform vec2 uResolution;
uniform vec2 uMouse;
uniform int uType;
uniform int uPass;
uniform int uCount;
uniform vec4 uTouches[10];

void main() {
  vec2 uv = vUv;
  vec4 texColor = texture2D(uTexture, uv);
  float pulseIntensity = 0.0;

  for (int i = 0; i < 10; i++) {
    if (i >= uCount) break;
    vec2 touchPos = uTouches[i].xy;
    float tr = uTouches[i].z;
    float ti = uTouches[i].w;

    vec2 tUv = touchPos * 0.5 + 0.5;
    tUv.y = 1.0 - tUv.y;
    tUv *= uResolution;

    float tDist = length((vUv * uResolution - tUv));
    float ring = smoothstep(tr + 10.0, tr, tDist) * ti;
    ring += exp(-tDist * 0.02) * ti * 0.5;
    pulseIntensity += ring;
  }

  // RGB Chromatic Split (Mode 2) - primary mode
  if (uType == 2) {
    float splitAmount = pulseIntensity * 0.008;
    float r = texture2D(uTexture, uv + vec2(splitAmount, 0.0)).r;
    float g = texture2D(uTexture, uv).g;
    float b = texture2D(uTexture, uv - vec2(splitAmount, 0.0)).b;
    texColor = vec4(r, g, b, 1.0);
  }
  // Ripple Wave (Mode 4)
  else if (uType == 4) {
    vec2 mouseUV = (uMouse * 0.5 + 0.5);
    float rippleDist = length(uv - mouseUV);
    float ripple = sin(rippleDist * 40.0 - uTime * 0.003) * 0.02 * pulseIntensity;
    texColor = texture2D(uTexture, uv + ripple);
  }

  vec3 pulseCol = vec3(1.0, 0.3, 0.2) * pulseIntensity * 1.5;
  vec3 col = texColor.rgb + pulseCol;

  gl_FragColor = vec4(col, 1.0);
}
`;

interface Touch {
  x: number;
  y: number;
  radius: number;
  intensity: number;
}

const shouldDisableWebGL = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const shouldUseMobileProfile = () =>
  window.matchMedia("(max-width: 768px), (hover: none), (pointer: coarse)")
    .matches;

const getCappedDpr = () => {
  const width = window.innerWidth;
  const maxDpr = width <= 768 ? 0.75 : width <= 1024 ? 1 : 1.5;
  return Math.min(maxDpr, window.devicePixelRatio || 1);
};

const getRenderSize = (dpr: number) => ({
  width: Math.max(1, Math.floor(window.innerWidth * dpr)),
  height: Math.max(1, Math.floor(window.innerHeight * dpr)),
});

const getVisualAspect = () => {
  const viewportAspect = window.innerWidth / Math.max(1, window.innerHeight);
  return shouldUseMobileProfile()
    ? Math.max(viewportAspect, 1.1)
    : viewportAspect;
};

export default function DitherEffect() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const touchesRef = useRef<Touch[]>([]);
  const smoothProgressRef = useRef(0);
  const typeRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    if (shouldDisableWebGL()) {
      canvas.style.display = "none";
      return;
    }

    const isMobileProfile = shouldUseMobileProfile();
    const targetFrameInterval = isMobileProfile ? 1000 / 30 : 0;

    let renderer: THREE.WebGLRenderer;

    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: false,
        powerPreference: isMobileProfile ? "low-power" : "high-performance",
      });
    } catch {
      canvas.style.display = "none";
      return;
    }

    let dpr = getCappedDpr();
    let renderSize = getRenderSize(dpr);
    renderer.setPixelRatio(dpr);
    renderer.setSize(window.innerWidth, window.innerHeight);

    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    // Fullscreen triangle geometry
    const geometry = new THREE.BufferGeometry();
    const vertices = new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]);
    const uvs = new Float32Array([0, 0, 2, 0, 0, 2]);
    geometry.setAttribute("position", new THREE.BufferAttribute(vertices, 3));
    geometry.setAttribute("uv", new THREE.BufferAttribute(uvs, 2));

    // FBO for pass 1
    const fbo = new THREE.WebGLRenderTarget(
      renderSize.width,
      renderSize.height,
      {
        type: THREE.HalfFloatType,
        minFilter: THREE.LinearFilter,
        magFilter: THREE.LinearFilter,
        depthBuffer: false,
      },
    );

    // Load textures
    const loader = new THREE.TextureLoader();
    const texture1 = loader.load("/photo-a.jpg");
    const texture2 = loader.load("/photo-b.jpg");
    texture1.minFilter = THREE.LinearFilter;
    texture2.minFilter = THREE.LinearFilter;

    // Pass 1 - Dither material
    const ditherMaterial = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader: ditherFragmentShader,
      uniforms: {
        uTexture1: { value: texture1 },
        uTexture2: { value: texture2 },
        uTime: { value: 0 },
        uProgress: { value: 0 },
        uResolution: {
          value: new THREE.Vector2(window.innerWidth, window.innerHeight),
        },
        uVisualAspect: { value: getVisualAspect() },
        uMouse: { value: new THREE.Vector2(-10, -10) },
      },
    });

    // Pass 2 - Post-processing material
    const postMaterial = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader: postFragmentShader,
      uniforms: {
        uTexture: { value: fbo.texture },
        uTime: { value: 0 },
        uResolution: {
          value: new THREE.Vector2(window.innerWidth, window.innerHeight),
        },
        uMouse: { value: new THREE.Vector2(-10, -10) },
        uType: { value: 2 },
        uPass: { value: 2 },
        uCount: { value: 0 },
        uTouches: {
          value: Array.from(
            { length: 10 },
            () => new THREE.Vector4(0, 0, 0, 0),
          ),
        },
      },
    });
    const touchUniforms = postMaterial.uniforms.uTouches
      .value as THREE.Vector4[];

    const sceneA = new THREE.Scene();
    const meshA = new THREE.Mesh(geometry, ditherMaterial);
    sceneA.add(meshA);

    const sceneB = new THREE.Scene();
    const meshB = new THREE.Mesh(geometry, postMaterial);
    sceneB.add(meshB);

    // Mouse tracking
    const mouse = { x: -10, y: -10 };
    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const handleClick = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1;
      if (touchesRef.current.length < 10) {
        touchesRef.current.push({ x, y, radius: 0.0, intensity: 1.0 });
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("click", handleClick);

    // Scroll progress
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const maxScroll = document.body.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? scrollY / maxScroll : 0;
      smoothProgressRef.current = progress;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });

    // Resize
    const handleResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      dpr = getCappedDpr();
      renderSize = getRenderSize(dpr);
      renderer.setPixelRatio(dpr);
      renderer.setSize(w, h);
      fbo.setSize(renderSize.width, renderSize.height);
      ditherMaterial.uniforms.uResolution.value.set(w, h);
      ditherMaterial.uniforms.uVisualAspect.value = getVisualAspect();
      postMaterial.uniforms.uResolution.value.set(w, h);
    };
    window.addEventListener("resize", handleResize);

    // Animation loop
    let animId = 0;
    let typeTimer = 0;
    let isRunning = false;
    let lastRenderTime = 0;

    const scheduleTypeCycle = () => {
      window.clearTimeout(typeTimer);
      if (document.visibilityState !== "visible") return;
      typeTimer = window.setTimeout(typeCycle, 3000);
    };

    const typeCycle = () => {
      typeRef.current = (typeRef.current + 1) % 5;
      scheduleTypeCycle();
    };

    const animate = () => {
      if (document.visibilityState !== "visible") {
        isRunning = false;
        return;
      }

      const time = performance.now();

      if (
        targetFrameInterval > 0 &&
        lastRenderTime > 0 &&
        time - lastRenderTime < targetFrameInterval
      ) {
        animId = requestAnimationFrame(animate);
        return;
      }

      lastRenderTime = time;

      // Update touches
      const touches = touchesRef.current;
      for (let i = touches.length - 1; i >= 0; i -= 1) {
        const touch = touches[i];
        touch.radius += 0.016 * 60;
        touch.intensity -= 0.016;

        if (touch.intensity <= 0) {
          touches.splice(i, 1);
        }
      }

      // Update uniforms
      ditherMaterial.uniforms.uTime.value = time;
      ditherMaterial.uniforms.uProgress.value +=
        (smoothProgressRef.current - ditherMaterial.uniforms.uProgress.value) *
        0.05;
      ditherMaterial.uniforms.uMouse.value.set(mouse.x, mouse.y);

      postMaterial.uniforms.uTime.value = time;
      postMaterial.uniforms.uMouse.value.set(mouse.x, mouse.y);
      postMaterial.uniforms.uType.value = typeRef.current;
      postMaterial.uniforms.uCount.value = touchesRef.current.length;

      for (let i = 0; i < 10; i++) {
        if (i < touchesRef.current.length) {
          const t = touchesRef.current[i];
          touchUniforms[i].set(t.x, t.y, t.radius, t.intensity);
        } else {
          touchUniforms[i].set(0, 0, 0, 0);
        }
      }

      // Pass 1: Render dither to FBO
      renderer.setRenderTarget(fbo);
      renderer.render(sceneA, camera);

      // Pass 2: Render post-processing to screen
      renderer.setRenderTarget(null);
      renderer.render(sceneB, camera);

      animId = requestAnimationFrame(animate);
    };

    const startAnimation = () => {
      if (isRunning || document.visibilityState !== "visible") return;
      isRunning = true;
      animId = requestAnimationFrame(animate);
      scheduleTypeCycle();
    };

    const stopAnimation = () => {
      isRunning = false;
      window.cancelAnimationFrame(animId);
      window.clearTimeout(typeTimer);
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        startAnimation();
      } else {
        stopAnimation();
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    startAnimation();

    return () => {
      stopAnimation();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("click", handleClick);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      geometry.dispose();
      ditherMaterial.dispose();
      postMaterial.dispose();
      fbo.dispose();
      texture1.dispose();
      texture2.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="dither-canvas"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: 0,
      }}
      role="presentation"
      aria-hidden="true"
    />
  );
}
