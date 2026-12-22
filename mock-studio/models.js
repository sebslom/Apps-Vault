// Procedural 3D mesh builders for MockVid Studio 3D (WebGL)
// matId: 0 = body/fabric (decal + base texture target), 1 = screen (media), 2 = dark trim/keyboard/lenses, 3 = metallic accent

(function () {
    class MeshBuilder {
        constructor() {
            this.pos = [];
            this.norm = [];
            this.uv = [];
            this.mat = [];
        }

        pushVert(x, y, z, nx, ny, nz, u, v, m) {
            this.pos.push(x, y, z);
            this.norm.push(nx, ny, nz);
            this.uv.push(u, v);
            this.mat.push(m);
        }

        addTri(a, b, c, na, nb, nc, ua, ub, uc, m) {
            this.pushVert(a[0], a[1], a[2], na[0], na[1], na[2], ua[0], ua[1], m);
            this.pushVert(b[0], b[1], b[2], nb[0], nb[1], nb[2], ub[0], ub[1], m);
            this.pushVert(c[0], c[1], c[2], nc[0], nc[1], nc[2], uc[0], uc[1], m);
        }

        addQuad(p0, p1, p2, p3, n, u0, u1, u2, u3, m) {
            this.addTri(p0, p1, p2, n, n, n, u0, u1, u2, m);
            this.addTri(p0, p2, p3, n, n, n, u0, u2, u3, m);
        }

        // Transform a sub-mesh and append (for hinged laptop lid, combo placement, etc.)
        appendTransformed(other, tx, ty, tz, rx = 0, ry = 0, rz = 0, scale = 1) {
            const cx = Math.cos(rx), sx = Math.sin(rx);
            const cy = Math.cos(ry), sy = Math.sin(ry);
            const cz = Math.cos(rz), sz = Math.sin(rz);

            const xformVec = (x, y, z, isPos) => {
                // X -> Y -> Z rotation
                let y1 = y * cx - z * sx;
                let z1 = y * sx + z * cx;
                let x1 = x;
                let x2 = x1 * cy + z1 * sy;
                let z2 = -x1 * sy + z1 * cy;
                let y2 = y1;
                let x3 = x2 * cz - y2 * sz;
                let y3 = x2 * sz + y2 * cz;
                let z3 = z2;
                if (isPos) {
                    return [x3 * scale + tx, y3 * scale + ty, z3 * scale + tz];
                }
                const l = Math.hypot(x3, y3, z3) || 1;
                return [x3 / l, y3 / l, z3 / l];
            };

            const count = other.pos.length / 3;
            for (let i = 0; i < count; i++) {
                const i3 = i * 3, i2 = i * 2;
                const p = xformVec(other.pos[i3], other.pos[i3 + 1], other.pos[i3 + 2], true);
                const n = xformVec(other.norm[i3], other.norm[i3 + 1], other.norm[i3 + 2], false);
                this.pushVert(p[0], p[1], p[2], n[0], n[1], n[2], other.uv[i2], other.uv[i2 + 1], other.mat[i]);
            }
        }

        // Solid axis-aligned box centered at (cx, cy, cz)
        addBox(cx, cy, cz, w, h, d, mBody = 0, mFront = null, mBack = null) {
            const x0 = cx - w / 2, x1 = cx + w / 2;
            const y0 = cy - h / 2, y1 = cy + h / 2;
            const z0 = cz - d / 2, z1 = cz + d / 2;
            const mf = mFront !== null ? mFront : mBody;
            const mb = mBack !== null ? mBack : mBody;

            // Front (+Z)
            this.addQuad([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], [0, 0, 1], [0, 1], [1, 1], [1, 0], [0, 0], mf);
            // Back (-Z)
            this.addQuad([x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0], [0, 0, -1], [0, 1], [1, 1], [1, 0], [0, 0], mb);
            // Top (+Y)
            this.addQuad([x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0], [0, 1, 0], [0, 1], [1, 1], [1, 0], [0, 0], mBody);
            // Bottom (-Y)
            this.addQuad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], [0, -1, 0], [0, 1], [1, 1], [1, 0], [0, 0], mBody);
            // Right (+X)
            this.addQuad([x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [1, 0, 0], [0, 1], [1, 1], [1, 0], [0, 0], mBody);
            // Left (-X)
            this.addQuad([x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], [-1, 0, 0], [0, 1], [1, 1], [1, 0], [0, 0], mBody);
        }

        // Front-facing plane quad
        addScreenQuad(cx, cy, z, w, h, m = 1) {
            const x0 = cx - w / 2, x1 = cx + w / 2;
            const y0 = cy - h / 2, y1 = cy + h / 2;
            this.addQuad([x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z], [0, 0, 1], [0, 1], [1, 1], [1, 0], [0, 0], m);
        }

        // Extruded closed 2D cylinder (used for camera lenses & buttons)
        addCylinderZ(cx, cy, cz, r, d, segs, m) {
            const z0 = cz - d / 2, z1 = cz + d / 2;
            for (let i = 0; i < segs; i++) {
                const a0 = (i / segs) * Math.PI * 2;
                const a1 = ((i + 1) / segs) * Math.PI * 2;
                const c0 = Math.cos(a0), s0 = Math.sin(a0);
                const c1 = Math.cos(a1), s1 = Math.sin(a1);
                const p0 = [cx + c0 * r, cy + s0 * r, z1];
                const p1 = [cx + c1 * r, cy + s1 * r, z1];
                const p2 = [cx + c1 * r, cy + s1 * r, z0];
                const p3 = [cx + c0 * r, cy + s0 * r, z0];
                const n0 = [c0, s0, 0], n1 = [c1, s1, 0];
                this.addTri(p0, p1, p2, n0, n1, n1, [0, 0], [1, 0], [1, 1], m);
                this.addTri(p0, p2, p3, n0, n1, n0, [0, 0], [1, 1], [0, 1], m);
                // Front cap
                this.addTri([cx, cy, z1], p0, p1, [0, 0, 1], [0, 0, 1], [0, 0, 1], [0.5, 0.5], [0.5, 0.5], [0.5, 0.5], m);
            }
        }

        build() {
            return {
                positions: new Float32Array(this.pos),
                normals: new Float32Array(this.norm),
                uvs: new Float32Array(this.uv),
                matIds: new Float32Array(this.mat),
                vertexCount: this.pos.length / 3
            };
        }
    }

    function buildPhone() {
        const mb = new MeshBuilder();
        // Metallic chassis
        mb.addBox(0, 0, 0, 0.98, 2.0, 0.09, 3, 2, 0);
        // Inner dark front bezel frame
        mb.addBox(0, 0, 0.044, 0.93, 1.95, 0.012, 2);
        // Active screen
        mb.addScreenQuad(0, 0, 0.052, 0.87, 1.88, 1);
        // Dynamic Island notch
        mb.addBox(0, 0.84, 0.054, 0.28, 0.068, 0.006, 2);
        // Side buttons
        mb.addBox(0.502, 0.28, 0, 0.025, 0.24, 0.032, 3);
        mb.addBox(-0.502, 0.42, 0, 0.025, 0.14, 0.032, 3);
        mb.addBox(-0.502, 0.22, 0, 0.025, 0.14, 0.032, 3);
        // Rear camera bump & triple lenses
        mb.addBox(-0.22, 0.72, -0.058, 0.38, 0.38, 0.032, 2);
        mb.addCylinderZ(-0.31, 0.81, -0.072, 0.072, 0.026, 16, 3);
        mb.addCylinderZ(-0.31, 0.63, -0.072, 0.072, 0.026, 16, 3);
        mb.addCylinderZ(-0.13, 0.72, -0.072, 0.072, 0.026, 16, 3);
        mb.addCylinderZ(-0.31, 0.81, -0.086, 0.048, 0.008, 16, 2);
        mb.addCylinderZ(-0.31, 0.63, -0.086, 0.048, 0.008, 16, 2);
        mb.addCylinderZ(-0.13, 0.72, -0.086, 0.048, 0.008, 16, 2);
        return mb.build();
    }

    function buildTablet() {
        const mb = new MeshBuilder();
        mb.addBox(0, 0, 0, 2.22, 1.62, 0.075, 3, 2, 0);
        mb.addBox(0, 0, 0.036, 2.15, 1.55, 0.012, 2);
        mb.addScreenQuad(0, 0, 0.044, 1.98, 1.38, 1);
        // Rear camera module
        mb.addBox(-0.88, 0.56, -0.05, 0.24, 0.24, 0.024, 2);
        mb.addCylinderZ(-0.88, 0.56, -0.064, 0.055, 0.015, 14, 3);
        return mb.build();
    }

    // Properly proportioned, articulated 3D Laptop with hinged lid & sculpted keyboard deck
    function buildLaptop(lidAngleDeg = 108) {
        const mb = new MeshBuilder();
        const baseW = 2.28;
        const baseD = 1.56;
        const baseH = 0.08;
        const hingeY = -0.52;
        const hingeZ = -0.68;

        // Main unibody bottom chassis centered so hinge is at (0, hingeY, hingeZ)
        const baseCenterZ = hingeZ + baseD / 2;
        mb.addBox(0, hingeY - baseH / 2, baseCenterZ, baseW, baseH, baseD, 3, 3, 3);

        // Front thumb notch indent
        mb.addBox(0, hingeY + 0.002, baseCenterZ + baseD / 2 - 0.01, 0.34, 0.02, 0.03, 2);

        // Recessed keyboard well
        mb.addBox(0, hingeY + 0.006, baseCenterZ - 0.14, 1.96, 0.016, 0.78, 2);

        // Individual sculpted keycaps (5 rows × 12 cols)
        const rows = 5, cols = 12;
        const kw = 1.84 / cols;
        const kd = 0.70 / rows;
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                const kx = -0.92 + kw * (c + 0.5);
                const kz = (baseCenterZ - 0.14) - 0.35 + kd * (r + 0.5);
                // Spacebar merge on bottom row
                if (r === 4 && c >= 4 && c <= 7) {
                    if (c === 4) {
                        mb.addBox(-0.92 + kw * 6, hingeY + 0.021, kz, kw * 3.85, 0.02, kd * 0.78, 0);
                    }
                    continue;
                }
                mb.addBox(kx, hingeY + 0.021, kz, kw * 0.84, 0.02, kd * 0.78, 0);
            }
        }

        // Trackpad
        mb.addBox(0, hingeY + 0.005, baseCenterZ + 0.48, 0.76, 0.012, 0.42, 0);

        // Side hinge barrel
        mb.addBox(0, hingeY + 0.015, hingeZ + 0.03, baseW * 0.82, 0.055, 0.075, 2);

        // Articulated Lid built with its bottom edge at local origin (0, 0, 0)
        const lid = new MeshBuilder();
        const lidW = 2.26;
        const lidH = 1.46;
        const lidT = 0.048;
        // Aluminum shell (back accepts base texture + decal!)
        lid.addBox(0, lidH / 2, -lidT / 2, lidW, lidH, lidT, 3, 2, 0);
        // Dark screen bezel
        lid.addBox(0, lidH / 2, 0.002, lidW - 0.06, lidH - 0.06, 0.008, 2);
        // Display panel
        lid.addScreenQuad(0, lidH / 2 + 0.01, 0.008, lidW - 0.16, lidH - 0.18, 1);
        // Webcam dot
        lid.addCylinderZ(0, lidH - 0.055, 0.008, 0.016, 0.006, 10, 3);

        // Convert ergonomic lidAngle (90° = vertical, 108° = slightly leaned back)
        const tiltBackRad = -((lidAngleDeg - 90) * Math.PI) / 180;
        mb.appendTransformed(lid, 0, hingeY + 0.018, hingeZ + 0.035, tiltBackRad, 0, 0, 1);

        return mb.build();
    }

    // Procedural sculpted 3D T-Shirt with smooth torso, sleeves, rounded hem & crew-neck collar
    function buildTShirt() {
        const mb = new MeshBuilder();

        const addDoubleSidedTube = (rings, m = 0, uScale = 1) => {
            for (let r = 0; r < rings.length - 1; r++) {
                const A = rings[r];
                const B = rings[r + 1];
                const n = A.length;
                const v0 = r / (rings.length - 1);
                const v1 = (r + 1) / (rings.length - 1);
                for (let i = 0; i < n; i++) {
                    const ni = (i + 1) % n;
                    const p00 = A[i].p, p10 = A[ni].p;
                    const p11 = B[ni].p, p01 = B[i].p;
                    const n00 = A[i].n, n10 = A[ni].n;
                    const n11 = B[ni].n, n01 = B[i].n;
                    const u0 = A[i].u * uScale, u1 = A[ni].u * uScale;
                    mb.addTri(p00, p10, p11, n00, n10, n11, [u0, v0], [u1, v0], [u1, v1], m);
                    mb.addTri(p00, p11, p01, n00, n11, n01, [u0, v0], [u1, v1], [u0, v1], m);
                }
            }
        };

        // Torso profile from bottom hem (-1.15) to shoulder line (+0.85)
        const torsoLevels = [
            { y: -1.10, rx: 0.72, rz: 0.31, fold: 0.025 },
            { y: -0.78, rx: 0.69, rz: 0.30, fold: 0.018 },
            { y: -0.42, rx: 0.67, rz: 0.31, fold: 0.012 },
            { y: -0.05, rx: 0.70, rz: 0.34, fold: 0.015 },
            { y:  0.32, rx: 0.76, rz: 0.36, fold: 0.010 },
            { y:  0.64, rx: 0.80, rz: 0.33, fold: 0.008 },
            { y:  0.86, rx: 0.70, rz: 0.27, fold: 0.004 }
        ];
        const segs = 32;
        const torsoRings = torsoLevels.map((lv, li) => {
            const ring = [];
            const v = li / (torsoLevels.length - 1);
            for (let i = 0; i < segs; i++) {
                const a = (i / segs) * Math.PI * 2; // 0 = right, PI/2 = front (+Z)
                const ca = Math.cos(a), sa = Math.sin(a);
                // Subtle realistic cloth ripple
                const ripple = Math.sin(a * 6 + li * 0.7) * lv.fold;
                const x = ca * (lv.rx + ripple);
                // Slight neck dip on front top ring
                let y = lv.y;
                if (li === torsoLevels.length - 1 && Math.abs(ca) < 0.42 && sa > 0) {
                    y -= (1 - Math.abs(ca) / 0.42) * 0.14;
                }
                const z = sa * (lv.rz + ripple * 0.6);
                const nx = ca / lv.rx, nz = sa / lv.rz, ny = 0.06 * (li === torsoLevels.length - 1 ? 1 : 0);
                const nl = Math.hypot(nx, ny, nz) || 1;
                // Planar-style front UV so chest decals appear centered & undistorted!
                const u = 0.5 + (x / 1.45);
                ring.push({ p: [x, y, z], n: [nx / nl, ny / nl, nz / nl], u, v: 1 - v });
            }
            return ring;
        });
        addDoubleSidedTube(torsoRings, 0, 1);

        // Crew-neck collar ring (slightly raised darker trim)
        const collarRings = [];
        for (let r = 0; r < 2; r++) {
            const ring = [];
            const cy = 0.84 + r * 0.07;
            const crx = 0.29 - r * 0.015;
            const crz = 0.20 - r * 0.01;
            for (let i = 0; i < 24; i++) {
                const a = (i / 24) * Math.PI * 2;
                const ca = Math.cos(a), sa = Math.sin(a);
                const dip = sa > 0 ? Math.pow(sa, 2) * 0.10 : 0;
                const p = [ca * crx, cy - dip, sa * crz + 0.02];
                const n = [ca, 0.35, sa];
                const nl = Math.hypot(n[0], n[1], n[2]) || 1;
                ring.push({ p, n: [n[0] / nl, n[1] / nl, n[2] / nl], u: 0.5 + ca * 0.2 });
            }
            collarRings.push(ring);
        }
        addDoubleSidedTube(collarRings, 2, 1);

        // Left & Right Short Sleeves
        const buildSleeve = (side) => {
            const sleeveSegs = 20;
            const steps = [
                { t: 0.0, rx: 0.29, rz: 0.28, x: side * 0.66, y: 0.56 },
                { t: 0.5, rx: 0.25, rz: 0.25, x: side * 0.98, y: 0.36 },
                { t: 1.0, rx: 0.22, rz: 0.22, x: side * 1.24, y: 0.18 }
            ];
            const rings = steps.map(st => {
                const ring = [];
                for (let i = 0; i < sleeveSegs; i++) {
                    const a = (i / sleeveSegs) * Math.PI * 2;
                    const ca = Math.cos(a), sa = Math.sin(a);
                    const y = st.y + ca * st.rx;
                    const z = sa * st.rz;
                    const x = st.x - ca * side * 0.11;
                    const nx = side * 0.3, ny = ca, nz = sa;
                    const nl = Math.hypot(nx, ny, nz) || 1;
                    ring.push({ p: [x, y, z], n: [nx / nl, ny / nl, nz / nl], u: i / sleeveSegs });
                }
                return ring;
            });
            addDoubleSidedTube(rings, 0, 1);
        };
        buildSleeve(1);
        buildSleeve(-1);

        // Subtle inner shadow neck back fill
        mb.addBox(0, 0.80, -0.02, 0.42, 0.12, 0.06, 2);

        return mb.build();
    }

    function buildCombo(lidAngleDeg = 108) {
        const mb = new MeshBuilder();
        const lap = buildLaptop(lidAngleDeg);
        const ph = buildPhone();
        mb.appendTransformed(lap, -0.35, 0.0, -0.1, 0, 0.18, 0, 0.84);
        mb.appendTransformed(ph, 1.08, -0.12, 0.55, -0.08, -0.28, 0, 0.68);
        return mb.build();
    }

    window.MockStudioModels = {
        buildPhone,
        buildLaptop,
        buildTablet,
        buildTShirt,
        buildCombo
    };
})();
