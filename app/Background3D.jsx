/* Live 3D motion background — GPU particle field + flowing wireframe terrain.
   Real-time, never loops, parallaxes to the cursor. window.Background3D
   Requires window.THREE (loaded via CDN). Degrades gracefully if absent. */

function Background3D() {
  const ref = React.useRef(null);

  React.useEffect(() => {
    const THREE = window.THREE;
    const mount = ref.current;
    if (!THREE || !mount) return;
    const reduce = window.matchMedia('(prefers-reduced-motion:reduce)').matches;

    const W = () => mount.clientWidth, H = () => mount.clientHeight;
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(W(), H());
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x070b16, 0.055);

    const camera = new THREE.PerspectiveCamera(60, W() / H(), 0.1, 100);
    camera.position.set(0, 1.4, 9);

    const cyan = new THREE.Color(0x27c7e6);
    const blue = new THREE.Color(0x4f6bff);
    const violet = new THREE.Color(0x8a7bff);

    // ---- Particle starfield (depth volume) ----
    const COUNT = reduce ? 900 : 2600;
    const pos = new Float32Array(COUNT * 3);
    const col = new Float32Array(COUNT * 3);
    const seed = new Float32Array(COUNT);
    const tmp = new THREE.Color();
    for (let i = 0; i < COUNT; i++) {
      const r = 4 + Math.random() * 16;
      const a = Math.random() * Math.PI * 2;
      const y = (Math.random() - 0.5) * 16;
      pos[i * 3] = Math.cos(a) * r;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = Math.sin(a) * r - 6;
      tmp.copy(blue).lerp(cyan, Math.random()).lerp(violet, Math.random() * 0.4);
      col[i * 3] = tmp.r; col[i * 3 + 1] = tmp.g; col[i * 3 + 2] = tmp.b;
      seed[i] = Math.random() * Math.PI * 2;
    }
    const pg = new THREE.BufferGeometry();
    pg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    pg.setAttribute('color', new THREE.BufferAttribute(col, 3));
    const pm = new THREE.PointsMaterial({
      size: 0.06, vertexColors: true, transparent: true, opacity: 0.9,
      depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true,
    });
    const points = new THREE.Points(pg, pm);
    scene.add(points);

    // ---- Flowing wireframe terrain (the "3D live motion" hero element) ----
    const SEG = reduce ? 40 : 90;
    const planeGeo = new THREE.PlaneGeometry(46, 46, SEG, SEG);
    const planeMat = new THREE.MeshBasicMaterial({
      color: 0x2a6df0, wireframe: true, transparent: true, opacity: 0.28,
      blending: THREE.AdditiveBlending, depthWrite: false,
    });
    const plane = new THREE.Mesh(planeGeo, planeMat);
    plane.rotation.x = -Math.PI / 2.05;
    plane.position.y = -3.4;
    scene.add(plane);
    const basePlaneZ = planeGeo.attributes.position.array.slice();

    // ---- Glowing core knot ----
    const knotGeo = new THREE.TorusKnotGeometry(1.5, 0.18, 160, 18, 2, 3);
    const knotMat = new THREE.MeshBasicMaterial({
      color: 0x6ad6ff, wireframe: true, transparent: true, opacity: 0.32,
      blending: THREE.AdditiveBlending, depthWrite: false,
    });
    const knot = new THREE.Mesh(knotGeo, knotMat);
    knot.position.set(0, 1.2, 0);
    scene.add(knot);

    // ---- Interaction ----
    const target = { x: 0, y: 0 };
    const cur = { x: 0, y: 0 };
    function onMove(e) {
      const t = e.touches ? e.touches[0] : e;
      target.x = (t.clientX / window.innerWidth - 0.5);
      target.y = (t.clientY / window.innerHeight - 0.5);
    }
    let scrollY = window.scrollY;
    function onScroll() { scrollY = window.scrollY; }
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('touchmove', onMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    function resize() {
      renderer.setSize(W(), H());
      camera.aspect = W() / H();
      camera.updateProjectionMatrix();
    }
    window.addEventListener('resize', resize);

    const clock = new THREE.Clock();
    let raf;
    function frame() {
      const t = clock.getElapsedTime();
      cur.x += (target.x - cur.x) * 0.045;
      cur.y += (target.y - cur.y) * 0.045;

      // camera parallax + slow dolly with scroll
      const sp = scrollY * 0.0016;
      camera.position.x = cur.x * 2.4;
      camera.position.y = 1.4 - cur.y * 1.6 - sp * 0.6;
      camera.lookAt(0, 0.6 - sp * 0.4, -2);

      points.rotation.y = t * 0.02;
      knot.rotation.x = t * 0.18;
      knot.rotation.y = t * 0.24;
      knot.scale.setScalar(1 + Math.sin(t * 0.8) * 0.04);

      // ripple the terrain
      const arr = planeGeo.attributes.position.array;
      for (let i = 0; i < arr.length; i += 3) {
        const x = basePlaneZ[i], y = basePlaneZ[i + 1];
        arr[i + 2] = Math.sin(x * 0.32 + t * 0.9) * 0.9
                   + Math.cos(y * 0.4 + t * 0.7) * 0.7
                   + Math.sin((x + y) * 0.18 + t * 1.4) * 0.5;
      }
      planeGeo.attributes.position.needsUpdate = true;
      plane.rotation.z = t * 0.01;

      renderer.render(scene, camera);
      raf = requestAnimationFrame(frame);
    }
    if (reduce) { renderer.render(scene, camera); }
    else { raf = requestAnimationFrame(frame); }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('touchmove', onMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', resize);
      renderer.dispose(); pg.dispose(); pm.dispose();
      planeGeo.dispose(); planeMat.dispose(); knotGeo.dispose(); knotMat.dispose();
      if (renderer.domElement.parentNode) renderer.domElement.parentNode.removeChild(renderer.domElement);
    };
  }, []);

  return React.createElement('div', { className: 'bg3d', ref });
}

window.Background3D = Background3D;
