import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

interface SkillsCore3DProps {
  activeDomainIndex: number; // 0 = Interface & Motion, 1 = Application & Backend, 2 = Data & Platforms
  reducedMotion: boolean;
}

const DOMAIN_ANGLES = [
  { x: 0.25, y: 0.4, z: 0.1 },
  { x: -0.35, y: 1.55, z: -0.2 },
  { x: 0.45, y: 2.7, z: 0.25 },
];

function detectSoftwareGl(): boolean {
  try {
    const probe = document.createElement('canvas');
    const gl = probe.getContext('webgl2') || probe.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export function SkillsCore3D({
  activeDomainIndex,
  reducedMotion,
}: SkillsCore3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const domainRef = useRef(activeDomainIndex);
  const reducedRef = useRef(reducedMotion);
  const [fallbackMode, setFallbackMode] = useState(false);

  useEffect(() => {
    domainRef.current = activeDomainIndex;
  }, [activeDomainIndex]);

  useEffect(() => {
    reducedRef.current = reducedMotion;
  }, [reducedMotion]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      const probe = document.createElement('canvas');
      const gl = probe.getContext('webgl2') || probe.getContext('webgl');
      if (!gl) {
        setFallbackMode(true);
        return;
      }
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    } catch {
      setFallbackMode(true);
      return;
    }

    const isSoftwareGl = detectSoftwareGl();

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setFallbackMode(true);
      return;
    }

    const width = container.clientWidth || 260;
    const height = container.clientHeight || 220;

    renderer.setSize(width, height);
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2),
    );
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';

    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 40);
    camera.position.set(0, 0.35, 5.2);
    camera.lookAt(0, 0, 0);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    const hemi = new THREE.HemisphereLight(0xe8e8e8, 0x101114, 0.75);
    scene.add(hemi);

    const key = new THREE.DirectionalLight(0xf6f4ef, 1.5);
    key.position.set(4, 5, 4);
    scene.add(key);

    const crimsonRim = new THREE.PointLight(0xc52c3b, 6.0, 14, 1.6);
    crimsonRim.position.set(-2.5, -1.5, 2.5);
    scene.add(crimsonRim);

    // Composite 6-part 3D Architectural Core Artifact
    const coreGroup = new THREE.Group();
    scene.add(coreGroup);

    const obsidianMat = new THREE.MeshStandardMaterial({
      color: 0x181920,
      roughness: 0.32,
      metalness: 0.65,
    });
    const brushedSilverMat = new THREE.MeshPhysicalMaterial({
      color: 0xe8e8e8,
      metalness: 0.92,
      roughness: 0.2,
      anisotropy: 0.7,
    });
    const crimsonMat = new THREE.MeshStandardMaterial({
      color: 0xc52c3b,
      emissive: 0xc52c3b,
      emissiveIntensity: 1.25,
      roughness: 0.25,
      metalness: 0.3,
    });
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0x262933,
      roughness: 0.1,
      metalness: 0.1,
      transparent: true,
      opacity: 0.48,
      clearcoat: 1.0,
      depthWrite: false,
    });

    const coreOctaGeo = new THREE.OctahedronGeometry(0.68, 0);
    const coreOcta = new THREE.Mesh(coreOctaGeo, obsidianMat);
    coreGroup.add(coreOcta);

    const shellGeo = new THREE.IcosahedronGeometry(0.92, 0);
    const shellMesh = new THREE.Mesh(shellGeo, glassMat);
    coreGroup.add(shellMesh);

    const shellEdgesGeo = new THREE.EdgesGeometry(shellGeo);
    const shellWireMat = new THREE.LineBasicMaterial({
      color: 0xe8e8e8,
      transparent: true,
      opacity: 0.45,
    });
    const shellWire = new THREE.LineSegments(shellEdgesGeo, shellWireMat);
    coreGroup.add(shellWire);

    // Three Orbital Rings representing the 3 Engineering Domains
    const ringGeo1 = new THREE.TorusGeometry(1.38, 0.025, 16, 84);
    const ring1 = new THREE.Mesh(ringGeo1, brushedSilverMat);
    ring1.rotation.x = Math.PI / 3;
    coreGroup.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(1.56, 0.02, 16, 84);
    const ring2 = new THREE.Mesh(ringGeo2, brushedSilverMat);
    ring2.rotation.y = Math.PI / 4;
    coreGroup.add(ring2);

    const ringGeo3 = new THREE.TorusGeometry(1.22, 0.022, 16, 84, Math.PI * 1.15);
    const ring3 = new THREE.Mesh(ringGeo3, crimsonMat);
    ring3.rotation.z = 0.7;
    coreGroup.add(ring3);

    const geometries = [
      coreOctaGeo,
      shellGeo,
      shellEdgesGeo,
      ringGeo1,
      ringGeo2,
      ringGeo3,
    ];

    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;

    const handleLost = (e: Event) => {
      e.preventDefault();
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      setFallbackMode(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleLost);

    const onResize = () => {
      if (!renderer || disposed) return;
      const w = container.clientWidth || 260;
      const h = container.clientHeight || 220;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    function afterDraw(cb: () => void) {
      if (!renderer || disposed) return;
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl.fenceSync) {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    const renderStep = (dt: number, elapsed: number) => {
      if (!renderer || disposed) return;
      const target = DOMAIN_ANGLES[domainRef.current] ?? DOMAIN_ANGLES[0];
      const dampLambda = reducedRef.current ? 12 : 4.2;

      coreGroup.rotation.x = THREE.MathUtils.damp(
        coreGroup.rotation.x,
        target.x,
        dampLambda,
        dt,
      );
      coreGroup.rotation.y = THREE.MathUtils.damp(
        coreGroup.rotation.y,
        target.y + (reducedRef.current ? 0 : elapsed * 0.22),
        dampLambda,
        dt,
      );
      coreGroup.rotation.z = THREE.MathUtils.damp(
        coreGroup.rotation.z,
        target.z,
        dampLambda,
        dt,
      );

      if (!reducedRef.current) {
        ring1.rotation.z = elapsed * 0.3;
        ring2.rotation.x = -elapsed * 0.24;
        ring3.rotation.y = elapsed * 0.4;
      }

      renderer.render(scene, camera);
    };

    const tick = () => {
      if (disposed) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();
      renderStep(dt, elapsed);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    renderStep(0.016, 0);
    if (isSoftwareGl) {
      afterDraw(tick);
    } else {
      frameId = requestAnimationFrame(tick);
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', onResize);
      if (renderer) {
        renderer.domElement.removeEventListener('webglcontextlost', handleLost);
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
        renderer.dispose();
      }
      geometries.forEach((g) => g.dispose());
      obsidianMat.dispose();
      brushedSilverMat.dispose();
      crimsonMat.dispose();
      glassMat.dispose();
      shellWireMat.dispose();
      envTarget.dispose();
    };
  }, []);

  return (
    <div className="relative flex h-[210px] w-full items-center justify-center overflow-hidden border hairline-silver bg-[#101114]/90 rounded-sm">
      <div ref={mountRef} className="h-full w-full" />
      {fallbackMode && (
        <div
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center"
        >
          <div className="h-28 w-28 rotate-45 border border-[#C52C3B]/70 bg-[#1C1D22]" />
        </div>
      )}
      <span className="pointer-events-none absolute bottom-2.5 left-3 font-mono-tech text-[10px] text-[#E8E8E8]/55 uppercase">
        3D Engineering Core
      </span>
    </div>
  );
}
