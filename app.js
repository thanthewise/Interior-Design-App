const products = {
  sofa: [
    {
      name: "IKEA SODERHAMN sofa",
      retailer: "IKEA",
      price: 899,
      color: "#8fa083",
      link: "https://www.ikea.com/us/en/p/soederhamn-sofa-gransel-natural-s79442161/",
    },
    {
      name: "IKEA KIVIK sofa",
      retailer: "IKEA",
      price: 899,
      color: "#9e9184",
      link: "https://www.ikea.com/us/en/p/kivik-sofa-tresund-anthracite-s39482837/",
    },
  ],
  table: [
    {
      name: "IKEA STOCKHOLM coffee table",
      retailer: "IKEA",
      price: 450,
      color: "#8b5b3d",
      link: "https://www.ikea.com/us/en/p/stockholm-coffee-table-walnut-veneer-70239710/",
    },
    {
      name: "IKEA STOCKHOLM 2025 table",
      retailer: "IKEA",
      price: 250,
      color: "#c49a67",
      link: "https://www.ikea.com/us/en/p/stockholm-2025-coffee-table-pine-natural-50594763/",
    },
  ],
  chair: [
    {
      name: "IKEA POANG armchair",
      retailer: "IKEA",
      price: 150,
      color: "#c87855",
      link: "https://www.ikea.com/us/en/p/poaeng-armchair-birch-veneer-gunnared-dark-gray-s09502059/",
    },
    {
      name: "IKEA EKENASET armchair",
      retailer: "IKEA",
      price: 299,
      color: "#466d80",
      link: "https://www.ikea.com/us/en/p/ekenaeset-armchair-kilanda-light-beige-30533493/",
    },
  ],
  lamp: [
    {
      name: "IKEA RANARP floor lamp",
      retailer: "IKEA",
      price: 70,
      color: "#f1c75b",
      link: "https://www.ikea.com/us/en/p/ranarp-floor-reading-lamp-black-00331383/",
    },
    {
      name: "IKEA HEKTAR floor lamp",
      retailer: "IKEA",
      price: 90,
      color: "#2f3533",
      link: "https://www.ikea.com/us/en/p/hektar-floor-lamp-dark-gray-70216544/",
    },
  ],
  rug: [
    {
      name: "IKEA LOHALS rug",
      retailer: "IKEA",
      price: 130,
      color: "#d7c9ae",
      link: "https://www.ikea.com/us/en/p/lohals-rug-flatwoven-natural-30511288/",
    },
    {
      name: "IKEA VINDUM rug",
      retailer: "IKEA",
      price: 199,
      color: "#87998d",
      link: "https://www.ikea.com/us/en/p/vindum-rug-high-pile-green-90445950/",
    },
  ],
  console: [
    {
      name: "IKEA BESTA TV bench",
      retailer: "IKEA",
      price: 360,
      color: "#4f5f64",
      link: "https://www.ikea.com/us/en/p/besta-tv-bench-with-doors-dark-gray-kallviken-dark-gray-s99564161/",
    },
    {
      name: "IKEA FJALLBO TV unit",
      retailer: "IKEA",
      price: 180,
      color: "#303333",
      link: "https://www.ikea.com/us/en/p/fjaellbo-tv-unit-black-00579034/",
    },
  ],
  plant: [
    {
      name: "IKEA FEJKA eucalyptus",
      retailer: "IKEA",
      price: 90,
      color: "#3f7e4b",
      link: "https://www.ikea.com/us/en/p/fejka-artificial-potted-plant-indoor-outdoor-eucalyptus-80600885/",
    },
    {
      name: "IKEA FEJKA monstera",
      retailer: "IKEA",
      price: 50,
      color: "#2f6e47",
      link: "https://www.ikea.com/us/en/p/fejka-artificial-potted-plant-indoor-outdoor-monstera-40395288/",
    },
  ],
};

const selected = Object.fromEntries(Object.keys(products).map((key) => [key, 0]));
const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

