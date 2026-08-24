/* ==========================================================================
   NUVORA.AI — HOMEPAGE HERO SCENE (v3 — abstract animated cluster)

   Replaced the original "N" shard assembly with a flexible, animated
   background made of floating faceted shards, soft-orbiting clusters and
   connecting lines. The scene is lighter, never forces an "N" shape,
   and reacts to mouse movement for a live, interactive feeling.

   Features:
   - A cloud of low-poly shards (charcoal -> orange gradient) that gently
     float and rotate using sin/cos motion.
   - Lines drawn between nearby shards that pulse in opacity.
   - Subtle ambient + rim lighting and a grid floor retained for depth.
   - Mouse parallax influence on the cluster for interactivity.
   - Mobile-friendly limits (fewer shards and particles).
   ========================================================================== */

document.addEventListener("DOMContentLoaded", function () {
  NUVORA.HeroBase.init("#hero-home-canvas", function (ctx) {
    var THREE = ctx.THREE, scene = ctx.scene, camera = ctx.camera;
    camera.position.set(0, 0.6, 10);

    // Lighting
    scene.add(new THREE.AmbientLight(0xffffff, 0.5));
    var key = new THREE.DirectionalLight(0xffffff, 1.0);
    key.position.set(6, 6, 8);
    scene.add(key);
    var rim = new THREE.DirectionalLight(0xf5720a, 0.9);
    rim.position.set(-6, -2, -5);
    scene.add(rim);

    // Materials
    var orangeMat = new THREE.MeshStandardMaterial({ color: 0xf5720a, flatShading: true, roughness: 0.4, metalness: 0.12 });
    var charcoalMat = new THREE.MeshStandardMaterial({ color: 0x2f2f2f, flatShading: true, roughness: 0.6, metalness: 0.06 });

    // Group of shards
    var shardGroup = new THREE.Group();
    scene.add(shardGroup);

    var shardCount = ctx.isMobile ? 18 : 40;
    var shards = [];

    for (var i = 0; i < shardCount; i++) {
      var size = 0.18 + Math.random() * 0.36;
      var geo = new THREE.IcosahedronGeometry(size, 0);
      // color mix based on position index
      var mix = i / Math.max(1, shardCount - 1);
      var mat = (mix > 0.65) ? orangeMat : charcoalMat;
      var mesh = new THREE.Mesh(geo, mat);

      // random starting spherical distribution in front of camera
      var phi = Math.random() * Math.PI * 2;
      var cos = (Math.random() * 2 - 1);
      var r = 3.2 + Math.random() * 3.8;
      var x = Math.sqrt(1 - cos * cos) * Math.cos(phi) * r;
      var y = Math.sqrt(1 - cos * cos) * Math.sin(phi) * r * 0.6;
      var z = cos * r - 2.5; // bias slightly into the scene

      mesh.position.set(x, y, z);
      mesh.userData.basePos = mesh.position.clone();
      mesh.userData.noiseSeed = Math.random() * 100;
      mesh.userData.speed = 0.2 + Math.random() * 0.6;
      mesh.userData.axis = new THREE.Vector3(Math.random(), Math.random(), Math.random()).normalize();
      mesh.userData.spin = 0.05 + Math.random() * 0.25;
      shardGroup.add(mesh);
      shards.push(mesh);
    }

    // Lines between nearby shards
    var maxConnectDist = 2.2;
    var linePositions = new Float32Array(shardCount * shardCount * 3 * 0.5); // approximate upper bound
    var lineCount = 0;
    var lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
    var lineMat = new THREE.LineBasicMaterial({ color: 0xf5720a, transparent: true, opacity: 0.0, linewidth: 1 });
    var lines = new THREE.LineSegments(lineGeo, lineMat);
    scene.add(lines);

    // Grid floor retained
    var gridSize = 28;
    var gridDivisions = 28;
    var grid = new THREE.GridHelper(gridSize, gridDivisions, 0xf5720a, 0x3a3a3a);
    grid.material.transparent = true;
    grid.material.opacity = 0.12;
    grid.position.set(0, -3.6, -2);
    scene.add(grid);

    // small particle field in the distance for depth
    var particleGeo = new THREE.BufferGeometry();
    var count = ctx.isMobile ? 50 : 140;
    var positions = new Float32Array(count * 3);
    for (var p = 0; p < count; p++) {
      positions[p * 3] = (Math.random() - 0.5) * 22;
      positions[p * 3 + 1] = (Math.random() - 0.5) * 8 + 1;
      positions[p * 3 + 2] = (Math.random() - 0.5) * 12 - 4;
    }
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    var particleMat = new THREE.PointsMaterial({ color: 0xffffff, size: 0.03, transparent: true, opacity: 0.35 });
    var particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Mouse influence
    var mouseInfluence = { x: 0, y: 0 };

    return {
      onPointerMove: function (nx, ny) {
        mouseInfluence.x = nx * 0.8;
        mouseInfluence.y = ny * 0.6;
      },
      onFrame: function (dt, elapsed, mouseX, mouseY) {
        // Slight group rotation for liveliness
        shardGroup.rotation.y = Math.sin(elapsed * 0.07) * 0.06 + mouseInfluence.x * 0.12;
        shardGroup.rotation.x = mouseInfluence.y * 0.08;

        // animate shards with subtle noise-like movement (sin/cos)
        shards.forEach(function (m, idx) {
          var t = elapsed * m.userData.speed + m.userData.noiseSeed;
          var nx = Math.sin(t * 0.7) * 0.24;
          var ny = Math.cos(t * 0.5) * 0.18;
          var nz = Math.sin(t * 0.3) * 0.28;
          m.position.x = m.userData.basePos.x + nx;
          m.position.y = m.userData.basePos.y + ny;
          m.position.z = m.userData.basePos.z + nz;
          m.rotateOnAxis(m.userData.axis, m.userData.spin * dt);
        });

        // Update connecting lines between shards
        lineCount = 0;
        for (var a = 0; a < shards.length; a++) {
          for (var b = a + 1; b < shards.length; b++) {
            var da = shards[a].position;
            var db = shards[b].position;
            var dist = da.distanceTo(db);
            if (dist < maxConnectDist) {
              var i = lineCount * 6; // two points * 3 coords
              linePositions[i] = da.x;
              linePositions[i + 1] = da.y;
              linePositions[i + 2] = da.z;
              linePositions[i + 3] = db.x;
              linePositions[i + 4] = db.y;
              linePositions[i + 5] = db.z;
              lineCount++;
            }
          }
        }
        // update geometry draw range & attribute
        lineGeo.setDrawRange(0, lineCount * 2);
        lineGeo.attributes.position.needsUpdate = true;

        // subtle opacity pulse for lines
        var pulse = (Math.sin(elapsed * 0.8) + 1) / 2; // 0..1
        lineMat.opacity = 0.06 + pulse * 0.16; // base + pulse

        // Parallax grid and particles
        grid.position.x = mouseInfluence.x * 0.5;
        particles.rotation.y = elapsed * 0.009 + mouseInfluence.x * 0.02;
      }
    };
  });
});
