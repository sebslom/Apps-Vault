// Pure WebGL 1 3D Renderer for MockVid Studio 3D
// Supports: lit Blinn-Phong models, live image/video screen textures, base textures,
// and surface-locked UV Decals (pos X/Y, scale, rotation, opacity, front/back/both).

(function () {
    const VS_SRC = `
        attribute vec3 aPos;
        attribute vec3 aNorm;
        attribute vec2 aUv;
        attribute float aMat;

        uniform mat4 uMVP;
        uniform mat4 uModel;
        uniform mat3 uNormalMat;

        varying vec3 vWorldPos;
        varying vec3 vNormal;
        varying vec3 vLocalPos;
        varying vec3 vLocalNorm;
        varying vec2 vUv;
        varying float vMat;

        void main() {
            vec4 wp = uModel * vec4(aPos, 1.0);
            vWorldPos = wp.xyz;
            vNormal = normalize(uNormalMat * aNorm);
            vLocalPos = aPos;
            vLocalNorm = normalize(aNorm);
            vUv = aUv;
            vMat = aMat;
            gl_Position = uMVP * vec4(aPos, 1.0);
        }
    `;

    const FS_SRC = `
        precision mediump float;

        varying vec3 vWorldPos;
        varying vec3 vNormal;
        varying vec3 vLocalPos;
        varying vec3 vLocalNorm;
        varying vec2 vUv;
        varying float vMat;

        uniform vec3 uBodyColor;
        uniform vec3 uTrimColor;
        uniform vec3 uMetalColor;
        uniform vec3 uLightDir;
        uniform vec3 uRimColor;
        uniform vec3 uCamPos;
        uniform float uLightInt;
        uniform float uSpecInt;
        uniform float uIsFloor;

        uniform sampler2D uScreenTex;
        uniform float uHasScreen;

        uniform sampler2D uBaseTex;
        uniform float uHasBaseTex;

        uniform sampler2D uDecalTex;
        uniform float uHasDecal;
        uniform vec2 uDecalPos;     // UV offset [-0.5..0.5]
        uniform float uDecalScale;  // > 0.05
        uniform float uDecalRot;    // radians
        uniform float uDecalOpacity;
        uniform float uDecalSide;   // 0 = front (+Z), 1 = back (-Z), 2 = both
        uniform float uDecalUsePlanar; // 1 = project in local XY (for T-shirt / OBJ / phone back)

        uniform float uFloorMode;   // 0=none, 1=desk, 2=grid, 3=shadow

        vec4 sampleDecal() {
            if (uHasDecal < 0.5) return vec4(0.0);
            float zFacing = vLocalNorm.z;
            if (uDecalSide < 0.5 && zFacing < 0.1) return vec4(0.0);
            if (uDecalSide > 0.5 && uDecalSide < 1.5 && zFacing > -0.1) return vec4(0.0);

            vec2 baseUv;
            if (uDecalUsePlanar > 0.5) {
                float sx = zFacing >= 0.0 ? 1.0 : -1.0;
                baseUv = vec2(0.5 + (vLocalPos.x * sx) / 1.45, 0.5 - vLocalPos.y / 1.65);
            } else {
                baseUv = vUv;
            }

            vec2 d = baseUv - (vec2(0.5) + uDecalPos);
            float c = cos(uDecalRot), s = sin(uDecalRot);
            vec2 r = vec2(d.x * c - d.y * s, d.x * s + d.y * c) / max(0.05, uDecalScale);
            vec2 tuv = r + vec2(0.5);
            if (tuv.x < 0.0 || tuv.x > 1.0 || tuv.y < 0.0 || tuv.y > 1.0) return vec4(0.0);
            vec4 col = texture2D(uDecalTex, tuv);
            col.a *= uDecalOpacity;
            return col;
        }

        void main() {
            if (uIsFloor > 0.5) {
                float dist = length(vWorldPos.xz);
                float fade = smoothstep(5.5, 1.0, dist);
                if (uFloorMode > 2.5) {
                    // Soft contact shadow only
                    float sh = smoothstep(1.9, 0.1, dist) * 0.55;
                    gl_FragColor = vec4(0.0, 0.0, 0.0, sh);
                    return;
                }
                if (uFloorMode > 1.5) {
                    // Cyber grid floor
                    vec2 g = abs(fract(vWorldPos.xz * 1.6 - 0.5) - 0.5);
                    float line = 1.0 - smoothstep(0.0, 0.045, min(g.x, g.y));
                    vec3 col = mix(vec3(0.04, 0.06, 0.12), uRimColor * 1.15, line * 0.75);
                    gl_FragColor = vec4(col, fade * (0.45 + line * 0.45));
                    return;
                }
                // Studio desk surface
                float sh = smoothstep(1.6, 0.15, dist) * 0.42;
                vec3 col = vec3(0.16, 0.19, 0.28) * (1.0 - sh);
                gl_FragColor = vec4(col, fade * 0.65);
                return;
            }

            vec3 N = normalize(vNormal);
            vec3 V = normalize(uCamPos - vWorldPos);
            vec3 L = normalize(uLightDir);
            vec3 H = normalize(L + V);

            float matId = floor(vMat + 0.5);
            vec3 baseColor = uBodyColor;
            float specPow = 28.0;
            float specMul = uSpecInt;
            float isScreen = 0.0;

            if (matId == 0.0) {
                if (uHasBaseTex > 0.5) {
                    vec3 bt = texture2D(uBaseTex, vUv).rgb;
                    baseColor = mix(uBodyColor, bt, 0.92);
                }
                vec4 dec = sampleDecal();
                baseColor = mix(baseColor, dec.rgb, dec.a);
                specPow = 18.0;
                specMul = uSpecInt * 0.55;
            } else if (matId == 1.0) {
                isScreen = 1.0;
                if (uHasScreen > 0.5) {
                    baseColor = texture2D(uScreenTex, vUv).rgb;
                } else {
                    vec2 uv = vUv;
                    baseColor = mix(vec3(0.19, 0.18, 0.51), vec3(0.01, 0.52, 0.78), uv.y);
                }
                specPow = 64.0;
                specMul = uSpecInt * 0.7;
            } else if (matId == 2.0) {
                baseColor = uTrimColor;
                specPow = 22.0;
                specMul = uSpecInt * 0.4;
            } else {
                baseColor = uMetalColor;
                specPow = 54.0;
                specMul = uSpecInt * 1.15;
            }

            // Flip normal for double-sided cloth interior faces
            if (dot(N, V) < 0.0) N = -N;

            float diff = max(dot(N, L), 0.0);
            float fill = max(dot(N, normalize(vec3(-L.x, 0.4, -L.z))), 0.0) * 0.35;
            float rim = pow(1.0 - max(dot(N, V), 0.0), 3.0) * 0.48;
            float spec = pow(max(dot(N, H), 0.0), specPow) * specMul;

            vec3 lit = baseColor * (0.34 + (diff + fill) * uLightInt) + uRimColor * rim + vec3(1.0) * spec;
            if (isScreen > 0.5) {
                // Keep screen media bright & readable with subtle glass glare
                lit = mix(lit, baseColor, 0.72) + vec3(1.0) * spec * 0.85;
            }
            gl_FragColor = vec4(lit, 1.0);
        }
    `;

    // Minimal 4x4 matrix helpers
    function mat4Identity() {
        return new Float32Array([1,0,0,0, 0,1,0,0, 0,0,1,0, 0,0,0,1]);
    }
    function mat4Mul(a, b) {
        const o = new Float32Array(16);
        for (let c = 0; c < 4; c++) {
            for (let r = 0; r < 4; r++) {
                o[c * 4 + r] =
                    a[0 * 4 + r] * b[c * 4 + 0] +
                    a[1 * 4 + r] * b[c * 4 + 1] +
                    a[2 * 4 + r] * b[c * 4 + 2] +
                    a[3 * 4 + r] * b[c * 4 + 3];
            }
        }
        return o;
    }
    function mat4Perspective(fovRad, aspect, near, far) {
        const f = 1.0 / Math.tan(fovRad / 2);
        const nf = 1.0 / (near - far);
        return new Float32Array([
            f / aspect, 0, 0, 0,
            0, f, 0, 0,
            0, 0, (far + near) * nf, -1,
            0, 0, 2 * far * near * nf, 0
        ]);
    }
    function mat4Translate(x, y, z) {
        const m = mat4Identity();
        m[12] = x; m[13] = y; m[14] = z;
        return m;
    }
    function mat4Scale(s) {
        const m = mat4Identity();
        m[0] = s; m[5] = s; m[10] = s;
        return m;
    }
    function mat4RotX(a) {
        const c = Math.cos(a), s = Math.sin(a);
        return new Float32Array([1,0,0,0, 0,c,s,0, 0,-s,c,0, 0,0,0,1]);
    }
    function mat4RotY(a) {
        const c = Math.cos(a), s = Math.sin(a);
        return new Float32Array([c,0,-s,0, 0,1,0,0, s,0,c,0, 0,0,0,1]);
    }
    function mat4RotZ(a) {
        const c = Math.cos(a), s = Math.sin(a);
        return new Float32Array([c,s,0,0, -s,c,0,0, 0,0,1,0, 0,0,0,1]);
    }
    function mat3FromMat4Upper(m) {
        return new Float32Array([m[0],m[1],m[2], m[4],m[5],m[6], m[8],m[9],m[10]]);
    }
    function hexToVec3(hex) {
        const n = parseInt(hex.replace('#', ''), 16);
        return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
    }

    function compileShader(gl, type, src) {
        const s = gl.createShader(type);
        gl.shaderSource(s, src);
        gl.compileShader(s);
        if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
            console.error(gl.getShaderInfoLog(s));
        }
        return s;
    }

    class StudioRenderer {
        constructor(canvas) {
            this.canvas = canvas;
            this.gl = canvas.getContext('webgl', { alpha: true, antialias: true, preserveDrawingBuffer: true });
            if (!this.gl) throw new Error('WebGL not supported');
            const gl = this.gl;

            const vs = compileShader(gl, gl.VERTEX_SHADER, VS_SRC);
            const fs = compileShader(gl, gl.FRAGMENT_SHADER, FS_SRC);
            const prog = gl.createProgram();
            gl.attachShader(prog, vs);
            gl.attachShader(prog, fs);
            gl.linkProgram(prog);
            gl.useProgram(prog);
            this.prog = prog;

            this.loc = {
                aPos: gl.getAttribLocation(prog, 'aPos'),
                aNorm: gl.getAttribLocation(prog, 'aNorm'),
                aUv: gl.getAttribLocation(prog, 'aUv'),
                aMat: gl.getAttribLocation(prog, 'aMat'),
                uMVP: gl.getUniformLocation(prog, 'uMVP'),
                uModel: gl.getUniformLocation(prog, 'uModel'),
                uNormalMat: gl.getUniformLocation(prog, 'uNormalMat'),
                uBodyColor: gl.getUniformLocation(prog, 'uBodyColor'),
                uTrimColor: gl.getUniformLocation(prog, 'uTrimColor'),
                uMetalColor: gl.getUniformLocation(prog, 'uMetalColor'),
                uLightDir: gl.getUniformLocation(prog, 'uLightDir'),
                uRimColor: gl.getUniformLocation(prog, 'uRimColor'),
                uCamPos: gl.getUniformLocation(prog, 'uCamPos'),
                uLightInt: gl.getUniformLocation(prog, 'uLightInt'),
                uSpecInt: gl.getUniformLocation(prog, 'uSpecInt'),
                uIsFloor: gl.getUniformLocation(prog, 'uIsFloor'),
                uFloorMode: gl.getUniformLocation(prog, 'uFloorMode'),
                uScreenTex: gl.getUniformLocation(prog, 'uScreenTex'),
                uHasScreen: gl.getUniformLocation(prog, 'uHasScreen'),
                uBaseTex: gl.getUniformLocation(prog, 'uBaseTex'),
                uHasBaseTex: gl.getUniformLocation(prog, 'uHasBaseTex'),
                uDecalTex: gl.getUniformLocation(prog, 'uDecalTex'),
                uHasDecal: gl.getUniformLocation(prog, 'uHasDecal'),
                uDecalPos: gl.getUniformLocation(prog, 'uDecalPos'),
                uDecalScale: gl.getUniformLocation(prog, 'uDecalScale'),
                uDecalRot: gl.getUniformLocation(prog, 'uDecalRot'),
                uDecalOpacity: gl.getUniformLocation(prog, 'uDecalOpacity'),
                uDecalSide: gl.getUniformLocation(prog, 'uDecalSide'),
                uDecalUsePlanar: gl.getUniformLocation(prog, 'uDecalUsePlanar')
            };

            gl.enable(gl.DEPTH_TEST);
            gl.enable(gl.BLEND);
            gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

            this.meshBuffers = null;
            this.floorBuffers = this._createFloorBuffers();

            this.screenTex = this._makeTexture();
            this.baseTex = this._makeTexture();
            this.decalTex = this._makeTexture();
            this.hasScreen = false;
            this.hasBaseTex = false;
            this.hasDecal = false;
            this.screenVideo = null;
            this.screenImage = null;

            this._setDefaultScreenArt();
        }

        _makeTexture() {
            const gl = this.gl;
            const t = gl.createTexture();
            gl.bindTexture(gl.TEXTURE_2D, t);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
            gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([30, 41, 59, 255]));
            return t;
        }

        _setDefaultScreenArt() {
            const c = document.createElement('canvas');
            c.width = 512; c.height = 512;
            const ctx = c.getContext('2d');
            const g = ctx.createLinearGradient(0, 0, 512, 512);
            g.addColorStop(0, '#312e81');
            g.addColorStop(0.55, '#0284c7');
            g.addColorStop(1, '#22d3ee');
            ctx.fillStyle = g;
            ctx.fillRect(0, 0, 512, 512);
            ctx.fillStyle = 'rgba(255,255,255,0.14)';
            ctx.beginPath(); ctx.roundRect(48, 92, 416, 220, 26); ctx.fill();
            ctx.fillStyle = '#ffffff';
            ctx.font = 'bold 46px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText('MockVid 3D', 256, 200);
            ctx.font = '24px sans-serif';
            ctx.fillStyle = 'rgba(255,255,255,0.82)';
            ctx.fillText('Upload Image / MP4', 256, 248);
            ctx.fillStyle = '#facc15';
            ctx.beginPath(); ctx.roundRect(156, 360, 200, 56, 28); ctx.fill();
            ctx.fillStyle = '#0f172a';
            ctx.font = 'bold 24px sans-serif';
            ctx.fillText('LIVE 3D', 256, 396);
            this._uploadToTex(this.screenTex, c);
            this.hasScreen = true;
        }

        _uploadToTex(tex, source) {
            const gl = this.gl;
            gl.bindTexture(gl.TEXTURE_2D, tex);
            gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
            gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
        }

        setScreenImage(img) {
            this.screenVideo = null;
            this.screenImage = img;
            this._uploadToTex(this.screenTex, img);
            this.hasScreen = true;
        }

        setScreenVideo(video) {
            this.screenImage = null;
            this.screenVideo = video;
            this.hasScreen = true;
        }

        clearScreenMedia() {
            this.screenVideo = null;
            this.screenImage = null;
            this._setDefaultScreenArt();
        }

        setBaseTexture(img) {
            if (!img) { this.hasBaseTex = false; return; }
            this._uploadToTex(this.baseTex, img);
            this.hasBaseTex = true;
        }

        setDecalImage(img) {
            if (!img) { this.hasDecal = false; return; }
            this._uploadToTex(this.decalTex, img);
            this.hasDecal = true;
        }

        _createFloorBuffers() {
            const s = 6.5, y = -1.16;
            const pos = new Float32Array([-s,y,-s, s,y,-s, s,y,s, -s,y,-s, s,y,s, -s,y,s]);
            const norm = new Float32Array([0,1,0, 0,1,0, 0,1,0, 0,1,0, 0,1,0, 0,1,0]);
            const uv = new Float32Array([0,0, 1,0, 1,1, 0,0, 1,1, 0,1]);
            const mat = new Float32Array([0,0,0,0,0,0]);
            return this._uploadMesh({ positions: pos, normals: norm, uvs: uv, matIds: mat, vertexCount: 6 });
        }

        _uploadMesh(mesh) {
            const gl = this.gl;
            const makeBuf = (arr) => {
                const b = gl.createBuffer();
                gl.bindBuffer(gl.ARRAY_BUFFER, b);
                gl.bufferData(gl.ARRAY_BUFFER, arr, gl.STATIC_DRAW);
                return b;
            };
            return {
                pos: makeBuf(mesh.positions),
                norm: makeBuf(mesh.normals),
                uv: makeBuf(mesh.uvs),
                mat: makeBuf(mesh.matIds),
                count: mesh.vertexCount
            };
        }

        setMesh(mesh) {
            const gl = this.gl;
            if (this.meshBuffers) {
                gl.deleteBuffer(this.meshBuffers.pos);
                gl.deleteBuffer(this.meshBuffers.norm);
                gl.deleteBuffer(this.meshBuffers.uv);
                gl.deleteBuffer(this.meshBuffers.mat);
            }
            this.meshBuffers = this._uploadMesh(mesh);
        }

        _bindBuffers(buf) {
            const gl = this.gl;
            gl.bindBuffer(gl.ARRAY_BUFFER, buf.pos);
            gl.enableVertexAttribArray(this.loc.aPos);
            gl.vertexAttribPointer(this.loc.aPos, 3, gl.FLOAT, false, 0, 0);

            gl.bindBuffer(gl.ARRAY_BUFFER, buf.norm);
            gl.enableVertexAttribArray(this.loc.aNorm);
            gl.vertexAttribPointer(this.loc.aNorm, 3, gl.FLOAT, false, 0, 0);

            gl.bindBuffer(gl.ARRAY_BUFFER, buf.uv);
            gl.enableVertexAttribArray(this.loc.aUv);
            gl.vertexAttribPointer(this.loc.aUv, 2, gl.FLOAT, false, 0, 0);

            gl.bindBuffer(gl.ARRAY_BUFFER, buf.mat);
            gl.enableVertexAttribArray(this.loc.aMat);
            gl.vertexAttribPointer(this.loc.aMat, 1, gl.FLOAT, false, 0, 0);
        }

        resize(w, h) {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            const rw = Math.max(1, Math.floor(w * dpr));
            const rh = Math.max(1, Math.floor(h * dpr));
            if (this.canvas.width !== rw || this.canvas.height !== rh) {
                this.canvas.width = rw;
                this.canvas.height = rh;
            }
            this.gl.viewport(0, 0, this.canvas.width, this.canvas.height);
        }

        render(state) {
            const gl = this.gl;
            if (!this.meshBuffers) return;

            if (this.screenVideo && this.screenVideo.readyState >= 2) {
                this._uploadToTex(this.screenTex, this.screenVideo);
            }

            gl.clearColor(0, 0, 0, 0);
            gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

            const aspect = this.canvas.width / Math.max(1, this.canvas.height);
            const fovRad = (state.fov * Math.PI) / 180;
            const proj = mat4Perspective(fovRad, aspect, 0.1, 60.0);
            const camDist = 5.1 / Math.max(0.25, state.zoom);
            const view = mat4Translate(0, 0, -camDist);

            // Scene transform + Euler rotation
            let model = mat4Translate(state.posX, state.posY, state.posZ);
            model = mat4Mul(model, mat4RotZ((state.roll * Math.PI) / 180));
            model = mat4Mul(model, mat4RotX((state.pitch * Math.PI) / 180));
            model = mat4Mul(model, mat4RotY((state.yaw * Math.PI) / 180));
            model = mat4Mul(model, mat4Scale(state.scale));

            const mvp = mat4Mul(proj, mat4Mul(view, model));
            const normalMat = mat3FromMat4Upper(model);

            // Lighting vector from azimuth & elevation
            const az = (state.lightAz * Math.PI) / 180;
            const el = (state.lightEl * Math.PI) / 180;
            const lx = Math.cos(el) * Math.sin(az);
            const ly = Math.sin(el);
            const lz = Math.cos(el) * Math.cos(az);

            gl.uniform3fv(this.loc.uBodyColor, hexToVec3(state.bodyColor));
            gl.uniform3fv(this.loc.uTrimColor, hexToVec3(state.trimColor));
            gl.uniform3fv(this.loc.uMetalColor, hexToVec3(state.metalColor));
            gl.uniform3fv(this.loc.uLightDir, [lx, ly, lz]);
            gl.uniform3fv(this.loc.uRimColor, hexToVec3(state.glowColor));
            gl.uniform3fv(this.loc.uCamPos, [0, 0, camDist]);
            gl.uniform1f(this.loc.uLightInt, state.lightInt);
            gl.uniform1f(this.loc.uSpecInt, state.specInt);

            // Bind textures
            gl.activeTexture(gl.TEXTURE0);
            gl.bindTexture(gl.TEXTURE_2D, this.screenTex);
            gl.uniform1i(this.loc.uScreenTex, 0);
            gl.uniform1f(this.loc.uHasScreen, this.hasScreen ? 1.0 : 0.0);

            gl.activeTexture(gl.TEXTURE1);
            gl.bindTexture(gl.TEXTURE_2D, this.baseTex);
            gl.uniform1i(this.loc.uBaseTex, 1);
            gl.uniform1f(this.loc.uHasBaseTex, this.hasBaseTex ? 1.0 : 0.0);

            gl.activeTexture(gl.TEXTURE2);
            gl.bindTexture(gl.TEXTURE_2D, this.decalTex);
            gl.uniform1i(this.loc.uDecalTex, 2);
            gl.uniform1f(this.loc.uHasDecal, this.hasDecal ? 1.0 : 0.0);

            gl.uniform2fv(this.loc.uDecalPos, [state.decalX, state.decalY]);
            gl.uniform1f(this.loc.uDecalScale, state.decalScale);
            gl.uniform1f(this.loc.uDecalRot, (state.decalRot * Math.PI) / 180);
            gl.uniform1f(this.loc.uDecalOpacity, state.decalOpacity);
            gl.uniform1f(this.loc.uDecalSide, state.decalSide);
            gl.uniform1f(this.loc.uDecalUsePlanar, state.decalPlanar ? 1.0 : 0.0);

            // Draw floor underneath model
            if (state.floorMode > 0) {
                let floorModel = mat4Translate(state.posX, state.posY, state.posZ);
                floorModel = mat4Mul(floorModel, mat4RotX((state.pitch * Math.PI) / 180));
                floorModel = mat4Mul(floorModel, mat4RotY((state.yaw * Math.PI) / 180));
                const floorMvp = mat4Mul(proj, mat4Mul(view, floorModel));
                gl.uniform1f(this.loc.uIsFloor, 1.0);
                gl.uniform1f(this.loc.uFloorMode, state.floorMode);
                gl.uniformMatrix4fv(this.loc.uModel, false, floorModel);
                gl.uniformMatrix4fv(this.loc.uMVP, false, floorMvp);
                this._bindBuffers(this.floorBuffers);
                gl.drawArrays(gl.TRIANGLES, 0, this.floorBuffers.count);
            }

            // Draw main 3D device/t-shirt/custom model
            gl.uniform1f(this.loc.uIsFloor, 0.0);
            gl.uniformMatrix4fv(this.loc.uModel, false, model);
            gl.uniformMatrix4fv(this.loc.uMVP, false, mvp);
            gl.uniformMatrix3fv(this.loc.uNormalMat, false, normalMat);
            this._bindBuffers(this.meshBuffers);
            gl.drawArrays(gl.TRIANGLES, 0, this.meshBuffers.count);
        }
    }

    window.MockStudioRenderer = StudioRenderer;
})();