const steps = [...document.querySelectorAll(".step")];
const panels = [...document.querySelectorAll("[data-panel]")];
const appShell = document.querySelector(".app-shell");
const sidebar = document.querySelector(".sidebar");
const budget = document.querySelector("#budget");
const budgetOut = document.querySelector("#budgetOut");
const roomType = document.querySelector("#roomType");
const keepItems = document.querySelector("#keepItems");
const style = document.querySelector("#style");
const styleNotes = document.querySelector("#styleNotes");
const productsEl = document.querySelector("#products");
const swapList = document.querySelector("#swapList");
const buyList = document.querySelector("#buyList");
const designBrief = document.querySelector("#designBrief");
const aiSummary = document.querySelector("#aiSummary");
const fitScore = document.querySelector("#fitScore");
const cartTotal = document.querySelector("#cartTotal");
const roomStage = document.querySelector(".room-stage");
const roomCanvas = document.querySelector("#roomCanvas");
const selectedItem = document.querySelector("#selectedItem");
const optionPanel = document.querySelector("#optionPanel");
const optionTitle = document.querySelector("#optionTitle");
const optionList = document.querySelector("#optionList");
const closeOptions = document.querySelector("#closeOptions");
const generateBtn = document.querySelector("#generateBtn");
const backStep = document.querySelector("#backStep");
const nextStep = document.querySelector("#nextStep");
const stepOrder = ["scan", "design", "edit", "buy"];
let room3d = null;

function getDesignState() {
  const budgetValue = Number(budget.value);
  const roomValue = roomType.value.toLowerCase();
  const styleValue = style.value.toLowerCase();
  const keepValue = keepItems.value.toLowerCase();
  const inspoCount = document.querySelector("#inspoUpload").files.length;
  return {
    budget: budgetValue,
    budgetTier: budgetValue >= 5200 ? "premium" : budgetValue >= 2400 ? "balanced" : "starter",
    roomType: roomValue,
    style: styleValue,
    keep: keepValue,
    inspoCount,
    keepsPlants: keepValue.includes("plant") && !keepValue.includes("no plant"),
    keepsTv: keepValue.includes("tv"),
    keepsWood: keepValue.includes("wood") || keepValue.includes("oak"),
    rentalSafe: document.querySelector("#rentalSafe").checked,
    petSafe: document.querySelector("#petSafe").checked,
  };
}

