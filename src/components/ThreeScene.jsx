import { useFrame } from '@react-three/fiber';
import { useMemo, useRef, useEffect, useState } from 'react';
import * as THREE from 'three';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import { Html, PresentationControls } from '@react-three/drei';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader';

const cameraStops = [
  { position: [0, 0, 6.2], target: [0.2, 0, 0] },
  { position: [-1.5, .35, 5.6], target: [0, .25, -.5] },
  { position: [1.6, -.25, 5.1], target: [.3, -.2, -.8] },
  { position: [-1.35, .25, 5.7], target: [-.3, .15, -.8] },
  { position: [1.25, .4, 5.5], target: [.2, .2, -.5] },
  { position: [0, -.1, 6.1], target: [0, 0, 0] },
  { position: [0, 0, 6.4], target: [0, 0, 0] },
];

function CameraPath({ pointer, scroll }) {
  const target = useMemo(() => new THREE.Vector3(), []);
  const position = useMemo(() => new THREE.Vector3(), []);
  const destination = useMemo(() => new THREE.Vector3(), []);
  const currentTarget = useMemo(() => new THREE.Vector3(), []);
  const destinationTarget = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, delta) => {
    const progress = THREE.MathUtils.clamp(scroll.current, 0, .999);
    const currentStop = Math.floor(progress * (cameraStops.length - 1));
    const nextStop = Math.min(currentStop + 1, cameraStops.length - 1);
    const localProgress = (progress * (cameraStops.length - 1)) % 1;
    const from = cameraStops[currentStop];
    const to = cameraStops[nextStop];
    const softness = 1 - Math.exp(-delta * 2.6);

    position.set(...from.position).lerp(destination.set(...to.position), localProgress);
    target.set(...from.target).lerp(destinationTarget.set(...to.target), localProgress);
    target.x += pointer.current.x * .16;
    target.y += pointer.current.y * .1;
    state.camera.position.lerp(position, softness);
    currentTarget.lerp(target, softness);
    state.camera.lookAt(currentTarget);
  });

  return null;
}

function ParticleField({ color }) {
  const points = useMemo(() => {
    const positions = new Float32Array(300 * 3);
    for (let index = 0; index < positions.length; index += 3) {
      const radius = 3 + Math.random() * 8;
      const theta = Math.random() * Math.PI * 2;
      const height = (Math.random() - .5) * 10;
      positions[index] = Math.cos(theta) * radius;
      positions[index + 1] = height;
      positions[index + 2] = Math.sin(theta) * radius - 4;
    }
    return positions;
  }, []);
  const field = useRef();

  useFrame((_, delta) => {
    if (field.current) field.current.rotation.y += delta * .015;
  });

  return (
    <points ref={field}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[points, 3]} />
      </bufferGeometry>
      <pointsMaterial color={color} size={.025} sizeAttenuation transparent opacity={.3} depthWrite={false} blending={THREE.AdditiveBlending} />
    </points>
  );
}

