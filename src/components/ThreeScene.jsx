import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import { VIBES } from '../utils/vibes';

const cameraStops = [
  { position: [0.15, 0.25, 6.4], target: [0.25, -0.1, 0] },
  { position: [-1.25, 0.45, 5.7], target: [0, 0.1, -0.5] },
  { position: [1.35, -0.1, 5.4], target: [0.25, -0.2, -0.8] },
  { position: [-1.15, 0.35, 5.8], target: [-0.2, 0.05, -0.8] },
  { position: [1.15, 0.45, 5.5], target: [0.15, 0.1, -0.6] },
  { position: [0, 0.15, 6.2], target: [0, -0.1, 0] },
];

function CameraPath({ pointer, scroll }) {
  const target = useMemo(() => new THREE.Vector3(), []);
  const position = useMemo(() => new THREE.Vector3(), []);
  const destination = useMemo(() => new THREE.Vector3(), []);
  const currentTarget = useMemo(() => new THREE.Vector3(), []);
  const destinationTarget = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, delta) => {
    const progress = THREE.MathUtils.clamp(scroll.current, 0, 0.999);
    const currentStop = Math.floor(progress * (cameraStops.length - 1));
    const nextStop = Math.min(currentStop + 1, cameraStops.length - 1);
    const localProgress = (progress * (cameraStops.length - 1)) % 1;
    const from = cameraStops[currentStop];
    const to = cameraStops[nextStop];
    const softness = 1 - Math.exp(-delta * 2.6);

    position.set(...from.position).lerp(destination.set(...to.position), localProgress);
    target.set(...from.target).lerp(destinationTarget.set(...to.target), localProgress);
    target.x += pointer.current.x * 0.28;
    target.y += pointer.current.y * 0.18;
    state.camera.position.lerp(position, softness);
    currentTarget.lerp(target, softness);
    state.camera.lookAt(currentTarget);
  });

  return null;
}

function NeuralWaveTerrain({ primaryColor, secondaryColor, pointer, aiActive, xrayMode, isLight }) {
  const meshGeoRef = useRef();

  const { geometry, basePositions } = useMemo(() => {
    const geo = new THREE.PlaneGeometry(24, 16, 48, 30);
    const base = new Float32Array(geo.attributes.position.array);
    return { geometry: geo, basePositions: base };
  }, []);

  useEffect(() => () => {
    geometry.dispose();
  }, [geometry]);

  useFrame((state) => {
    if (!meshGeoRef.current) return;
    const posAttr = meshGeoRef.current.attributes.position;
    const arr = posAttr.array;
    const time = state.clock.getElapsedTime();
    const speed = aiActive ? 1.55 : 0.9;
    const px = pointer.current.x * 6.5;
    const py = pointer.current.y * 4.5;

    for (let i = 0; i < arr.length; i += 3) {
      const bx = basePositions[i];
      const by = basePositions[i + 1];
      const waveA = Math.sin(bx * 0.45 + time * speed) * 0.34;
      const waveB = Math.cos(by * 0.55 - time * speed * 0.8) * 0.28;
      const dx = bx - px;
      const dy = by - py;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const ripple = Math.sin(dist * 1.4 - time * 3.2) * Math.exp(-dist * 0.24) * 0.55;
      arr[i + 2] = waveA + waveB + ripple;
    }
    posAttr.needsUpdate = true;
  });

  const wireOpacity = xrayMode
    ? (isLight ? 0.18 : 0.42)
    : (isLight ? 0.075 : 0.22);

  return (
    <group position={[0, isLight ? -2.95 : -2.35, -3.4]} rotation={[-Math.PI / 2.35, 0, 0]}>
      <mesh>
        <primitive object={geometry} ref={meshGeoRef} attach="geometry" />
        <meshBasicMaterial
          color={isLight ? '#94a3b8' : secondaryColor}
          wireframe
          transparent
          opacity={wireOpacity}
          depthWrite={false}
        />
      </mesh>
      <points>
        <primitive object={geometry} attach="geometry" />
        <pointsMaterial
          color={primaryColor}
          size={isLight ? 0.028 : 0.045}
          sizeAttenuation
          transparent
          opacity={isLight ? 0.18 : 0.62}
          depthWrite={false}
        />
      </points>
    </group>
  );
}