async function initRoom3D() {
  if (!roomCanvas) return;

  try {
    const THREE = await import("https://unpkg.com/three@0.160.0/build/three.module.js");
    const renderer = new THREE.WebGLRenderer({ canvas: roomCanvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#f6f0e8");

    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    const selectable = [];
    const zoneMaterials = {};
    const roomSurfaces = {};
    const furnitureGroups = {};
    const detailGroups = {};
    let targetCamera = new THREE.Vector3(5.8, 4.4, 7.4);
    let targetLookAt = new THREE.Vector3(0, 1.05, 0);

    scene.add(new THREE.HemisphereLight("#fff8eb", "#b9c7bd", 1.6));
    const sun = new THREE.DirectionalLight("#fff4dc", 2.8);
    sun.position.set(-4, 7, 5);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    scene.add(sun);

    const makeTexture = (base, line, mode = "fabric") => {
      const canvas = document.createElement("canvas");
      canvas.width = 128;
      canvas.height = 128;
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = base;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.strokeStyle = line;
      ctx.globalAlpha = 0.24;
      if (mode === "wood") {
        for (let y = 10; y < 128; y += 18) {
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.bezierCurveTo(34, y - 5, 82, y + 8, 128, y - 2);
          ctx.stroke();
        }
      } else {
        for (let x = 0; x < 128; x += 9) {
          ctx.fillRect(x, 0, 1, 128);
          ctx.fillRect(0, x, 128, 1);
        }
      }
      const texture = new THREE.CanvasTexture(canvas);
      texture.wrapS = THREE.RepeatWrapping;
      texture.wrapT = THREE.RepeatWrapping;
      texture.repeat.set(mode === "wood" ? 5 : 2, mode === "wood" ? 3 : 2);
      return texture;
    };
    const makeMat = (color, roughness = 0.72, metalness = 0.04, map = null) =>
      new THREE.MeshStandardMaterial({ color, roughness, metalness, map });
    const setShadow = (mesh) => {
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      return mesh;
    };
    const tagZone = (object, zone) => {
      object.userData.zone = zone;
      object.traverse((child) => {
        child.userData.zone = zone;
        if (child.isMesh) selectable.push(child);
      });
      return object;
    };

    const floorMat = makeMat("#d3af7a", 0.86, 0.02, makeTexture("#d3af7a", "#7e5937", "wood"));
    const floor = setShadow(new THREE.Mesh(new THREE.BoxGeometry(7.8, 0.12, 5.2), floorMat));
    floor.position.set(0, -0.06, 0);
    scene.add(floor);
    roomSurfaces.floor = floorMat;

    const plankMat = makeMat("#c69b67", 0.82);
    roomSurfaces.planks = plankMat;
    for (let x = -3.55; x <= 3.55; x += 0.42) {
      const plank = setShadow(new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.014, 5.04), plankMat));
      plank.position.set(x, 0.012, 0);
      scene.add(plank);
    }
    for (let z = -2.15; z <= 2.15; z += 0.72) {
      const seam = setShadow(new THREE.Mesh(new THREE.BoxGeometry(7.45, 0.012, 0.014), plankMat));
      seam.position.set(0, 0.016, z);
      scene.add(seam);
    }

    const backWallMat = makeMat("#f1e9dc", 0.9);
    const backWall = setShadow(new THREE.Mesh(new THREE.BoxGeometry(7.8, 3.4, 0.16), backWallMat));
    backWall.position.set(0, 1.7, -2.55);
    scene.add(backWall);
    roomSurfaces.backWall = backWallMat;

    const sideWallMat = makeMat("#dce8df", 0.88);
    const sideWall = setShadow(new THREE.Mesh(new THREE.BoxGeometry(0.16, 3.4, 5.2), sideWallMat));
    sideWall.position.set(3.9, 1.7, 0);
    scene.add(sideWall);
    roomSurfaces.sideWall = sideWallMat;

    const trimMat = makeMat("#b28a5d", 0.75);
    const baseboard = setShadow(new THREE.Mesh(new THREE.BoxGeometry(7.8, 0.14, 0.12), trimMat));
    baseboard.position.set(0, 0.16, -2.42);
    scene.add(baseboard);
    roomSurfaces.trim = trimMat;

    const sideBaseboard = setShadow(new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.14, 5.1), trimMat));
    sideBaseboard.position.set(3.76, 0.16, 0);
    scene.add(sideBaseboard);

    detailGroups.decor = new THREE.Group();
    detailGroups.premium = new THREE.Group();
    detailGroups.roomSpecific = new THREE.Group();
    scene.add(detailGroups.decor, detailGroups.premium, detailGroups.roomSpecific);

    const shelfMat = makeMat("#d9c4a4", 0.72);
    const shelf = setShadow(new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.08, 0.18), shelfMat));
    shelf.position.set(-2.15, 1.62, -2.34);
    detailGroups.decor.add(shelf);
    [-2.55, -2.24, -1.96].forEach((x, index) => {
      const book = setShadow(new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.32 + index * 0.04, 0.16), makeMat(["#bf6f4c", "#8d9b7f", "#d9ba67"][index], 0.7)));
      book.position.set(x, 1.84 + index * 0.02, -2.23);
      detailGroups.decor.add(book);
    });

    const pendant = new THREE.Group();
    const cord = setShadow(new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.8, 12), makeMat("#2b2725", 0.45)));
    cord.position.set(0.9, 3.0, -0.2);
    const shade = setShadow(new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.42, 0.32, 32), makeMat("#f1dfb8", 0.58)));
    shade.position.set(0.9, 2.48, -0.2);
    pendant.add(cord, shade);
    detailGroups.premium.add(pendant);

    const windowFrame = new THREE.Group();
    const glass = setShadow(new THREE.Mesh(new THREE.BoxGeometry(1.15, 1.05, 0.05), makeMat("#bedbe6", 0.35)));
    glass.position.set(1.75, 2.1, -2.44);
    windowFrame.add(glass);
    const mullion = setShadow(new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.05, 0.08), makeMat("#fbfaf3", 0.55)));
    mullion.position.set(1.75, 2.1, -2.39);
    windowFrame.add(mullion);
    scene.add(windowFrame);

    const addArt = (x, y, w, h, color) => {
      const frame = setShadow(new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.08), makeMat("#fbfaf3", 0.7)));
      frame.position.set(x, y, -2.38);
      const print = setShadow(new THREE.Mesh(new THREE.BoxGeometry(w * 0.72, h * 0.72, 0.09), makeMat(color, 0.82)));
      print.position.set(x, y, -2.32);
      scene.add(frame, print);
    };
    addArt(-1.35, 2.1, 0.52, 0.78, "#6f8790");
    addArt(-0.75, 2.0, 0.42, 0.62, "#91a78f");

    function addSofa() {
      const zone = "sofa";
      const group = new THREE.Group();
      const mat = makeMat(activeProduct(zone).color, 0.88, 0.02, makeTexture("#ffffff", "#8f8f8f", "fabric"));
      zoneMaterials[zone] = [mat];
      const base = setShadow(new THREE.Mesh(new THREE.BoxGeometry(2.65, 0.52, 0.82), mat));
      base.position.set(0, 0.55, 0);
      const back = setShadow(new THREE.Mesh(new THREE.BoxGeometry(2.72, 0.74, 0.22), mat));
      back.position.set(0, 0.86, -0.42);
      group.add(base, back);
      [-0.88, 0, 0.88].forEach((x) => {
        const cushion = setShadow(new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.16, 0.68), makeMat("#a9b79f", 0.86)));
        cushion.position.set(x, 0.86, 0.05);
        group.add(cushion);
      });
      const pillowA = setShadow(new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.28, 0.12), makeMat("#efd37b", 0.75)));
      pillowA.position.set(-0.9, 1.05, -0.26);
      const pillowB = setShadow(new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.28, 0.12), makeMat("#d48668", 0.75)));
      pillowB.position.set(-0.46, 1.05, -0.26);
      group.add(pillowA, pillowB);
      group.position.set(-0.75, 0, -0.15);
      furnitureGroups[zone] = group;
      return tagZone(group, zone);
    }

    function addTable() {
      const zone = "table";
      const group = new THREE.Group();
      const mat = makeMat(activeProduct(zone).color, 0.62);
      zoneMaterials[zone] = [mat];
      const top = setShadow(new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.16, 0.66), mat));
      top.position.set(0, 0.52, 0);
      group.add(top);
      [-0.42, 0.42].forEach((x) => {
        [-0.22, 0.22].forEach((z) => {
          const leg = setShadow(new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.42, 0.08), makeMat("#4c3325", 0.65)));
          leg.position.set(x, 0.24, z);
          group.add(leg);
        });
      });
      group.position.set(0.1, 0, 1.15);
      furnitureGroups[zone] = group;
      return tagZone(group, zone);
    }

    function addConsole() {
      const zone = "console";
      const group = new THREE.Group();
      const mat = makeMat(activeProduct(zone).color, 0.68);
      zoneMaterials[zone] = [mat];
      const cabinet = setShadow(new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.52, 0.42), mat));
      cabinet.position.set(0, 0.45, 0);
      const tv = setShadow(new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.82, 0.08), makeMat("#222b2c", 0.5)));
      tv.position.set(0, 1.12, -0.08);
      group.add(cabinet, tv);
      group.position.set(0.85, 0, -1.85);
      furnitureGroups[zone] = group;
      return tagZone(group, zone);
    }

    function addChair() {
      const zone = "chair";
      const group = new THREE.Group();
      const mat = makeMat(activeProduct(zone).color, 0.86, 0.02, makeTexture("#ffffff", "#8f8f8f", "fabric"));
      zoneMaterials[zone] = [mat];
      const seat = setShadow(new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.48, 0.72), mat));
      seat.position.set(0, 0.5, 0);
      const back = setShadow(new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.82, 0.18), mat));
      back.position.set(0, 0.95, -0.35);
      group.add(seat, back);
      group.rotation.y = -0.34;
      group.position.set(1.78, 0, 0.72);
      furnitureGroups[zone] = group;
      return tagZone(group, zone);
    }

    function addRug() {
      const zone = "rug";
      const mat = makeMat(activeProduct(zone).color, 0.96, 0.01, makeTexture("#ffffff", "#9a9a9a", "fabric"));
      zoneMaterials[zone] = [mat];
      const rug = setShadow(new THREE.Mesh(new THREE.CylinderGeometry(1.55, 1.55, 0.035, 64), mat));
      rug.scale.z = 0.54;
      rug.position.set(-0.06, 0.035, 0.82);
      furnitureGroups[zone] = rug;
      return tagZone(rug, zone);
    }

    function addLamp() {
      const zone = "lamp";
      const group = new THREE.Group();
      const shadeMat = makeMat(activeProduct(zone).color, 0.55);
      zoneMaterials[zone] = [shadeMat];
      const stem = setShadow(new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 1.45, 16), makeMat("#252d2b", 0.45)));
      stem.position.set(0, 0.82, 0);
      const shade = setShadow(new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.42, 0.28, 32), shadeMat));
      shade.position.set(0, 1.55, 0);
      const base = setShadow(new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.06, 32), makeMat("#252d2b", 0.48)));
      base.position.set(0, 0.06, 0);
      group.add(stem, shade, base);
      group.position.set(2.65, 0, -0.3);
      furnitureGroups[zone] = group;
      return tagZone(group, zone);
    }

    function addPlant() {
      const zone = "plant";
      const group = new THREE.Group();
      const leafMat = makeMat(activeProduct(zone).color, 0.82);
      zoneMaterials[zone] = [leafMat];
      const pot = setShadow(new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.18, 0.42, 24), makeMat("#a86b4d", 0.82)));
      pot.position.set(0, 0.22, 0);
      group.add(pot);
      [-0.32, -0.1, 0.14, 0.34].forEach((x, index) => {
        const leaf = setShadow(new THREE.Mesh(new THREE.SphereGeometry(0.2, 20, 12), leafMat));
        leaf.scale.set(0.58, 1.25, 0.14);
        leaf.position.set(x, 0.72 + index * 0.04, -0.02);
        leaf.rotation.z = x * -1.9;
        group.add(leaf);
      });
      group.position.set(-2.05, 0, 0.3);
      furnitureGroups[zone] = group;
      return tagZone(group, zone);
    }

    scene.add(addRug(), addSofa(), addTable(), addConsole(), addChair(), addLamp(), addPlant());

    function resize() {
      const rect = roomCanvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      renderer.setSize(rect.width, rect.height, false);
      camera.aspect = rect.width / rect.height;
      camera.updateProjectionMatrix();
    }

    function setView(view) {
      const views = {
        front: [5.8, 4.4, 7.4],
        left: [-6.5, 4.1, 4.6],
        top: [0.2, 8.8, 0.65],
      };
      targetCamera = new THREE.Vector3(...views[view]);
    }

    function applyBriefToRoom() {
      const state = getDesignState();
      const palettes = {
        "warm scandinavian": { wall: "#f1e9dc", side: "#dce8df", floor: "#d3af7a", trim: "#b28a5d", accent: "#8d9b7f" },
        "quiet luxury": { wall: "#ebe4db", side: "#d6d2cb", floor: "#b89463", trim: "#7b6047", accent: "#9f5f3f" },
        "japandi calm": { wall: "#eee7dc", side: "#d7ded4", floor: "#c69c69", trim: "#80694f", accent: "#8a967d" },
        "colorful eclectic": { wall: "#f5e7d9", side: "#d5e2df", floor: "#d0a066", trim: "#b96e4a", accent: "#466d80" },
        "modern organic": { wall: "#efe9df", side: "#d7e3d9", floor: "#c8a16d", trim: "#89694d", accent: "#78947d" },
      };
      const palette = palettes[state.style] || palettes["warm scandinavian"];

      scene.background.set(state.budgetTier === "premium" ? "#f8f5ef" : "#f6f0e8");
      roomSurfaces.backWall.color.set(palette.wall);
      roomSurfaces.sideWall.color.set(palette.side);
      roomSurfaces.floor.color.set(state.keepsWood ? palette.floor : "#c7b8a1");
      roomSurfaces.planks.color.set(state.keepsWood ? "#b98654" : "#aaa093");
      roomSurfaces.trim.color.set(state.rentalSafe ? "#d8c5a5" : palette.trim);
      sun.intensity = state.budgetTier === "premium" ? 3.25 : state.budgetTier === "balanced" ? 2.75 : 2.35;
      detailGroups.premium.visible = state.budgetTier !== "starter";
      detailGroups.decor.visible = state.inspoCount > 0 || state.budgetTier === "premium";
      furnitureGroups.plant.visible = state.keepsPlants || state.style.includes("organic") || state.style.includes("japandi");
      furnitureGroups.console.visible = state.keepsTv || !state.roomType.includes("bedroom");

      const layouts = {
        "living room": {
          sofa: [-0.75, 0, -0.15, 0, 1, 1, 1],
          table: [0.1, 0, 1.15, 0, 1, 1, 1],
          console: [0.85, 0, -1.85, 0, 1, 1, 1],
          chair: [1.78, 0, 0.72, -0.34, 1, 1, 1],
          rug: [-0.06, 0.035, 0.82, 0, 1, 1, 0.54],
          lamp: [2.65, 0, -0.3, 0, 1, 1, 1],
          plant: [-2.05, 0, 0.3, 0, 1, 1, 1],
        },
        "bedroom": {
          sofa: [-0.55, 0, -0.25, 0, 1.08, 1, 1.42],
          table: [0.9, 0, 0.65, 0, 0.72, 0.9, 0.72],
          console: [1.35, 0, -1.88, 0, 0.78, 0.9, 0.82],
          chair: [2.18, 0, 0.78, -0.55, 0.86, 0.92, 0.86],
          rug: [-0.32, 0.035, 0.86, 0, 1.05, 1, 0.72],
          lamp: [1.62, 0, 0.08, 0, 0.82, 0.92, 0.82],
          plant: [-2.18, 0, -0.1, 0, 0.86, 0.86, 0.86],
        },
        "home office": {
          sofa: [-1.45, 0, -0.6, 0.12, 0.72, 0.9, 0.82],
          table: [0.5, 0, 0.25, 0, 1.35, 0.92, 0.72],
          console: [0.92, 0, -1.9, 0, 1.08, 1, 0.78],
          chair: [0.62, 0, 0.92, 3.05, 0.9, 0.94, 0.9],
          rug: [0.08, 0.035, 0.78, 0, 0.9, 1, 0.5],
          lamp: [2.55, 0, 0.2, 0, 0.94, 1, 0.94],
          plant: [-2.1, 0, 0.82, 0, 0.9, 0.9, 0.9],
        },
        "studio apartment": {
          sofa: [-1.05, 0, -0.42, 0.05, 0.92, 1, 0.86],
          table: [0.16, 0, 0.95, 0, 0.84, 1, 0.72],
          console: [1.05, 0, -1.88, 0, 0.82, 1, 0.82],
          chair: [2.0, 0, 0.44, -0.55, 0.78, 0.9, 0.78],
          rug: [-0.18, 0.035, 0.68, 0, 0.86, 1, 0.48],
          lamp: [2.72, 0, -0.2, 0, 0.78, 0.88, 0.78],
          plant: [-2.25, 0, 0.36, 0, 0.76, 0.82, 0.76],
        },
      };
      const layout = layouts[state.roomType] || layouts["living room"];
      Object.entries(layout).forEach(([zone, values]) => {
        const object = furnitureGroups[zone];
        if (!object) return;
        const [x, y, z, rotY, sx, sy, sz] = values;
        object.position.set(x, y, z);
        object.rotation.y = rotY;
        object.scale.set(sx, sy, sz);
      });

      if (selected.sofa === 1) furnitureGroups.sofa.scale.multiply(new THREE.Vector3(1.04, 1.08, 1.04));
      if (selected.chair === 1) furnitureGroups.chair.scale.multiply(new THREE.Vector3(1.06, 0.96, 1.02));
      if (selected.table === 1) furnitureGroups.table.scale.multiply(new THREE.Vector3(0.82, 1.05, 0.82));
      if (selected.rug === 1) furnitureGroups.rug.scale.multiply(new THREE.Vector3(1.1, 1, 1.14));
      if (state.petSafe) furnitureGroups.rug.scale.multiply(new THREE.Vector3(0.92, 1, 0.92));
      updateColors();
    }

    function updateColors() {
      Object.keys(zoneMaterials).forEach((zone) => {
        zoneMaterials[zone].forEach((mat) => {
          mat.color.set(activeProduct(zone).color);
          mat.emissive = new THREE.Color(zone === currentOptionZone && !optionPanel.hidden ? "#1f2a24" : "#000000");
          mat.emissiveIntensity = zone === currentOptionZone && !optionPanel.hidden ? 0.08 : 0;
        });
      });
    }

    roomCanvas.addEventListener("pointerdown", (event) => {
      const rect = roomCanvas.getBoundingClientRect();
      pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -(((event.clientY - rect.top) / rect.height) * 2 - 1);
      raycaster.setFromCamera(pointer, camera);
      const hit = raycaster.intersectObjects(selectable, true).find((entry) => entry.object.userData.zone);
      if (hit) showOptions(hit.object.userData.zone);
    });

    function animate() {
      camera.position.lerp(targetCamera, 0.08);
      camera.lookAt(targetLookAt);
      renderer.render(scene, camera);
      requestAnimationFrame(animate);
    }

    resize();
    setView(roomStage.dataset.view || "front");
    applyBriefToRoom();
    roomStage.classList.add("has-3d");
    window.addEventListener("resize", resize);
    requestAnimationFrame(animate);

    room3d = { resize, setView, updateColors, applyBriefToRoom };
  } catch (error) {
    console.warn("3D room fallback active:", error);
    roomStage.classList.remove("has-3d");
  }
}