function BiologicalNeuralBrain({ pointer }) {
  // TRASHED BY USER REQUEST: Completely disabling the brain design and restoring the original clean aesthetic.
  return null;

  // DEBUG TOGGLE: 'CORTEX', 'INTERNAL', 'FULL'
  const debugMode = 'FULL'; 

  const group = useRef();
  const coreRef = useRef();
  const signalMeshRef = useRef();
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const [brainGeometries, setBrainGeometries] = useState(null);
  const [brainScene, setBrainScene] = useState(null);
  const [loadError, setLoadError] = useState(false);
  const [errorDetails, setErrorDetails] = useState('');

  // 1. ASSET LOADING (Foundation)
  useEffect(() => {
    const loader = new GLTFLoader();
    
    // Properly respect Vite's base URL configuration (e.g. /portfolio/)
    const modelPath = `${import.meta.env.BASE_URL}models/human-brain.glb`;

    loader.load(
      modelPath,
      (gltf) => {
        // 1. Calculate bounding box of the original scene to normalize scale & position
        const box = new THREE.Box3().setFromObject(gltf.scene);
        const center = new THREE.Vector3();
        box.getCenter(center);
        const size = new THREE.Vector3();
        box.getSize(size);
        const maxDim = Math.max(size.x, size.y, size.z);
        
        if (maxDim === 0) {
          setLoadError(true);
          setErrorDetails('Model has zero size.');
          return;
        }

        const scale = (1.85 * 2) / maxDim; // Increased size to make it closer/larger
        
        // 2. Apply transforms directly to the GLTF scene root
        gltf.scene.scale.setScalar(scale);
        gltf.scene.position.set(-center.x * scale, -center.y * scale, -center.z * scale);
        gltf.scene.updateMatrixWorld(true);

        const geometries = [];
        
        // 3. Extract final world-space geometries and apply holographic material
        gltf.scene.traverse((child) => {
          if (child.isMesh) {
            // Apply a cinematic translucent material to the actual mesh
            child.material = new THREE.MeshStandardMaterial({
              color: '#00ffff',
              transparent: true,
              opacity: 0.05,
              wireframe: true,
              blending: THREE.AdditiveBlending,
              depthWrite: false
            });

            // Extract geometry for our volumetric particle sampling
            const geo = child.geometry.clone();
            geo.applyMatrix4(child.matrixWorld); 
            geo.computeVertexNormals(); 
            geometries.push(geo);
          }
        });

        if (geometries.length > 0) {
          setBrainGeometries(geometries);
          setBrainScene(gltf.scene);
        } else {
          setLoadError(true);
          setErrorDetails('Model loaded but contains no 3D meshes.');
        }
      },
      undefined,
      (err) => {
        console.error("Asset missing or corrupted", err);
        setLoadError(true);
        setErrorDetails(err.message || 'Unknown loading error');
      }
    );
  }, []);

  // 2. INTERNAL NEURAL TISSUE (Volumetric Sampling inside the Mesh)
  const { positions, linePositions, nodeData, adjacency, nodeColors, lineColors } = useMemo(() => {
    if (!brainGeometries) return { positions: null, linePositions: null, nodeData: [], adjacency: [], nodeColors: null, lineColors: null };

    const arr = [];
    const baseCyan = new THREE.Color('#00ffff'); // Surface
    const deepBlue = new THREE.Color('#002255'); // Internal

    // Pre-calculate triangle counts for proportional random selection across all meshes
    const geoData = brainGeometries.map(geo => {
      const posAttr = geo.attributes.position;
      const normAttr = geo.attributes.normal;
      const indexAttr = geo.index;
      const numTris = indexAttr ? indexAttr.count / 3 : posAttr.count / 3;
      return { posAttr, normAttr, indexAttr, numTris };
    });
    const totalTris = geoData.reduce((sum, d) => sum + d.numTris, 0);

    // Helper to get random point on random triangle and push it inward volumetrically
    const sampleVolumetricPoint = () => {
      let globalTriIdx = Math.floor(Math.random() * totalTris);
      let selectedGeo = geoData[0];
      
      for (const d of geoData) {
        if (globalTriIdx < d.numTris) {
          selectedGeo = d;
          break;
        }
        globalTriIdx -= d.numTris;
      }
      
      const { posAttr, normAttr, indexAttr } = selectedGeo;
      const triIdx = globalTriIdx;

      let a, b, c;
      if (indexAttr) {
        a = indexAttr.getX(triIdx * 3);
        b = indexAttr.getX(triIdx * 3 + 1);
        c = indexAttr.getX(triIdx * 3 + 2);
      } else {
        a = triIdx * 3;
        b = triIdx * 3 + 1;
        c = triIdx * 3 + 2;
      }
      
      let u = Math.random();
      let v = Math.random();
      if (u + v > 1) {
        u = 1 - u;
        v = 1 - v;
      }
      const w = 1 - u - v;

      const px = posAttr.getX(a)*u + posAttr.getX(b)*v + posAttr.getX(c)*w;
      const py = posAttr.getY(a)*u + posAttr.getY(b)*v + posAttr.getY(c)*w;
      const pz = posAttr.getZ(a)*u + posAttr.getZ(b)*v + posAttr.getZ(c)*w;
      
      const nx = normAttr.getX(a)*u + normAttr.getX(b)*v + normAttr.getX(c)*w;
      const ny = normAttr.getY(a)*u + normAttr.getY(b)*v + normAttr.getY(c)*w;
      const nz = normAttr.getZ(a)*u + normAttr.getZ(b)*v + normAttr.getZ(c)*w;
      const normal = new THREE.Vector3(nx, ny, nz).normalize();

      // Push inwards volumetrically (0 = surface, 1 = deep)
      // Skew towards surface for better cortical definition
      const depth = Math.pow(Math.random(), 2.0); 
      const maxDepth = 0.8; 
      const pushDist = depth * maxDepth;

      const pos = new THREE.Vector3(
        px - normal.x * pushDist,
        py - normal.y * pushDist,
        pz - normal.z * pushDist
      );

      // Protect against generating points bridging deep inside the longitudinal fissure
      if (Math.abs(pos.x) < 0.1 && depth > 0.2 && pos.y > 0) return null;

      return { pos, depth };
    };

    // Generate 5000 points
    let attempts = 0;
    while (arr.length < 5000 && attempts < 150000) {
      attempts++;
      const p = sampleVolumetricPoint();
      if (p) arr.push(p);
    }

    const numNodes = arr.length;
    const lines = [];
    const adj = Array.from({ length: numNodes }, () => []);
    
    // Sort for nearest neighbor optimization
    arr.sort((a, b) => a.pos.x - b.pos.x);

    const maxDist = 0.18; 
    const maxDistSq = maxDist * maxDist;

    for (let i = 0; i < numNodes; i++) {
      const p1 = arr[i].pos;
      let conns = 0;
      
      for (let j = i + 1; j < numNodes; j++) {
        const p2 = arr[j].pos;
        if (p2.x - p1.x > maxDist) break;
        
        // Prevent cross-fissure connections
        if (p1.x * p2.x < 0 && Math.abs(p1.x - p2.x) > 0.1 && p1.y > 0) continue; 
        
        if (p1.distanceToSquared(p2) < maxDistSq) {
          lines.push(p1.x, p1.y, p1.z, p2.x, p2.y, p2.z);
          lines.push(i, j);
          adj[i].push(j);
          adj[j].push(i);
          conns++;
          if (conns >= 4) break; 
        }
      }
    }
    
    // Geometry Data
    const posArray = new Float32Array(numNodes * 3);
    const colArray = new Float32Array(numNodes * 3);
    
    arr.forEach((node, i) => {
      posArray[i*3] = node.pos.x;
      posArray[i*3+1] = node.pos.y;
      posArray[i*3+2] = node.pos.z;
      
      const c = new THREE.Color();
      // Outer neurons are bright cyan, deep are dark blue
      const surfaceFactor = Math.pow(Math.max(0, 1.0 - node.depth), 2.5);
      c.copy(deepBlue).lerp(baseCyan, surfaceFactor * 0.85);
      
      colArray[i*3] = c.r;
      colArray[i*3+1] = c.g;
      colArray[i*3+2] = c.b;
      node.color = c;
    });

    const finalLines = new Float32Array((lines.length / 8) * 6);
    const finalLineCols = new Float32Array((lines.length / 8) * 6);
    
    let lIdx = 0;
    for (let i = 0; i < lines.length; i += 8) {
      finalLines[lIdx*3] = lines[i];
      finalLines[lIdx*3+1] = lines[i+1];
      finalLines[lIdx*3+2] = lines[i+2];
      finalLines[lIdx*3+3] = lines[i+3];
      finalLines[lIdx*3+4] = lines[i+4];
      finalLines[lIdx*3+5] = lines[i+5];
      
      const n1 = arr[lines[i+6]].color;
      const n2 = arr[lines[i+7]].color;
      
      finalLineCols[lIdx*3] = n1.r;
      finalLineCols[lIdx*3+1] = n1.g;
      finalLineCols[lIdx*3+2] = n1.b;
      finalLineCols[lIdx*3+3] = n2.r;
      finalLineCols[lIdx*3+4] = n2.g;
      finalLineCols[lIdx*3+5] = n2.b;
      
      lIdx += 2;
    }

    return { 
      positions: posArray, 
      linePositions: finalLines,
      nodeColors: colArray,
      lineColors: finalLineCols,
      nodeData: arr,
      adjacency: adj
    };
  }, [brainGeometries]);

  // 3. AI SIGNALS
  const numSignals = 30; 
  const signals = useRef(
    Array.from({ length: numSignals }, () => ({
      current: 0,
      next: -1,
      progress: 0,
      speed: 0.03 + Math.random() * 0.05
    }))
  ).current;

  // Setup signals once nodeData loads
  useEffect(() => {
    if (nodeData.length > 0) {
      signals.forEach(sig => {
        sig.current = Math.floor(Math.random() * nodeData.length);
        sig.next = -1;
      });
    }
  }, [nodeData, signals]);

  useFrame((state, delta) => {
    if (loadError || !brainGeometries) return;
    
    const time = state.clock.getElapsedTime();
    
    if (group.current) {
      // Keep only a slow cinematic idle rotation, remove pointer override so PresentationControls can handle 360 drag
      group.current.rotation.y = time * 0.05; 
      group.current.position.set(0.1, 0, -2.5);
    }
    
    if (coreRef.current) {
      coreRef.current.scale.setScalar(1 + Math.sin(time * 12) * 0.03);
      coreRef.current.rotation.y += delta;
    }

    if (debugMode === 'FULL' && nodeData.length > 0) {
      signals.forEach((sig, i) => {
        if (sig.next === -1) {
          const neighbors = adjacency[sig.current];
          if (neighbors && neighbors.length > 0) {
            sig.next = neighbors[Math.floor(Math.random() * neighbors.length)];
          } else {
            sig.current = Math.floor(Math.random() * nodeData.length);
            sig.next = -1;
            return;
          }
        }

        sig.progress += sig.speed;
        let currentPos = nodeData[sig.current].pos;
        let nextPos = nodeData[sig.next].pos;
        
        if (sig.progress >= 1.0) {
          sig.progress = 0;
          sig.current = sig.next;
          sig.next = -1;
          currentPos = nextPos;
        }

        dummy.position.copy(currentPos).lerp(nextPos, sig.progress);
        
        const pulse = Math.pow(Math.sin(sig.progress * Math.PI), 4);
        const scale = 0.1 + pulse * 1.5;
        dummy.scale.setScalar(scale);
        dummy.updateMatrix();
        
        if (signalMeshRef.current) {
          signalMeshRef.current.setMatrixAt(i, dummy.matrix);
        }
      });
      if (signalMeshRef.current) signalMeshRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  if (loadError) {
    return (
      <Html center>
        <div style={{ color: '#00ffff', fontFamily: 'monospace', background: 'rgba(0,0,0,0.8)', padding: '1rem', border: '1px solid #00ffff', whiteSpace: 'nowrap' }}>
          [SYSTEM WARNING]<br/>
          Human brain anatomical mesh required.<br/>
          Please provide: /public/models/human-brain.glb<br/><br/>
          {errorDetails && <span style={{color: '#ff3333'}}>[DEBUG LOG]: {errorDetails}</span>}
        </div>
      </Html>
    );
  }

  if (!brainGeometries) {
    return (
      <Html center>
        <div style={{ color: '#00aaff', fontFamily: 'monospace', background: 'rgba(0,0,0,0.6)', padding: '1rem', border: '1px solid #00aaff', whiteSpace: 'nowrap' }}>
          [INITIALIZING NEURAL CORE...]<br/>
          Parsing Volumetric Mesh Data...<br/>
          <small>(This may take a few seconds for large models)</small>
        </div>
      </Html>
    );
  }

  return (
    <PresentationControls
      global={false} // Allows dragging only when clicking the brain area
      cursor={true} // Changes cursor to grab
      snap={false} // Keeps the rotation where the user leaves it
      speed={1.5}
      zoom={1}
      polar={[-Math.PI / 4, Math.PI / 4]} // Limit vertical rotation so they don't get lost
      azimuth={[-Infinity, Infinity]} // Infinite 360 degree horizontal rotation
    >
      <group ref={group}>
        {/* LAYER 1: OUTER ANATOMICAL CORTEX */}
        {(debugMode === 'CORTEX' || debugMode === 'FULL' || debugMode === 'INTERNAL') && brainScene && (
          <primitive object={brainScene} />
        )}

      {/* LAYER 2: INTERNAL NEURAL TISSUE */}
      {(debugMode === 'INTERNAL' || debugMode === 'FULL') && positions && (
        <group>
          <points>
            <bufferGeometry>
              <bufferAttribute attach="attributes-position" count={nodeData.length} array={positions} itemSize={3} />
              <bufferAttribute attach="attributes-color" count={nodeData.length} array={nodeColors} itemSize={3} />
            </bufferGeometry>
            <pointsMaterial vertexColors size={0.015} transparent opacity={0.3} blending={THREE.AdditiveBlending} depthWrite={false} />
          </points>

          <lineSegments>
            <bufferGeometry>
              <bufferAttribute attach="attributes-position" count={linePositions.length / 3} array={linePositions} itemSize={3} />
              <bufferAttribute attach="attributes-color" count={lineColors.length / 3} array={lineColors} itemSize={3} />
            </bufferGeometry>
            <lineBasicMaterial vertexColors transparent opacity={0.05} blending={THREE.AdditiveBlending} depthWrite={false} />
          </lineSegments>
        </group>
      )}

      {debugMode === 'FULL' && positions && (
        <group>
          <pointLight color={'#ff6600'} intensity={2} distance={2} position={[0, -0.4, -0.2]} />
          <group ref={coreRef} position={[0, -0.4, -0.2]}>
            <mesh>
              <sphereGeometry args={[0.03, 16, 16]} />
              <meshBasicMaterial color={'#ffffff'} />
            </mesh>
            <mesh>
              <sphereGeometry args={[0.06, 16, 16]} />
              <meshBasicMaterial color={'#ff8800'} transparent opacity={0.4} blending={THREE.AdditiveBlending} depthWrite={false} />
            </mesh>
            <mesh>
              <sphereGeometry args={[0.1, 16, 16]} />
              <meshBasicMaterial color={'#00ffff'} transparent opacity={0.1} blending={THREE.AdditiveBlending} depthWrite={false} />
            </mesh>
          </group>

          <instancedMesh ref={signalMeshRef} args={[null, null, numSignals]}>
            <sphereGeometry args={[0.015, 8, 8]} />
            <meshBasicMaterial color={'#ffffff'} transparent opacity={0.9} blending={THREE.AdditiveBlending} depthWrite={false} />
          </instancedMesh>
        </group>
      )}
    </group>
    </PresentationControls>
  );
}

export default function ThreeScene({ theme, pointer, scroll }) {
  const bgAccent = theme === 'light' ? '#0070f3' : '#00f0ff';
  const particleColor = theme === 'light' ? '#a0c0e0' : '#00f0ff';

  return (
    <>
      {/* Global Illumination */}
      <ambientLight intensity={theme === 'light' ? 0.6 : 0.2} />
      <pointLight position={[4, 4, 5]} intensity={theme === 'light' ? 5 : 4} color={bgAccent} distance={15} />
      
      <CameraPath pointer={pointer} scroll={scroll} />
      <ParticleField color={particleColor} />
      
      {/* The Cinematic Brain */}
      <BiologicalNeuralBrain pointer={pointer} />

      {/* Post-Processing Pipeline for Cinematic Bloom */}
      <EffectComposer disableNormalPass>
        <Bloom luminanceThreshold={0.15} luminanceSmoothing={0.9} height={300} opacity={1.5} />
      </EffectComposer>
    </>
  );
}