function SynapticArcs({ primaryColor, secondaryColor, aiActive, isLight }) {
  const packetMesh = useRef();
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const { curves, lineGeometries, packets } = useMemo(() => {
    const arcSpecs = [
      [[-5.2, 2.2, -3.6], [0, 3.1, -2.2], [4.6, 1.4, -2.8]],
      [[-4.8, -1.2, -3.0], [-1.1, 1.9, -1.6], [3.6, -0.6, -2.2]],
      [[-3.6, 2.8, -2.6], [1.4, -1.1, -1.4], [5.1, 2.2, -3.2]],
      [[-5.5, 0.4, -3.8], [0.2, -2.2, -2.0], [4.9, -1.5, -3.5]],
      [[-2.8, -2.1, -2.2], [0.9, 2.4, -1.2], [3.8, 1.8, -2.0]],
      [[-4.2, 1.6, -2.9], [-0.4, -1.5, -1.5], [4.1, 0.3, -2.4]],
    ];

    const builtCurves = arcSpecs.map(
      ([a, b, c]) =>
        new THREE.QuadraticBezierCurve3(
          new THREE.Vector3(...a),
          new THREE.Vector3(...b),
          new THREE.Vector3(...c),
        ),
    );

    const geos = builtCurves.map((curve) => {
      const pts = curve.getPoints(36);
      return new THREE.BufferGeometry().setFromPoints(pts);
    });

    const packetSeeds = Array.from({ length: 18 }, (_, idx) => ({
      curveIndex: idx % builtCurves.length,
      progress: (idx / 18) % 1,
      speed: 0.16 + (idx % 4) * 0.055,
    }));

    return { curves: builtCurves, lineGeometries: geos, packets: packetSeeds };
  }, []);

  const lineObjects = useMemo(
    () =>
      lineGeometries.map(
        (geo) =>
          new THREE.Line(
            geo,
            new THREE.LineBasicMaterial({
              color: isLight ? '#475569' : secondaryColor,
              transparent: true,
              opacity: isLight ? 0.12 : 0.24,
              depthWrite: false,
            }),
          ),
      ),
    [lineGeometries, secondaryColor, isLight],
  );

  useEffect(() => () => {
    lineGeometries.forEach((geo) => geo.dispose());
    lineObjects.forEach((line) => line.material.dispose());
  }, [lineGeometries, lineObjects]);

  useFrame((_, delta) => {
    if (!packetMesh.current) return;
    const boost = aiActive ? 1.8 : 1;
    packets.forEach((pkt, idx) => {
      pkt.progress += delta * pkt.speed * boost;
      if (pkt.progress >= 1) {
        pkt.progress = 0;
        pkt.curveIndex = (pkt.curveIndex + 1) % curves.length;
      }
      curves[pkt.curveIndex].getPoint(pkt.progress, dummy.position);
      const scale = Math.sin(pkt.progress * Math.PI) * (aiActive ? 1.35 : 1.0);
      dummy.scale.setScalar(Math.max(0.18, scale));
      dummy.updateMatrix();
      packetMesh.current.setMatrixAt(idx, dummy.matrix);
    });
    packetMesh.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <group>
      {lineObjects.map((lineObj, idx) => (
        <primitive object={lineObj} key={idx} />
      ))}
      <instancedMesh ref={packetMesh} args={[null, null, packets.length]}>
        <sphereGeometry args={[0.036, 8, 8]} />
        <meshBasicMaterial
          color={primaryColor}
          transparent
          opacity={isLight ? 0.82 : 0.96}
          depthWrite={false}
        />
      </instancedMesh>
    </group>
  );
}

function ParticleField({ color, opacity, isLight }) {
  const points = useMemo(() => {
    const positions = new Float32Array(360 * 3);
    for (let index = 0; index < positions.length; index += 3) {
      const radius = 3.2 + Math.random() * 9.5;
      const theta = Math.random() * Math.PI * 2;
      const height = (Math.random() - 0.45) * 10;
      positions[index] = Math.cos(theta) * radius;
      positions[index + 1] = height;
      positions[index + 2] = Math.sin(theta) * radius - 3.5;
    }
    return positions;
  }, []);
  const field = useRef();

  useFrame((_, delta) => {
    if (field.current) field.current.rotation.y += delta * 0.016;
  });

  return (
    <points ref={field}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[points, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color={color}
        size={0.026}
        sizeAttenuation
        transparent
        opacity={opacity}
        depthWrite={false}
        blending={isLight ? THREE.NormalBlending : THREE.AdditiveBlending}
      />
    </points>
  );
}

function NeuralCore({ primaryColor, secondaryColor, pointer, aiActive, xrayMode, isLight }) {
  const root = useRef();
  const innerCore = useRef();
  const outerShell = useRef();
  const ringA = useRef();
  const ringB = useRef();
  const pulseMesh = useRef();
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const { nodePositions, linePositions, edges, pulses } = useMemo(() => {
    const nodeCount = 64;
    const radius = 1.72;
    const nodes = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < nodeCount; i += 1) {
      const y = 1 - (i / (nodeCount - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      const jitter = 0.88 + ((i * 37) % 100) / 420;
      nodes.push(
        new THREE.Vector3(
          Math.cos(theta) * r * radius * jitter,
          y * radius * jitter,
          Math.sin(theta) * r * radius * jitter,
        ),
      );
    }

    const posArr = new Float32Array(nodeCount * 3);
    nodes.forEach((v, idx) => {
      posArr[idx * 3] = v.x;
      posArr[idx * 3 + 1] = v.y;
      posArr[idx * 3 + 2] = v.z;
    });

    const edgeList = [];
    const lineCoords = [];
    const maxDistSq = 1.24 * 1.24;

    for (let i = 0; i < nodeCount; i += 1) {
      let connections = 0;
      for (let j = i + 1; j < nodeCount; j += 1) {
        if (nodes[i].distanceToSquared(nodes[j]) < maxDistSq) {
          edgeList.push([nodes[i], nodes[j]]);
          lineCoords.push(
            nodes[i].x,
            nodes[i].y,
            nodes[i].z,
            nodes[j].x,
            nodes[j].y,
            nodes[j].z,
          );
          connections += 1;
          if (connections >= 3) break;
        }
      }
    }

    const pulseCount = 28;
    const pulseSeeds = Array.from({ length: pulseCount }, (_, idx) => ({
      edgeIndex: idx % Math.max(1, edgeList.length),
      progress: (idx / pulseCount) % 1,
      speed: 0.36 + (idx % 5) * 0.11,
    }));

    return {
      nodePositions: posArr,
      linePositions: new Float32Array(lineCoords),
      edges: edgeList,
      pulses: pulseSeeds,
    };
  }, []);

  useFrame((state, delta) => {
    const elapsed = state.clock.getElapsedTime();
    const speedBoost = aiActive ? 2.0 : 1;

    if (root.current) {
      const targetRotY = elapsed * 0.12 * speedBoost + pointer.current.x * 0.38;
      const targetRotX = Math.sin(elapsed * 0.25) * 0.12 - pointer.current.y * 0.22;
      root.current.rotation.y = THREE.MathUtils.lerp(root.current.rotation.y, targetRotY, 1 - Math.exp(-delta * 3));
      root.current.rotation.x = THREE.MathUtils.lerp(root.current.rotation.x, targetRotX, 1 - Math.exp(-delta * 3));
      root.current.position.y = 0.12 + Math.sin(elapsed * 0.85) * 0.08;
    }

    if (innerCore.current) {
      const breathe = 1 + Math.sin(elapsed * (aiActive ? 5.0 : 2.1)) * (aiActive ? 0.08 : 0.04);
      innerCore.current.scale.setScalar(breathe);
      innerCore.current.rotation.y -= delta * 0.35 * speedBoost;
      innerCore.current.rotation.z += delta * 0.18 * speedBoost;
    }

    if (outerShell.current) {
      outerShell.current.rotation.x += delta * 0.14 * speedBoost;
      outerShell.current.rotation.y += delta * 0.22 * speedBoost;
    }

    if (ringA.current) {
      ringA.current.rotation.z += delta * 0.22 * speedBoost;
      ringA.current.rotation.x = Math.PI / 3 + Math.sin(elapsed * 0.4) * 0.15;
    }

    if (ringB.current) {
      ringB.current.rotation.z -= delta * 0.17 * speedBoost;
      ringB.current.rotation.y = -Math.PI / 4 + Math.cos(elapsed * 0.35) * 0.15;
    }

    if (pulseMesh.current && edges.length > 0) {
      pulses.forEach((pulse, idx) => {
        pulse.progress += delta * pulse.speed * speedBoost;
        if (pulse.progress >= 1) {
          pulse.progress = 0;
          pulse.edgeIndex = (pulse.edgeIndex + 7) % edges.length;
        }
        const [from, to] = edges[pulse.edgeIndex];
        dummy.position.lerpVectors(from, to, pulse.progress);
        const arcScale = Math.sin(pulse.progress * Math.PI) * (aiActive ? 1.4 : 1.0);
        dummy.scale.setScalar(Math.max(0.15, arcScale));
        dummy.updateMatrix();
        pulseMesh.current.setMatrixAt(idx, dummy.matrix);
      });
      pulseMesh.current.instanceMatrix.needsUpdate = true;
    }
  });

  const lineOpacity = xrayMode ? 0.42 : isLight ? (aiActive ? 0.24 : 0.14) : (aiActive ? 0.36 : 0.2);
  const coreOpacity = xrayMode ? 0.55 : isLight ? (aiActive ? 0.28 : 0.18) : (aiActive ? 0.45 : 0.28);

  return (
    <group ref={root} position={[1.45, 0.12, -1.4]}>
      <mesh ref={innerCore}>
        <icosahedronGeometry args={[0.68, 1]} />
        <meshStandardMaterial
          color={primaryColor}
          emissive={primaryColor}
          emissiveIntensity={aiActive ? 1.6 : 0.9}
          wireframe
          transparent
          opacity={coreOpacity}
        />
      </mesh>

      <mesh ref={outerShell}>
        <octahedronGeometry args={[1.05, 0]} />
        <meshBasicMaterial
          color={isLight ? '#475569' : secondaryColor}
          wireframe
          transparent
          opacity={xrayMode ? 0.34 : isLight ? 0.11 : 0.18}
        />
      </mesh>

      <mesh ref={ringA}>
        <torusGeometry args={[1.42, 0.008, 12, 96]} />
        <meshBasicMaterial color={primaryColor} transparent opacity={isLight ? 0.2 : 0.32} />
      </mesh>
      <mesh ref={ringB}>
        <torusGeometry args={[1.78, 0.006, 12, 96]} />
        <meshBasicMaterial color={isLight ? '#475569' : secondaryColor} transparent opacity={isLight ? 0.15 : 0.26} />
      </mesh>

      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[nodePositions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color={primaryColor}
          size={0.072}
          sizeAttenuation
          transparent
          opacity={isLight ? 0.55 : 0.88}
          depthWrite={false}
        />
      </points>

      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
        </bufferGeometry>
        <lineBasicMaterial
          color={isLight ? '#475569' : secondaryColor}
          transparent
          opacity={lineOpacity}
          depthWrite={false}
        />
      </lineSegments>

      <instancedMesh ref={pulseMesh} args={[null, null, pulses.length]}>
        <sphereGeometry args={[0.028, 8, 8]} />
        <meshBasicMaterial
          color={primaryColor}
          transparent
          opacity={isLight ? 0.82 : 0.95}
          depthWrite={false}
        />
      </instancedMesh>
    </group>
  );
}

export default function ThreeScene({ theme, vibe = 'mint', pointer, scroll, aiActive = false, xrayMode = false }) {
  const isLight = theme === 'light';
  const vibePalette = (VIBES[vibe] || VIBES.mint)[isLight ? 'light' : 'dark'];
  const primaryColor = vibePalette.accent;
  const secondaryColor = vibePalette.secondary;
  const particleColor = vibePalette.accent;

  return (
    <>
      <ambientLight intensity={isLight ? 0.72 : 0.28} />
      <pointLight position={[4, 4, 5]} intensity={isLight ? 2.5 : 4.6} color={primaryColor} distance={18} />
      <pointLight position={[-5, -3, 2]} intensity={isLight ? 1.2 : 2.8} color={secondaryColor} distance={16} />

      <CameraPath pointer={pointer} scroll={scroll} />
      <NeuralWaveTerrain
        primaryColor={primaryColor}
        secondaryColor={secondaryColor}
        pointer={pointer}
        aiActive={aiActive}
        xrayMode={xrayMode}
        isLight={isLight}
      />
      <SynapticArcs
        primaryColor={primaryColor}
        secondaryColor={secondaryColor}
        aiActive={aiActive}
        isLight={isLight}
      />
      <ParticleField color={particleColor} opacity={isLight ? 0.22 : 0.34} isLight={isLight} />
      <NeuralCore
        primaryColor={primaryColor}
        secondaryColor={secondaryColor}
        pointer={pointer}
        aiActive={aiActive}
        xrayMode={xrayMode}
        isLight={isLight}
      />

      {!isLight && (
        <EffectComposer disableNormalPass>
          <Bloom
            luminanceThreshold={0.22}
            luminanceSmoothing={0.85}
            height={280}
            opacity={1.15}
          />
        </EffectComposer>
      )}
    </>
  );
}