function activeProduct(zone) {
  return products[zone][selected[zone]];
}

function getTotal() {
  return Object.keys(selected).reduce((sum, zone) => sum + activeProduct(zone).price, 0);
}

function renderProducts() {
  productsEl.innerHTML = Object.keys(products)
    .map((zone) => {
      const item = activeProduct(zone);
      return `
        <a class="product-card" href="${item.link}">
          <span class="product-swatch" style="--swatch:${item.color}"></span>
          <div>
            <h3 title="${item.name}">${item.name}</h3>
            <p>${item.retailer} · est. ${currency.format(item.price)}</p>
          </div>
          <strong>Buy</strong>
        </a>
      `;
    })
    .join("");

  Object.keys(products).forEach((zone) => {
    const element = document.querySelector(`[data-zone="${zone}"]`);
    if (element) {
      element.style.background = activeProduct(zone).color;
      element.style.color = activeProduct(zone).color;
    }
  });

  cartTotal.textContent = currency.format(getTotal());
  renderBuyList();
  if (room3d) room3d.applyBriefToRoom();
}

function renderBuyList() {
  buyList.innerHTML = Object.keys(products)
    .map((zone) => {
      const item = activeProduct(zone);
      return `
        <a class="buy-row" href="${item.link}">
          <span>
            <strong>${item.name}</strong>
            <span>${item.retailer} · est. ${currency.format(item.price)}</span>
          </span>
          <b>Buy</b>
        </a>
      `;
    })
    .join("");
}

