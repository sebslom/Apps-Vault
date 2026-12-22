// Pure-JS Wavefront .OBJ parser with auto-normals, UVs, and bounding-box normalization.
// Exposes window.MockStudioOBJ.parse(text)

(function () {
    function parseOBJ(text) {
        const positionsRaw = [];
        const uvsRaw = [];
        const normalsRaw = [];

        const positions = [];
        const uvs = [];
        const normals = [];
        const matIds = []; // 0 = body/default

        const lines = text.split(/\r?\n/);

        const pushVertex = (token) => {
            const parts = token.split('/');
            const vi = parseInt(parts[0], 10);
            const ti = parts[1] ? parseInt(parts[1], 10) : 0;
            const ni = parts[2] ? parseInt(parts[2], 10) : 0;

            const vIdx = vi < 0 ? positionsRaw.length + vi : vi - 1;
            const p = positionsRaw[vIdx] || [0, 0, 0];
            positions.push(p[0], p[1], p[2]);

            if (ti !== 0) {
                const tIdx = ti < 0 ? uvsRaw.length + ti : ti - 1;
                const uv = uvsRaw[tIdx] || [0, 0];
                uvs.push(uv[0], uv[1]);
            } else {
                // Fallback planar UV from XY
                uvs.push(p[0] * 0.5 + 0.5, 1.0 - (p[1] * 0.5 + 0.5));
            }

            if (ni !== 0) {
                const nIdx = ni < 0 ? normalsRaw.length + ni : ni - 1;
                const n = normalsRaw[nIdx] || [0, 0, 1];
                normals.push(n[0], n[1], n[2]);
            } else {
                normals.push(0, 0, 0); // Computed below if missing
            }

            matIds.push(0);
        };

        for (let i = 0; i < lines.length; i++) {
            const line = lines[i].trim();
            if (!line || line.startsWith('#')) continue;
            const parts = line.split(/\s+/);
            const cmd = parts[0];

            if (cmd === 'v' && parts.length >= 4) {
                positionsRaw.push([parseFloat(parts[1]), parseFloat(parts[2]), parseFloat(parts[3])]);
            } else if (cmd === 'vt' && parts.length >= 3) {
                uvsRaw.push([parseFloat(parts[1]), 1.0 - parseFloat(parts[2])]);
            } else if (cmd === 'vn' && parts.length >= 4) {
                normalsRaw.push([parseFloat(parts[1]), parseFloat(parts[2]), parseFloat(parts[3])]);
            } else if (cmd === 'f' && parts.length >= 4) {
                const verts = parts.slice(1);
                // Fan triangulate any polygon (triangles, quads, n-gons)
                for (let j = 1; j < verts.length - 1; j++) {
                    pushVertex(verts[0]);
                    pushVertex(verts[j]);
                    pushVertex(verts[j + 1]);
                }
            }
        }

        if (positions.length === 0) {
            throw new Error('OBJ file contains no valid geometry.');
        }

        // Compute flat face normals for any triangle missing normals
        for (let i = 0; i < positions.length; i += 9) {
            const hasNormal =
                Math.abs(normals[i]) + Math.abs(normals[i + 1]) + Math.abs(normals[i + 2]) > 0.001;
            if (!hasNormal) {
                const ax = positions[i],     ay = positions[i + 1], az = positions[i + 2];
                const bx = positions[i + 3], by = positions[i + 4], bz = positions[i + 5];
                const cx = positions[i + 6], cy = positions[i + 7], cz = positions[i + 8];
                const ux = bx - ax, uy = by - ay, uz = bz - az;
                const vx = cx - ax, vy = cy - ay, vz = cz - az;
                let nx = uy * vz - uz * vy;
                let ny = uz * vx - ux * vz;
                let nz = ux * vy - uy * vx;
                const len = Math.hypot(nx, ny, nz) || 1;
                nx /= len; ny /= len; nz /= len;
                for (let k = 0; k < 3; k++) {
                    normals[i + k * 3] = nx;
                    normals[i + k * 3 + 1] = ny;
                    normals[i + k * 3 + 2] = nz;
                }
            }
        }

        // Normalize bounding box to fit nicely inside [-1.2, 1.2]
        let minX = Infinity, minY = Infinity, minZ = Infinity;
        let maxX = -Infinity, maxY = -Infinity, maxZ = -Infinity;
        for (let i = 0; i < positions.length; i += 3) {
            const x = positions[i], y = positions[i + 1], z = positions[i + 2];
            if (x < minX) minX = x; if (x > maxX) maxX = x;
            if (y < minY) minY = y; if (y > maxY) maxY = y;
            if (z < minZ) minZ = z; if (z > maxZ) maxZ = z;
        }
        const cx = (minX + maxX) * 0.5;
        const cy = (minY + maxY) * 0.5;
        const cz = (minZ + maxZ) * 0.5;
        const span = Math.max(maxX - minX, maxY - minY, maxZ - minZ, 0.0001);
        const scale = 2.15 / span;

        for (let i = 0; i < positions.length; i += 3) {
            positions[i]     = (positions[i] - cx) * scale;
            positions[i + 1] = (positions[i + 1] - cy) * scale;
            positions[i + 2] = (positions[i + 2] - cz) * scale;
        }

        // If OBJ had no explicit UVs, generate normalized planar front UVs
        if (uvsRaw.length === 0) {
            for (let i = 0; i < positions.length; i += 3) {
                const uIdx = (i / 3) * 2;
                uvs[uIdx]     = (positions[i] / 2.15) + 0.5;
                uvs[uIdx + 1] = 0.5 - (positions[i + 1] / 2.15);
            }
        }

        return {
            positions: new Float32Array(positions),
            normals: new Float32Array(normals),
            uvs: new Float32Array(uvs),
            matIds: new Float32Array(matIds),
            vertexCount: positions.length / 3
        };
    }

    window.MockStudioOBJ = { parse: parseOBJ };
})();
