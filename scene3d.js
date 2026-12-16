(function (global) {
  "use strict";

  function initCss3DFallbackCard(container, options = {}) {
    if (!container || !global.WeddingCardTextures) return null;

    const state = {
      isOpen: false,
      autoSpin: false,
      lang: options.lang || "gu",
      rotX: -4,
      rotY: 0,
      spinRaf: 0,
    };

    container.innerHTML = "";
    const stage = document.createElement("div");
    stage.className = "css3d-stage";

    const rig = document.createElement("div");
    rig.className = "css3d-rig";

    const baseLeaf = document.createElement("div");
    baseLeaf.className = "css3d-leaf css3d-base";

    const insideRightFace = document.createElement("div");
    insideRightFace.className = "css3d-face";
    const imgInsideRight = document.createElement("img");
    imgInsideRight.alt = "Mangalik Prasango";
    insideRightFace.appendChild(imgInsideRight);

    const backFace = document.createElement("div");
    backFace.className = "css3d-face back-face";
    const imgBack = document.createElement("img");
    imgBack.alt = "Nimantrak";
    backFace.appendChild(imgBack);

    baseLeaf.appendChild(insideRightFace);
    baseLeaf.appendChild(backFace);

    const coverLeaf = document.createElement("div");
    coverLeaf.className = "css3d-leaf css3d-cover";

    const frontFace = document.createElement("div");
    frontFace.className = "css3d-face";
    const imgFront = document.createElement("img");
    imgFront.alt = "Shubh Lagna Cover";
    frontFace.appendChild(imgFront);

    const insideLeftFace = document.createElement("div");
    insideLeftFace.className = "css3d-face back-face";
    const imgInsideLeft = document.createElement("img");
    imgInsideLeft.alt = "Wedding Invitation";
    insideLeftFace.appendChild(imgInsideLeft);

    coverLeaf.appendChild(frontFace);
    coverLeaf.appendChild(insideLeftFace);

    rig.appendChild(baseLeaf);
    rig.appendChild(coverLeaf);
    stage.appendChild(rig);
    container.appendChild(stage);

    function applyTextures(lang) {
      const canvases = global.WeddingCardTextures.createCanvases(lang);
      imgFront.src = canvases.frontCover.toDataURL("image/png");
      imgInsideLeft.src = canvases.insideLeft.toDataURL("image/png");
      imgInsideRight.src = canvases.insideRight.toDataURL("image/png");
      imgBack.src = canvases.backCover.toDataURL("image/png");
    }
    applyTextures(state.lang);

    function updateTransforms() {
      const openScale = state.isOpen && container.clientWidth < 520 ? 0.68 : state.isOpen ? 0.85 : 1;
      const shiftX = state.isOpen ? 50 : 0;
      rig.style.transform = `translateX(${shiftX}%) scale(${openScale}) rotateX(${state.rotX}deg) rotateY(${state.rotY}deg)`;
      coverLeaf.style.transform = state.isOpen ? "rotateY(-165deg)" : "rotateY(0deg)";
    }
    updateTransforms();

    let dragging = false;
    let moved = false;
    let startX = 0;
    let startY = 0;
    let baseRotY = 0;
    let baseRotX = 0;

    stage.addEventListener("pointerdown", (e) => {
      dragging = true;
      moved = false;
      startX = e.clientX;
      startY = e.clientY;
      baseRotY = state.rotY;
      baseRotX = state.rotX;
      rig.classList.add("is-dragging");
    });

    window.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      if (Math.hypot(dx, dy) > 5) moved = true;
      state.rotY = baseRotY + dx * 0.45;
      state.rotX = Math.max(-28, Math.min(28, baseRotX - dy * 0.25));
      updateTransforms();
    });

    window.addEventListener("pointerup", () => {
      if (!dragging) return;
      dragging = false;
      rig.classList.remove("is-dragging");
      if (!moved) {
        api.toggleOpen();
        if (typeof options.onToggleOpen === "function") {
          options.onToggleOpen(state.isOpen);
        }
      }
    });

    function spinLoop() {
      if (state.autoSpin && !dragging) {
        state.rotY += 0.65;
        updateTransforms();
      }
      state.spinRaf = requestAnimationFrame(spinLoop);
    }
    spinLoop();

    const api = {
      isFallback: true,
      setOpen(open) {
        state.isOpen = open;
        if (open) {
          state.rotY = 0;
          state.rotX = -3;
        }
        updateTransforms();
      },
      toggleOpen() {
        this.setOpen(!state.isOpen);
        return state.isOpen;
      },
      setPreset(preset) {
        if (preset === "cover") {
          state.isOpen = false;
          state.rotY = 0;
          state.rotX = -4;
        } else if (preset === "inside") {
          state.isOpen = true;
          state.rotY = 0;
          state.rotX = -3;
        } else if (preset === "back") {
          state.isOpen = false;
          state.rotY = 180;
          state.rotX = -4;
        }
        updateTransforms();
      },
      setAutoSpin(enabled) {
        state.autoSpin = enabled;
      },
      setLanguage(lang) {
        if (state.lang === lang) return;
        state.lang = lang;
        applyTextures(lang);
      },
      isOpen() {
        return state.isOpen;
      },
      dispose() {
        cancelAnimationFrame(state.spinRaf);
        container.innerHTML = "";
      },
    };
    return api;
  }

  function initWedding3DScene(container, options = {}) {
    if (!container) return null;
    if (typeof THREE === "undefined") {
      return initCss3DFallbackCard(container, options);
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
      const baseZ = open ? 7.85 : 6.2;
      if (aspect >= 1.05) return baseZ;
      const neededWidth = open ? 6.15 : 3.45;
      const vFovRad = (camera.fov * Math.PI) / 180;
      const fitZ = neededWidth / (2 * Math.tan(vFovRad / 2) * aspect);
      return Math.max(baseZ, Math.min(fitZ, 13.0));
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
      return initCss3DFallbackCard(container, options);
    }

    container.innerHTML = "";
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    // OrbitControls (with safe built-in fallback if OrbitControls.js didn't load)
    let controls;
    if (typeof THREE.OrbitControls === "function") {
      controls = new THREE.OrbitControls(camera, renderer.domElement);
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
    } else {
      controls = {
        target: new THREE.Vector3(0, 0, 0),
        update() {
          camera.lookAt(this.target);
        },
      };
    }

    // Studio Lighting (Warm Ivory Key, Champagne Gold Specular, Emerald Rim)
    const ambientLight = new THREE.AmbientLight(0xfffaf0, 0.82);
    scene.add(ambientLight);

    const hemiLight = new THREE.HemisphereLight(0xfff7e0, 0x0b2e26, 0.65);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff6dc, 1.05);
    keyLight.position.set(4.5, 6.5, 6.0);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 20;
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    // Champagne Gold cool/warm rim light
    const goldRim = new THREE.PointLight(0xf4dc95, 0.95, 22);
    goldRim.position.set(-5.0, 2.5, 3.5);
    scene.add(goldRim);

    // Subtle Emerald accent light from below/right
    const emeraldAccent = new THREE.PointLight(0x1f7a68, 0.65, 18);
    emeraldAccent.position.set(4.0, -2.5, -3.0);
    scene.add(emeraldAccent);

    // Card Dimensions
    const CARD_W = 2.65;
    const CARD_H = 3.72;
    const CARD_T = 0.045;

    let textures = global.WeddingCardTextures.createTextures(THREE);

    const goldEdgeMat = new THREE.MeshStandardMaterial({
      color: 0xd4af37,
      metalness: 0.82,
      roughness: 0.22,
    });

    const emeraldVelvetMat = new THREE.MeshStandardMaterial({
      color: 0x0b382f,
      metalness: 0.22,
      roughness: 0.48,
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
      goldEdgeMat, // +x
      goldEdgeMat, // -x
      goldEdgeMat, // +y
      goldEdgeMat, // -y
      insideRightMat, // +z
      backCoverMat, // -z
    ];
    const baseMesh = new THREE.Mesh(baseGeo, baseMats);
    baseMesh.castShadow = true;
    baseMesh.receiveShadow = true;
    cardRig.add(baseMesh);

    // Gold Spine Rod
    const spineGeo = new THREE.CylinderGeometry(CARD_T * 0.56, CARD_T * 0.56, CARD_H + 0.01, 20);
    const spineMesh = new THREE.Mesh(spineGeo, goldEdgeMat);
    spineMesh.position.set(-CARD_W / 2, 0, CARD_T * 0.52);
    spineMesh.castShadow = true;
    cardRig.add(spineMesh);

    // Hinged Front Cover Pivot
    const coverPivot = new THREE.Group();
    coverPivot.position.set(-CARD_W / 2, 0, CARD_T * 0.56);
    cardRig.add(coverPivot);

    const coverGeo = new THREE.BoxGeometry(CARD_W, CARD_H, CARD_T);
    const coverMats = [
      goldEdgeMat, // +x
      goldEdgeMat, // -x
      goldEdgeMat, // +y
      goldEdgeMat, // -y
      frontCoverMat, // +z (Front Cover)
      insideLeftMat, // -z (Inside Left when opened)
    ];
    const coverMesh = new THREE.Mesh(coverGeo, coverMats);
    coverMesh.position.set(CARD_W / 2, 0, CARD_T * 0.52);
    coverMesh.castShadow = true;
    coverMesh.receiveShadow = true;
    coverPivot.add(coverMesh);

    // 3D Raised Emerald & Gold Wax Seal Medallion on Front Cover (clear of venue & button)
    const sealGroup = new THREE.Group();
    sealGroup.position.set(0, -1.22, CARD_T * 0.55);
    sealGroup.scale.setScalar(0.8);
    coverMesh.add(sealGroup);

    const sealOuter = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.25, 0.032, 36),
      goldEdgeMat
    );
    sealOuter.rotation.x = Math.PI / 2;
    sealGroup.add(sealOuter);

    const sealInner = new THREE.Mesh(
      new THREE.CylinderGeometry(0.19, 0.2, 0.042, 36),
      emeraldVelvetMat
    );
    sealInner.rotation.x = Math.PI / 2;
    sealGroup.add(sealInner);

    // Pedestal Ring & Soft Shadow Disc
    const pedestalGroup = new THREE.Group();
    pedestalGroup.position.set(0, -CARD_H / 2 - 0.34, 0);
    scene.add(pedestalGroup);

    const discMat = new THREE.MeshStandardMaterial({
      color: 0x0c2c26,
      roughness: 0.42,
      metalness: 0.25,
    });
    const pedestalDisc = new THREE.Mesh(
      new THREE.CylinderGeometry(2.35, 2.55, 0.08, 64),
      discMat
    );
    pedestalDisc.receiveShadow = true;
    pedestalGroup.add(pedestalDisc);

    const pedestalGoldRing = new THREE.Mesh(
      new THREE.TorusGeometry(2.38, 0.028, 16, 80),
      goldEdgeMat
    );
    pedestalGoldRing.rotation.x = Math.PI / 2;
    pedestalGoldRing.position.y = 0.04;
    pedestalGroup.add(pedestalGoldRing);

    const pedestalInnerRing = new THREE.Mesh(
      new THREE.TorusGeometry(2.15, 0.016, 12, 80),
      emeraldVelvetMat
    );
    pedestalInnerRing.rotation.x = Math.PI / 2;
    pedestalInnerRing.position.y = 0.042;
    pedestalGroup.add(pedestalInnerRing);

    // Floating 3D Golden & Ivory Petals / Sparkles
    const petals = [];
    const petalGeo = new THREE.PlaneGeometry(0.11, 0.075, 2, 2);
    const posAttr = petalGeo.attributes.position;
    for (let i = 0; i < posAttr.count; i++) {
      const px = posAttr.getX(i);
      posAttr.setZ(i, px * px * 1.4);
    }
    petalGeo.computeVertexNormals();

    const petalGoldMat = new THREE.MeshStandardMaterial({
      color: 0xf0d27a,
      roughness: 0.25,
      metalness: 0.85,
      side: THREE.DoubleSide,
    });
    const petalIvoryMat = new THREE.MeshStandardMaterial({
      color: 0xfbf7ee,
      roughness: 0.45,
      metalness: 0.15,
      side: THREE.DoubleSide,
    });

    for (let i = 0; i < 36; i++) {
      const mesh = new THREE.Mesh(
        petalGeo,
        i % 3 === 0 ? petalIvoryMat : petalGoldMat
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
      state.targetCenterX = open ? CARD_W * 0.52 : 0;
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
      if (renderer.domElement && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };

    return api;
  }

  global.initWedding3DScene = initWedding3DScene;
})(window);