function applyProduct(zone, index) {
  selected[zone] = index;
  renderProducts();
  renderSwaps();
  writeBrief();
  document.querySelectorAll("[data-zone]").forEach((item) => item.classList.toggle("is-selected", item.dataset.zone === zone));
  const item = activeProduct(zone);
  showOptions(zone, `${zone[0].toUpperCase() + zone.slice(1)} changed to ${item.name}.`);
}

function swapZone(zone) {
  applyProduct(zone, (selected[zone] + 1) % products[zone].length);
}

function getOptionFit(item) {
  const totalWithoutItem = getTotal() - activeProduct(currentOptionZone).price;
  const projectedTotal = totalWithoutItem + item.price;
  const budgetRoom = Number(budget.value) - projectedTotal;
  if (budgetRoom >= 250) return "Best fit";
  if (budgetRoom >= 0) return "Within budget";
  return `${currency.format(Math.abs(budgetRoom))} over`;
}

let currentOptionZone = "sofa";

function showOptions(zone, message) {
  currentOptionZone = zone;
  const label = zone === "table" ? "coffee table" : zone;
  optionTitle.textContent = `${label[0].toUpperCase() + label.slice(1)} options`;
  selectedItem.textContent = message || `Choose a ${label} that fits your budget, style, and room scan.`;
  document.querySelectorAll("[data-zone]").forEach((item) => item.classList.toggle("is-selected", item.dataset.zone === zone));
  optionList.innerHTML = products[zone]
    .map((item, index) => {
      const isSelected = selected[zone] === index;
      return `
        <article class="option-card ${isSelected ? "is-selected" : ""}">
          <span style="--swatch:${item.color}"></span>
          <span>
            <strong>${item.name}</strong>
            <small>${item.retailer} · est. ${currency.format(item.price)} · ${getOptionFit(item)}</small>
          </span>
          <span class="option-actions">
            <button data-option-zone="${zone}" data-option-index="${index}">${isSelected ? "Selected" : "Use"}</button>
            <a href="${item.link}">Buy</a>
          </span>
        </article>
      `;
    })
    .join("");
  optionPanel.hidden = false;
  if (room3d) room3d.updateColors();
}

