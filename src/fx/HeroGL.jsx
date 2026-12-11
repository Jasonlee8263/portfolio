import { useEffect, useRef } from "react";
import * as THREE from "three";

// Noise-displaced wireframe sphere that leans toward the pointer.
// Colors run violet → cyan → rose across the surface, like the site palette.

const noise = /* glsl */ `
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0);const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy));vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz);vec3 l=1.0-g;vec3 i1=min(g.xyz,l.zxy);vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx;vec3 x2=x0-i2+C.yyy;vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857;vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z);vec4 x_=floor(j*ns.z);vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy;vec4 y=y_*ns.x+ns.yyyy;vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy);vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0;vec4 s1=floor(b1)*2.0+1.0;vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x);vec3 p1=vec3(a0.zw,h.y);vec3 p2=vec3(a1.xy,h.z);vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
  vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0);m=m*m;
  return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}`;

const vertexShader = /* glsl */ `
uniform float uTime;
uniform float uHover;
varying float vNoise;
varying vec3 vPos;
${noise}
void main(){
  float n = snoise(position * 1.2 + uTime * 0.25);
  float amp = 0.18 + uHover * 0.22;
  vec3 p = position + normal * n * amp;
  vNoise = n;
  vPos = p;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}`;

const fragmentShader = /* glsl */ `
uniform float uTime;
varying float vNoise;
varying vec3 vPos;
void main(){
  vec3 violet = vec3(0.545, 0.482, 1.0);
  vec3 cyan   = vec3(0.220, 0.882, 0.961);
  vec3 rose   = vec3(1.0, 0.435, 0.710);
  float t = 0.5 + 0.5 * sin(vPos.y * 2.2 + uTime * 0.6);
  vec3 col = mix(mix(violet, cyan, t), rose, smoothstep(0.2, 0.9, vNoise));
  float alpha = 0.35 + 0.45 * smoothstep(-0.6, 0.8, vNoise);
  gl_FragColor = vec4(col, alpha);
}`;

const HeroGL = () => {
  const mount = useRef(null);

  useEffect(() => {
    const el = mount.current;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "low-power",
      });
    } catch {
      return; // no WebGL: the CSS backdrop still carries the hero
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    camera.position.z = 5.2;

    const uniforms = { uTime: { value: 0 }, uHover: { value: 0 } };
    const material = new THREE.ShaderMaterial({
      uniforms,
      vertexShader,
      fragmentShader,
      wireframe: true,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const mesh = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.55, 28),
      material,
    );
    scene.add(mesh);

    const points = new THREE.Points(
      new THREE.IcosahedronGeometry(2.3, 6),
      new THREE.PointsMaterial({
        color: 0x38e1f5,
        size: 0.012,
        transparent: true,
        opacity: 0.5,
      }),
    );
    scene.add(points);

    const resize = () => {
      const { width, height } = el.getBoundingClientRect();
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(el);

    // Reduced motion: draw one still frame and stop.
    if (reduce) {
      renderer.render(scene, camera);
      return () => {
        ro.disconnect();
        mesh.geometry.dispose();
        material.dispose();
        points.geometry.dispose();
        points.material.dispose();
        renderer.dispose();
        el.removeChild(renderer.domElement);
      };
    }

    const target = { x: 0, y: 0, hover: 0 };
    const onMove = (e) => {
      target.x = (e.clientX / window.innerWidth - 0.5) * 2;
      target.y = (e.clientY / window.innerHeight - 0.5) * 2;
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      target.hover = Math.max(0, 1 - Math.hypot(dx, dy) / (r.width * 0.6));
    };
    window.addEventListener("pointermove", onMove);

    const clock = new THREE.Clock();
    let raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      const t = clock.getElapsedTime();
      uniforms.uTime.value = t;
      uniforms.uHover.value += (target.hover - uniforms.uHover.value) * 0.06;
      mesh.rotation.y += (t * 0.15 + target.x * 0.6 - mesh.rotation.y) * 0.05;
      mesh.rotation.x += (target.y * 0.4 - mesh.rotation.x) * 0.05;
      points.rotation.y = -t * 0.03;
      renderer.render(scene, camera);
    };

    // Run the frame loop only while the hero is on screen.
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      raf = 0;
      if (e.isIntersecting) tick();
    });
    io.observe(el);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      ro.disconnect();
      io.disconnect();
      mesh.geometry.dispose();
      material.dispose();
      points.geometry.dispose();
      points.material.dispose();
      renderer.dispose();
      el.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div
      ref={mount}
      aria-hidden
      className="absolute inset-0 [&>canvas]:h-full [&>canvas]:w-full"
    />
  );
};

export default HeroGL;
