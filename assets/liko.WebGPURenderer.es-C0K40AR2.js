import { d as Ei, L as Li, E as E$1, m as me, G as G$1, X as X$1, x as xe, f as ut$1, g as ca, n as ns, _ as _e, M as Mn, $ as $d, i as Jn, J as J$1, k as at$1, Q as Qt, D as Dd, v as vl, l as mi, A as Al, r as ds, z as z$1, B, s as Mf, t as qm, R as Rf, w as pl, y as qr, C as Mt } from "./index-DmrzaVOt.js";
import { K as Kt, Y as Yt, J as Jt, t as tr, k as k$1, e as er, Q as Qt$1, $ as $t, X as Xt, Z as Zt } from "./liko.RenderTargetSystem.es-BSsVw2Jf.js";
import "./liko.Filter.es-D9H45Cee.js";
const K = class K2 {
  constructor() {
    this._maxTextures = 0;
  }
  contextChange(e) {
    const t = new _e({
      uTransformMatrix: { value: new z$1(), type: "mat3x3<f32>" },
      uColor: { value: new Float32Array([1, 1, 1, 1]), type: "vec4<f32>" },
      uRound: { value: 0, type: "f32" }
    });
    this._maxTextures = e.limits.maxBatchableTextures;
    const r = vl({
      name: "graphics",
      bits: [
        Mf,
        Rf(this._maxTextures),
        qm,
        Al
      ]
    });
    this.shader = new ds({
      gpuProgram: r,
      resources: {
        // added on the fly!
        localUniforms: t
      }
    });
  }
  execute(e, t) {
    const r = t.context, s = r.customShader || this.shader, i = e.renderer, n = i.graphicsContext, {
      batcher: o,
      instructions: a
    } = n.getContextRenderData(r), c = i.encoder;
    c.setGeometry(o.geometry, s.gpuProgram);
    const f = i.globalUniforms.bindGroup;
    c.setBindGroup(0, f, s.gpuProgram);
    const h = i.renderPipes.uniformBatch.getUniformBindGroup(s.resources.localUniforms, true);
    c.setBindGroup(2, h, s.gpuProgram);
    const l = a.instructions;
    let d = null;
    for (let g = 0; g < a.instructionSize; g++) {
      const m = l[g];
      if (m.topology !== d && (d = m.topology, c.setPipelineFromGeometryProgramAndState(
        o.geometry,
        s.gpuProgram,
        e.state,
        m.topology
      )), s.groups[1] = m.bindGroup, !m.gpuBindGroup) {
        const y = m.textures;
        m.bindGroup = Dd(
          y.textures,
          y.count,
          this._maxTextures
        ), m.gpuBindGroup = i.bindGroup.getBindGroup(
          m.bindGroup,
          s.gpuProgram,
          1
        );
      }
      c.setBindGroup(1, m.bindGroup, s.gpuProgram), c.renderPassEncoder.drawIndexed(m.size, 1, m.start);
    }
  }
  destroy() {
    this.shader.destroy(true), this.shader = null;
  }
};
K.extension = {
  type: [
    E$1.WebGPUPipesAdaptor
  ],
  name: "graphics"
};
let U = K;
const q = class q2 {
  init() {
    const e = vl({
      name: "mesh",
      bits: [
        mi,
        $t,
        Al
      ]
    });
    this._shader = new ds({
      gpuProgram: e,
      resources: {
        uTexture: B.EMPTY._source,
        uSampler: B.EMPTY._source.style,
        textureUniforms: {
          uTextureMatrix: { type: "mat3x3<f32>", value: new z$1() }
        }
      }
    });
  }
  execute(e, t) {
    const r = e.renderer;
    let s = t._shader;
    if (!s)
      s = this._shader, s.groups[2] = r.texture.getTextureBindGroup(t.texture);
    else if (!s.gpuProgram) {
      J$1("Mesh shader has no gpuProgram", t.shader);
      return;
    }
    const i = s.gpuProgram;
    if (i.autoAssignGlobalUniforms && (s.groups[0] = r.globalUniforms.bindGroup), i.autoAssignLocalUniforms) {
      const n = e.localUniforms;
      s.groups[1] = r.renderPipes.uniformBatch.getUniformBindGroup(n, true);
    }
    r.encoder.draw({
      geometry: t._geometry,
      shader: s,
      state: t.state
    });
  }
  destroy() {
    this._shader.destroy(true), this._shader = null;
  }
};
q.extension = {
  type: [
    E$1.WebGPUPipesAdaptor
  ],
  name: "mesh"
};
let w = q;
const P = me.for2d(), Y = class Y2 {
  start(e, t, r) {
    const s = e.renderer, i = s.encoder, n = r.gpuProgram;
    this._shader = r, this._geometry = t, i.setGeometry(t, n), P.blendMode = "normal", s.pipeline.getPipeline(
      t,
      n,
      P
    );
    const o = s.globalUniforms.bindGroup;
    i.resetBindGroup(1), i.setBindGroup(0, o, n);
  }
  execute(e, t) {
    const r = this._shader.gpuProgram, s = e.renderer, i = s.encoder;
    if (!t.bindGroup) {
      const a = t.textures;
      t.bindGroup = Dd(
        a.textures,
        a.count,
        s.limits.maxBatchableTextures
      );
    }
    P.blendMode = t.blendMode;
    const n = s.bindGroup.getBindGroup(
      t.bindGroup,
      r,
      1
    ), o = s.pipeline.getPipeline(
      this._geometry,
      r,
      P,
      t.topology
    );
    t.bindGroup._touch(s.gc.now, s.tick), i.setPipeline(o), i.renderPassEncoder.setBindGroup(1, n), i.renderPassEncoder.drawIndexed(t.size, 1, t.start);
  }
};
Y.extension = {
  type: [
    E$1.WebGPUPipesAdaptor
  ],
  name: "batch"
};
let M = Y;
const $ = class $2 {
  constructor(e) {
    this._hash = /* @__PURE__ */ Object.create(null), this._renderer = e;
  }
  contextChange(e) {
    this._gpu = e;
  }
  getBindGroup(e, t, r) {
    return e._updateKey(), this._hash[e._key] || this._createBindGroup(e, t, r);
  }
  _createBindGroup(e, t, r) {
    const s = this._gpu.device, i = t.layout[r], n = [], o = this._renderer;
    for (const f in i) {
      const h = e.resources[f] ?? e.resources[i[f]];
      let l;
      if (h._resourceType === "uniformGroup") {
        const d = h;
        o.ubo.updateUniformGroup(d);
        const g = d.buffer;
        l = {
          buffer: o.buffer.getGPUBuffer(g),
          offset: 0,
          size: g.descriptor.size
        };
      } else if (h._resourceType === "buffer") {
        const d = h;
        l = {
          buffer: o.buffer.getGPUBuffer(d),
          offset: 0,
          size: d.descriptor.size
        };
      } else if (h._resourceType === "bufferResource") {
        const d = h;
        l = {
          buffer: o.buffer.getGPUBuffer(d.buffer),
          offset: d.offset,
          size: d.size
        };
      } else if (h._resourceType === "textureSampler") {
        const d = h;
        l = o.texture.getGpuSampler(d);
      } else if (h._resourceType === "textureSource") {
        const d = h;
        l = o.texture.getTextureView(d);
      }
      n.push({
        binding: i[f],
        resource: l
      });
    }
    const a = o.shader.getProgramData(t).bindGroups[r], c = s.createBindGroup({
      layout: a,
      entries: n
    });
    return this._hash[e._key] = c, c;
  }
  destroy() {
    this._hash = null, this._renderer = null;
  }
};
$.extension = {
  type: [
    E$1.WebGPUSystem
  ],
  name: "bindGroup"
};
let R = $;
class qe {
  constructor(e) {
    this.gpuBuffer = e;
  }
  destroy() {
    this.gpuBuffer.destroy(), this.gpuBuffer = null;
  }
}
const X = class X2 {
  constructor(e) {
    this._renderer = e, this._managedBuffers = new xe({
      renderer: e,
      type: "resource",
      onUnload: this.onBufferUnload.bind(this),
      name: "gpuBuffer"
    });
  }
  contextChange(e) {
    this._gpu = e;
  }
  getGPUBuffer(e) {
    var t;
    return e._gcLastUsed = this._renderer.gc.now, ((t = e._gpuData[this._renderer.uid]) == null ? void 0 : t.gpuBuffer) || this.createGPUBuffer(e);
  }
  updateBuffer(e) {
    const t = this.getGPUBuffer(e), r = e.data;
    return e._updateID && r && (e._updateID = 0, this._gpu.device.queue.writeBuffer(
      t,
      0,
      r.buffer,
      0,
      // round to the nearest 4 bytes
      (e._updateSize || r.byteLength) + 3 & -4
    )), t;
  }
  /** dispose all WebGL resources of all managed buffers */
  destroyAll() {
    this._managedBuffers.removeAll();
  }
  onBufferUnload(e) {
    e.off("update", this.updateBuffer, this), e.off("change", this.onBufferChange, this);
  }
  createGPUBuffer(e) {
    const t = this._gpu.device.createBuffer(e.descriptor);
    return e._updateID = 0, e._resourceId = ut$1("resource"), e.data && (ca(
      e.data.buffer,
      t.getMappedRange(),
      e.data.byteOffset,
      e.data.byteLength
    ), t.unmap()), e._gpuData[this._renderer.uid] = new qe(t), this._managedBuffers.add(e) && (e.on("update", this.updateBuffer, this), e.on("change", this.onBufferChange, this)), t;
  }
  onBufferChange(e) {
    this._managedBuffers.remove(e), e._updateID = 0, this.createGPUBuffer(e);
  }
  destroy() {
    this._managedBuffers.destroy(), this._renderer = null, this._gpu = null;
  }
};
X.extension = {
  type: [
    E$1.WebGPUSystem
  ],
  name: "buffer"
};
let E = X;
const J = class J2 {
  constructor(e) {
    this._colorMaskCache = 15, this._renderer = e;
  }
  setMask(e) {
    this._colorMaskCache !== e && (this._colorMaskCache = e, this._renderer.pipeline.setColorMask(e));
  }
  destroy() {
    this._renderer = null, this._colorMaskCache = null;
  }
};
J.extension = {
  type: [
    E$1.WebGPUSystem
  ],
  name: "colorMask"
};
let L = J;
const T = class T2 {
  /**
   * @param {WebGPURenderer} renderer - The renderer this System works for.
   */
  constructor(e) {
    this._renderer = e;
  }
  async init(e) {
    return this._initPromise ? this._initPromise : (this._initPromise = (e.gpu ? Promise.resolve(e.gpu) : this._createDeviceAndAdaptor(e)).then((t) => {
      this.gpu = t, this._renderer.runners.contextChange.emit(this.gpu);
    }), this._initPromise);
  }
  /**
   * Handle the context change event
   * @param gpu
   */
  contextChange(e) {
    this._renderer.gpu = e;
  }
  /**
   * Helper class to create a WebGL Context
   * @param {object} options - An options object that gets passed in to the canvas element containing the
   *    context attributes
   * @see https://developer.mozilla.org/en/docs/Web/API/HTMLCanvasElement/getContext
   * @returns {WebGLRenderingContext} the WebGL context
   */
  async _createDeviceAndAdaptor(e) {
    const t = await X$1.get().getNavigator().gpu.requestAdapter({
      powerPreference: e.powerPreference,
      forceFallbackAdapter: e.forceFallbackAdapter
    }), r = [
      "texture-compression-bc",
      "texture-compression-astc",
      "texture-compression-etc2"
    ].filter((i) => t.features.has(i)), s = await t.requestDevice({
      requiredFeatures: r
    });
    return { adapter: t, device: s };
  }
  destroy() {
    this.gpu = null, this._renderer = null;
  }
};
T.extension = {
  type: [
    E$1.WebGPUSystem
  ],
  name: "device"
}, T.defaultOptions = {
  /**
   * {@link WebGPUOptions.powerPreference}
   * @default default
   */
  powerPreference: void 0,
  /**
   * Force the use of the fallback adapter
   * @default false
   */
  forceFallbackAdapter: false
};
let A = T;
const Z = class Z2 {
  constructor(e) {
    this._boundBindGroup = /* @__PURE__ */ Object.create(null), this._boundVertexBuffer = /* @__PURE__ */ Object.create(null), this._renderer = e;
  }
  renderStart() {
    this.commandFinished = new Promise((e) => {
      this._resolveCommandFinished = e;
    }), this.commandEncoder = this._renderer.gpu.device.createCommandEncoder();
  }
  beginRenderPass(e) {
    this.endRenderPass(), this._clearCache(), this.renderPassEncoder = this.commandEncoder.beginRenderPass(e.descriptor);
  }
  endRenderPass() {
    this.renderPassEncoder && this.renderPassEncoder.end(), this.renderPassEncoder = null;
  }
  setViewport(e) {
    this.renderPassEncoder.setViewport(e.x, e.y, e.width, e.height, 0, 1);
  }
  setPipelineFromGeometryProgramAndState(e, t, r, s) {
    const i = this._renderer.pipeline.getPipeline(e, t, r, s);
    this.setPipeline(i);
  }
  setPipeline(e) {
    this._boundPipeline !== e && (this._boundPipeline = e, this.renderPassEncoder.setPipeline(e));
  }
  _setVertexBuffer(e, t) {
    this._boundVertexBuffer[e] !== t && (this._boundVertexBuffer[e] = t, this.renderPassEncoder.setVertexBuffer(e, this._renderer.buffer.updateBuffer(t)));
  }
  _setIndexBuffer(e) {
    if (this._boundIndexBuffer === e) return;
    this._boundIndexBuffer = e;
    const t = e.data.BYTES_PER_ELEMENT === 2 ? "uint16" : "uint32";
    this.renderPassEncoder.setIndexBuffer(this._renderer.buffer.updateBuffer(e), t);
  }
  resetBindGroup(e) {
    this._boundBindGroup[e] = null;
  }
  setBindGroup(e, t, r) {
    if (this._boundBindGroup[e] === t) return;
    this._boundBindGroup[e] = t, t._touch(this._renderer.gc.now, this._renderer.tick);
    const s = this._renderer.bindGroup.getBindGroup(t, r, e);
    this.renderPassEncoder.setBindGroup(e, s);
  }
  setGeometry(e, t) {
    const r = this._renderer.pipeline.getBufferNamesToBind(e, t);
    for (const s in r)
      this._setVertexBuffer(parseInt(s, 10), e.attributes[r[s]].buffer);
    e.indexBuffer && this._setIndexBuffer(e.indexBuffer);
  }
  _setShaderBindGroups(e, t) {
    for (const r in e.groups) {
      const s = e.groups[r];
      t || this._syncBindGroup(s), this.setBindGroup(r, s, e.gpuProgram);
    }
  }
  _syncBindGroup(e) {
    for (const t in e.resources) {
      const r = e.resources[t];
      r.isUniformGroup && this._renderer.ubo.updateUniformGroup(r);
    }
  }
  draw(e) {
    const { geometry: t, shader: r, state: s, topology: i, size: n, start: o, instanceCount: a, skipSync: c } = e;
    this.setPipelineFromGeometryProgramAndState(t, r.gpuProgram, s, i), this.setGeometry(t, r.gpuProgram), this._setShaderBindGroups(r, c), t.indexBuffer ? this.renderPassEncoder.drawIndexed(
      n || t.indexBuffer.data.length,
      a ?? t.instanceCount,
      o || 0
    ) : this.renderPassEncoder.draw(n || t.getSize(), a ?? t.instanceCount, o || 0);
  }
  finishRenderPass() {
    this.renderPassEncoder && (this.renderPassEncoder.end(), this.renderPassEncoder = null);
  }
  postrender() {
    this.finishRenderPass(), this._gpu.device.queue.submit([this.commandEncoder.finish()]), this._resolveCommandFinished(), this.commandEncoder = null;
  }
  // restores a render pass if finishRenderPass was called
  // not optimised as really used for debugging!
  // used when we want to stop drawing and log a texture..
  restoreRenderPass() {
    const e = this._renderer.renderTarget.adaptor.getDescriptor(
      this._renderer.renderTarget.renderTarget,
      false,
      [0, 0, 0, 1],
      this._renderer.renderTarget.mipLevel,
      this._renderer.renderTarget.layer
    );
    this.renderPassEncoder = this.commandEncoder.beginRenderPass(e);
    const t = this._boundPipeline, r = { ...this._boundVertexBuffer }, s = this._boundIndexBuffer, i = { ...this._boundBindGroup };
    this._clearCache();
    const n = this._renderer.renderTarget.viewport;
    this.renderPassEncoder.setViewport(n.x, n.y, n.width, n.height, 0, 1), this.setPipeline(t);
    for (const o in r)
      this._setVertexBuffer(o, r[o]);
    for (const o in i)
      this.setBindGroup(o, i[o], null);
    this._setIndexBuffer(s);
  }
  _clearCache() {
    for (let e = 0; e < 16; e++)
      this._boundBindGroup[e] = null, this._boundVertexBuffer[e] = null;
    this._boundIndexBuffer = null, this._boundPipeline = null;
  }
  destroy() {
    this._renderer = null, this._gpu = null, this._boundBindGroup = null, this._boundVertexBuffer = null, this._boundIndexBuffer = null, this._boundPipeline = null;
  }
  contextChange(e) {
    this._gpu = e;
  }
};
Z.extension = {
  type: [E$1.WebGPUSystem],
  name: "encoder",
  priority: 1
};
let k = Z;
const Q = class Q2 {
  constructor(e) {
    this._renderer = e;
  }
  contextChange() {
    this.maxTextures = this._renderer.device.gpu.device.limits.maxSampledTexturesPerShaderStage, this.maxBatchableTextures = this.maxTextures;
  }
  destroy() {
  }
};
Q.extension = {
  type: [
    E$1.WebGPUSystem
  ],
  name: "limits"
};
let D = Q;
const ee = class ee2 {
  constructor(e) {
    this._renderTargetStencilState = /* @__PURE__ */ Object.create(null), this._renderer = e, e.renderTarget.onRenderTargetChange.add(this);
  }
  onRenderTargetChange(e) {
    let t = this._renderTargetStencilState[e.uid];
    t || (t = this._renderTargetStencilState[e.uid] = {
      stencilMode: $d.DISABLED,
      stencilReference: 0
    }), this._activeRenderTarget = e, this.setStencilMode(t.stencilMode, t.stencilReference);
  }
  setStencilMode(e, t) {
    const r = this._renderTargetStencilState[this._activeRenderTarget.uid];
    r.stencilMode = e, r.stencilReference = t;
    const s = this._renderer;
    s.pipeline.setStencilMode(e), s.encoder.renderPassEncoder.setStencilReference(t);
  }
  destroy() {
    this._renderer.renderTarget.onRenderTargetChange.remove(this), this._renderer = null, this._activeRenderTarget = null, this._renderTargetStencilState = null;
  }
};
ee.extension = {
  type: [
    E$1.WebGPUSystem
  ],
  name: "stencil"
};
let z = ee;
const G = {
  i32: { align: 4, size: 4 },
  u32: { align: 4, size: 4 },
  f32: { align: 4, size: 4 },
  f16: { align: 2, size: 2 },
  "vec2<i32>": { align: 8, size: 8 },
  "vec2<u32>": { align: 8, size: 8 },
  "vec2<f32>": { align: 8, size: 8 },
  "vec2<f16>": { align: 4, size: 4 },
  "vec3<i32>": { align: 16, size: 12 },
  "vec3<u32>": { align: 16, size: 12 },
  "vec3<f32>": { align: 16, size: 12 },
  "vec3<f16>": { align: 8, size: 6 },
  "vec4<i32>": { align: 16, size: 16 },
  "vec4<u32>": { align: 16, size: 16 },
  "vec4<f32>": { align: 16, size: 16 },
  "vec4<f16>": { align: 8, size: 8 },
  "mat2x2<f32>": { align: 8, size: 16 },
  "mat2x2<f16>": { align: 4, size: 8 },
  "mat3x2<f32>": { align: 8, size: 24 },
  "mat3x2<f16>": { align: 4, size: 12 },
  "mat4x2<f32>": { align: 8, size: 32 },
  "mat4x2<f16>": { align: 4, size: 16 },
  "mat2x3<f32>": { align: 16, size: 32 },
  "mat2x3<f16>": { align: 8, size: 16 },
  "mat3x3<f32>": { align: 16, size: 48 },
  "mat3x3<f16>": { align: 8, size: 24 },
  "mat4x3<f32>": { align: 16, size: 64 },
  "mat4x3<f16>": { align: 8, size: 32 },
  "mat2x4<f32>": { align: 16, size: 32 },
  "mat2x4<f16>": { align: 8, size: 16 },
  "mat3x4<f32>": { align: 16, size: 48 },
  "mat3x4<f16>": { align: 8, size: 24 },
  "mat4x4<f32>": { align: 16, size: 64 },
  "mat4x4<f16>": { align: 8, size: 32 }
};
function Ye(u) {
  const e = u.map((r) => ({
    data: r,
    offset: 0,
    size: 0
  }));
  let t = 0;
  for (let r = 0; r < e.length; r++) {
    const s = e[r];
    let i = G[s.data.type].size;
    const n = G[s.data.type].align;
    if (!G[s.data.type])
      throw new Error(`[Pixi.js] WebGPU UniformBuffer: Unknown type ${s.data.type}`);
    s.data.size > 1 && (i = Math.max(i, n) * s.data.size), t = Math.ceil(t / n) * n, s.size = i, s.offset = t, t += i;
  }
  return t = Math.ceil(t / 16) * 16, { uboElements: e, size: t };
}
function $e(u, e) {
  const { size: t, align: r } = G[u.data.type], s = (r - t) / 4, i = u.data.type.indexOf("i32") >= 0 ? "dataInt32" : "data";
  return `
         v = uv.${u.data.name};
         ${e !== 0 ? `offset += ${e};` : ""}

         arrayOffset = offset;

         t = 0;

         for(var i=0; i < ${u.data.size * (t / 4)}; i++)
         {
             for(var j = 0; j < ${t / 4}; j++)
             {
                 ${i}[arrayOffset++] = v[t++];
             }
             ${s !== 0 ? `arrayOffset += ${s};` : ""}
         }
     `;
}
function Xe(u) {
  return Xt(
    u,
    "uboWgsl",
    $e,
    Zt
  );
}
const te = class te2 extends Jt {
  constructor() {
    super({
      createUboElements: Ye,
      generateUboSync: Xe
    });
  }
};
te.extension = {
  type: [E$1.WebGPUSystem],
  name: "ubo"
};
let F = te;
class Je {
  constructor({ minUniformOffsetAlignment: e }) {
    this._minUniformOffsetAlignment = 256, this.byteIndex = 0, this._minUniformOffsetAlignment = e, this.data = new Float32Array(65535);
  }
  clear() {
    this.byteIndex = 0;
  }
  addEmptyGroup(e) {
    if (e > this._minUniformOffsetAlignment / 4)
      throw new Error(`UniformBufferBatch: array is too large: ${e * 4}`);
    const t = this.byteIndex;
    let r = t + e * 4;
    if (r = Math.ceil(r / this._minUniformOffsetAlignment) * this._minUniformOffsetAlignment, r > this.data.length * 4)
      throw new Error("UniformBufferBatch: ubo batch got too big");
    return this.byteIndex = r, t;
  }
  addGroup(e) {
    const t = this.addEmptyGroup(e.length);
    for (let r = 0; r < e.length; r++)
      this.data[t / 4 + r] = e[r];
    return t;
  }
  destroy() {
    this.data = null;
  }
}
const b = 128, re = class re2 {
  constructor(e) {
    this._bindGroupHash = /* @__PURE__ */ Object.create(null), this._buffers = [], this._bindGroups = [], this._bufferResources = [], this._renderer = e, this._batchBuffer = new Je({ minUniformOffsetAlignment: b });
    const t = 256 / b;
    for (let r = 0; r < t; r++) {
      let s = at$1.UNIFORM | at$1.COPY_DST;
      r === 0 && (s |= at$1.COPY_SRC), this._buffers.push(new Qt({
        data: this._batchBuffer.data,
        usage: s
      }));
    }
  }
  renderEnd() {
    this._uploadBindGroups(), this._resetBindGroups();
  }
  _resetBindGroups() {
    this._bindGroupHash = /* @__PURE__ */ Object.create(null), this._batchBuffer.clear();
  }
  // just works for single bind groups for now
  getUniformBindGroup(e, t) {
    if (!t && this._bindGroupHash[e.uid])
      return this._bindGroupHash[e.uid];
    this._renderer.ubo.ensureUniformGroup(e);
    const r = e.buffer.data, s = this._batchBuffer.addEmptyGroup(r.length);
    return this._renderer.ubo.syncUniformGroup(e, this._batchBuffer.data, s / 4), this._bindGroupHash[e.uid] = this._getBindGroup(s / b), this._bindGroupHash[e.uid];
  }
  getUboResource(e) {
    this._renderer.ubo.updateUniformGroup(e);
    const t = e.buffer.data, r = this._batchBuffer.addGroup(t);
    return this._getBufferResource(r / b);
  }
  getArrayBindGroup(e) {
    const t = this._batchBuffer.addGroup(e);
    return this._getBindGroup(t / b);
  }
  getArrayBufferResource(e) {
    const r = this._batchBuffer.addGroup(e) / b;
    return this._getBufferResource(r);
  }
  _getBufferResource(e) {
    if (!this._bufferResources[e]) {
      const t = this._buffers[e % 2];
      this._bufferResources[e] = new Qt$1({
        buffer: t,
        offset: (e / 2 | 0) * 256,
        size: b
      });
    }
    return this._bufferResources[e];
  }
  _getBindGroup(e) {
    if (!this._bindGroups[e]) {
      const t = new ns({
        0: this._getBufferResource(e)
      });
      this._bindGroups[e] = t;
    }
    return this._bindGroups[e];
  }
  _uploadBindGroups() {
    const e = this._renderer.buffer, t = this._buffers[0];
    t.update(this._batchBuffer.byteIndex), e.updateBuffer(t);
    const r = this._renderer.gpu.device.createCommandEncoder();
    for (let s = 1; s < this._buffers.length; s++) {
      const i = this._buffers[s];
      r.copyBufferToBuffer(
        e.getGPUBuffer(t),
        b,
        e.getGPUBuffer(i),
        0,
        this._batchBuffer.byteIndex
      );
    }
    this._renderer.gpu.device.queue.submit([r.finish()]);
  }
  destroy() {
    var e;
    for (let t = 0; t < this._bindGroups.length; t++)
      (e = this._bindGroups[t]) == null || e.destroy();
    this._bindGroups = null, this._bindGroupHash = null;
    for (let t = 0; t < this._buffers.length; t++)
      this._buffers[t].destroy();
    this._buffers = null;
    for (let t = 0; t < this._bufferResources.length; t++)
      this._bufferResources[t].destroy();
    this._bufferResources = null, this._batchBuffer.destroy(), this._renderer = null;
  }
};
re.extension = {
  type: [
    E$1.WebGPUPipes
  ],
  name: "uniformBatch"
};
let O = re;
const Ze = {
  "point-list": 0,
  "line-list": 1,
  "line-strip": 2,
  "triangle-list": 3,
  "triangle-strip": 4
};
function Qe(u, e, t, r, s) {
  return u << 24 | e << 16 | t << 10 | r << 5 | s;
}
function et(u, e, t, r, s) {
  return t << 8 | u << 5 | r << 3 | s << 1 | e;
}
const se = class se2 {
  constructor(e) {
    this._moduleCache = /* @__PURE__ */ Object.create(null), this._bufferLayoutsCache = /* @__PURE__ */ Object.create(null), this._bindingNamesCache = /* @__PURE__ */ Object.create(null), this._pipeCache = /* @__PURE__ */ Object.create(null), this._pipeStateCaches = /* @__PURE__ */ Object.create(null), this._colorMask = 15, this._multisampleCount = 1, this._colorTargetCount = 1, this._renderer = e;
  }
  contextChange(e) {
    this._gpu = e, this.setStencilMode($d.DISABLED), this._updatePipeHash();
  }
  setMultisampleCount(e) {
    this._multisampleCount !== e && (this._multisampleCount = e, this._updatePipeHash());
  }
  setRenderTarget(e) {
    this._multisampleCount = e.msaaSamples, this._depthStencilAttachment = e.descriptor.depthStencilAttachment ? 1 : 0, this._colorTargetCount = e.colorTargetCount, this._updatePipeHash();
  }
  setColorMask(e) {
    this._colorMask !== e && (this._colorMask = e, this._updatePipeHash());
  }
  setStencilMode(e) {
    this._stencilMode !== e && (this._stencilMode = e, this._stencilState = k$1[e], this._updatePipeHash());
  }
  setPipeline(e, t, r, s) {
    const i = this.getPipeline(e, t, r);
    s.setPipeline(i);
  }
  getPipeline(e, t, r, s) {
    e._layoutKey || (er(e, t.attributeData), this._generateBufferKey(e)), s || (s = e.topology);
    const i = Qe(
      e._layoutKey,
      t._layoutKey,
      r.data,
      r._blendModeId,
      Ze[s]
    );
    return this._pipeCache[i] ? this._pipeCache[i] : (this._pipeCache[i] = this._createPipeline(e, t, r, s), this._pipeCache[i]);
  }
  _createPipeline(e, t, r, s) {
    const i = this._gpu.device, n = this._createVertexBufferLayouts(e, t), o = this._renderer.state.getColorTargets(r, this._colorTargetCount), a = this._stencilMode === $d.RENDERING_MASK_ADD ? 0 : this._colorMask;
    for (let l = 0; l < o.length; l++)
      o[l].writeMask = a;
    const c = this._renderer.shader.getProgramData(t).pipeline, f = {
      // TODO later check if its helpful to create..
      // layout,
      vertex: {
        module: this._getModule(t.vertex.source),
        entryPoint: t.vertex.entryPoint,
        // geometry..
        buffers: n
      },
      fragment: {
        module: this._getModule(t.fragment.source),
        entryPoint: t.fragment.entryPoint,
        targets: o
      },
      primitive: {
        topology: s,
        cullMode: r.cullMode
      },
      layout: c,
      multisample: {
        count: this._multisampleCount
      },
      // depthStencil,
      label: "PIXI Pipeline"
    };
    return this._depthStencilAttachment && (f.depthStencil = {
      ...this._stencilState,
      format: "depth24plus-stencil8",
      depthWriteEnabled: r.depthTest,
      depthCompare: r.depthTest ? "less" : "always"
    }), i.createRenderPipeline(f);
  }
  _getModule(e) {
    return this._moduleCache[e] || this._createModule(e);
  }
  _createModule(e) {
    const t = this._gpu.device;
    return this._moduleCache[e] = t.createShaderModule({
      code: e
    }), this._moduleCache[e];
  }
  _generateBufferKey(e) {
    const t = [];
    let r = 0;
    const s = Object.keys(e.attributes).sort();
    for (let n = 0; n < s.length; n++) {
      const o = e.attributes[s[n]];
      t[r++] = o.offset, t[r++] = o.format, t[r++] = o.stride, t[r++] = o.instance;
    }
    const i = t.join("|");
    return e._layoutKey = Jn(i, "geometry"), e._layoutKey;
  }
  _generateAttributeLocationsKey(e) {
    const t = [];
    let r = 0;
    const s = Object.keys(e.attributeData).sort();
    for (let n = 0; n < s.length; n++) {
      const o = e.attributeData[s[n]];
      t[r++] = o.location;
    }
    const i = t.join("|");
    return e._attributeLocationsKey = Jn(i, "programAttributes"), e._attributeLocationsKey;
  }
  /**
   * Returns a hash of buffer names mapped to bind locations.
   * This is used to bind the correct buffer to the correct location in the shader.
   * @param geometry - The geometry where to get the buffer names
   * @param program - The program where to get the buffer names
   * @returns An object of buffer names mapped to the bind location.
   */
  getBufferNamesToBind(e, t) {
    const r = e._layoutKey << 16 | t._attributeLocationsKey;
    if (this._bindingNamesCache[r]) return this._bindingNamesCache[r];
    const s = this._createVertexBufferLayouts(e, t), i = /* @__PURE__ */ Object.create(null), n = t.attributeData;
    for (let o = 0; o < s.length; o++) {
      const c = Object.values(s[o].attributes)[0].shaderLocation;
      for (const f in n)
        if (n[f].location === c) {
          i[o] = f;
          break;
        }
    }
    return this._bindingNamesCache[r] = i, i;
  }
  _createVertexBufferLayouts(e, t) {
    t._attributeLocationsKey || this._generateAttributeLocationsKey(t);
    const r = e._layoutKey << 16 | t._attributeLocationsKey;
    if (this._bufferLayoutsCache[r])
      return this._bufferLayoutsCache[r];
    const s = [];
    return e.buffers.forEach((i) => {
      const n = {
        arrayStride: 0,
        stepMode: "vertex",
        attributes: []
      }, o = n.attributes;
      for (const a in t.attributeData) {
        const c = e.attributes[a];
        (c.divisor ?? 1) !== 1 && J$1(`Attribute ${a} has an invalid divisor value of '${c.divisor}'. WebGPU only supports a divisor value of 1`), c.buffer === i && (n.arrayStride = c.stride, n.stepMode = c.instance ? "instance" : "vertex", o.push({
          shaderLocation: t.attributeData[a].location,
          offset: c.offset,
          format: c.format
        }));
      }
      o.length && s.push(n);
    }), this._bufferLayoutsCache[r] = s, s;
  }
  _updatePipeHash() {
    const e = et(
      this._stencilMode,
      this._multisampleCount,
      this._colorMask,
      this._depthStencilAttachment,
      this._colorTargetCount
    );
    this._pipeStateCaches[e] || (this._pipeStateCaches[e] = /* @__PURE__ */ Object.create(null)), this._pipeCache = this._pipeStateCaches[e];
  }
  destroy() {
    this._renderer = null, this._bufferLayoutsCache = null;
  }
};
se.extension = {
  type: [E$1.WebGPUSystem],
  name: "pipeline"
};
let I = se;
class tt {
  constructor() {
    this.contexts = [], this.msaaTextures = [], this.msaaSamples = 1;
  }
}
class rt {
  init(e, t) {
    this._renderer = e, this._renderTargetSystem = t;
  }
  copyToTexture(e, t, r, s, i) {
    const n = this._renderer, o = this._getGpuColorTexture(
      e
    ), a = n.texture.getGpuSource(
      t.source
    );
    return n.encoder.commandEncoder.copyTextureToTexture(
      {
        texture: o,
        origin: r
      },
      {
        texture: a,
        origin: i
      },
      s
    ), t;
  }
  startRenderPass(e, t = true, r, s, i = 0, n = 0) {
    var f, h;
    const a = this._renderTargetSystem.getGpuRenderTarget(e);
    if (n !== 0 && ((f = a.msaaTextures) != null && f.length))
      throw new Error("[RenderTargetSystem] Rendering to array layers is not supported with MSAA render targets.");
    if (i > 0 && ((h = a.msaaTextures) != null && h.length))
      throw new Error("[RenderTargetSystem] Rendering to mip levels is not supported with MSAA render targets.");
    const c = this.getDescriptor(e, t, r, i, n);
    a.descriptor = c, this._renderer.pipeline.setRenderTarget(a), this._renderer.encoder.beginRenderPass(a), this._renderer.encoder.setViewport(s);
  }
  finishRenderPass() {
    this._renderer.encoder.endRenderPass();
  }
  /**
   * returns the gpu texture for the first color texture in the render target
   * mainly used by the filter manager to get copy the texture for blending
   * @param renderTarget
   * @returns a gpu texture
   */
  _getGpuColorTexture(e) {
    const t = this._renderTargetSystem.getGpuRenderTarget(e);
    return t.contexts[0] ? t.contexts[0].getCurrentTexture() : this._renderer.texture.getGpuSource(
      e.colorTextures[0].source
    );
  }
  getDescriptor(e, t, r, s = 0, i = 0) {
    typeof t == "boolean" && (t = t ? pl.ALL : pl.NONE);
    const n = this._renderTargetSystem, o = n.getGpuRenderTarget(e), a = e.colorTextures.map(
      (h, l) => {
        const d = o.contexts[l];
        let g, m;
        if (d) {
          if (i !== 0)
            throw new Error("[RenderTargetSystem] Rendering to array layers is not supported for canvas targets.");
          g = d.getCurrentTexture().createView();
        } else
          g = this._renderer.texture.getGpuSource(h).createView({
            // Render attachments must be 2d views; for array/cube textures we select a single layer.
            dimension: "2d",
            baseMipLevel: s,
            mipLevelCount: 1,
            baseArrayLayer: i,
            arrayLayerCount: 1
          });
        o.msaaTextures[l] && (m = g, g = this._renderer.texture.getTextureView(
          o.msaaTextures[l]
        ));
        const y = t & pl.COLOR ? "clear" : "load";
        return r ?? (r = n.defaultClearColor), {
          view: g,
          resolveTarget: m,
          clearValue: r,
          storeOp: "store",
          loadOp: y
        };
      }
    );
    let c;
    if ((e.stencil || e.depth) && !e.depthStencilTexture && (e.ensureDepthStencilTexture(), e.depthStencilTexture.source.sampleCount = o.msaa ? 4 : 1), e.depthStencilTexture) {
      const h = t & pl.STENCIL ? "clear" : "load", l = t & pl.DEPTH ? "clear" : "load";
      c = {
        view: this._renderer.texture.getGpuSource(e.depthStencilTexture.source).createView({
          dimension: "2d",
          baseMipLevel: s,
          mipLevelCount: 1,
          baseArrayLayer: i,
          arrayLayerCount: 1
        }),
        stencilStoreOp: "store",
        stencilLoadOp: h,
        depthClearValue: 1,
        depthLoadOp: l,
        depthStoreOp: "store"
      };
    }
    return {
      colorAttachments: a,
      depthStencilAttachment: c
    };
  }
  clear(e, t = true, r, s, i = 0, n = 0) {
    if (!t) return;
    const { gpu: o, encoder: a } = this._renderer, c = o.device;
    if (a.commandEncoder === null) {
      const h = c.createCommandEncoder(), l = this.getDescriptor(e, t, r, i, n), d = h.beginRenderPass(l);
      d.setViewport(s.x, s.y, s.width, s.height, 0, 1), d.end();
      const g = h.finish();
      c.queue.submit([g]);
    } else
      this.startRenderPass(e, t, r, s, i, n);
  }
  initGpuRenderTarget(e) {
    e.isRoot = true;
    const t = new tt();
    return t.colorTargetCount = e.colorTextures.length, e.colorTextures.forEach((r, s) => {
      if (r instanceof qr) {
        const i = r.resource.getContext(
          "webgpu"
        ), n = r.transparent ? "premultiplied" : "opaque";
        try {
          i.configure({
            device: this._renderer.gpu.device,
            usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST | GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.COPY_SRC,
            format: "bgra8unorm",
            alphaMode: n
          });
        } catch (o) {
          console.error(o);
        }
        t.contexts[s] = i;
      }
      if (t.msaa = r.source.antialias, r.source.antialias) {
        const i = new Mt({
          width: 0,
          height: 0,
          sampleCount: 4,
          arrayLayerCount: r.source.arrayLayerCount
        });
        t.msaaTextures[s] = i;
      }
    }), t.msaa && (t.msaaSamples = 4, e.depthStencilTexture && (e.depthStencilTexture.source.sampleCount = 4)), t;
  }
  destroyGpuRenderTarget(e) {
    e.contexts.forEach((t) => {
      t.unconfigure();
    }), e.msaaTextures.forEach((t) => {
      t.destroy();
    }), e.msaaTextures.length = 0, e.contexts.length = 0;
  }
  ensureDepthStencilTexture(e) {
    const t = this._renderTargetSystem.getGpuRenderTarget(e);
    e.depthStencilTexture && t.msaa && (e.depthStencilTexture.source.sampleCount = 4);
  }
  resizeGpuRenderTarget(e) {
    const t = this._renderTargetSystem.getGpuRenderTarget(e);
    t.width = e.width, t.height = e.height, t.msaa && e.colorTextures.forEach((r, s) => {
      const i = t.msaaTextures[s];
      i == null || i.resize(
        r.source.width,
        r.source.height,
        r.source._resolution
      );
    });
  }
}
const ie = class ie2 extends tr {
  constructor(e) {
    super(e), this.adaptor = new rt(), this.adaptor.init(e, this);
  }
};
ie.extension = {
  type: [E$1.WebGPUSystem],
  name: "renderTarget"
};
let W = ie;
const ne = class ne2 {
  constructor() {
    this._gpuProgramData = /* @__PURE__ */ Object.create(null);
  }
  contextChange(e) {
    this._gpu = e;
  }
  getProgramData(e) {
    return this._gpuProgramData[e._layoutKey] || this._createGPUProgramData(e);
  }
  _createGPUProgramData(e) {
    const t = this._gpu.device, r = e.gpuLayout.map((i) => t.createBindGroupLayout({ entries: i })), s = { bindGroupLayouts: r };
    return this._gpuProgramData[e._layoutKey] = {
      bindGroups: r,
      pipeline: t.createPipelineLayout(s)
    }, this._gpuProgramData[e._layoutKey];
  }
  destroy() {
    this._gpu = null, this._gpuProgramData = null;
  }
};
ne.extension = {
  type: [
    E$1.WebGPUSystem
  ],
  name: "shader"
};
let H = ne;
const _ = {};
_.normal = {
  alpha: {
    srcFactor: "one",
    dstFactor: "one-minus-src-alpha",
    operation: "add"
  },
  color: {
    srcFactor: "one",
    dstFactor: "one-minus-src-alpha",
    operation: "add"
  }
};
_.add = {
  alpha: {
    srcFactor: "src-alpha",
    dstFactor: "one-minus-src-alpha",
    operation: "add"
  },
  color: {
    srcFactor: "one",
    dstFactor: "one",
    operation: "add"
  }
};
_.multiply = {
  alpha: {
    srcFactor: "one",
    dstFactor: "one-minus-src-alpha",
    operation: "add"
  },
  color: {
    srcFactor: "dst",
    dstFactor: "one-minus-src-alpha",
    operation: "add"
  }
};
_.screen = {
  alpha: {
    srcFactor: "one",
    dstFactor: "one-minus-src-alpha",
    operation: "add"
  },
  color: {
    srcFactor: "one",
    dstFactor: "one-minus-src",
    operation: "add"
  }
};
_.overlay = {
  alpha: {
    srcFactor: "one",
    dstFactor: "one-minus-src-alpha",
    operation: "add"
  },
  color: {
    srcFactor: "one",
    dstFactor: "one-minus-src",
    operation: "add"
  }
};
_.none = {
  alpha: {
    srcFactor: "one",
    dstFactor: "one-minus-src-alpha",
    operation: "add"
  },
  color: {
    srcFactor: "zero",
    dstFactor: "zero",
    operation: "add"
  }
};
_["normal-npm"] = {
  alpha: {
    srcFactor: "one",
    dstFactor: "one-minus-src-alpha",
    operation: "add"
  },
  color: {
    srcFactor: "src-alpha",
    dstFactor: "one-minus-src-alpha",
    operation: "add"
  }
};
_["add-npm"] = {
  alpha: {
    srcFactor: "one",
    dstFactor: "one",
    operation: "add"
  },
  color: {
    srcFactor: "src-alpha",
    dstFactor: "one",
    operation: "add"
  }
};
_["screen-npm"] = {
  alpha: {
    srcFactor: "one",
    dstFactor: "one-minus-src-alpha",
    operation: "add"
  },
  color: {
    srcFactor: "src-alpha",
    dstFactor: "one-minus-src",
    operation: "add"
  }
};
_.erase = {
  alpha: {
    srcFactor: "zero",
    dstFactor: "one-minus-src-alpha",
    operation: "add"
  },
  color: {
    srcFactor: "zero",
    dstFactor: "one-minus-src",
    operation: "add"
  }
};
_.min = {
  alpha: {
    srcFactor: "one",
    dstFactor: "one",
    operation: "min"
  },
  color: {
    srcFactor: "one",
    dstFactor: "one",
    operation: "min"
  }
};
_.max = {
  alpha: {
    srcFactor: "one",
    dstFactor: "one",
    operation: "max"
  },
  color: {
    srcFactor: "one",
    dstFactor: "one",
    operation: "max"
  }
};
const oe = class oe2 {
  constructor() {
    this.defaultState = new me(), this.defaultState.blend = true;
  }
  contextChange(e) {
    this.gpu = e;
  }
  /**
   * Gets the blend mode data for the current state
   * @param state - The state to get the blend mode from
   * @param count - The number of color targets to create
   */
  getColorTargets(e, t) {
    const r = _[e.blendMode] || _.normal, s = [], i = {
      format: "bgra8unorm",
      writeMask: 0,
      blend: r
    };
    for (let n = 0; n < t; n++)
      s[n] = i;
    return s;
  }
  destroy() {
    this.gpu = null;
  }
};
oe.extension = {
  type: [
    E$1.WebGPUSystem
  ],
  name: "state"
};
let V = oe;
const st = {
  type: "image",
  upload(u, e, t, r = 0) {
    const s = u.resource, i = (u.pixelWidth | 0) * (u.pixelHeight | 0), n = s.byteLength / i;
    t.device.queue.writeTexture(
      { texture: e, origin: { x: 0, y: 0, z: r } },
      s,
      {
        offset: 0,
        rowsPerImage: u.pixelHeight,
        bytesPerRow: u.pixelWidth * n
      },
      {
        width: u.pixelWidth,
        height: u.pixelHeight,
        depthOrArrayLayers: 1
      }
    );
  }
}, Pe = {
  "bc1-rgba-unorm": { blockBytes: 8, blockWidth: 4, blockHeight: 4 },
  "bc2-rgba-unorm": { blockBytes: 16, blockWidth: 4, blockHeight: 4 },
  "bc3-rgba-unorm": { blockBytes: 16, blockWidth: 4, blockHeight: 4 },
  "bc7-rgba-unorm": { blockBytes: 16, blockWidth: 4, blockHeight: 4 },
  "etc1-rgb-unorm": { blockBytes: 8, blockWidth: 4, blockHeight: 4 },
  "etc2-rgba8unorm": { blockBytes: 16, blockWidth: 4, blockHeight: 4 },
  "astc-4x4-unorm": { blockBytes: 16, blockWidth: 4, blockHeight: 4 }
}, it = { blockBytes: 4, blockWidth: 1, blockHeight: 1 }, nt = {
  type: "compressed",
  upload(u, e, t, r = 0) {
    let s = u.pixelWidth, i = u.pixelHeight;
    const n = Pe[u.format] || it;
    for (let o = 0; o < u.resource.length; o++) {
      const a = u.resource[o], c = Math.ceil(s / n.blockWidth) * n.blockBytes;
      t.device.queue.writeTexture(
        {
          texture: e,
          mipLevel: o,
          origin: { x: 0, y: 0, z: r }
        },
        a,
        {
          offset: 0,
          bytesPerRow: c
        },
        {
          width: Math.ceil(s / n.blockWidth) * n.blockWidth,
          height: Math.ceil(i / n.blockHeight) * n.blockHeight,
          depthOrArrayLayers: 1
        }
      ), s = Math.max(s >> 1, 1), i = Math.max(i >> 1, 1);
    }
  }
}, he = ["right", "left", "top", "bottom", "front", "back"];
function ot(u) {
  return {
    type: "cube",
    upload(e, t, r) {
      const s = e.faces;
      for (let i = 0; i < he.length; i++) {
        const n = he[i], o = s[n];
        (u[o.uploadMethodId] || u.image).upload(o, t, r, i);
      }
    }
  };
}
const Ge = {
  type: "image",
  upload(u, e, t, r = 0) {
    const s = u.resource;
    if (!s) return;
    if (globalThis.HTMLImageElement && s instanceof HTMLImageElement) {
      const a = X$1.get().createCanvas(s.width, s.height);
      a.getContext("2d").drawImage(s, 0, 0, s.width, s.height), u.resource = a, J$1("ImageSource: Image element passed, converting to canvas and replacing resource.");
    }
    const i = Math.min(e.width, u.resourceWidth || u.pixelWidth), n = Math.min(e.height, u.resourceHeight || u.pixelHeight), o = u.alphaMode === "premultiply-alpha-on-upload";
    t.device.queue.copyExternalImageToTexture(
      { source: s },
      { texture: e, origin: { x: 0, y: 0, z: r }, premultipliedAlpha: o },
      {
        width: i,
        height: n
      }
    );
  }
}, at = {
  type: "video",
  upload(u, e, t, r) {
    Ge.upload(u, e, t, r);
  }
};
class ut {
  constructor(e) {
    this.device = e, this.sampler = e.createSampler({ minFilter: "linear" }), this.pipelines = {};
  }
  _getMipmapPipeline(e) {
    let t = this.pipelines[e];
    return t || (this.mipmapShaderModule || (this.mipmapShaderModule = this.device.createShaderModule({
      code: (
        /* wgsl */
        `
                        var<private> pos : array<vec2<f32>, 3> = array<vec2<f32>, 3>(
                        vec2<f32>(-1.0, -1.0), vec2<f32>(-1.0, 3.0), vec2<f32>(3.0, -1.0));

                        struct VertexOutput {
                        @builtin(position) position : vec4<f32>,
                        @location(0) texCoord : vec2<f32>,
                        };

                        @vertex
                        fn vertexMain(@builtin(vertex_index) vertexIndex : u32) -> VertexOutput {
                        var output : VertexOutput;
                        output.texCoord = pos[vertexIndex] * vec2<f32>(0.5, -0.5) + vec2<f32>(0.5);
                        output.position = vec4<f32>(pos[vertexIndex], 0.0, 1.0);
                        return output;
                        }

                        @group(0) @binding(0) var imgSampler : sampler;
                        @group(0) @binding(1) var img : texture_2d<f32>;

                        @fragment
                        fn fragmentMain(@location(0) texCoord : vec2<f32>) -> @location(0) vec4<f32> {
                        return textureSample(img, imgSampler, texCoord);
                        }
                    `
      )
    })), t = this.device.createRenderPipeline({
      layout: "auto",
      vertex: {
        module: this.mipmapShaderModule,
        entryPoint: "vertexMain"
      },
      fragment: {
        module: this.mipmapShaderModule,
        entryPoint: "fragmentMain",
        targets: [{ format: e }]
      }
    }), this.pipelines[e] = t), t;
  }
  /**
   * Generates mipmaps for the given GPUTexture from the data in level 0.
   * @param {module:External.GPUTexture} texture - Texture to generate mipmaps for.
   * @returns {module:External.GPUTexture} - The originally passed texture
   */
  generateMipmap(e) {
    const t = this._getMipmapPipeline(e.format);
    if (e.dimension === "3d" || e.dimension === "1d")
      throw new Error("Generating mipmaps for non-2d textures is currently unsupported!");
    let r = e;
    const s = e.depthOrArrayLayers || 1, i = e.usage & GPUTextureUsage.RENDER_ATTACHMENT;
    if (!i) {
      const a = {
        size: {
          width: Math.ceil(e.width / 2),
          height: Math.ceil(e.height / 2),
          depthOrArrayLayers: s
        },
        format: e.format,
        usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_SRC | GPUTextureUsage.RENDER_ATTACHMENT,
        mipLevelCount: e.mipLevelCount - 1
      };
      r = this.device.createTexture(a);
    }
    const n = this.device.createCommandEncoder({}), o = t.getBindGroupLayout(0);
    for (let a = 0; a < s; ++a) {
      let c = e.createView({
        baseMipLevel: 0,
        mipLevelCount: 1,
        dimension: "2d",
        baseArrayLayer: a,
        arrayLayerCount: 1
      }), f = i ? 1 : 0;
      for (let h = 1; h < e.mipLevelCount; ++h) {
        const l = r.createView({
          baseMipLevel: f++,
          mipLevelCount: 1,
          dimension: "2d",
          baseArrayLayer: a,
          arrayLayerCount: 1
        }), d = n.beginRenderPass({
          colorAttachments: [{
            view: l,
            storeOp: "store",
            loadOp: "clear",
            clearValue: { r: 0, g: 0, b: 0, a: 0 }
          }]
        }), g = this.device.createBindGroup({
          layout: o,
          entries: [{
            binding: 0,
            resource: this.sampler
          }, {
            binding: 1,
            resource: c
          }]
        });
        d.setPipeline(t), d.setBindGroup(0, g), d.draw(3, 1, 0, 0), d.end(), c = l;
      }
    }
    if (!i) {
      const a = {
        width: Math.ceil(e.width / 2),
        height: Math.ceil(e.height / 2),
        depthOrArrayLayers: s
      };
      for (let c = 1; c < e.mipLevelCount; ++c)
        n.copyTextureToTexture({
          texture: r,
          mipLevel: c - 1
        }, {
          texture: e,
          mipLevel: c
        }, a), a.width = Math.ceil(a.width / 2), a.height = Math.ceil(a.height / 2);
    }
    return this.device.queue.submit([n.finish()]), i || r.destroy(), e;
  }
}
class ct {
  constructor(e) {
    this.textureView = null, this.gpuTexture = e;
  }
  /** Destroys this GPU data instance. */
  destroy() {
    this.gpuTexture.destroy(), this.textureView = null, this.gpuTexture = null;
  }
}
const ae = class ae2 {
  constructor(e) {
    this._gpuSamplers = /* @__PURE__ */ Object.create(null), this._bindGroupHash = /* @__PURE__ */ Object.create(null), this._renderer = e, e.gc.addCollection(this, "_bindGroupHash", "hash"), this._managedTextures = new xe({
      renderer: e,
      type: "resource",
      onUnload: this.onSourceUnload.bind(this),
      name: "gpuTextureSource"
    });
    const t = {
      image: Ge,
      buffer: st,
      video: at,
      compressed: nt
    };
    this._uploads = {
      ...t,
      cube: ot(t)
    };
  }
  /**
   * @deprecated since 8.15.0
   */
  get managedTextures() {
    return Object.values(this._managedTextures.items);
  }
  contextChange(e) {
    this._gpu = e;
  }
  /**
   * Initializes a texture source, if it has already been initialized nothing will happen.
   * @param source - The texture source to initialize.
   * @returns The initialized texture source.
   */
  initSource(e) {
    var t;
    return ((t = e._gpuData[this._renderer.uid]) == null ? void 0 : t.gpuTexture) || this._initSource(e);
  }
  _initSource(e) {
    if (e.autoGenerateMipmaps) {
      const c = Math.max(e.pixelWidth, e.pixelHeight);
      e.mipLevelCount = Math.floor(Math.log2(c)) + 1;
    }
    let t = GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST;
    e.uploadMethodId !== "compressed" && (t |= GPUTextureUsage.RENDER_ATTACHMENT, t |= GPUTextureUsage.COPY_SRC);
    const r = Pe[e.format] || { blockWidth: 1, blockHeight: 1 }, s = Math.ceil(e.pixelWidth / r.blockWidth) * r.blockWidth, i = Math.ceil(e.pixelHeight / r.blockHeight) * r.blockHeight, n = {
      label: e.label,
      size: { width: s, height: i, depthOrArrayLayers: e.arrayLayerCount },
      format: e.format,
      sampleCount: e.sampleCount,
      mipLevelCount: e.mipLevelCount,
      dimension: e.dimension,
      usage: t
    }, o = this._gpu.device.createTexture(n);
    return e._gpuData[this._renderer.uid] = new ct(o), this._managedTextures.add(e) && (e.on("update", this.onSourceUpdate, this), e.on("resize", this.onSourceResize, this), e.on("updateMipmaps", this.onUpdateMipmaps, this)), this.onSourceUpdate(e), o;
  }
  onSourceUpdate(e) {
    const t = this.getGpuSource(e);
    t && (this._uploads[e.uploadMethodId] && this._uploads[e.uploadMethodId].upload(e, t, this._gpu), e.autoGenerateMipmaps && e.mipLevelCount > 1 && this.onUpdateMipmaps(e));
  }
  onUpdateMipmaps(e) {
    this._mipmapGenerator || (this._mipmapGenerator = new ut(this._gpu.device));
    const t = this.getGpuSource(e);
    this._mipmapGenerator.generateMipmap(t);
  }
  onSourceUnload(e) {
    e.off("update", this.onSourceUpdate, this), e.off("resize", this.onSourceResize, this), e.off("updateMipmaps", this.onUpdateMipmaps, this);
  }
  onSourceResize(e) {
    e._gcLastUsed = this._renderer.gc.now;
    const t = e._gpuData[this._renderer.uid], r = t == null ? void 0 : t.gpuTexture;
    r ? (r.width !== e.pixelWidth || r.height !== e.pixelHeight) && (t.destroy(), this._bindGroupHash[e.uid] = null, e._gpuData[this._renderer.uid] = null, this.initSource(e)) : this.initSource(e);
  }
  _initSampler(e) {
    return this._gpuSamplers[e._resourceId] = this._gpu.device.createSampler(e), this._gpuSamplers[e._resourceId];
  }
  getGpuSampler(e) {
    return this._gpuSamplers[e._resourceId] || this._initSampler(e);
  }
  getGpuSource(e) {
    var t;
    return e._gcLastUsed = this._renderer.gc.now, ((t = e._gpuData[this._renderer.uid]) == null ? void 0 : t.gpuTexture) || this.initSource(e);
  }
  /**
   * this returns s bind group for a specific texture, the bind group contains
   * - the texture source
   * - the texture style
   * - the texture matrix
   * This is cached so the bind group should only be created once per texture
   * @param texture - the texture you want the bindgroup for
   * @returns the bind group for the texture
   */
  getTextureBindGroup(e) {
    return this._bindGroupHash[e.uid] || this._createTextureBindGroup(e);
  }
  _createTextureBindGroup(e) {
    const t = e.source;
    return this._bindGroupHash[e.uid] = new ns({
      0: t,
      1: t.style,
      2: new _e({
        uTextureMatrix: { type: "mat3x3<f32>", value: e.textureMatrix.mapCoord }
      })
    }), this._bindGroupHash[e.uid];
  }
  getTextureView(e) {
    const t = e.source;
    t._gcLastUsed = this._renderer.gc.now;
    let r = t._gpuData[this._renderer.uid];
    return r || (this.initSource(t), r = t._gpuData[this._renderer.uid]), r.textureView || (r.textureView = r.gpuTexture.createView({ dimension: t.viewDimension })), r.textureView;
  }
  generateCanvas(e) {
    const t = this._renderer, r = t.gpu.device.createCommandEncoder(), s = X$1.get().createCanvas();
    s.width = e.source.pixelWidth, s.height = e.source.pixelHeight;
    const i = s.getContext("webgpu");
    return i.configure({
      device: t.gpu.device,
      usage: GPUTextureUsage.COPY_DST | GPUTextureUsage.COPY_SRC,
      format: X$1.get().getNavigator().gpu.getPreferredCanvasFormat(),
      alphaMode: "premultiplied"
    }), r.copyTextureToTexture({
      texture: t.texture.getGpuSource(e.source),
      origin: {
        x: 0,
        y: 0
      }
    }, {
      texture: i.getCurrentTexture()
    }, {
      width: s.width,
      height: s.height
    }), t.gpu.device.queue.submit([r.finish()]), s;
  }
  getPixels(e) {
    const t = this.generateCanvas(e), r = Mn.getOptimalCanvasAndContext(t.width, t.height), s = r.context;
    s.drawImage(t, 0, 0);
    const { width: i, height: n } = t, o = s.getImageData(0, 0, i, n), a = new Uint8ClampedArray(o.data.buffer);
    return Mn.returnCanvasAndContext(r), { pixels: a, width: i, height: n };
  }
  destroy() {
    this._managedTextures.destroy();
    for (const e of Object.keys(this._bindGroupHash)) {
      const t = Number(e), r = this._bindGroupHash[t];
      r == null || r.destroy();
    }
    this._renderer = null, this._gpu = null, this._mipmapGenerator = null, this._gpuSamplers = null, this._bindGroupHash = null;
  }
};
ae.extension = {
  type: [
    E$1.WebGPUSystem
  ],
  name: "texture"
};
let N = ae;
const dt = [
  ...Kt,
  F,
  k,
  A,
  D,
  E,
  N,
  W,
  H,
  V,
  I,
  L,
  z,
  R
], ht = [...Yt, O], lt = [M, w, U], Be = [], Te = [], Ce = [];
G$1.handleByNamedList(E$1.WebGPUSystem, Be);
G$1.handleByNamedList(E$1.WebGPUPipes, Te);
G$1.handleByNamedList(E$1.WebGPUPipesAdaptor, Ce);
G$1.add(...dt, ...ht, ...lt);
class _t extends Ei {
  constructor() {
    const e = {
      name: "webgpu",
      type: Li.WEBGPU,
      systems: Be,
      renderPipes: Te,
      renderPipeAdaptors: Ce
    };
    super(e);
  }
}
export {
  _t as WebGPURenderer
};