function renderSwaps() {
  if (!swapList) return;
  swapList.innerHTML = Object.keys(products)
    .map((zone) => {
      const item = activeProduct(zone);
      const next = products[zone][(selected[zone] + 1) % products[zone].length];
      return `
        <article class="swap-item">
          <header>
            <h3>${zone[0].toUpperCase() + zone.slice(1)}</h3>
            <div class="swap-actions">
              <a href="${item.link}">Buy</a>
              <button data-swap="${zone}">Swap</button>
            </div>
          </header>
          <p>${item.name} matches the brief. Suggested alternative: ${next.name}.</p>
        </article>
      `;
    })
    .join("");
}

function writeBrief() {
  const total = getTotal();
  const underBudget = total <= Number(budget.value);
  const inspoCount = document.querySelector("#inspoUpload").files.length;
  const inspiration = inspoCount ? `${inspoCount} uploaded inspiration file${inspoCount > 1 ? "s" : ""}` : "uploaded inspiration";
  const score = underBudget ? 92 : Math.max(71, 92 - Math.ceil((total - Number(budget.value)) / 120));
  fitScore.textContent = `${score}%`;
  document.querySelector("#planTitle").textContent = `${style.value} ${roomType.value.toLowerCase()}`;
  const budgetLine = underBudget ? "inside budget" : `${currency.format(total - Number(budget.value))} over budget`;
  const text = `Sofai plan: ${style.value} for a ${roomType.value.toLowerCase()}, based on ${inspiration}, keeping ${keepItems.value}. The selected real-product package is ${budgetLine} at ${currency.format(total)}.`;
  designBrief.textContent = text;
  aiSummary.textContent = `${text} Swap any product to rebalance cost, color, or layout fit.`;
  if (room3d) room3d.applyBriefToRoom();
}

