(function (global) {
  "use strict";

  function initWedding3DScene(container, options = {}) {
    if (!container || typeof THREE === "undefined") {
      return null;
    }

    const state = {
      isOpen: false,
      autoSpin: false,
      lang: options.lang || "gu",
      targetAngle: 0,
      currentAngle: 0,
      targetCenterX: 0,
      currentCenterX: 0,
      targetCamPos: new THREE.Vector3(0, 0.35, 6.2),
      targetLookAt: new THREE.Vector3(0, 0, 0),
      animatingCamera: false,
      hovered: false,
    };

    // Scene & Renderer
    const scene = new THREE.Scene();

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 540;

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    function getResponsiveZ(open) {
      const aspect = camera.aspect || 1;
      const baseZ = open ? 6.85 : 6.2;
      if (aspect >= 1.05) return baseZ;
      const neededWidth = open ? 5.6 : 3.2;
      const vFovRad = (camera.fov * Math.PI) / 180;
      const fitZ = neededWidth / (2 * Math.tan(vFovRad / 2) * aspect);
      return Math.max(baseZ, Math.min(fitZ, 12.2));
    }
    state.targetCamPos.set(0, 0.35, getResponsiveZ(false));
    camera.position.copy(state.targetCamPos);

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch (e) {
      container.innerHTML =
        '<div style="padding:32px;text-align:center;color:#740b18;">3D WebGL view unavailable in this browser. Please read all wedding details below.</div>';
      return null;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    // OrbitControls
    const controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 3.2;
    controls.maxDistance = 13.5;
    controls.maxPolarAngle = Math.PI * 0.72;
    controls.minPolarAngle = Math.PI * 0.22;

    controls.addEventListener("start", () => {
      state.animatingCamera = false;
    });

    // Studio Lighting (Pearl White, Silver Specular, Crimson Rim)
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.78);
    scene.add(ambientLight);

    const hemiLight = new THREE.HemisphereLight(0xffffff, 0xe8dce0, 0.55);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfffaf8, 0.95);
    keyLight.position.set(4.5, 6.5, 6.0);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 20;
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    // Silver cool rim light
    const silverRim = new THREE.PointLight(0xe5ecf6, 0.85, 22);
    silverRim.position.set(-5.0, 2.5, 3.5);
    scene.add(silverRim);

    // Subtle crimson accent light from below/right
    const crimsonAccent = new THREE.PointLight(0xc41e33, 0.42, 18);
    crimsonAccent.position.set(4.0, -2.5, -3.0);
    scene.add(crimsonAccent);

    // Card Dimensions
    const CARD_W = 2.65;
    const CARD_H = 3.72;
    const CARD_T = 0.045;

    let textures = global.WeddingCardTextures.createTextures(THREE, state.lang);

    const silverEdgeMat = new THREE.MeshStandardMaterial({
      color: 0xd6dbe2,
      metalness: 0.78,
      roughness: 0.24,
    });

    const crimsonVelvetMat = new THREE.MeshStandardMaterial({
      color: 0x9e1324,
      metalness: 0.18,
      roughness: 0.55,
    });

    function makePaperFaceMat(map) {
      return new THREE.MeshStandardMaterial({
        map,
        bumpMap: textures.bumpMap,
        bumpScale: 0.004,
        roughness: 0.42,
        metalness: 0.06,
      });
    }

    const frontCoverMat = makePaperFaceMat(textures.frontCover);
    const insideLeftMat = makePaperFaceMat(textures.insideLeft);
    const insideRightMat = makePaperFaceMat(textures.insideRight);
    const backCoverMat = makePaperFaceMat(textures.backCover);

    // Card Assembly
    const cardRoot = new THREE.Group();
    scene.add(cardRoot);

    const cardRig = new THREE.Group();
    cardRoot.add(cardRig);

    // Base / Right Panel (Inside Right on +z, Back Cover on -z)
    const baseGeo = new THREE.BoxGeometry(CARD_W, CARD_H, CARD_T);
    const baseMats = [
      silverEdgeMat, // +x
      silverEdgeMat, // -x
      silverEdgeMat, // +y
      silverEdgeMat, // -y
      insideRightMat, // +z
      backCoverMat, // -z
    ];
    const baseMesh = new THREE.Mesh(baseGeo, baseMats);
    baseMesh.castShadow = true;
    baseMesh.receiveShadow = true;
    cardRig.add(baseMesh);

    // Silver Spine Rod
    const spineGeo = new THREE.CylinderGeometry(CARD_T * 0.56, CARD_T * 0.56, CARD_H + 0.01, 20);
    const spineMesh = new THREE.Mesh(spineGeo, silverEdgeMat);
    spineMesh.position.set(-CARD_W / 2, 0, CARD_T * 0.52);
    spineMesh.castShadow = true;
    cardRig.add(spineMesh);

    // Hinged Front Cover Pivot
    const coverPivot = new THREE.Group();
    coverPivot.position.set(-CARD_W / 2, 0, CARD_T * 0.56);
    cardRig.add(coverPivot);

    const coverGeo = new THREE.BoxGeometry(CARD_W, CARD_H, CARD_T);
    const coverMats = [
      silverEdgeMat, // +x
      silverEdgeMat, // -x
      silverEdgeMat, // +y
      silverEdgeMat, // -y
      frontCoverMat, // +z (Front Cover)
      insideLeftMat, // -z (Inside Left when opened)
    ];
    const coverMesh = new THREE.Mesh(coverGeo, coverMats);
    coverMesh.position.set(CARD_W / 2, 0, CARD_T * 0.52);
    coverMesh.castShadow = true;
    coverMesh.receiveShadow = true;
    coverPivot.add(coverMesh);

    // 3D Raised Crimson & Silver Wax Seal Medallion on Front Cover
    const sealGroup = new THREE.Group();
    sealGroup.position.set(0, -0.78, CARD_T * 0.55);
    coverMesh.add(sealGroup);

    const sealOuter = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.25, 0.032, 36),
      silverEdgeMat
    );
    sealOuter.rotation.x = Math.PI / 2;
    sealGroup.add(sealOuter);

    const sealInner = new THREE.Mesh(
      new THREE.CylinderGeometry(0.19, 0.2, 0.042, 36),
      crimsonVelvetMat
    );
    sealInner.rotation.x = Math.PI / 2;
    sealGroup.add(sealInner);

    // Pedestal Ring & Soft Shadow Disc
    const pedestalGroup = new THREE.Group();
    pedestalGroup.position.set(0, -CARD_H / 2 - 0.34, 0);
    scene.add(pedestalGroup);

    const discMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.35,
      metalness: 0.15,
    });
    const pedestalDisc = new THREE.Mesh(
      new THREE.CylinderGeometry(2.35, 2.55, 0.08, 64),
      discMat
    );
    pedestalDisc.receiveShadow = true;
    pedestalGroup.add(pedestalDisc);

    const pedestalSilverRing = new THREE.Mesh(
      new THREE.TorusGeometry(2.38, 0.028, 16, 80),
      silverEdgeMat
    );
    pedestalSilverRing.rotation.x = Math.PI / 2;
    pedestalSilverRing.position.y = 0.04;
    pedestalGroup.add(pedestalSilverRing);

    const pedestalCrimsonRing = new THREE.Mesh(
      new THREE.TorusGeometry(2.15, 0.016, 12, 80),
      crimsonVelvetMat
    );
    pedestalCrimsonRing.rotation.x = Math.PI / 2;
    pedestalCrimsonRing.position.y = 0.042;
    pedestalGroup.add(pedestalCrimsonRing);

    // Floating 3D Crimson & Silver Petals / Sparkles
    const petals = [];
    const petalGeo = new THREE.PlaneGeometry(0.11, 0.075, 2, 2);
    // Slight curve on petal
    const posAttr = petalGeo.attributes.position;
    for (let i = 0; i < posAttr.count; i++) {
      const px = posAttr.getX(i);
      posAttr.setZ(i, px * px * 1.4);
    }
    petalGeo.computeVertexNormals();

    const petalRedMat = new THREE.MeshStandardMaterial({
      color: 0xb91c2e,
      roughness: 0.5,
      metalness: 0.1,
      side: THREE.DoubleSide,
    });
    const petalSilverMat = new THREE.MeshStandardMaterial({
      color: 0xe2e6ec,
      roughness: 0.25,
      metalness: 0.8,
      side: THREE.DoubleSide,
    });

    for (let i = 0; i < 36; i++) {
      const mesh = new THREE.Mesh(
        petalGeo,
        i % 3 === 0 ? petalSilverMat : petalRedMat
      );
      const radius = 2.1 + Math.random() * 2.8;
      const angle = Math.random() * Math.PI * 2;
      mesh.position.set(
        Math.cos(angle) * radius,
        (Math.random() - 0.3) * 4.5,
        Math.sin(angle) * radius - 0.6
      );
      mesh.rotation.set(
        Math.random() * Math.PI,
        Math.random() * Math.PI,
        Math.random() * Math.PI
      );
      mesh.userData = {
        speedY: 0.003 + Math.random() * 0.004,
        rotSpeedX: (Math.random() - 0.5) * 0.02,
        rotSpeedY: (Math.random() - 0.5) * 0.025,
        swayPhase: Math.random() * Math.PI * 2,
        baseX: mesh.position.x,
      };
      scene.add(mesh);
      petals.push(mesh);
    }

    // Raycasting for Click-to-Open on Card
    const raycaster = new THREE.Raycaster();
    const pointerDown = { x: 0, y: 0 };

    renderer.domElement.addEventListener("pointerdown", (e) => {
      pointerDown.x = e.clientX;
      pointerDown.y = e.clientY;
    });

    renderer.domElement.addEventListener("pointerup", (e) => {
      const dist = Math.hypot(e.clientX - pointerDown.x, e.clientY - pointerDown.y);
      if (dist > 6) return; // Ignore orbit drags

      const rect = renderer.domElement.getBoundingClientRect();
      const mouse = new THREE.Vector2(
        ((e.clientX - rect.left) / rect.width) * 2 - 1,
        -((e.clientY - rect.top) / rect.height) * 2 + 1
      );
      raycaster.setFromCamera(mouse, camera);
      const hits = raycaster.intersectObjects([coverMesh, baseMesh, sealInner], true);
      if (hits.length > 0) {
        api.toggleOpen();
        if (typeof options.onToggleOpen === "function") {
          options.onToggleOpen(state.isOpen);
        }
      }
    });

    // Camera & Card Controls API
    function applyOpenState(open) {
      state.isOpen = open;
      state.targetAngle = open ? -Math.PI * 0.87 : 0;
      state.targetCenterX = open ? CARD_W * 0.45 : 0;
    }

    const api = {
      setOpen(open) {
        applyOpenState(open);
        if (open) {
          state.targetCamPos.set(0, 0.22, getResponsiveZ(true));
          state.targetLookAt.set(0, 0, 0);
          state.animatingCamera = true;
        }
      },
      toggleOpen() {
        this.setOpen(!state.isOpen);
        return state.isOpen;
      },
      setPreset(preset) {
        state.animatingCamera = true;
        if (preset === "cover") {
          applyOpenState(false);
          state.targetCamPos.set(0, 0.35, getResponsiveZ(false));
          state.targetLookAt.set(0, 0, 0);
        } else if (preset === "inside") {
          applyOpenState(true);
          state.targetCamPos.set(0, 0.18, getResponsiveZ(true));
          state.targetLookAt.set(0, 0, 0);
        } else if (preset === "back") {
          applyOpenState(false);
          state.targetCamPos.set(0, 0.3, -getResponsiveZ(false));
          state.targetLookAt.set(0, 0, 0);
        }
      },
      setAutoSpin(enabled) {
        state.autoSpin = enabled;
      },
      setLanguage(lang) {
        if (state.lang === lang) return;
        state.lang = lang;
        const oldTex = textures;
        textures = global.WeddingCardTextures.createTextures(THREE, lang);
        frontCoverMat.map = textures.frontCover;
        frontCoverMat.needsUpdate = true;
        insideLeftMat.map = textures.insideLeft;
        insideLeftMat.needsUpdate = true;
        insideRightMat.map = textures.insideRight;
        insideRightMat.needsUpdate = true;
        backCoverMat.map = textures.backCover;
        backCoverMat.needsUpdate = true;

        ["frontCover", "insideLeft", "insideRight", "backCover", "bumpMap"].forEach(
          (k) => {
            if (oldTex[k]) oldTex[k].dispose();
          }
        );
      },
      isOpen() {
        return state.isOpen;
      },
    };

    // Resize Observer
    function handleResize() {
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (!w || !h) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      const sign = state.targetCamPos.z < 0 ? -1 : 1;
      state.targetCamPos.z = sign * getResponsiveZ(state.isOpen);
    }
    window.addEventListener("resize", handleResize);

    // Animation Loop
    const clock = new THREE.Clock();
    let frameId = 0;

    function animate() {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      // Smooth card hinge & centering
      state.currentAngle += (state.targetAngle - state.currentAngle) * 0.085;
      state.currentCenterX += (state.targetCenterX - state.currentCenterX) * 0.085;

      coverPivot.rotation.y = state.currentAngle;
      cardRig.position.x = state.currentCenterX;

      // Gentle levitation float
      cardRoot.position.y = Math.sin(t * 1.35) * 0.055;

      if (state.autoSpin) {
        cardRoot.rotation.y += 0.008;
      } else {
        // Gentle idle breathing tilt when not spinning
        const idleTargetY = state.isOpen ? 0 : Math.sin(t * 0.65) * 0.08;
        cardRoot.rotation.y += (idleTargetY - cardRoot.rotation.y) * 0.04;
      }

      // Smooth camera transition
      if (state.animatingCamera) {
        camera.position.lerp(state.targetCamPos, 0.08);
        controls.target.lerp(state.targetLookAt, 0.08);
        if (camera.position.distanceTo(state.targetCamPos) < 0.03) {
          state.animatingCamera = false;
        }
      }

      // Drift petals
      for (let i = 0; i < petals.length; i++) {
        const p = petals[i];
        p.position.y -= p.userData.speedY;
        p.position.x =
          p.userData.baseX + Math.sin(t * 0.9 + p.userData.swayPhase) * 0.25;
        p.rotation.x += p.userData.rotSpeedX;
        p.rotation.y += p.userData.rotSpeedY;
        if (p.position.y < -2.4) {
          p.position.y = 2.6;
        }
      }

      controls.update();
      renderer.render(scene, camera);
    }

    animate();

    api.dispose = () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
    };

    return api;
  }

  global.initWedding3DScene = initWedding3DScene;
})(window);