function placeJourneyActions(name) {
  if (name === "edit") {
    appShell.appendChild(document.querySelector(".journey-actions"));
    return;
  }
  sidebar.appendChild(document.querySelector(".journey-actions"));
}

function activateStep(name) {
  document.body.dataset.currentStep = name;
  placeJourneyActions(name);
  steps.forEach((step) => step.classList.toggle("is-active", step.dataset.step === name));
  panels.forEach((panel) => {
    panel.hidden = panel.dataset.panel !== name;
  });
  const index = stepOrder.indexOf(name);
  backStep.disabled = index === 0;
  nextStep.disabled = index === stepOrder.length - 1;
  nextStep.textContent = name === "design" ? "Generate" : "Next";
  if (name === "edit" && room3d) requestAnimationFrame(room3d.resize);
  requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: "smooth" }));
}

steps.forEach((step) => step.addEventListener("click", () => activateStep(step.dataset.step)));

backStep.addEventListener("click", () => {
  const index = stepOrder.indexOf(document.body.dataset.currentStep);
  if (index > 0) activateStep(stepOrder[index - 1]);
});

nextStep.addEventListener("click", () => {
  const currentStep = document.body.dataset.currentStep;
  if (currentStep === "design") {
    writeBrief();
    roomStage.animate(
      [
        { transform: "scale(0.985)", filter: "saturate(0.85)" },
        { transform: "scale(1)", filter: "saturate(1.08)" },
      ],
      { duration: 620, easing: "cubic-bezier(.2,.8,.2,1)" }
    );
    activateStep("edit");
    return;
  }
  const index = stepOrder.indexOf(currentStep);
  if (index < stepOrder.length - 1) activateStep(stepOrder[index + 1]);
});

budget.addEventListener("input", () => {
  budgetOut.textContent = currency.format(Number(budget.value));
  writeBrief();
});

[roomType, keepItems, style, styleNotes, document.querySelector("#petSafe"), document.querySelector("#rentalSafe")].forEach((field) =>
  field.addEventListener("input", writeBrief)
);

document.querySelector("#roomUpload").addEventListener("change", (event) => {
  const hasFile = event.target.files.length > 0;
  document.querySelector("#wallsMetric").textContent = hasFile ? "5" : "4";
  document.querySelector("#lightMetric").textContent = hasFile ? "3" : "2";
  document.querySelector("#spaceMetric").textContent = hasFile ? "91%" : "64%";
  writeBrief();
});

document.querySelector("#inspoUpload").addEventListener("change", (event) => {
  const count = event.target.files.length;
  document.querySelector("#inspoCount").textContent = count ? `${count} inspiration file${count > 1 ? "s" : ""} selected` : "Pinterest, TikTok, Instagram, or saved files";
  writeBrief();
});

if (generateBtn) {
  generateBtn.addEventListener("click", () => {
    writeBrief();
    roomStage.animate(
      [
        { transform: "scale(0.985)", filter: "saturate(0.85)" },
        { transform: "scale(1)", filter: "saturate(1.08)" },
      ],
      { duration: 620, easing: "cubic-bezier(.2,.8,.2,1)" }
    );
    activateStep("edit");
  });
}

if (swapList) {
  swapList.addEventListener("click", (event) => {
    const button = event.target.closest("[data-swap]");
    if (!button) return;
    swapZone(button.dataset.swap);
  });
}

roomStage.addEventListener("click", (event) => {
  const viewButton = event.target.closest(".view-button[data-view]");
  if (viewButton) {
    roomStage.dataset.view = viewButton.dataset.view;
    document.querySelectorAll(".view-button").forEach((button) => button.classList.toggle("is-selected", button === viewButton));
    if (room3d) room3d.setView(viewButton.dataset.view);
    return;
  }

  const item = event.target.closest("[data-zone]");
  if (!item) return;
  showOptions(item.dataset.zone);
});

optionList.addEventListener("click", (event) => {
  const option = event.target.closest("[data-option-zone]");
  if (!option) return;
  applyProduct(option.dataset.optionZone, Number(option.dataset.optionIndex));
});

closeOptions.addEventListener("click", () => {
  optionPanel.hidden = true;
  document.querySelectorAll("[data-zone]").forEach((item) => item.classList.remove("is-selected"));
  selectedItem.textContent = "Click furniture in the 3D room to change it.";
  if (room3d) room3d.updateColors();
});

renderProducts();
renderSwaps();
writeBrief();
activateStep("scan");
initRoom3D();
