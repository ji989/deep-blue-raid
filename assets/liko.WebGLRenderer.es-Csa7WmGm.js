import { d as Ei, L as Li, E, Z as Zi, G as G$1, X as X$1, J, m as me$1, h as hs, r as ds, B as B$1, C as Mt$1, N as Nd, x as xe$1, k as at$1, F as Bi, $ as $d, H as Sl, T as Tg, P as Pl, z as z$1, _ as _e$1, I as kf, K as Lf, O as Of, U as it$1, y as qr, w as pl } from "./index-DmrzaVOt.js";
import { K as Kt$1, Y as Yt$1, J as Jt, t as tr$1, e as er, k as k$1, q as qt$1, X as Xt$1, H as Ht$1, Q as Qt$1, L as L$1 } from "./liko.RenderTargetSystem.es-BSsVw2Jf.js";
import "./liko.Filter.es-D9H45Cee.js";
const se = class se2 {
  contextChange(e) {
    const t = new _e$1({
      uColor: { value: new Float32Array([1, 1, 1, 1]), type: "vec4<f32>" },
      uTransformMatrix: { value: new z$1(), type: "mat3x3<f32>" },
      uRound: { value: 0, type: "f32" }
    }), n = e.limits.maxBatchableTextures, s = Sl({
      name: "graphics",
      bits: [
        kf,
        Lf(n),
        Tg,
        Pl
      ]
    });
    this.shader = new ds({
      glProgram: s,
      resources: {
        localUniforms: t,
        batchSamplers: Of(n)
      }
    });
  }
  execute(e, t) {
    const n = t.context, s = n.customShader || this.shader, i = e.renderer, a = i.graphicsContext, {
      batcher: o,
      instructions: u
    } = a.getContextRenderData(n);
    s.groups[0] = i.globalUniforms.bindGroup, i.state.set(e.state), i.shader.bind(s), i.geometry.bind(o.geometry, s.glProgram);
    const c = u.instructions;
    for (let _ = 0; _ < u.instructionSize; _++) {
      const h = c[_];
      if (h.size) {
        for (let f = 0; f < h.textures.count; f++)
          i.texture.bind(h.textures.textures[f], f);
        i.geometry.draw(h.topology, h.size, h.start);
      }
    }
  }
  destroy() {
    this.shader.destroy(true), this.shader = null;
  }
};
se.extension = {
  type: [
    E.WebGLPipesAdaptor
  ],
  name: "graphics"
};
let P = se;
const ie = class ie2 {
  init() {
    const e = Sl({
      name: "mesh",
      bits: [
        Tg,
        qt$1,
        Pl
      ]
    });
    this._shader = new ds({
      glProgram: e,
      resources: {
        uTexture: B$1.EMPTY.source,
        textureUniforms: {
          uTextureMatrix: { type: "mat3x3<f32>", value: new z$1() }
        }
      }
    });
  }
  execute(e, t) {
    const n = e.renderer;
    let s = t._shader;
    if (s) {
      if (!s.glProgram) {
        J("Mesh shader has no glProgram", t.shader);
        return;
      }
    } else {
      s = this._shader;
      const i = t.texture, a = i.source;
      s.resources.uTexture = a, s.resources.uSampler = a.style, s.resources.textureUniforms.uniforms.uTextureMatrix = i.textureMatrix.mapCoord;
    }
    s.groups[100] = n.globalUniforms.bindGroup, s.groups[101] = e.localUniformsBindGroup, n.encoder.draw({
      geometry: t._geometry,
      shader: s,
      state: t.state
    });
  }
  destroy() {
    this._shader.destroy(true), this._shader = null;
  }
};
ie.extension = {
  type: [
    E.WebGLPipesAdaptor
  ],
  name: "mesh"
};
let G = ie;
const ae = class ae2 {
  constructor() {
    this._tempState = me$1.for2d(), this._didUploadHash = {};
  }
  init(e) {
    e.renderer.runners.contextChange.add(this);
  }
  contextChange() {
    this._didUploadHash = {};
  }
  start(e, t, n) {
    const s = e.renderer, i = this._didUploadHash[n.uid];
    s.shader.bind(n, i), i || (this._didUploadHash[n.uid] = true), s.shader.updateUniformGroup(s.globalUniforms.uniformGroup), s.geometry.bind(t, n.glProgram);
  }
  execute(e, t) {
    const n = e.renderer;
    this._tempState.blendMode = t.blendMode, n.state.set(this._tempState);
    const s = t.textures.textures;
    for (let i = 0; i < t.textures.count; i++)
      n.texture.bind(s[i], i);
    n.geometry.draw(t.topology, t.size, t.start);
  }
};
ae.extension = {
  type: [
    E.WebGLPipesAdaptor
  ],
  name: "batch"
};
let M = ae;
var N = /* @__PURE__ */ ((r) => (r[r.ELEMENT_ARRAY_BUFFER = 34963] = "ELEMENT_ARRAY_BUFFER", r[r.ARRAY_BUFFER = 34962] = "ARRAY_BUFFER", r[r.UNIFORM_BUFFER = 35345] = "UNIFORM_BUFFER", r))(N || {});
class st {
  constructor(e, t) {
    this._lastBindBaseLocation = -1, this._lastBindCallId = -1, this.buffer = e || null, this.updateID = -1, this.byteLength = -1, this.type = t;
  }
  destroy() {
    this.buffer = null, this.updateID = -1, this.byteLength = -1, this.type = -1, this._lastBindBaseLocation = -1, this._lastBindCallId = -1;
  }
}
const oe = class oe2 {
  /**
   * @param {Renderer} renderer - The renderer this System works for.
   */
  constructor(e) {
    this._boundBufferBases = /* @__PURE__ */ Object.create(null), this._minBaseLocation = 0, this._nextBindBaseIndex = this._minBaseLocation, this._bindCallId = 0, this._renderer = e, this._managedBuffers = new xe$1({
      renderer: e,
      type: "resource",
      onUnload: this.onBufferUnload.bind(this),
      name: "glBuffer"
    });
  }
  /** @ignore */
  destroy() {
    this._managedBuffers.destroy(), this._renderer = null, this._gl = null, this._boundBufferBases = {};
  }
  /** Sets up the renderer context and necessary buffers. */
  contextChange() {
    this._gl = this._renderer.gl, this.destroyAll(true), this._maxBindings = this._renderer.limits.maxUniformBindings;
  }
  getGlBuffer(e) {
    return e._gcLastUsed = this._renderer.gc.now, e._gpuData[this._renderer.uid] || this.createGLBuffer(e);
  }
  /**
   * This binds specified buffer. On first run, it will create the webGL buffers for the context too
   * @param buffer - the buffer to bind to the renderer
   */
  bind(e) {
    const { _gl: t } = this, n = this.getGlBuffer(e);
    t.bindBuffer(n.type, n.buffer);
  }
  /**
   * Binds an uniform buffer to at the given index.
   *
   * A cache is used so a buffer will not be bound again if already bound.
   * @param glBuffer - the buffer to bind
   * @param index - the base index to bind it to.
   */
  bindBufferBase(e, t) {
    const { _gl: n } = this;
    this._boundBufferBases[t] !== e && (this._boundBufferBases[t] = e, e._lastBindBaseLocation = t, n.bindBufferBase(n.UNIFORM_BUFFER, t, e.buffer));
  }
  nextBindBase(e) {
    this._bindCallId++, this._minBaseLocation = 0, e && (this._boundBufferBases[0] = null, this._minBaseLocation = 1, this._nextBindBaseIndex < 1 && (this._nextBindBaseIndex = 1));
  }
  freeLocationForBufferBase(e) {
    let t = this.getLastBindBaseLocation(e);
    if (t >= this._minBaseLocation)
      return e._lastBindCallId = this._bindCallId, t;
    let n = 0, s = this._nextBindBaseIndex;
    for (; n < 2; ) {
      s >= this._maxBindings && (s = this._minBaseLocation, n++);
      const i = this._boundBufferBases[s];
      if (i && i._lastBindCallId === this._bindCallId) {
        s++;
        continue;
      }
      break;
    }
    return t = s, this._nextBindBaseIndex = s + 1, n >= 2 ? -1 : (e._lastBindCallId = this._bindCallId, this._boundBufferBases[t] = null, t);
  }
  getLastBindBaseLocation(e) {
    const t = e._lastBindBaseLocation;
    return this._boundBufferBases[t] === e ? t : -1;
  }
  /**
   * Binds a buffer whilst also binding its range.
   * This will make the buffer start from the offset supplied rather than 0 when it is read.
   * @param glBuffer - the buffer to bind
   * @param index - the base index to bind at, defaults to 0
   * @param offset - the offset to bind at (this is blocks of 256). 0 = 0, 1 = 256, 2 = 512 etc
   * @param size - the size to bind at (this is blocks of 256).
   */
  bindBufferRange(e, t, n, s) {
    const { _gl: i } = this;
    n || (n = 0), t || (t = 0), this._boundBufferBases[t] = null, i.bindBufferRange(i.UNIFORM_BUFFER, t || 0, e.buffer, n * 256, s || 256);
  }
  /**
   * Will ensure the data in the buffer is uploaded to the GPU.
   * @param {Buffer} buffer - the buffer to update
   */
  updateBuffer(e) {
    const { _gl: t } = this, n = this.getGlBuffer(e);
    if (e._updateID === n.updateID)
      return n;
    n.updateID = e._updateID, t.bindBuffer(n.type, n.buffer);
    const s = e.data, i = e.descriptor.usage & at$1.STATIC ? t.STATIC_DRAW : t.DYNAMIC_DRAW;
    return s ? n.byteLength >= s.byteLength ? t.bufferSubData(n.type, 0, s, 0, e._updateSize / s.BYTES_PER_ELEMENT) : (n.byteLength = s.byteLength, t.bufferData(n.type, s, i)) : (n.byteLength = e.descriptor.size, t.bufferData(n.type, n.byteLength, i)), n;
  }
  /**
   * dispose all WebGL resources of all managed buffers
   * @param contextLost
   */
  destroyAll(e = false) {
    this._managedBuffers.removeAll(e);
  }
  onBufferUnload(e, t = false) {
    const n = e._gpuData[this._renderer.uid];
    n && (t || this._gl.deleteBuffer(n.buffer));
  }
  /**
   * creates and attaches a GLBuffer object tied to the current context.
   * @param buffer
   * @protected
   */
  createGLBuffer(e) {
    const { _gl: t } = this;
    let n = N.ARRAY_BUFFER;
    e.descriptor.usage & at$1.INDEX ? n = N.ELEMENT_ARRAY_BUFFER : e.descriptor.usage & at$1.UNIFORM && (n = N.UNIFORM_BUFFER);
    const s = new st(t.createBuffer(), n);
    return e._gpuData[this._renderer.uid] = s, this._managedBuffers.add(e), s;
  }
  resetState() {
    this._boundBufferBases = /* @__PURE__ */ Object.create(null);
  }
};
oe.extension = {
  type: [
    E.WebGLSystem
  ],
  name: "buffer"
};
let L = oe;
const T = class T2 {
  /** @param renderer - The renderer this System works for. */
  constructor(e) {
    this.supports = {
      /** Support for 32-bit indices buffer. */
      uint32Indices: true,
      /** Support for UniformBufferObjects */
      uniformBufferObject: true,
      /** Support for VertexArrayObjects */
      vertexArrayObject: true,
      /** Support for SRGB texture format */
      srgbTextures: true,
      /** Support for wrapping modes if a texture is non-power of two */
      nonPowOf2wrapping: true,
      /** Support for MSAA (antialiasing of dynamic textures) */
      msaa: true,
      /** Support for mipmaps if a texture is non-power of two */
      nonPowOf2mipmaps: true
    }, this._renderer = e, this.extensions = /* @__PURE__ */ Object.create(null), this.handleContextLost = this.handleContextLost.bind(this), this.handleContextRestored = this.handleContextRestored.bind(this);
  }
  /**
   * `true` if the context is lost
   * @readonly
   */
  get isLost() {
    return !this.gl || this.gl.isContextLost();
  }
  /**
   * Handles the context change event.
   * @param {WebGLRenderingContext} gl - New WebGL context.
   */
  contextChange(e) {
    this.gl = e, this._renderer.gl = e;
  }
  init(e) {
    e = { ...T2.defaultOptions, ...e };
    let t = this.multiView = e.multiView;
    if (e.context && t && (J("Renderer created with both a context and multiview enabled. Disabling multiView as both cannot work together."), t = false), t ? this.canvas = X$1.get().createCanvas(this._renderer.canvas.width, this._renderer.canvas.height) : this.canvas = this._renderer.view.canvas, e.context)
      this.initFromContext(e.context);
    else {
      const n = this._renderer.background.alpha < 1, s = e.premultipliedAlpha ?? true, i = e.antialias && !this._renderer.backBuffer.useBackBuffer;
      this.createContext(e.preferWebGLVersion, {
        alpha: n,
        premultipliedAlpha: s,
        antialias: i,
        stencil: true,
        preserveDrawingBuffer: e.preserveDrawingBuffer,
        powerPreference: e.powerPreference ?? "default"
      });
    }
  }
  ensureCanvasSize(e) {
    if (!this.multiView) {
      e !== this.canvas && J("multiView is disabled, but targetCanvas is not the main canvas");
      return;
    }
    const { canvas: t } = this;
    (t.width < e.width || t.height < e.height) && (t.width = Math.max(e.width, e.width), t.height = Math.max(e.height, e.height));
  }
  /**
   * Initializes the context.
   * @protected
   * @param {WebGLRenderingContext} gl - WebGL context
   */
  initFromContext(e) {
    this.gl = e, this.webGLVersion = e instanceof X$1.get().getWebGLRenderingContext() ? 1 : 2, this.getExtensions(), this.validateContext(e), this._renderer.runners.contextChange.emit(e);
    const t = this._renderer.view.canvas;
    t.addEventListener("webglcontextlost", this.handleContextLost, false), t.addEventListener("webglcontextrestored", this.handleContextRestored, false);
  }
  /**
   * Initialize from context options
   * @protected
   * @see https://developer.mozilla.org/en-US/docs/Web/API/HTMLCanvasElement/getContext
   * @param preferWebGLVersion
   * @param {object} options - context attributes
   */
  createContext(e, t) {
    let n;
    const s = this.canvas;
    if (e === 2 && (n = s.getContext("webgl2", t)), !n && (n = s.getContext("webgl", t), !n))
      throw new Error("This browser does not support WebGL. Try using the canvas renderer");
    this.gl = n, this.initFromContext(this.gl);
  }
  /** Auto-populate the {@link GlContextSystem.extensions extensions}. */
  getExtensions() {
    const { gl: e } = this, t = {
      anisotropicFiltering: e.getExtension("EXT_texture_filter_anisotropic"),
      floatTextureLinear: e.getExtension("OES_texture_float_linear"),
      s3tc: e.getExtension("WEBGL_compressed_texture_s3tc"),
      s3tc_sRGB: e.getExtension("WEBGL_compressed_texture_s3tc_srgb"),
      // eslint-disable-line camelcase
      etc: e.getExtension("WEBGL_compressed_texture_etc"),
      etc1: e.getExtension("WEBGL_compressed_texture_etc1"),
      pvrtc: e.getExtension("WEBGL_compressed_texture_pvrtc") || e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc"),
      atc: e.getExtension("WEBGL_compressed_texture_atc"),
      astc: e.getExtension("WEBGL_compressed_texture_astc"),
      bptc: e.getExtension("EXT_texture_compression_bptc"),
      rgtc: e.getExtension("EXT_texture_compression_rgtc"),
      loseContext: e.getExtension("WEBGL_lose_context")
    };
    if (this.webGLVersion === 1)
      this.extensions = {
        ...t,
        drawBuffers: e.getExtension("WEBGL_draw_buffers"),
        depthTexture: e.getExtension("WEBGL_depth_texture"),
        vertexArrayObject: e.getExtension("OES_vertex_array_object") || e.getExtension("MOZ_OES_vertex_array_object") || e.getExtension("WEBKIT_OES_vertex_array_object"),
        uint32ElementIndex: e.getExtension("OES_element_index_uint"),
        // Floats and half-floats
        floatTexture: e.getExtension("OES_texture_float"),
        floatTextureLinear: e.getExtension("OES_texture_float_linear"),
        textureHalfFloat: e.getExtension("OES_texture_half_float"),
        textureHalfFloatLinear: e.getExtension("OES_texture_half_float_linear"),
        vertexAttribDivisorANGLE: e.getExtension("ANGLE_instanced_arrays"),
        srgb: e.getExtension("EXT_sRGB")
      };
    else {
      this.extensions = {
        ...t,
        colorBufferFloat: e.getExtension("EXT_color_buffer_float")
      };
      const n = e.getExtension("WEBGL_provoking_vertex");
      n && n.provokingVertexWEBGL(n.FIRST_VERTEX_CONVENTION_WEBGL);
    }
  }
  /**
   * Handles a lost webgl context
   * @param {WebGLContextEvent} event - The context lost event.
   */
  handleContextLost(e) {
    e.preventDefault(), this._contextLossForced && (this._contextLossForced = false, setTimeout(() => {
      var t;
      this.gl.isContextLost() && ((t = this.extensions.loseContext) == null || t.restoreContext());
    }, 0));
  }
  /** Handles a restored webgl context. */
  handleContextRestored() {
    this.getExtensions(), this._renderer.runners.contextChange.emit(this.gl);
  }
  destroy() {
    var t;
    const e = this._renderer.view.canvas;
    this._renderer = null, e.removeEventListener("webglcontextlost", this.handleContextLost), e.removeEventListener("webglcontextrestored", this.handleContextRestored), this.gl.useProgram(null), (t = this.extensions.loseContext) == null || t.loseContext();
  }
  /**
   * this function can be called to force a webGL context loss
   * this will release all resources on the GPU.
   * Useful if you need to put Pixi to sleep, and save some GPU memory
   *
   * As soon as render is called - all resources will be created again.
   */
  forceContextLoss() {
    var e;
    (e = this.extensions.loseContext) == null || e.loseContext(), this._contextLossForced = true;
  }
  /**
   * Validate context.
   * @param {WebGLRenderingContext} gl - Render context.
   */
  validateContext(e) {
    const t = e.getContextAttributes();
    t && !t.stencil && J("Provided WebGL context does not have a stencil buffer, masks may not render correctly");
    const n = this.supports, s = this.webGLVersion === 2, i = this.extensions;
    n.uint32Indices = s || !!i.uint32ElementIndex, n.uniformBufferObject = s, n.vertexArrayObject = s || !!i.vertexArrayObject, n.srgbTextures = s || !!i.srgb, n.nonPowOf2wrapping = s, n.nonPowOf2mipmaps = s, n.msaa = s, n.uint32Indices || J("Provided WebGL context does not support 32 index buffer, large scenes may not render correctly");
  }
};
T.extension = {
  type: [
    E.WebGLSystem
  ],
  name: "context"
}, T.defaultOptions = {
  /**
   * {@link WebGLOptions.context}
   * @default null
   */
  context: null,
  /**
   * {@link WebGLOptions.premultipliedAlpha}
   * @default true
   */
  premultipliedAlpha: true,
  /**
   * {@link WebGLOptions.preserveDrawingBuffer}
   * @default false
   */
  preserveDrawingBuffer: false,
  /**
   * {@link WebGLOptions.powerPreference}
   * @default default
   */
  powerPreference: void 0,
  /**
   * {@link WebGLOptions.webGLVersion}
   * @default 2
   */
  preferWebGLVersion: 2,
  /**
   * {@link WebGLOptions.multiView}
   * @default false
   */
  multiView: false
};
let w = T;
var H = /* @__PURE__ */ ((r) => (r[r.RGBA = 6408] = "RGBA", r[r.RGB = 6407] = "RGB", r[r.RG = 33319] = "RG", r[r.RED = 6403] = "RED", r[r.RGBA_INTEGER = 36249] = "RGBA_INTEGER", r[r.RGB_INTEGER = 36248] = "RGB_INTEGER", r[r.RG_INTEGER = 33320] = "RG_INTEGER", r[r.RED_INTEGER = 36244] = "RED_INTEGER", r[r.ALPHA = 6406] = "ALPHA", r[r.LUMINANCE = 6409] = "LUMINANCE", r[r.LUMINANCE_ALPHA = 6410] = "LUMINANCE_ALPHA", r[r.DEPTH_COMPONENT = 6402] = "DEPTH_COMPONENT", r[r.DEPTH_STENCIL = 34041] = "DEPTH_STENCIL", r))(H || {}), ne = /* @__PURE__ */ ((r) => (r[r.TEXTURE_2D = 3553] = "TEXTURE_2D", r[r.TEXTURE_CUBE_MAP = 34067] = "TEXTURE_CUBE_MAP", r[r.TEXTURE_2D_ARRAY = 35866] = "TEXTURE_2D_ARRAY", r[r.TEXTURE_CUBE_MAP_POSITIVE_X = 34069] = "TEXTURE_CUBE_MAP_POSITIVE_X", r[r.TEXTURE_CUBE_MAP_NEGATIVE_X = 34070] = "TEXTURE_CUBE_MAP_NEGATIVE_X", r[r.TEXTURE_CUBE_MAP_POSITIVE_Y = 34071] = "TEXTURE_CUBE_MAP_POSITIVE_Y", r[r.TEXTURE_CUBE_MAP_NEGATIVE_Y = 34072] = "TEXTURE_CUBE_MAP_NEGATIVE_Y", r[r.TEXTURE_CUBE_MAP_POSITIVE_Z = 34073] = "TEXTURE_CUBE_MAP_POSITIVE_Z", r[r.TEXTURE_CUBE_MAP_NEGATIVE_Z = 34074] = "TEXTURE_CUBE_MAP_NEGATIVE_Z", r))(ne || {}), l = /* @__PURE__ */ ((r) => (r[r.UNSIGNED_BYTE = 5121] = "UNSIGNED_BYTE", r[r.UNSIGNED_SHORT = 5123] = "UNSIGNED_SHORT", r[r.UNSIGNED_SHORT_5_6_5 = 33635] = "UNSIGNED_SHORT_5_6_5", r[r.UNSIGNED_SHORT_4_4_4_4 = 32819] = "UNSIGNED_SHORT_4_4_4_4", r[r.UNSIGNED_SHORT_5_5_5_1 = 32820] = "UNSIGNED_SHORT_5_5_5_1", r[r.UNSIGNED_INT = 5125] = "UNSIGNED_INT", r[r.UNSIGNED_INT_10F_11F_11F_REV = 35899] = "UNSIGNED_INT_10F_11F_11F_REV", r[r.UNSIGNED_INT_2_10_10_10_REV = 33640] = "UNSIGNED_INT_2_10_10_10_REV", r[r.UNSIGNED_INT_24_8 = 34042] = "UNSIGNED_INT_24_8", r[r.UNSIGNED_INT_5_9_9_9_REV = 35902] = "UNSIGNED_INT_5_9_9_9_REV", r[r.BYTE = 5120] = "BYTE", r[r.SHORT = 5122] = "SHORT", r[r.INT = 5124] = "INT", r[r.FLOAT = 5126] = "FLOAT", r[r.FLOAT_32_UNSIGNED_INT_24_8_REV = 36269] = "FLOAT_32_UNSIGNED_INT_24_8_REV", r[r.HALF_FLOAT = 36193] = "HALF_FLOAT", r))(l || {});
const Re = {
  uint8x2: l.UNSIGNED_BYTE,
  uint8x4: l.UNSIGNED_BYTE,
  sint8x2: l.BYTE,
  sint8x4: l.BYTE,
  unorm8x2: l.UNSIGNED_BYTE,
  unorm8x4: l.UNSIGNED_BYTE,
  snorm8x2: l.BYTE,
  snorm8x4: l.BYTE,
  uint16x2: l.UNSIGNED_SHORT,
  uint16x4: l.UNSIGNED_SHORT,
  sint16x2: l.SHORT,
  sint16x4: l.SHORT,
  unorm16x2: l.UNSIGNED_SHORT,
  unorm16x4: l.UNSIGNED_SHORT,
  snorm16x2: l.SHORT,
  snorm16x4: l.SHORT,
  float16x2: l.HALF_FLOAT,
  float16x4: l.HALF_FLOAT,
  float32: l.FLOAT,
  float32x2: l.FLOAT,
  float32x3: l.FLOAT,
  float32x4: l.FLOAT,
  uint32: l.UNSIGNED_INT,
  uint32x2: l.UNSIGNED_INT,
  uint32x3: l.UNSIGNED_INT,
  uint32x4: l.UNSIGNED_INT,
  sint32: l.INT,
  sint32x2: l.INT,
  sint32x3: l.INT,
  sint32x4: l.INT
};
function it(r) {
  return Re[r] ?? Re.float32;
}
const at = {
  "point-list": 0,
  "line-list": 1,
  "line-strip": 3,
  "triangle-list": 4,
  "triangle-strip": 5
};
class ot {
  constructor() {
    this.vaoCache = /* @__PURE__ */ Object.create(null);
  }
  destroy() {
    this.vaoCache = /* @__PURE__ */ Object.create(null);
  }
}
const ce = class ce2 {
  /** @param renderer - The renderer this System works for. */
  constructor(e) {
    this._renderer = e, this._activeGeometry = null, this._activeVao = null, this.hasVao = true, this.hasInstance = true, this._managedGeometries = new xe$1({
      renderer: e,
      type: "resource",
      onUnload: this.onGeometryUnload.bind(this),
      name: "glGeometry"
    });
  }
  /** Sets up the renderer context and necessary buffers. */
  contextChange() {
    const e = this.gl = this._renderer.gl;
    if (!this._renderer.context.supports.vertexArrayObject)
      throw new Error("[PixiJS] Vertex Array Objects are not supported on this device");
    this.destroyAll(true);
    const t = this._renderer.context.extensions.vertexArrayObject;
    t && (e.createVertexArray = () => t.createVertexArrayOES(), e.bindVertexArray = (s) => t.bindVertexArrayOES(s), e.deleteVertexArray = (s) => t.deleteVertexArrayOES(s));
    const n = this._renderer.context.extensions.vertexAttribDivisorANGLE;
    n && (e.drawArraysInstanced = (s, i, a, o) => {
      n.drawArraysInstancedANGLE(s, i, a, o);
    }, e.drawElementsInstanced = (s, i, a, o, u) => {
      n.drawElementsInstancedANGLE(s, i, a, o, u);
    }, e.vertexAttribDivisor = (s, i) => n.vertexAttribDivisorANGLE(s, i)), this._activeGeometry = null, this._activeVao = null;
  }
  /**
   * Binds geometry so that is can be drawn. Creating a Vao if required
   * @param geometry - Instance of geometry to bind.
   * @param program - Instance of program to use vao for.
   */
  bind(e, t) {
    const n = this.gl;
    this._activeGeometry = e;
    const s = this.getVao(e, t);
    this._activeVao !== s && (this._activeVao = s, n.bindVertexArray(s)), this.updateBuffers();
  }
  /** Reset and unbind any active VAO and geometry. */
  resetState() {
    this.unbind();
  }
  /** Update buffers of the currently bound geometry. */
  updateBuffers() {
    const e = this._activeGeometry, t = this._renderer.buffer;
    for (let n = 0; n < e.buffers.length; n++) {
      const s = e.buffers[n];
      t.updateBuffer(s);
    }
    e._gcLastUsed = this._renderer.gc.now;
  }
  /**
   * Check compatibility between a geometry and a program
   * @param geometry - Geometry instance.
   * @param program - Program instance.
   */
  checkCompatibility(e, t) {
    const n = e.attributes, s = t._attributeData;
    for (const i in s)
      if (!n[i])
        throw new Error(`shader and geometry incompatible, geometry missing the "${i}" attribute`);
  }
  /**
   * Takes a geometry and program and generates a unique signature for them.
   * @param geometry - To get signature from.
   * @param program - To test geometry against.
   * @returns - Unique signature of the geometry and program
   */
  getSignature(e, t) {
    const n = e.attributes, s = t._attributeData, i = ["g", e.uid];
    for (const a in n)
      s[a] && i.push(a, s[a].location);
    return i.join("-");
  }
  getVao(e, t) {
    var n;
    return ((n = e._gpuData[this._renderer.uid]) == null ? void 0 : n.vaoCache[t._key]) || this.initGeometryVao(e, t);
  }
  /**
   * Creates or gets Vao with the same structure as the geometry and stores it on the geometry.
   * If vao is created, it is bound automatically. We use a shader to infer what and how to set up the
   * attribute locations.
   * @param geometry - Instance of geometry to to generate Vao for.
   * @param program
   * @param _incRefCount - Increment refCount of all geometry buffers.
   */
  initGeometryVao(e, t, n = true) {
    const s = this._renderer.gl, i = this._renderer.buffer;
    this._renderer.shader._getProgramData(t), this.checkCompatibility(e, t);
    const a = this.getSignature(e, t);
    let o = e._gpuData[this._renderer.uid];
    o || (o = new ot(), e._gpuData[this._renderer.uid] = o, this._managedGeometries.add(e));
    const u = o.vaoCache;
    let c = u[a];
    if (c)
      return u[t._key] = c, c;
    er(e, t._attributeData);
    const _ = e.buffers;
    c = s.createVertexArray(), s.bindVertexArray(c);
    for (let h = 0; h < _.length; h++) {
      const f = _[h];
      i.bind(f);
    }
    return this.activateVao(e, t), u[t._key] = c, u[a] = c, s.bindVertexArray(null), c;
  }
  onGeometryUnload(e, t = false) {
    const n = e._gpuData[this._renderer.uid];
    if (!n) return;
    const s = n.vaoCache;
    if (!t)
      for (const i in s)
        this._activeVao !== s[i] && this.resetState(), this.gl.deleteVertexArray(s[i]);
  }
  /**
   * Dispose all WebGL resources of all managed geometries.
   * @param [contextLost=false] - If context was lost, we suppress `gl.delete` calls
   */
  destroyAll(e = false) {
    this._managedGeometries.removeAll(e);
  }
  /**
   * Activate vertex array object.
   * @param geometry - Geometry instance.
   * @param program - Shader program instance.
   */
  activateVao(e, t) {
    var o;
    const n = this._renderer.gl, s = this._renderer.buffer, i = e.attributes;
    e.indexBuffer && s.bind(e.indexBuffer);
    let a = null;
    for (const u in i) {
      const c = i[u], _ = c.buffer, h = s.getGlBuffer(_), f = t._attributeData[u];
      if (f) {
        a !== h && (s.bind(_), a = h);
        const m = f.location;
        n.enableVertexAttribArray(m);
        const b = Bi(c.format), E2 = it(c.format);
        if (((o = f.format) == null ? void 0 : o.substring(1, 4)) === "int" ? n.vertexAttribIPointer(
          m,
          b.size,
          E2,
          c.stride,
          c.offset
        ) : n.vertexAttribPointer(
          m,
          b.size,
          E2,
          b.normalised,
          c.stride,
          c.offset
        ), c.instance)
          if (this.hasInstance) {
            const He = c.divisor ?? 1;
            n.vertexAttribDivisor(m, He);
          } else
            throw new Error("geometry error, GPU Instancing is not supported on this device");
      }
    }
  }
  /**
   * Draws the currently bound geometry.
   * @param topology - The type primitive to render.
   * @param size - The number of elements to be rendered. If not specified, all vertices after the
   *  starting vertex will be drawn.
   * @param start - The starting vertex in the geometry to start drawing from. If not specified,
   *  drawing will start from the first vertex.
   * @param instanceCount - The number of instances of the set of elements to execute. If not specified,
   *  all instances will be drawn.
   * @returns This instance of the geometry system.
   */
  draw(e, t, n, s) {
    const { gl: i } = this._renderer, a = this._activeGeometry, o = at[e || a.topology];
    if (s ?? (s = a.instanceCount), a.indexBuffer) {
      const u = a.indexBuffer.data.BYTES_PER_ELEMENT, c = u === 2 ? i.UNSIGNED_SHORT : i.UNSIGNED_INT;
      s !== 1 ? i.drawElementsInstanced(o, t || a.indexBuffer.data.length, c, (n || 0) * u, s) : i.drawElements(o, t || a.indexBuffer.data.length, c, (n || 0) * u);
    } else s !== 1 ? i.drawArraysInstanced(o, n || 0, t || a.getSize(), s) : i.drawArrays(o, n || 0, t || a.getSize());
    return this;
  }
  /** Unbind/reset everything. */
  unbind() {
    this.gl.bindVertexArray(null), this._activeVao = null, this._activeGeometry = null;
  }
  destroy() {
    this._managedGeometries.destroy(), this._renderer = null, this.gl = null, this._activeVao = null, this._activeGeometry = null;
  }
};
ce.extension = {
  type: [
    E.WebGLSystem
  ],
  name: "geometry"
};
let V = ce;
const ct = new Zi({
  attributes: {
    aPosition: [
      -1,
      -1,
      // Bottom left corner
      3,
      -1,
      // Bottom right corner, extending beyond right edge
      -1,
      3
      // Top left corner, extending beyond top edge
    ]
  }
}), x = class x2 {
  constructor(e) {
    this.useBackBuffer = false, this._useBackBufferThisRender = false, this._renderer = e;
  }
  init(e = {}) {
    const { useBackBuffer: t, antialias: n } = { ...x2.defaultOptions, ...e };
    this.useBackBuffer = t, this._antialias = n, this._renderer.context.supports.msaa || (J("antialiasing, is not supported on when using the back buffer"), this._antialias = false), this._state = me$1.for2d();
    const s = new hs({
      vertex: `
                attribute vec2 aPosition;
                out vec2 vUv;

                void main() {
                    gl_Position = vec4(aPosition, 0.0, 1.0);

                    vUv = (aPosition + 1.0) / 2.0;

                    // flip dem UVs
                    vUv.y = 1.0 - vUv.y;
                }`,
      fragment: `
                in vec2 vUv;
                out vec4 finalColor;

                uniform sampler2D uTexture;

                void main() {
                    finalColor = texture(uTexture, vUv);
                }`,
      name: "big-triangle"
    });
    this._bigTriangleShader = new ds({
      glProgram: s,
      resources: {
        uTexture: B$1.WHITE.source
      }
    });
  }
  /**
   * This is called before the RenderTargetSystem is started. This is where
   * we replace the target with the back buffer if required.
   * @param options - The options for this render.
   */
  renderStart(e) {
    const t = this._renderer.renderTarget.getRenderTarget(e.target);
    if (this._useBackBufferThisRender = this.useBackBuffer && !!t.isRoot, this._useBackBufferThisRender) {
      const n = this._renderer.renderTarget.getRenderTarget(e.target);
      this._targetTexture = n.colorTexture, e.target = this._getBackBufferTexture(n.colorTexture);
    }
  }
  renderEnd() {
    this._presentBackBuffer();
  }
  _presentBackBuffer() {
    const e = this._renderer;
    e.renderTarget.finishRenderPass(), this._useBackBufferThisRender && (e.renderTarget.bind(this._targetTexture, false), this._bigTriangleShader.resources.uTexture = this._backBufferTexture.source, e.encoder.draw({
      geometry: ct,
      shader: this._bigTriangleShader,
      state: this._state
    }));
  }
  _getBackBufferTexture(e) {
    return this._backBufferTexture = this._backBufferTexture || new B$1({
      source: new Mt$1({
        width: e.width,
        height: e.height,
        resolution: e._resolution,
        antialias: this._antialias
      })
    }), this._backBufferTexture.source.resize(
      e.width,
      e.height,
      e._resolution
    ), this._backBufferTexture;
  }
  /** destroys the back buffer */
  destroy() {
    this._backBufferTexture && (this._backBufferTexture.destroy(), this._backBufferTexture = null);
  }
};
x.extension = {
  type: [
    E.WebGLSystem
  ],
  name: "backBuffer",
  priority: 1
}, x.defaultOptions = {
  /** if true will use the back buffer where required */
  useBackBuffer: false
};
let X = x;
const ue = class ue2 {
  constructor(e) {
    this._colorMaskCache = 15, this._renderer = e;
  }
  setMask(e) {
    this._colorMaskCache !== e && (this._colorMaskCache = e, this._renderer.gl.colorMask(
      !!(e & 8),
      !!(e & 4),
      !!(e & 2),
      !!(e & 1)
    ));
  }
};
ue.extension = {
  type: [
    E.WebGLSystem
  ],
  name: "colorMask"
};
let k = ue;
const _e = class _e2 {
  constructor(e) {
    this.commandFinished = Promise.resolve(), this._renderer = e;
  }
  setGeometry(e, t) {
    this._renderer.geometry.bind(e, t.glProgram);
  }
  finishRenderPass() {
  }
  draw(e) {
    const t = this._renderer, { geometry: n, shader: s, state: i, skipSync: a, topology: o, size: u, start: c, instanceCount: _ } = e;
    t.shader.bind(s, a), t.geometry.bind(n, t.shader._activeProgram), i && t.state.set(i), t.geometry.draw(o, u, c, _ ?? n.instanceCount);
  }
  destroy() {
    this._renderer = null;
  }
};
_e.extension = {
  type: [
    E.WebGLSystem
  ],
  name: "encoder"
};
let W = _e;
const he = class he2 {
  constructor(e) {
    this._renderer = e;
  }
  contextChange() {
    const e = this._renderer.gl;
    this.maxTextures = e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS), this.maxBatchableTextures = Nd(this.maxTextures, e);
    const t = this._renderer.context.webGLVersion === 2;
    this.maxUniformBindings = t ? e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS) : 0;
  }
  destroy() {
  }
};
he.extension = {
  type: [
    E.WebGLSystem
  ],
  name: "limits"
};
let j = he;
const fe = class fe2 {
  constructor(e) {
    this._stencilCache = {
      enabled: false,
      stencilReference: 0,
      stencilMode: $d.NONE
    }, this._renderTargetStencilState = /* @__PURE__ */ Object.create(null), e.renderTarget.onRenderTargetChange.add(this);
  }
  contextChange(e) {
    this._gl = e, this._comparisonFuncMapping = {
      always: e.ALWAYS,
      never: e.NEVER,
      equal: e.EQUAL,
      "not-equal": e.NOTEQUAL,
      less: e.LESS,
      "less-equal": e.LEQUAL,
      greater: e.GREATER,
      "greater-equal": e.GEQUAL
    }, this._stencilOpsMapping = {
      keep: e.KEEP,
      zero: e.ZERO,
      replace: e.REPLACE,
      invert: e.INVERT,
      "increment-clamp": e.INCR,
      "decrement-clamp": e.DECR,
      "increment-wrap": e.INCR_WRAP,
      "decrement-wrap": e.DECR_WRAP
    }, this.resetState();
  }
  onRenderTargetChange(e) {
    if (this._activeRenderTarget === e) return;
    this._activeRenderTarget = e;
    let t = this._renderTargetStencilState[e.uid];
    t || (t = this._renderTargetStencilState[e.uid] = {
      stencilMode: $d.DISABLED,
      stencilReference: 0
    }), this.setStencilMode(t.stencilMode, t.stencilReference);
  }
  resetState() {
    this._stencilCache.enabled = false, this._stencilCache.stencilMode = $d.NONE, this._stencilCache.stencilReference = 0;
  }
  setStencilMode(e, t) {
    const n = this._renderTargetStencilState[this._activeRenderTarget.uid], s = this._gl, i = k$1[e], a = this._stencilCache;
    if (n.stencilMode = e, n.stencilReference = t, e === $d.DISABLED) {
      this._stencilCache.enabled && (this._stencilCache.enabled = false, s.disable(s.STENCIL_TEST));
      return;
    }
    this._stencilCache.enabled || (this._stencilCache.enabled = true, s.enable(s.STENCIL_TEST)), (e !== a.stencilMode || a.stencilReference !== t) && (a.stencilMode = e, a.stencilReference = t, s.stencilFunc(this._comparisonFuncMapping[i.stencilBack.compare], t, 255), s.stencilOp(s.KEEP, s.KEEP, this._stencilOpsMapping[i.stencilBack.passOp]));
  }
};
fe.extension = {
  type: [
    E.WebGLSystem
  ],
  name: "stencil"
};
let K = fe;
const Fe = {
  f32: 4,
  i32: 4,
  "vec2<f32>": 8,
  "vec3<f32>": 12,
  "vec4<f32>": 16,
  "vec2<i32>": 8,
  "vec3<i32>": 12,
  "vec4<i32>": 16,
  "mat2x2<f32>": 32,
  "mat3x3<f32>": 48,
  "mat4x4<f32>": 64
  // TODO - not essential for now but support these in the future
  // int:      4,
  // ivec2:    8,
  // ivec3:    12,
  // ivec4:    16,
  // uint:     4,
  // uvec2:    8,
  // uvec3:    12,
  // uvec4:    16,
  // bool:     4,
  // bvec2:    8,
  // bvec3:    12,
  // bvec4:    16,
  // mat2:     16 * 2,
  // mat3:     16 * 3,
  // mat4:     16 * 4,
};
function ut(r) {
  const e = r.map((i) => ({
    data: i,
    offset: 0,
    size: 0
  })), t = 16;
  let n = 0, s = 0;
  for (let i = 0; i < e.length; i++) {
    const a = e[i];
    if (n = Fe[a.data.type], !n)
      throw new Error(`Unknown type ${a.data.type}`);
    a.data.size > 1 && (n = Math.max(n, t) * a.data.size);
    const o = n === 12 ? 16 : n;
    a.size = n;
    const u = s % t;
    u > 0 && t - u < o ? s += (t - u) % 16 : s += (n - u % n) % n, a.offset = s, s += n;
  }
  return s = Math.ceil(s / 16) * 16, { uboElements: e, size: s };
}
function _t(r, e) {
  const t = Math.max(Fe[r.data.type] / 16, 1), n = r.data.value.length / r.data.size, s = (4 - n % 4) % 4, i = r.data.type.indexOf("i32") >= 0 ? "dataInt32" : "data";
  return `
        v = uv.${r.data.name};
        offset += ${e};

        arrayOffset = offset;

        t = 0;

        for(var i=0; i < ${r.data.size * t}; i++)
        {
            for(var j = 0; j < ${n}; j++)
            {
                ${i}[arrayOffset++] = v[t++];
            }
            ${s !== 0 ? `arrayOffset += ${s};` : ""}
        }
    `;
}
function ht(r) {
  return Xt$1(
    r,
    "uboStd40",
    _t,
    Ht$1
  );
}
const le = class le2 extends Jt {
  constructor() {
    super({
      createUboElements: ut,
      generateUboSync: ht
    });
  }
};
le.extension = {
  type: [E.WebGLSystem],
  name: "ubo"
};
let $ = le;
class ft {
  constructor() {
    this.width = -1, this.height = -1, this.msaa = false, this._attachedMipLevel = 0, this._attachedLayer = 0, this.msaaRenderBuffer = [];
  }
}
class lt {
  constructor() {
    this._clearColorCache = [0, 0, 0, 0], this._viewPortCache = new it$1();
  }
  init(e, t) {
    this._renderer = e, this._renderTargetSystem = t, e.runners.contextChange.add(this);
  }
  contextChange() {
    this._clearColorCache = [0, 0, 0, 0], this._viewPortCache = new it$1();
    const e = this._renderer.gl;
    this._drawBuffersCache = [];
    for (let t = 1; t <= 16; t++)
      this._drawBuffersCache[t] = Array.from({ length: t }, (n, s) => e.COLOR_ATTACHMENT0 + s);
  }
  copyToTexture(e, t, n, s, i) {
    const a = this._renderTargetSystem, o = this._renderer, u = a.getGpuRenderTarget(e), c = o.gl;
    return this.finishRenderPass(e), c.bindFramebuffer(c.FRAMEBUFFER, u.resolveTargetFramebuffer), o.texture.bind(t, 0), c.copyTexSubImage2D(
      c.TEXTURE_2D,
      0,
      i.x,
      i.y,
      n.x,
      n.y,
      s.width,
      s.height
    ), t;
  }
  startRenderPass(e, t = true, n, s, i = 0, a = 0) {
    const o = this._renderTargetSystem, u = e.colorTexture, c = o.getGpuRenderTarget(e);
    if (a !== 0 && this._renderer.context.webGLVersion < 2)
      throw new Error("[RenderTargetSystem] Rendering to array layers requires WebGL2.");
    if (i > 0) {
      if (c.msaa)
        throw new Error("[RenderTargetSystem] Rendering to mip levels is not supported with MSAA render targets.");
      if (this._renderer.context.webGLVersion < 2)
        throw new Error("[RenderTargetSystem] Rendering to mip levels requires WebGL2.");
    }
    let _ = s.y;
    e.isRoot && (_ = u.pixelHeight - s.height - s.y), e.colorTextures.forEach((m) => {
      this._renderer.texture.unbind(m);
    });
    const h = this._renderer.gl;
    h.bindFramebuffer(h.FRAMEBUFFER, c.framebuffer), !e.isRoot && (c._attachedMipLevel !== i || c._attachedLayer !== a) && (e.colorTextures.forEach((m, b) => {
      const E2 = this._renderer.texture.getGlSource(m);
      if (E2.target === h.TEXTURE_2D) {
        if (a !== 0)
          throw new Error("[RenderTargetSystem] layer must be 0 when rendering to 2D textures in WebGL.");
        h.framebufferTexture2D(
          h.FRAMEBUFFER,
          h.COLOR_ATTACHMENT0 + b,
          h.TEXTURE_2D,
          E2.texture,
          i
        );
      } else if (E2.target === h.TEXTURE_2D_ARRAY) {
        if (this._renderer.context.webGLVersion < 2)
          throw new Error("[RenderTargetSystem] Rendering to 2D array textures requires WebGL2.");
        h.framebufferTextureLayer(
          h.FRAMEBUFFER,
          h.COLOR_ATTACHMENT0 + b,
          E2.texture,
          i,
          a
        );
      } else if (E2.target === h.TEXTURE_CUBE_MAP) {
        if (a < 0 || a > 5)
          throw new Error("[RenderTargetSystem] Cube map layer must be between 0 and 5.");
        h.framebufferTexture2D(
          h.FRAMEBUFFER,
          h.COLOR_ATTACHMENT0 + b,
          h.TEXTURE_CUBE_MAP_POSITIVE_X + a,
          E2.texture,
          i
        );
      } else
        throw new Error("[RenderTargetSystem] Unsupported texture target for render-to-layer in WebGL.");
    }), c._attachedMipLevel = i, c._attachedLayer = a), e.colorTextures.length > 1 && this._setDrawBuffers(e, h);
    const f = this._viewPortCache;
    (f.x !== s.x || f.y !== _ || f.width !== s.width || f.height !== s.height) && (f.x = s.x, f.y = _, f.width = s.width, f.height = s.height, h.viewport(
      s.x,
      _,
      s.width,
      s.height
    )), !c.depthStencilRenderBuffer && (e.stencil || e.depth) && this._initStencil(c), this.clear(e, t, n);
  }
  finishRenderPass(e) {
    const n = this._renderTargetSystem.getGpuRenderTarget(e);
    if (!n.msaa) return;
    const s = this._renderer.gl;
    s.bindFramebuffer(s.FRAMEBUFFER, n.resolveTargetFramebuffer), s.bindFramebuffer(s.READ_FRAMEBUFFER, n.framebuffer), s.blitFramebuffer(
      0,
      0,
      n.width,
      n.height,
      0,
      0,
      n.width,
      n.height,
      s.COLOR_BUFFER_BIT,
      s.NEAREST
    ), s.bindFramebuffer(s.FRAMEBUFFER, n.framebuffer);
  }
  initGpuRenderTarget(e) {
    const n = this._renderer.gl, s = new ft();
    return s._attachedMipLevel = 0, s._attachedLayer = 0, e.colorTexture instanceof qr ? (this._renderer.context.ensureCanvasSize(e.colorTexture.resource), s.framebuffer = null, s) : (this._initColor(e, s), n.bindFramebuffer(n.FRAMEBUFFER, null), s);
  }
  destroyGpuRenderTarget(e) {
    const t = this._renderer.gl;
    e.framebuffer && (t.deleteFramebuffer(e.framebuffer), e.framebuffer = null), e.resolveTargetFramebuffer && (t.deleteFramebuffer(e.resolveTargetFramebuffer), e.resolveTargetFramebuffer = null), e.depthStencilRenderBuffer && (t.deleteRenderbuffer(e.depthStencilRenderBuffer), e.depthStencilRenderBuffer = null), e.msaaRenderBuffer.forEach((n) => {
      t.deleteRenderbuffer(n);
    }), e.msaaRenderBuffer = null;
  }
  clear(e, t, n, s, i = 0, a = 0) {
    if (!t) return;
    if (a !== 0)
      throw new Error("[RenderTargetSystem] Clearing array layers is not supported in WebGL renderer.");
    const o = this._renderTargetSystem;
    typeof t == "boolean" && (t = t ? pl.ALL : pl.NONE);
    const u = this._renderer.gl;
    if (t & pl.COLOR) {
      n ?? (n = o.defaultClearColor);
      const c = this._clearColorCache, _ = n;
      (c[0] !== _[0] || c[1] !== _[1] || c[2] !== _[2] || c[3] !== _[3]) && (c[0] = _[0], c[1] = _[1], c[2] = _[2], c[3] = _[3], u.clearColor(_[0], _[1], _[2], _[3]));
    }
    u.clear(t);
  }
  resizeGpuRenderTarget(e) {
    if (e.isRoot) return;
    const n = this._renderTargetSystem.getGpuRenderTarget(e);
    this._resizeColor(e, n), (e.stencil || e.depth) && this._resizeStencil(n);
  }
  _initColor(e, t) {
    const n = this._renderer, s = n.gl, i = s.createFramebuffer();
    if (t.resolveTargetFramebuffer = i, s.bindFramebuffer(s.FRAMEBUFFER, i), t.width = e.colorTexture.source.pixelWidth, t.height = e.colorTexture.source.pixelHeight, e.colorTextures.forEach((o, u) => {
      const c = o.source;
      c.antialias && (n.context.supports.msaa ? t.msaa = true : J("[RenderTexture] Antialiasing on textures is not supported in WebGL1")), n.texture.bindSource(c, 0);
      const _ = n.texture.getGlSource(c), h = _.texture;
      if (_.target === s.TEXTURE_2D)
        s.framebufferTexture2D(
          s.FRAMEBUFFER,
          s.COLOR_ATTACHMENT0 + u,
          s.TEXTURE_2D,
          h,
          0
        );
      else if (_.target === s.TEXTURE_2D_ARRAY) {
        if (n.context.webGLVersion < 2)
          throw new Error("[RenderTargetSystem] TEXTURE_2D_ARRAY requires WebGL2.");
        s.framebufferTextureLayer(
          s.FRAMEBUFFER,
          s.COLOR_ATTACHMENT0 + u,
          h,
          0,
          0
        );
      } else if (_.target === s.TEXTURE_CUBE_MAP)
        s.framebufferTexture2D(
          s.FRAMEBUFFER,
          s.COLOR_ATTACHMENT0 + u,
          s.TEXTURE_CUBE_MAP_POSITIVE_X,
          h,
          0
        );
      else
        throw new Error("[RenderTargetSystem] Unsupported texture target for framebuffer attachment.");
    }), t.msaa) {
      const o = s.createFramebuffer();
      t.framebuffer = o, s.bindFramebuffer(s.FRAMEBUFFER, o), e.colorTextures.forEach((u, c) => {
        const _ = s.createRenderbuffer();
        t.msaaRenderBuffer[c] = _;
      });
    } else
      t.framebuffer = i;
    this._resizeColor(e, t);
  }
  _resizeColor(e, t) {
    const n = e.colorTexture.source;
    if (t.width = n.pixelWidth, t.height = n.pixelHeight, t._attachedMipLevel = 0, t._attachedLayer = 0, e.colorTextures.forEach((s, i) => {
      i !== 0 && s.source.resize(n.width, n.height, n._resolution);
    }), t.msaa) {
      const s = this._renderer, i = s.gl, a = t.framebuffer;
      i.bindFramebuffer(i.FRAMEBUFFER, a), e.colorTextures.forEach((o, u) => {
        const c = o.source;
        s.texture.bindSource(c, 0);
        const h = s.texture.getGlSource(c).internalFormat, f = t.msaaRenderBuffer[u];
        i.bindRenderbuffer(
          i.RENDERBUFFER,
          f
        ), i.renderbufferStorageMultisample(
          i.RENDERBUFFER,
          4,
          h,
          c.pixelWidth,
          c.pixelHeight
        ), i.framebufferRenderbuffer(
          i.FRAMEBUFFER,
          i.COLOR_ATTACHMENT0 + u,
          i.RENDERBUFFER,
          f
        );
      });
    }
  }
  _initStencil(e) {
    if (e.framebuffer === null) return;
    const t = this._renderer.gl, n = t.createRenderbuffer();
    e.depthStencilRenderBuffer = n, t.bindRenderbuffer(
      t.RENDERBUFFER,
      n
    ), t.framebufferRenderbuffer(
      t.FRAMEBUFFER,
      t.DEPTH_STENCIL_ATTACHMENT,
      t.RENDERBUFFER,
      n
    ), this._resizeStencil(e);
  }
  _resizeStencil(e) {
    const t = this._renderer.gl;
    t.bindRenderbuffer(
      t.RENDERBUFFER,
      e.depthStencilRenderBuffer
    ), e.msaa ? t.renderbufferStorageMultisample(
      t.RENDERBUFFER,
      4,
      t.DEPTH24_STENCIL8,
      e.width,
      e.height
    ) : t.renderbufferStorage(
      t.RENDERBUFFER,
      this._renderer.context.webGLVersion === 2 ? t.DEPTH24_STENCIL8 : t.DEPTH_STENCIL,
      e.width,
      e.height
    );
  }
  prerender(e) {
    const t = e.colorTexture.resource;
    this._renderer.context.multiView && qr.test(t) && this._renderer.context.ensureCanvasSize(t);
  }
  postrender(e) {
    if (this._renderer.context.multiView && qr.test(e.colorTexture.resource)) {
      const t = this._renderer.context.canvas, n = e.colorTexture;
      n.context2D.drawImage(
        t,
        0,
        n.pixelHeight - t.height
      );
    }
  }
  _setDrawBuffers(e, t) {
    const n = e.colorTextures.length, s = this._drawBuffersCache[n];
    if (this._renderer.context.webGLVersion === 1) {
      const i = this._renderer.context.extensions.drawBuffers;
      i ? i.drawBuffersWEBGL(s) : J("[RenderTexture] This WebGL1 context does not support rendering to multiple targets");
    } else
      t.drawBuffers(s);
  }
}
const de = class de2 extends tr$1 {
  constructor(e) {
    super(e), this.adaptor = new lt(), this.adaptor.init(e, this);
  }
};
de.extension = {
  type: [E.WebGLSystem],
  name: "renderTarget"
};
let Y = de;
function dt(r, e) {
  const t = [], n = [`
        var g = s.groups;
        var sS = r.shader;
        var p = s.glProgram;
        var ugS = r.uniformGroup;
        var resources;
    `];
  let s = false, i = 0;
  const a = e._getProgramData(r.glProgram);
  for (const u in r.groups) {
    const c = r.groups[u];
    t.push(`
            resources = g[${u}].resources;
        `);
    for (const _ in c.resources) {
      const h = c.resources[_];
      if (h instanceof _e$1)
        if (h.ubo) {
          const f = r._uniformBindMap[u][Number(_)];
          t.push(`
                        sS.bindUniformBlock(
                            resources[${_}],
                            '${f}',
                            ${r.glProgram._uniformBlockData[f].index}
                        );
                    `);
        } else
          t.push(`
                        ugS.updateUniformGroup(resources[${_}], p, sD);
                    `);
      else if (h instanceof Qt$1) {
        const f = r._uniformBindMap[u][Number(_)];
        t.push(`
                    sS.bindUniformBlock(
                        resources[${_}],
                        '${f}',
                        ${r.glProgram._uniformBlockData[f].index}
                    );
                `);
      } else if (h instanceof Mt$1) {
        const f = r._uniformBindMap[u][_], m = a.uniformData[f];
        m && (s || (s = true, n.push(`
                        var tS = r.texture;
                        `)), e._gl.uniform1i(m.location, i), t.push(`
                        tS.bind(resources[${_}], ${i});
                    `), i++);
      }
    }
  }
  const o = [...n, ...t].join(`
`);
  return new Function("r", "s", "sD", o);
}
class mt {
  /**
   * Makes a new Pixi program.
   * @param program - webgl program
   * @param uniformData - uniforms
   */
  constructor(e, t) {
    this.program = e, this.uniformData = t, this.uniformGroups = {}, this.uniformDirtyGroups = {}, this.uniformBlockBindings = {};
  }
  /** Destroys this program. */
  destroy() {
    this.uniformData = null, this.uniformGroups = null, this.uniformDirtyGroups = null, this.uniformBlockBindings = null, this.program = null;
  }
}
function ge(r, e, t) {
  const n = r.createShader(e);
  return r.shaderSource(n, t), r.compileShader(n), n;
}
function F(r) {
  const e = new Array(r);
  for (let t = 0; t < e.length; t++)
    e[t] = false;
  return e;
}
function Oe(r, e) {
  switch (r) {
    case "float":
      return 0;
    case "vec2":
      return new Float32Array(2 * e);
    case "vec3":
      return new Float32Array(3 * e);
    case "vec4":
      return new Float32Array(4 * e);
    case "int":
    case "uint":
    case "sampler2D":
    case "sampler2DArray":
      return 0;
    case "ivec2":
      return new Int32Array(2 * e);
    case "ivec3":
      return new Int32Array(3 * e);
    case "ivec4":
      return new Int32Array(4 * e);
    case "uvec2":
      return new Uint32Array(2 * e);
    case "uvec3":
      return new Uint32Array(3 * e);
    case "uvec4":
      return new Uint32Array(4 * e);
    case "bool":
      return false;
    case "bvec2":
      return F(2 * e);
    case "bvec3":
      return F(3 * e);
    case "bvec4":
      return F(4 * e);
    case "mat2":
      return new Float32Array([
        1,
        0,
        0,
        1
      ]);
    case "mat3":
      return new Float32Array([
        1,
        0,
        0,
        0,
        1,
        0,
        0,
        0,
        1
      ]);
    case "mat4":
      return new Float32Array([
        1,
        0,
        0,
        0,
        0,
        1,
        0,
        0,
        0,
        0,
        1,
        0,
        0,
        0,
        0,
        1
      ]);
  }
  return null;
}
let A = null;
const Te = {
  FLOAT: "float",
  FLOAT_VEC2: "vec2",
  FLOAT_VEC3: "vec3",
  FLOAT_VEC4: "vec4",
  INT: "int",
  INT_VEC2: "ivec2",
  INT_VEC3: "ivec3",
  INT_VEC4: "ivec4",
  UNSIGNED_INT: "uint",
  UNSIGNED_INT_VEC2: "uvec2",
  UNSIGNED_INT_VEC3: "uvec3",
  UNSIGNED_INT_VEC4: "uvec4",
  BOOL: "bool",
  BOOL_VEC2: "bvec2",
  BOOL_VEC3: "bvec3",
  BOOL_VEC4: "bvec4",
  FLOAT_MAT2: "mat2",
  FLOAT_MAT3: "mat3",
  FLOAT_MAT4: "mat4",
  SAMPLER_2D: "sampler2D",
  INT_SAMPLER_2D: "sampler2D",
  UNSIGNED_INT_SAMPLER_2D: "sampler2D",
  SAMPLER_CUBE: "samplerCube",
  INT_SAMPLER_CUBE: "samplerCube",
  UNSIGNED_INT_SAMPLER_CUBE: "samplerCube",
  SAMPLER_2D_ARRAY: "sampler2DArray",
  INT_SAMPLER_2D_ARRAY: "sampler2DArray",
  UNSIGNED_INT_SAMPLER_2D_ARRAY: "sampler2DArray"
}, Et = {
  float: "float32",
  vec2: "float32x2",
  vec3: "float32x3",
  vec4: "float32x4",
  int: "sint32",
  ivec2: "sint32x2",
  ivec3: "sint32x3",
  ivec4: "sint32x4",
  uint: "uint32",
  uvec2: "uint32x2",
  uvec3: "uint32x3",
  uvec4: "uint32x4",
  bool: "uint32",
  bvec2: "uint32x2",
  bvec3: "uint32x3",
  bvec4: "uint32x4"
};
function Pe(r, e) {
  if (!A) {
    const t = Object.keys(Te);
    A = {};
    for (let n = 0; n < t.length; ++n) {
      const s = t[n];
      A[r[s]] = Te[s];
    }
  }
  return A[e];
}
function bt(r, e) {
  const t = Pe(r, e);
  return Et[t] || "float32";
}
function pt(r, e, t = false) {
  const n = {}, s = e.getProgramParameter(r, e.ACTIVE_ATTRIBUTES);
  for (let a = 0; a < s; a++) {
    const o = e.getActiveAttrib(r, a);
    if (o.name.startsWith("gl_"))
      continue;
    const u = bt(e, o.type);
    n[o.name] = {
      location: 0,
      // set further down..
      format: u,
      stride: Bi(u).stride,
      offset: 0,
      instance: false,
      start: 0
    };
  }
  const i = Object.keys(n);
  if (t) {
    i.sort((a, o) => a > o ? 1 : -1);
    for (let a = 0; a < i.length; a++)
      n[i[a]].location = a, e.bindAttribLocation(r, a, i[a]);
    e.linkProgram(r);
  } else
    for (let a = 0; a < i.length; a++)
      n[i[a]].location = e.getAttribLocation(r, i[a]);
  return n;
}
function Rt(r, e) {
  if (!e.ACTIVE_UNIFORM_BLOCKS) return {};
  const t = {}, n = e.getProgramParameter(r, e.ACTIVE_UNIFORM_BLOCKS);
  for (let s = 0; s < n; s++) {
    const i = e.getActiveUniformBlockName(r, s), a = e.getUniformBlockIndex(r, i), o = e.getActiveUniformBlockParameter(r, s, e.UNIFORM_BLOCK_DATA_SIZE);
    t[i] = {
      name: i,
      index: a,
      size: o
    };
  }
  return t;
}
function gt(r, e) {
  const t = {}, n = e.getProgramParameter(r, e.ACTIVE_UNIFORMS);
  for (let s = 0; s < n; s++) {
    const i = e.getActiveUniform(r, s), a = i.name.replace(/\[.*?\]$/, ""), o = !!i.name.match(/\[.*?\]$/), u = Pe(e, i.type);
    t[a] = {
      name: a,
      index: s,
      type: u,
      size: i.size,
      isArray: o,
      value: Oe(u, i.size)
    };
  }
  return t;
}
function xe(r, e) {
  const t = r.getShaderSource(e).split(`
`).map((c, _) => `${_}: ${c}`), n = r.getShaderInfoLog(e), s = n.split(`
`), i = {}, a = s.map((c) => parseFloat(c.replace(/^ERROR: 0:([\d]+):.*$/, "$1"))).filter((c) => c && !i[c] ? (i[c] = true, true) : false), o = [""];
  a.forEach((c) => {
    t[c - 1] = `%c${t[c - 1]}%c`, o.push("background: #FF0000; color:#FFFFFF; font-size: 10px", "font-size: 10px");
  });
  const u = t.join(`
`);
  o[0] = u, console.error(n), console.groupCollapsed("click to view full shader code"), console.warn(...o), console.groupEnd();
}
function Tt(r, e, t, n) {
  r.getProgramParameter(e, r.LINK_STATUS) || (r.getShaderParameter(t, r.COMPILE_STATUS) || xe(r, t), r.getShaderParameter(n, r.COMPILE_STATUS) || xe(r, n), console.error("Error: Could not initialize shader."), r.getProgramInfoLog(e) !== "" && console.warn("Warning: gl.getProgramInfoLog()", r.getProgramInfoLog(e)));
}
function xt(r, e) {
  const t = ge(r, r.VERTEX_SHADER, e.vertex), n = ge(r, r.FRAGMENT_SHADER, e.fragment), s = r.createProgram();
  r.attachShader(s, t), r.attachShader(s, n);
  const i = e.transformFeedbackVaryings;
  i && (typeof r.transformFeedbackVaryings != "function" ? J("TransformFeedback is not supported but TransformFeedbackVaryings are given.") : r.transformFeedbackVaryings(
    s,
    i.names,
    i.bufferMode === "separate" ? r.SEPARATE_ATTRIBS : r.INTERLEAVED_ATTRIBS
  )), r.linkProgram(s), r.getProgramParameter(s, r.LINK_STATUS) || Tt(r, s, t, n), e._attributeData = pt(
    s,
    r,
    !/^[ \t]*#[ \t]*version[ \t]+300[ \t]+es[ \t]*$/m.test(e.vertex)
  ), e._uniformData = gt(s, r), e._uniformBlockData = Rt(s, r), r.deleteShader(t), r.deleteShader(n);
  const a = {};
  for (const u in e._uniformData) {
    const c = e._uniformData[u];
    a[u] = {
      location: r.getUniformLocation(s, u),
      value: Oe(c.type, c.size)
    };
  }
  return new mt(s, a);
}
const B = {
  textureCount: 0,
  blockIndex: 0
}, me = class me2 {
  constructor(e) {
    this._activeProgram = null, this._programDataHash = /* @__PURE__ */ Object.create(null), this._shaderSyncFunctions = /* @__PURE__ */ Object.create(null), this._renderer = e;
  }
  contextChange(e) {
    this._gl = e, this._programDataHash = /* @__PURE__ */ Object.create(null), this._shaderSyncFunctions = /* @__PURE__ */ Object.create(null), this._activeProgram = null;
  }
  /**
   * Changes the current shader to the one given in parameter.
   * @param shader - the new shader
   * @param skipSync - false if the shader should automatically sync its uniforms.
   * @returns the glProgram that belongs to the shader.
   */
  bind(e, t) {
    if (this._setProgram(e.glProgram), t) return;
    B.textureCount = 0, B.blockIndex = 0;
    let n = this._shaderSyncFunctions[e.glProgram._key];
    n || (n = this._shaderSyncFunctions[e.glProgram._key] = this._generateShaderSync(e, this)), this._renderer.buffer.nextBindBase(!!e.glProgram.transformFeedbackVaryings), n(this._renderer, e, B);
  }
  /**
   * Updates the uniform group.
   * @param uniformGroup - the uniform group to update
   */
  updateUniformGroup(e) {
    this._renderer.uniformGroup.updateUniformGroup(e, this._activeProgram, B);
  }
  /**
   * Binds a uniform block to the shader.
   * @param uniformGroup - the uniform group to bind
   * @param name - the name of the uniform block
   * @param index - the index of the uniform block
   */
  bindUniformBlock(e, t, n = 0) {
    const s = this._renderer.buffer, i = this._getProgramData(this._activeProgram), a = e._bufferResource;
    a || this._renderer.ubo.updateUniformGroup(e);
    const o = e.buffer, u = s.updateBuffer(o), c = s.freeLocationForBufferBase(u);
    if (a) {
      const { offset: h, size: f } = e;
      h === 0 && f === o.data.byteLength ? s.bindBufferBase(u, c) : s.bindBufferRange(u, c, h);
    } else s.getLastBindBaseLocation(u) !== c && s.bindBufferBase(u, c);
    const _ = this._activeProgram._uniformBlockData[t].index;
    i.uniformBlockBindings[n] !== c && (i.uniformBlockBindings[n] = c, this._renderer.gl.uniformBlockBinding(i.program, _, c));
  }
  _setProgram(e) {
    if (this._activeProgram === e) return;
    this._activeProgram = e;
    const t = this._getProgramData(e);
    this._gl.useProgram(t.program);
  }
  /**
   * @param program - the program to get the data for
   * @internal
   */
  _getProgramData(e) {
    return this._programDataHash[e._key] || this._createProgramData(e);
  }
  _createProgramData(e) {
    const t = e._key;
    return this._programDataHash[t] = xt(this._gl, e), this._programDataHash[t];
  }
  destroy() {
    for (const e of Object.keys(this._programDataHash))
      this._programDataHash[e].destroy();
    this._programDataHash = null, this._shaderSyncFunctions = null, this._activeProgram = null, this._renderer = null, this._gl = null;
  }
  /**
   * Creates a function that can be executed that will sync the shader as efficiently as possible.
   * Overridden by the unsafe eval package if you don't want eval used in your project.
   * @param shader - the shader to generate the sync function for
   * @param shaderSystem - the shader system to use
   * @returns - the generated sync function
   * @ignore
   */
  _generateShaderSync(e, t) {
    return dt(e, t);
  }
  resetState() {
    this._activeProgram = null;
  }
};
me.extension = {
  type: [
    E.WebGLSystem
  ],
  name: "shader"
};
let z = me;
const St = {
  f32: `if (cv !== v) {
            cu.value = v;
            gl.uniform1f(location, v);
        }`,
  "vec2<f32>": `if (cv[0] !== v[0] || cv[1] !== v[1]) {
            cv[0] = v[0];
            cv[1] = v[1];
            gl.uniform2f(location, v[0], v[1]);
        }`,
  "vec3<f32>": `if (cv[0] !== v[0] || cv[1] !== v[1] || cv[2] !== v[2]) {
            cv[0] = v[0];
            cv[1] = v[1];
            cv[2] = v[2];
            gl.uniform3f(location, v[0], v[1], v[2]);
        }`,
  "vec4<f32>": `if (cv[0] !== v[0] || cv[1] !== v[1] || cv[2] !== v[2] || cv[3] !== v[3]) {
            cv[0] = v[0];
            cv[1] = v[1];
            cv[2] = v[2];
            cv[3] = v[3];
            gl.uniform4f(location, v[0], v[1], v[2], v[3]);
        }`,
  i32: `if (cv !== v) {
            cu.value = v;
            gl.uniform1i(location, v);
        }`,
  "vec2<i32>": `if (cv[0] !== v[0] || cv[1] !== v[1]) {
            cv[0] = v[0];
            cv[1] = v[1];
            gl.uniform2i(location, v[0], v[1]);
        }`,
  "vec3<i32>": `if (cv[0] !== v[0] || cv[1] !== v[1] || cv[2] !== v[2]) {
            cv[0] = v[0];
            cv[1] = v[1];
            cv[2] = v[2];
            gl.uniform3i(location, v[0], v[1], v[2]);
        }`,
  "vec4<i32>": `if (cv[0] !== v[0] || cv[1] !== v[1] || cv[2] !== v[2] || cv[3] !== v[3]) {
            cv[0] = v[0];
            cv[1] = v[1];
            cv[2] = v[2];
            cv[3] = v[3];
            gl.uniform4i(location, v[0], v[1], v[2], v[3]);
        }`,
  u32: `if (cv !== v) {
            cu.value = v;
            gl.uniform1ui(location, v);
        }`,
  "vec2<u32>": `if (cv[0] !== v[0] || cv[1] !== v[1]) {
            cv[0] = v[0];
            cv[1] = v[1];
            gl.uniform2ui(location, v[0], v[1]);
        }`,
  "vec3<u32>": `if (cv[0] !== v[0] || cv[1] !== v[1] || cv[2] !== v[2]) {
            cv[0] = v[0];
            cv[1] = v[1];
            cv[2] = v[2];
            gl.uniform3ui(location, v[0], v[1], v[2]);
        }`,
  "vec4<u32>": `if (cv[0] !== v[0] || cv[1] !== v[1] || cv[2] !== v[2] || cv[3] !== v[3]) {
            cv[0] = v[0];
            cv[1] = v[1];
            cv[2] = v[2];
            cv[3] = v[3];
            gl.uniform4ui(location, v[0], v[1], v[2], v[3]);
        }`,
  bool: `if (cv !== v) {
            cu.value = v;
            gl.uniform1i(location, v);
        }`,
  "vec2<bool>": `if (cv[0] !== v[0] || cv[1] !== v[1]) {
            cv[0] = v[0];
            cv[1] = v[1];
            gl.uniform2i(location, v[0], v[1]);
        }`,
  "vec3<bool>": `if (cv[0] !== v[0] || cv[1] !== v[1] || cv[2] !== v[2]) {
            cv[0] = v[0];
            cv[1] = v[1];
            cv[2] = v[2];
            gl.uniform3i(location, v[0], v[1], v[2]);
        }`,
  "vec4<bool>": `if (cv[0] !== v[0] || cv[1] !== v[1] || cv[2] !== v[2] || cv[3] !== v[3]) {
            cv[0] = v[0];
            cv[1] = v[1];
            cv[2] = v[2];
            cv[3] = v[3];
            gl.uniform4i(location, v[0], v[1], v[2], v[3]);
        }`,
  "mat2x2<f32>": "gl.uniformMatrix2fv(location, false, v);",
  "mat3x3<f32>": "gl.uniformMatrix3fv(location, false, v);",
  "mat4x4<f32>": "gl.uniformMatrix4fv(location, false, v);"
}, vt = {
  f32: "gl.uniform1fv(location, v);",
  "vec2<f32>": "gl.uniform2fv(location, v);",
  "vec3<f32>": "gl.uniform3fv(location, v);",
  "vec4<f32>": "gl.uniform4fv(location, v);",
  "mat2x2<f32>": "gl.uniformMatrix2fv(location, false, v);",
  "mat3x3<f32>": "gl.uniformMatrix3fv(location, false, v);",
  "mat4x4<f32>": "gl.uniformMatrix4fv(location, false, v);",
  i32: "gl.uniform1iv(location, v);",
  "vec2<i32>": "gl.uniform2iv(location, v);",
  "vec3<i32>": "gl.uniform3iv(location, v);",
  "vec4<i32>": "gl.uniform4iv(location, v);",
  u32: "gl.uniform1iv(location, v);",
  "vec2<u32>": "gl.uniform2iv(location, v);",
  "vec3<u32>": "gl.uniform3iv(location, v);",
  "vec4<u32>": "gl.uniform4iv(location, v);",
  bool: "gl.uniform1iv(location, v);",
  "vec2<bool>": "gl.uniform2iv(location, v);",
  "vec3<bool>": "gl.uniform3iv(location, v);",
  "vec4<bool>": "gl.uniform4iv(location, v);"
};
function At(r, e) {
  const t = [`
        var v = null;
        var cv = null;
        var cu = null;
        var t = 0;
        var gl = renderer.gl;
        var name = null;
    `];
  for (const n in r.uniforms) {
    if (!e[n]) {
      r.uniforms[n] instanceof _e$1 ? r.uniforms[n].ubo ? t.push(`
                        renderer.shader.bindUniformBlock(uv.${n}, "${n}");
                    `) : t.push(`
                        renderer.shader.updateUniformGroup(uv.${n});
                    `) : r.uniforms[n] instanceof Qt$1 && t.push(`
                        renderer.shader.bindBufferResource(uv.${n}, "${n}");
                    `);
      continue;
    }
    const s = r.uniformStructures[n];
    let i = false;
    for (let a = 0; a < L$1.length; a++) {
      const o = L$1[a];
      if (s.type === o.type && o.test(s)) {
        t.push(`name = "${n}";`, L$1[a].uniform), i = true;
        break;
      }
    }
    if (!i) {
      const o = (s.size === 1 ? St : vt)[s.type].replace("location", `ud["${n}"].location`);
      t.push(`
            cu = ud["${n}"];
            cv = cu.value;
            v = uv["${n}"];
            ${o};`);
    }
  }
  return new Function("ud", "uv", "renderer", "syncData", t.join(`
`));
}
const Ee = class Ee2 {
  /** @param renderer - The renderer this System works for. */
  constructor(e) {
    this._cache = {}, this._uniformGroupSyncHash = {}, this._renderer = e, this.gl = null, this._cache = {};
  }
  contextChange(e) {
    this.gl = e;
  }
  /**
   * Uploads the uniforms values to the currently bound shader.
   * @param group - the uniforms values that be applied to the current shader
   * @param program
   * @param syncData
   * @param syncData.textureCount
   */
  updateUniformGroup(e, t, n) {
    const s = this._renderer.shader._getProgramData(t);
    (!e.isStatic || e._dirtyId !== s.uniformDirtyGroups[e.uid]) && (s.uniformDirtyGroups[e.uid] = e._dirtyId, this._getUniformSyncFunction(e, t)(s.uniformData, e.uniforms, this._renderer, n));
  }
  /**
   * Overridable by the pixi.js/unsafe-eval package to use static syncUniforms instead.
   * @param group
   * @param program
   */
  _getUniformSyncFunction(e, t) {
    var n;
    return ((n = this._uniformGroupSyncHash[e._signature]) == null ? void 0 : n[t._key]) || this._createUniformSyncFunction(e, t);
  }
  _createUniformSyncFunction(e, t) {
    const n = this._uniformGroupSyncHash[e._signature] || (this._uniformGroupSyncHash[e._signature] = {}), s = this._getSignature(e, t._uniformData, "u");
    return this._cache[s] || (this._cache[s] = this._generateUniformsSync(e, t._uniformData)), n[t._key] = this._cache[s], n[t._key];
  }
  _generateUniformsSync(e, t) {
    return At(e, t);
  }
  /**
   * Takes a uniform group and data and generates a unique signature for them.
   * @param group - The uniform group to get signature of
   * @param group.uniforms
   * @param uniformData - Uniform information generated by the shader
   * @param preFix
   * @returns Unique signature of the uniform group
   */
  _getSignature(e, t, n) {
    const s = e.uniforms, i = [`${n}-`];
    for (const a in s)
      i.push(a), t[a] && i.push(t[a].type);
    return i.join("-");
  }
  /** Destroys this System and removes all its textures. */
  destroy() {
    this._renderer = null, this._cache = null;
  }
};
Ee.extension = {
  type: [
    E.WebGLSystem
  ],
  name: "uniformGroup"
};
let q = Ee;
function Bt(r) {
  const e = {};
  if (e.normal = [r.ONE, r.ONE_MINUS_SRC_ALPHA], e.add = [r.ONE, r.ONE], e.multiply = [r.DST_COLOR, r.ONE_MINUS_SRC_ALPHA, r.ONE, r.ONE_MINUS_SRC_ALPHA], e.screen = [r.ONE, r.ONE_MINUS_SRC_COLOR, r.ONE, r.ONE_MINUS_SRC_ALPHA], e.none = [0, 0], e["normal-npm"] = [r.SRC_ALPHA, r.ONE_MINUS_SRC_ALPHA, r.ONE, r.ONE_MINUS_SRC_ALPHA], e["add-npm"] = [r.SRC_ALPHA, r.ONE, r.ONE, r.ONE], e["screen-npm"] = [r.SRC_ALPHA, r.ONE_MINUS_SRC_COLOR, r.ONE, r.ONE_MINUS_SRC_ALPHA], e.erase = [r.ZERO, r.ONE_MINUS_SRC_ALPHA], !(r instanceof X$1.get().getWebGLRenderingContext()))
    e.min = [r.ONE, r.ONE, r.ONE, r.ONE, r.MIN, r.MIN], e.max = [r.ONE, r.ONE, r.ONE, r.ONE, r.MAX, r.MAX];
  else {
    const n = r.getExtension("EXT_blend_minmax");
    n && (e.min = [r.ONE, r.ONE, r.ONE, r.ONE, n.MIN_EXT, n.MIN_EXT], e.max = [r.ONE, r.ONE, r.ONE, r.ONE, n.MAX_EXT, n.MAX_EXT]);
  }
  return e;
}
const Nt = 0, Ct = 1, Dt = 2, It = 3, yt = 4, Ut = 5, S = class S2 {
  constructor(e) {
    this._invertFrontFace = false, this.gl = null, this.stateId = 0, this.polygonOffset = 0, this.blendMode = "none", this._blendEq = false, this.map = [], this.map[Nt] = this.setBlend, this.map[Ct] = this.setOffset, this.map[Dt] = this.setCullFace, this.map[It] = this.setDepthTest, this.map[yt] = this.setFrontFace, this.map[Ut] = this.setDepthMask, this.checks = [], this.defaultState = me$1.for2d(), e.renderTarget.onRenderTargetChange.add(this);
  }
  onRenderTargetChange(e) {
    this._invertFrontFace = !e.isRoot, this._cullFace ? this.setFrontFace(this._frontFace) : this._frontFaceDirty = true;
  }
  contextChange(e) {
    this.gl = e, this.blendModesMap = Bt(e), this.resetState();
  }
  /**
   * Sets the current state
   * @param {*} state - The state to set.
   */
  set(e) {
    if (e || (e = this.defaultState), this.stateId !== e.data) {
      let t = this.stateId ^ e.data, n = 0;
      for (; t; )
        t & 1 && this.map[n].call(this, !!(e.data & 1 << n)), t >>= 1, n++;
      this.stateId = e.data;
    }
    for (let t = 0; t < this.checks.length; t++)
      this.checks[t](this, e);
  }
  /**
   * Sets the state, when previous state is unknown.
   * @param {*} state - The state to set
   */
  forceState(e) {
    e || (e = this.defaultState);
    for (let t = 0; t < this.map.length; t++)
      this.map[t].call(this, !!(e.data & 1 << t));
    for (let t = 0; t < this.checks.length; t++)
      this.checks[t](this, e);
    this.stateId = e.data;
  }
  /**
   * Sets whether to enable or disable blending.
   * @param value - Turn on or off WebGl blending.
   */
  setBlend(e) {
    this._updateCheck(S2._checkBlendMode, e), this.gl[e ? "enable" : "disable"](this.gl.BLEND);
  }
  /**
   * Sets whether to enable or disable polygon offset fill.
   * @param value - Turn on or off webgl polygon offset testing.
   */
  setOffset(e) {
    this._updateCheck(S2._checkPolygonOffset, e), this.gl[e ? "enable" : "disable"](this.gl.POLYGON_OFFSET_FILL);
  }
  /**
   * Sets whether to enable or disable depth test.
   * @param value - Turn on or off webgl depth testing.
   */
  setDepthTest(e) {
    this.gl[e ? "enable" : "disable"](this.gl.DEPTH_TEST);
  }
  /**
   * Sets whether to enable or disable depth mask.
   * @param value - Turn on or off webgl depth mask.
   */
  setDepthMask(e) {
    this.gl.depthMask(e);
  }
  /**
   * Sets whether to enable or disable cull face.
   * @param {boolean} value - Turn on or off webgl cull face.
   */
  setCullFace(e) {
    this._cullFace = e, this.gl[e ? "enable" : "disable"](this.gl.CULL_FACE), this._cullFace && this._frontFaceDirty && this.setFrontFace(this._frontFace);
  }
  /**
   * Sets the gl front face.
   * @param {boolean} value - true is clockwise and false is counter-clockwise
   */
  setFrontFace(e) {
    this._frontFace = e, this._frontFaceDirty = false;
    const t = this._invertFrontFace ? !e : e;
    this._glFrontFace !== t && (this._glFrontFace = t, this.gl.frontFace(this.gl[t ? "CW" : "CCW"]));
  }
  /**
   * Sets the blend mode.
   * @param {number} value - The blend mode to set to.
   */
  setBlendMode(e) {
    if (this.blendModesMap[e] || (e = "normal"), e === this.blendMode)
      return;
    this.blendMode = e;
    const t = this.blendModesMap[e], n = this.gl;
    t.length === 2 ? n.blendFunc(t[0], t[1]) : n.blendFuncSeparate(t[0], t[1], t[2], t[3]), t.length === 6 ? (this._blendEq = true, n.blendEquationSeparate(t[4], t[5])) : this._blendEq && (this._blendEq = false, n.blendEquationSeparate(n.FUNC_ADD, n.FUNC_ADD));
  }
  /**
   * Sets the polygon offset.
   * @param {number} value - the polygon offset
   * @param {number} scale - the polygon offset scale
   */
  setPolygonOffset(e, t) {
    this.gl.polygonOffset(e, t);
  }
  /** Resets all the logic and disables the VAOs. */
  resetState() {
    this._glFrontFace = false, this._frontFace = false, this._cullFace = false, this._frontFaceDirty = false, this._invertFrontFace = false, this.gl.frontFace(this.gl.CCW), this.gl.pixelStorei(this.gl.UNPACK_FLIP_Y_WEBGL, false), this.forceState(this.defaultState), this._blendEq = true, this.blendMode = "", this.setBlendMode("normal");
  }
  /**
   * Checks to see which updates should be checked based on which settings have been activated.
   *
   * For example, if blend is enabled then we should check the blend modes each time the state is changed
   * or if polygon fill is activated then we need to check if the polygon offset changes.
   * The idea is that we only check what we have too.
   * @param func - the checking function to add or remove
   * @param value - should the check function be added or removed.
   */
  _updateCheck(e, t) {
    const n = this.checks.indexOf(e);
    t && n === -1 ? this.checks.push(e) : !t && n !== -1 && this.checks.splice(n, 1);
  }
  /**
   * A private little wrapper function that we call to check the blend mode.
   * @param system - the System to perform the state check on
   * @param state - the state that the blendMode will pulled from
   */
  static _checkBlendMode(e, t) {
    e.setBlendMode(t.blendMode);
  }
  /**
   * A private little wrapper function that we call to check the polygon offset.
   * @param system - the System to perform the state check on
   * @param state - the state that the blendMode will pulled from
   */
  static _checkPolygonOffset(e, t) {
    e.setPolygonOffset(1, t.polygonOffset);
  }
  /** @ignore */
  destroy() {
    this.gl = null, this.checks.length = 0;
  }
};
S.extension = {
  type: [
    E.WebGLSystem
  ],
  name: "state"
};
let Z = S;
class Ft {
  constructor(e) {
    this.target = ne.TEXTURE_2D, this._layerInitMask = 0, this.texture = e, this.width = -1, this.height = -1, this.type = l.UNSIGNED_BYTE, this.internalFormat = H.RGBA, this.format = H.RGBA, this.samplerType = 0;
  }
  destroy() {
  }
}
const Ot = {
  id: "buffer",
  upload(r, e, t, n, s, i = false) {
    const a = s || e.target;
    !i && e.width === r.width && e.height === r.height ? t.texSubImage2D(
      a,
      0,
      0,
      0,
      r.width,
      r.height,
      e.format,
      e.type,
      r.resource
    ) : t.texImage2D(
      a,
      0,
      e.internalFormat,
      r.width,
      r.height,
      0,
      e.format,
      e.type,
      r.resource
    ), e.width = r.width, e.height = r.height;
  }
}, Pt = {
  "bc1-rgba-unorm": true,
  "bc1-rgba-unorm-srgb": true,
  "bc2-rgba-unorm": true,
  "bc2-rgba-unorm-srgb": true,
  "bc3-rgba-unorm": true,
  "bc3-rgba-unorm-srgb": true,
  "bc4-r-unorm": true,
  "bc4-r-snorm": true,
  "bc5-rg-unorm": true,
  "bc5-rg-snorm": true,
  "bc6h-rgb-ufloat": true,
  "bc6h-rgb-float": true,
  "bc7-rgba-unorm": true,
  "bc7-rgba-unorm-srgb": true,
  // ETC2 compressed formats usable if "texture-compression-etc2" is both
  // supported by the device/user agent and enabled in requestDevice.
  "etc2-rgb8unorm": true,
  "etc2-rgb8unorm-srgb": true,
  "etc2-rgb8a1unorm": true,
  "etc2-rgb8a1unorm-srgb": true,
  "etc2-rgba8unorm": true,
  "etc2-rgba8unorm-srgb": true,
  "eac-r11unorm": true,
  "eac-r11snorm": true,
  "eac-rg11unorm": true,
  "eac-rg11snorm": true,
  // ASTC compressed formats usable if "texture-compression-astc" is both
  // supported by the device/user agent and enabled in requestDevice.
  "astc-4x4-unorm": true,
  "astc-4x4-unorm-srgb": true,
  "astc-5x4-unorm": true,
  "astc-5x4-unorm-srgb": true,
  "astc-5x5-unorm": true,
  "astc-5x5-unorm-srgb": true,
  "astc-6x5-unorm": true,
  "astc-6x5-unorm-srgb": true,
  "astc-6x6-unorm": true,
  "astc-6x6-unorm-srgb": true,
  "astc-8x5-unorm": true,
  "astc-8x5-unorm-srgb": true,
  "astc-8x6-unorm": true,
  "astc-8x6-unorm-srgb": true,
  "astc-8x8-unorm": true,
  "astc-8x8-unorm-srgb": true,
  "astc-10x5-unorm": true,
  "astc-10x5-unorm-srgb": true,
  "astc-10x6-unorm": true,
  "astc-10x6-unorm-srgb": true,
  "astc-10x8-unorm": true,
  "astc-10x8-unorm-srgb": true,
  "astc-10x10-unorm": true,
  "astc-10x10-unorm-srgb": true,
  "astc-12x10-unorm": true,
  "astc-12x10-unorm-srgb": true,
  "astc-12x12-unorm": true,
  "astc-12x12-unorm-srgb": true
}, Gt = {
  id: "compressed",
  upload(r, e, t, n, s, i) {
    const a = s ?? e.target;
    t.pixelStorei(t.UNPACK_ALIGNMENT, 4);
    let o = r.pixelWidth, u = r.pixelHeight;
    const c = !!Pt[r.format];
    for (let _ = 0; _ < r.resource.length; _++) {
      const h = r.resource[_];
      c ? t.compressedTexImage2D(
        a,
        _,
        e.internalFormat,
        o,
        u,
        0,
        h
      ) : t.texImage2D(
        a,
        _,
        e.internalFormat,
        o,
        u,
        0,
        e.format,
        e.type,
        h
      ), o = Math.max(o >> 1, 1), u = Math.max(u >> 1, 1);
    }
  }
}, Se = ["right", "left", "top", "bottom", "front", "back"];
function Mt(r) {
  return {
    id: "cube",
    upload(e, t, n, s) {
      const i = e.faces;
      for (let a = 0; a < Se.length; a++) {
        const o = Se[a], u = i[o];
        (r[u.uploadMethodId] || r.image).upload(
          u,
          t,
          n,
          s,
          // Use the face target for the current face. cube faces ids go up 1 so
          // GL_TARGETS.TEXTURE_CUBE_MAP_POSITIVE_X + i addresses the i'th face target.
          ne.TEXTURE_CUBE_MAP_POSITIVE_X + a,
          // Force allocation for the first upload of each face.
          (t._layerInitMask & 1 << a) === 0
        ), t._layerInitMask |= 1 << a;
      }
      t.width = e.pixelWidth, t.height = e.pixelHeight;
    }
  };
}
const Ge = {
  id: "image",
  upload(r, e, t, n, s, i = false) {
    const a = s || e.target, o = r.pixelWidth, u = r.pixelHeight, c = r.resourceWidth, _ = r.resourceHeight, h = n === 2, f = i || e.width !== o || e.height !== u, m = c >= o && _ >= u, b = r.resource;
    (h ? Lt : wt)(
      t,
      a,
      e,
      o,
      u,
      c,
      _,
      b,
      f,
      m
    ), e.width = o, e.height = u;
  }
};
function Lt(r, e, t, n, s, i, a, o, u, c) {
  if (!c) {
    u && r.texImage2D(
      e,
      0,
      t.internalFormat,
      n,
      s,
      0,
      t.format,
      t.type,
      null
    ), r.texSubImage2D(
      e,
      0,
      0,
      0,
      i,
      a,
      t.format,
      t.type,
      o
    );
    return;
  }
  if (!u) {
    r.texSubImage2D(
      e,
      0,
      0,
      0,
      t.format,
      t.type,
      o
    );
    return;
  }
  r.texImage2D(
    e,
    0,
    t.internalFormat,
    n,
    s,
    0,
    t.format,
    t.type,
    o
  );
}
function wt(r, e, t, n, s, i, a, o, u, c) {
  if (!c) {
    u && r.texImage2D(
      e,
      0,
      t.internalFormat,
      n,
      s,
      0,
      t.format,
      t.type,
      null
    ), r.texSubImage2D(
      e,
      0,
      0,
      0,
      t.format,
      t.type,
      o
    );
    return;
  }
  if (!u) {
    r.texSubImage2D(
      e,
      0,
      0,
      0,
      t.format,
      t.type,
      o
    );
    return;
  }
  r.texImage2D(
    e,
    0,
    t.internalFormat,
    t.format,
    t.type,
    o
  );
}
function Ht() {
  const { userAgent: r } = X$1.get().getNavigator();
  return /^((?!chrome|android).)*safari/i.test(r);
}
const Vt = Ht(), Xt = {
  id: "video",
  upload(r, e, t, n, s, i = Vt) {
    if (!r.isValid) {
      const a = s ?? e.target;
      t.texImage2D(
        a,
        0,
        e.internalFormat,
        1,
        1,
        0,
        e.format,
        e.type,
        null
      );
      return;
    }
    Ge.upload(r, e, t, n, s, i);
  }
}, ve = {
  linear: 9729,
  nearest: 9728
}, kt = {
  linear: {
    linear: 9987,
    nearest: 9985
  },
  nearest: {
    linear: 9986,
    nearest: 9984
  }
}, O = {
  "clamp-to-edge": 33071,
  repeat: 10497,
  "mirror-repeat": 33648
}, Wt = {
  never: 512,
  less: 513,
  equal: 514,
  "less-equal": 515,
  greater: 516,
  "not-equal": 517,
  "greater-equal": 518,
  always: 519
};
function Ae(r, e, t, n, s, i, a, o) {
  const u = i;
  if (!o || r.addressModeU !== "repeat" || r.addressModeV !== "repeat" || r.addressModeW !== "repeat") {
    const c = O[a ? "clamp-to-edge" : r.addressModeU], _ = O[a ? "clamp-to-edge" : r.addressModeV], h = O[a ? "clamp-to-edge" : r.addressModeW];
    e[s](u, e.TEXTURE_WRAP_S, c), e[s](u, e.TEXTURE_WRAP_T, _), e.TEXTURE_WRAP_R && e[s](u, e.TEXTURE_WRAP_R, h);
  }
  if ((!o || r.magFilter !== "linear") && e[s](u, e.TEXTURE_MAG_FILTER, ve[r.magFilter]), t) {
    if (!o || r.mipmapFilter !== "linear") {
      const c = kt[r.minFilter][r.mipmapFilter];
      e[s](u, e.TEXTURE_MIN_FILTER, c);
    }
  } else
    e[s](u, e.TEXTURE_MIN_FILTER, ve[r.minFilter]);
  if (n && r.maxAnisotropy > 1) {
    const c = Math.min(r.maxAnisotropy, e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT));
    e[s](u, n.TEXTURE_MAX_ANISOTROPY_EXT, c);
  }
  r.compare && e[s](u, e.TEXTURE_COMPARE_FUNC, Wt[r.compare]);
}
function jt(r) {
  return {
    // 8-bit formats
    r8unorm: r.RED,
    r8snorm: r.RED,
    r8uint: r.RED,
    r8sint: r.RED,
    // 16-bit formats
    r16uint: r.RED,
    r16sint: r.RED,
    r16float: r.RED,
    rg8unorm: r.RG,
    rg8snorm: r.RG,
    rg8uint: r.RG,
    rg8sint: r.RG,
    // 32-bit formats
    r32uint: r.RED,
    r32sint: r.RED,
    r32float: r.RED,
    rg16uint: r.RG,
    rg16sint: r.RG,
    rg16float: r.RG,
    rgba8unorm: r.RGBA,
    "rgba8unorm-srgb": r.RGBA,
    // Packed 32-bit formats
    rgba8snorm: r.RGBA,
    rgba8uint: r.RGBA,
    rgba8sint: r.RGBA,
    bgra8unorm: r.RGBA,
    "bgra8unorm-srgb": r.RGBA,
    rgb9e5ufloat: r.RGB,
    rgb10a2unorm: r.RGBA,
    rg11b10ufloat: r.RGB,
    // 64-bit formats
    rg32uint: r.RG,
    rg32sint: r.RG,
    rg32float: r.RG,
    rgba16uint: r.RGBA,
    rgba16sint: r.RGBA,
    rgba16float: r.RGBA,
    // 128-bit formats
    rgba32uint: r.RGBA,
    rgba32sint: r.RGBA,
    rgba32float: r.RGBA,
    // Depth/stencil formats
    stencil8: r.STENCIL_INDEX8,
    depth16unorm: r.DEPTH_COMPONENT,
    depth24plus: r.DEPTH_COMPONENT,
    "depth24plus-stencil8": r.DEPTH_STENCIL,
    depth32float: r.DEPTH_COMPONENT,
    "depth32float-stencil8": r.DEPTH_STENCIL
  };
}
function Kt(r, e) {
  let t = {}, n = r.RGBA;
  return r instanceof X$1.get().getWebGLRenderingContext() ? e.srgb && (t = {
    "rgba8unorm-srgb": e.srgb.SRGB8_ALPHA8_EXT,
    "bgra8unorm-srgb": e.srgb.SRGB8_ALPHA8_EXT
  }) : (t = {
    "rgba8unorm-srgb": r.SRGB8_ALPHA8,
    "bgra8unorm-srgb": r.SRGB8_ALPHA8
  }, n = r.RGBA8), {
    // 8-bit formats
    r8unorm: r.R8,
    r8snorm: r.R8_SNORM,
    r8uint: r.R8UI,
    r8sint: r.R8I,
    // 16-bit formats
    r16uint: r.R16UI,
    r16sint: r.R16I,
    r16float: r.R16F,
    rg8unorm: r.RG8,
    rg8snorm: r.RG8_SNORM,
    rg8uint: r.RG8UI,
    rg8sint: r.RG8I,
    // 32-bit formats
    r32uint: r.R32UI,
    r32sint: r.R32I,
    r32float: r.R32F,
    rg16uint: r.RG16UI,
    rg16sint: r.RG16I,
    rg16float: r.RG16F,
    rgba8unorm: r.RGBA,
    ...t,
    // Packed 32-bit formats
    rgba8snorm: r.RGBA8_SNORM,
    rgba8uint: r.RGBA8UI,
    rgba8sint: r.RGBA8I,
    bgra8unorm: n,
    rgb9e5ufloat: r.RGB9_E5,
    rgb10a2unorm: r.RGB10_A2,
    rg11b10ufloat: r.R11F_G11F_B10F,
    // 64-bit formats
    rg32uint: r.RG32UI,
    rg32sint: r.RG32I,
    rg32float: r.RG32F,
    rgba16uint: r.RGBA16UI,
    rgba16sint: r.RGBA16I,
    rgba16float: r.RGBA16F,
    // 128-bit formats
    rgba32uint: r.RGBA32UI,
    rgba32sint: r.RGBA32I,
    rgba32float: r.RGBA32F,
    // Depth/stencil formats
    stencil8: r.STENCIL_INDEX8,
    depth16unorm: r.DEPTH_COMPONENT16,
    depth24plus: r.DEPTH_COMPONENT24,
    "depth24plus-stencil8": r.DEPTH24_STENCIL8,
    depth32float: r.DEPTH_COMPONENT32F,
    "depth32float-stencil8": r.DEPTH32F_STENCIL8,
    // Compressed formats
    ...e.s3tc ? {
      "bc1-rgba-unorm": e.s3tc.COMPRESSED_RGBA_S3TC_DXT1_EXT,
      "bc2-rgba-unorm": e.s3tc.COMPRESSED_RGBA_S3TC_DXT3_EXT,
      "bc3-rgba-unorm": e.s3tc.COMPRESSED_RGBA_S3TC_DXT5_EXT
    } : {},
    ...e.s3tc_sRGB ? {
      "bc1-rgba-unorm-srgb": e.s3tc_sRGB.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT,
      "bc2-rgba-unorm-srgb": e.s3tc_sRGB.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT,
      "bc3-rgba-unorm-srgb": e.s3tc_sRGB.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT
    } : {},
    ...e.rgtc ? {
      "bc4-r-unorm": e.rgtc.COMPRESSED_RED_RGTC1_EXT,
      "bc4-r-snorm": e.rgtc.COMPRESSED_SIGNED_RED_RGTC1_EXT,
      "bc5-rg-unorm": e.rgtc.COMPRESSED_RED_GREEN_RGTC2_EXT,
      "bc5-rg-snorm": e.rgtc.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT
    } : {},
    ...e.bptc ? {
      "bc6h-rgb-float": e.bptc.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT,
      "bc6h-rgb-ufloat": e.bptc.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT,
      "bc7-rgba-unorm": e.bptc.COMPRESSED_RGBA_BPTC_UNORM_EXT,
      "bc7-rgba-unorm-srgb": e.bptc.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT
    } : {},
    ...e.etc ? {
      "etc2-rgb8unorm": e.etc.COMPRESSED_RGB8_ETC2,
      "etc2-rgb8unorm-srgb": e.etc.COMPRESSED_SRGB8_ETC2,
      "etc2-rgb8a1unorm": e.etc.COMPRESSED_RGB8_PUNCHTHROUGH_ALPHA1_ETC2,
      "etc2-rgb8a1unorm-srgb": e.etc.COMPRESSED_SRGB8_PUNCHTHROUGH_ALPHA1_ETC2,
      "etc2-rgba8unorm": e.etc.COMPRESSED_RGBA8_ETC2_EAC,
      "etc2-rgba8unorm-srgb": e.etc.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC,
      "eac-r11unorm": e.etc.COMPRESSED_R11_EAC,
      // 'eac-r11snorm'
      "eac-rg11unorm": e.etc.COMPRESSED_SIGNED_RG11_EAC
      // 'eac-rg11snorm'
    } : {},
    ...e.astc ? {
      "astc-4x4-unorm": e.astc.COMPRESSED_RGBA_ASTC_4x4_KHR,
      "astc-4x4-unorm-srgb": e.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR,
      "astc-5x4-unorm": e.astc.COMPRESSED_RGBA_ASTC_5x4_KHR,
      "astc-5x4-unorm-srgb": e.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR,
      "astc-5x5-unorm": e.astc.COMPRESSED_RGBA_ASTC_5x5_KHR,
      "astc-5x5-unorm-srgb": e.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR,
      "astc-6x5-unorm": e.astc.COMPRESSED_RGBA_ASTC_6x5_KHR,
      "astc-6x5-unorm-srgb": e.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR,
      "astc-6x6-unorm": e.astc.COMPRESSED_RGBA_ASTC_6x6_KHR,
      "astc-6x6-unorm-srgb": e.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR,
      "astc-8x5-unorm": e.astc.COMPRESSED_RGBA_ASTC_8x5_KHR,
      "astc-8x5-unorm-srgb": e.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR,
      "astc-8x6-unorm": e.astc.COMPRESSED_RGBA_ASTC_8x6_KHR,
      "astc-8x6-unorm-srgb": e.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR,
      "astc-8x8-unorm": e.astc.COMPRESSED_RGBA_ASTC_8x8_KHR,
      "astc-8x8-unorm-srgb": e.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR,
      "astc-10x5-unorm": e.astc.COMPRESSED_RGBA_ASTC_10x5_KHR,
      "astc-10x5-unorm-srgb": e.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR,
      "astc-10x6-unorm": e.astc.COMPRESSED_RGBA_ASTC_10x6_KHR,
      "astc-10x6-unorm-srgb": e.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR,
      "astc-10x8-unorm": e.astc.COMPRESSED_RGBA_ASTC_10x8_KHR,
      "astc-10x8-unorm-srgb": e.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR,
      "astc-10x10-unorm": e.astc.COMPRESSED_RGBA_ASTC_10x10_KHR,
      "astc-10x10-unorm-srgb": e.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR,
      "astc-12x10-unorm": e.astc.COMPRESSED_RGBA_ASTC_12x10_KHR,
      "astc-12x10-unorm-srgb": e.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR,
      "astc-12x12-unorm": e.astc.COMPRESSED_RGBA_ASTC_12x12_KHR,
      "astc-12x12-unorm-srgb": e.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR
    } : {}
  };
}
function $t(r) {
  return {
    // 8-bit formats
    r8unorm: r.UNSIGNED_BYTE,
    r8snorm: r.BYTE,
    r8uint: r.UNSIGNED_BYTE,
    r8sint: r.BYTE,
    // 16-bit formats
    r16uint: r.UNSIGNED_SHORT,
    r16sint: r.SHORT,
    r16float: r.HALF_FLOAT,
    rg8unorm: r.UNSIGNED_BYTE,
    rg8snorm: r.BYTE,
    rg8uint: r.UNSIGNED_BYTE,
    rg8sint: r.BYTE,
    // 32-bit formats
    r32uint: r.UNSIGNED_INT,
    r32sint: r.INT,
    r32float: r.FLOAT,
    rg16uint: r.UNSIGNED_SHORT,
    rg16sint: r.SHORT,
    rg16float: r.HALF_FLOAT,
    rgba8unorm: r.UNSIGNED_BYTE,
    "rgba8unorm-srgb": r.UNSIGNED_BYTE,
    // Packed 32-bit formats
    rgba8snorm: r.BYTE,
    rgba8uint: r.UNSIGNED_BYTE,
    rgba8sint: r.BYTE,
    bgra8unorm: r.UNSIGNED_BYTE,
    "bgra8unorm-srgb": r.UNSIGNED_BYTE,
    rgb9e5ufloat: r.UNSIGNED_INT_5_9_9_9_REV,
    rgb10a2unorm: r.UNSIGNED_INT_2_10_10_10_REV,
    rg11b10ufloat: r.UNSIGNED_INT_10F_11F_11F_REV,
    // 64-bit formats
    rg32uint: r.UNSIGNED_INT,
    rg32sint: r.INT,
    rg32float: r.FLOAT,
    rgba16uint: r.UNSIGNED_SHORT,
    rgba16sint: r.SHORT,
    rgba16float: r.HALF_FLOAT,
    // 128-bit formats
    rgba32uint: r.UNSIGNED_INT,
    rgba32sint: r.INT,
    rgba32float: r.FLOAT,
    // Depth/stencil formats
    stencil8: r.UNSIGNED_BYTE,
    depth16unorm: r.UNSIGNED_SHORT,
    depth24plus: r.UNSIGNED_INT,
    "depth24plus-stencil8": r.UNSIGNED_INT_24_8,
    depth32float: r.FLOAT,
    "depth32float-stencil8": r.FLOAT_32_UNSIGNED_INT_24_8_REV
  };
}
function Yt(r) {
  return {
    "2d": r.TEXTURE_2D,
    cube: r.TEXTURE_CUBE_MAP,
    "1d": null,
    // WebGL2 only
    "3d": (r == null ? void 0 : r.TEXTURE_3D) || null,
    "2d-array": (r == null ? void 0 : r.TEXTURE_2D_ARRAY) || null,
    "cube-array": (r == null ? void 0 : r.TEXTURE_CUBE_MAP_ARRAY) || null
  };
}
const zt = 4, be = class be2 {
  constructor(e) {
    this._glSamplers = /* @__PURE__ */ Object.create(null), this._boundTextures = [], this._activeTextureLocation = -1, this._boundSamplers = /* @__PURE__ */ Object.create(null), this._premultiplyAlpha = false, this._useSeparateSamplers = false, this._renderer = e, this._managedTextures = new xe$1({
      renderer: e,
      type: "resource",
      onUnload: this.onSourceUnload.bind(this),
      name: "glTexture"
    });
    const t = {
      image: Ge,
      buffer: Ot,
      video: Xt,
      compressed: Gt
    };
    this._uploads = {
      ...t,
      cube: Mt(t)
    };
  }
  /**
   * @deprecated since 8.15.0
   */
  get managedTextures() {
    return Object.values(this._managedTextures.items);
  }
  contextChange(e) {
    this._gl = e, this._mapFormatToInternalFormat || (this._mapFormatToInternalFormat = Kt(e, this._renderer.context.extensions), this._mapFormatToType = $t(e), this._mapFormatToFormat = jt(e), this._mapViewDimensionToGlTarget = Yt(e)), this._managedTextures.removeAll(true), this._glSamplers = /* @__PURE__ */ Object.create(null), this._boundSamplers = /* @__PURE__ */ Object.create(null), this._premultiplyAlpha = false;
    for (let t = 0; t < 16; t++)
      this.bind(B$1.EMPTY, t);
  }
  /**
   * Initializes a texture source, if it has already been initialized nothing will happen.
   * @param source - The texture source to initialize.
   * @returns The initialized texture source.
   */
  initSource(e) {
    this.bind(e);
  }
  bind(e, t = 0) {
    const n = e.source;
    e ? (this.bindSource(n, t), this._useSeparateSamplers && this._bindSampler(n.style, t)) : (this.bindSource(null, t), this._useSeparateSamplers && this._bindSampler(null, t));
  }
  bindSource(e, t = 0) {
    const n = this._gl;
    if (e._gcLastUsed = this._renderer.gc.now, this._boundTextures[t] !== e) {
      this._boundTextures[t] = e, this._activateLocation(t), e || (e = B$1.EMPTY.source);
      const s = this.getGlSource(e);
      n.bindTexture(s.target, s.texture);
    }
  }
  _bindSampler(e, t = 0) {
    const n = this._gl;
    if (!e) {
      this._boundSamplers[t] = null, n.bindSampler(t, null);
      return;
    }
    const s = this._getGlSampler(e);
    this._boundSamplers[t] !== s && (this._boundSamplers[t] = s, n.bindSampler(t, s));
  }
  unbind(e) {
    const t = e.source, n = this._boundTextures, s = this._gl;
    for (let i = 0; i < n.length; i++)
      if (n[i] === t) {
        this._activateLocation(i);
        const a = this.getGlSource(t);
        s.bindTexture(a.target, null), n[i] = null;
      }
  }
  _activateLocation(e) {
    this._activeTextureLocation !== e && (this._activeTextureLocation = e, this._gl.activeTexture(this._gl.TEXTURE0 + e));
  }
  _initSource(e) {
    const t = this._gl, n = new Ft(t.createTexture());
    if (n.type = this._mapFormatToType[e.format], n.internalFormat = this._mapFormatToInternalFormat[e.format], n.format = this._mapFormatToFormat[e.format], n.target = this._mapViewDimensionToGlTarget[e.viewDimension], n.target === null)
      throw new Error(`Unsupported view dimension: ${e.viewDimension} with this webgl version: ${this._renderer.context.webGLVersion}`);
    if (e.uploadMethodId === "cube" && (n.target = t.TEXTURE_CUBE_MAP), e.autoGenerateMipmaps && (this._renderer.context.supports.nonPowOf2mipmaps || e.isPowerOfTwo)) {
      const i = Math.max(e.width, e.height);
      e.mipLevelCount = Math.floor(Math.log2(i)) + 1;
    }
    return e._gpuData[this._renderer.uid] = n, this._managedTextures.add(e) && (e.on("update", this.onSourceUpdate, this), e.on("resize", this.onSourceUpdate, this), e.on("styleChange", this.onStyleChange, this), e.on("updateMipmaps", this.onUpdateMipmaps, this)), this.onSourceUpdate(e), this.updateStyle(e, false), n;
  }
  onStyleChange(e) {
    this.updateStyle(e, false);
  }
  updateStyle(e, t) {
    const n = this._gl, s = this.getGlSource(e);
    n.bindTexture(s.target, s.texture), this._boundTextures[this._activeTextureLocation] = e, Ae(
      e.style,
      n,
      e.mipLevelCount > 1,
      this._renderer.context.extensions.anisotropicFiltering,
      "texParameteri",
      s.target,
      // will force a clamp to edge if the texture is not a power of two
      !this._renderer.context.supports.nonPowOf2wrapping && !e.isPowerOfTwo,
      t
    );
  }
  onSourceUnload(e, t = false) {
    const n = e._gpuData[this._renderer.uid];
    n && (t || (this.unbind(e), this._gl.deleteTexture(n.texture)), e.off("update", this.onSourceUpdate, this), e.off("resize", this.onSourceUpdate, this), e.off("styleChange", this.onStyleChange, this), e.off("updateMipmaps", this.onUpdateMipmaps, this));
  }
  onSourceUpdate(e) {
    const t = this._gl, n = this.getGlSource(e);
    t.bindTexture(n.target, n.texture), this._boundTextures[this._activeTextureLocation] = e;
    const s = e.alphaMode === "premultiply-alpha-on-upload";
    if (this._premultiplyAlpha !== s && (this._premultiplyAlpha = s, t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL, s)), this._uploads[e.uploadMethodId])
      this._uploads[e.uploadMethodId].upload(e, n, t, this._renderer.context.webGLVersion);
    else if (n.target === t.TEXTURE_2D)
      this._initEmptyTexture2D(n, e);
    else if (n.target === t.TEXTURE_2D_ARRAY)
      this._initEmptyTexture2DArray(n, e);
    else if (n.target === t.TEXTURE_CUBE_MAP)
      this._initEmptyTextureCube(n, e);
    else
      throw new Error("[GlTextureSystem] Unsupported texture target for empty allocation.");
    this._applyMipRange(n, e), e.autoGenerateMipmaps && e.mipLevelCount > 1 && this.onUpdateMipmaps(e, false);
  }
  onUpdateMipmaps(e, t = true) {
    t && this.bindSource(e, 0);
    const n = this.getGlSource(e);
    this._gl.generateMipmap(n.target);
  }
  _initEmptyTexture2D(e, t) {
    const n = this._gl;
    n.texImage2D(
      n.TEXTURE_2D,
      0,
      e.internalFormat,
      t.pixelWidth,
      t.pixelHeight,
      0,
      e.format,
      e.type,
      null
    );
    let s = Math.max(t.pixelWidth >> 1, 1), i = Math.max(t.pixelHeight >> 1, 1);
    for (let a = 1; a < t.mipLevelCount; a++)
      n.texImage2D(
        n.TEXTURE_2D,
        a,
        e.internalFormat,
        s,
        i,
        0,
        e.format,
        e.type,
        null
      ), s = Math.max(s >> 1, 1), i = Math.max(i >> 1, 1);
  }
  _initEmptyTexture2DArray(e, t) {
    if (this._renderer.context.webGLVersion !== 2)
      throw new Error("[GlTextureSystem] TEXTURE_2D_ARRAY requires WebGL2.");
    const n = this._gl, s = Math.max(t.arrayLayerCount | 0, 1);
    n.texImage3D(
      n.TEXTURE_2D_ARRAY,
      0,
      e.internalFormat,
      t.pixelWidth,
      t.pixelHeight,
      s,
      0,
      e.format,
      e.type,
      null
    );
    let i = Math.max(t.pixelWidth >> 1, 1), a = Math.max(t.pixelHeight >> 1, 1);
    for (let o = 1; o < t.mipLevelCount; o++)
      n.texImage3D(
        n.TEXTURE_2D_ARRAY,
        o,
        e.internalFormat,
        i,
        a,
        s,
        0,
        e.format,
        e.type,
        null
      ), i = Math.max(i >> 1, 1), a = Math.max(a >> 1, 1);
  }
  _initEmptyTextureCube(e, t) {
    const n = this._gl, s = 6;
    for (let o = 0; o < s; o++)
      n.texImage2D(
        n.TEXTURE_CUBE_MAP_POSITIVE_X + o,
        0,
        e.internalFormat,
        t.pixelWidth,
        t.pixelHeight,
        0,
        e.format,
        e.type,
        null
      );
    let i = Math.max(t.pixelWidth >> 1, 1), a = Math.max(t.pixelHeight >> 1, 1);
    for (let o = 1; o < t.mipLevelCount; o++) {
      for (let u = 0; u < s; u++)
        n.texImage2D(
          n.TEXTURE_CUBE_MAP_POSITIVE_X + u,
          o,
          e.internalFormat,
          i,
          a,
          0,
          e.format,
          e.type,
          null
        );
      i = Math.max(i >> 1, 1), a = Math.max(a >> 1, 1);
    }
  }
  /**
   * Applies a mip range to the currently-bound texture so WebGL2 considers the texture "mipmap complete"
   * for the declared `mipLevelCount` (especially important for partial mip chains rendered via FBO).
   * @param glTexture - The GL texture wrapper.
   * @param source - The texture source describing mipLevelCount.
   */
  _applyMipRange(e, t) {
    if (this._renderer.context.webGLVersion !== 2 || t.mipLevelCount <= 1) return;
    const n = this._gl, s = Math.max((t.mipLevelCount | 0) - 1, 0);
    n.texParameteri(e.target, n.TEXTURE_BASE_LEVEL, 0), n.texParameteri(e.target, n.TEXTURE_MAX_LEVEL, s);
  }
  _initSampler(e) {
    const t = this._gl, n = this._gl.createSampler();
    return this._glSamplers[e._resourceId] = n, Ae(
      e,
      t,
      this._boundTextures[this._activeTextureLocation].mipLevelCount > 1,
      this._renderer.context.extensions.anisotropicFiltering,
      "samplerParameteri",
      n,
      false,
      true
    ), this._glSamplers[e._resourceId];
  }
  _getGlSampler(e) {
    return this._glSamplers[e._resourceId] || this._initSampler(e);
  }
  getGlSource(e) {
    return e._gcLastUsed = this._renderer.gc.now, e._gpuData[this._renderer.uid] || this._initSource(e);
  }
  generateCanvas(e) {
    const { pixels: t, width: n, height: s } = this.getPixels(e), i = X$1.get().createCanvas();
    i.width = n, i.height = s;
    const a = i.getContext("2d");
    if (a) {
      const o = a.createImageData(n, s);
      o.data.set(t), a.putImageData(o, 0, 0);
    }
    return i;
  }
  getPixels(e) {
    const t = e.source.resolution, n = e.frame, s = Math.max(Math.round(n.width * t), 1), i = Math.max(Math.round(n.height * t), 1), a = new Uint8Array(zt * s * i), o = this._renderer, u = o.renderTarget.getRenderTarget(e), c = o.renderTarget.getGpuRenderTarget(u), _ = o.gl;
    return _.bindFramebuffer(_.FRAMEBUFFER, c.resolveTargetFramebuffer), _.readPixels(
      Math.round(n.x * t),
      Math.round(n.y * t),
      s,
      i,
      _.RGBA,
      _.UNSIGNED_BYTE,
      a
    ), { pixels: new Uint8ClampedArray(a.buffer), width: s, height: i };
  }
  destroy() {
    this._managedTextures.destroy(), this._glSamplers = null, this._boundTextures = null, this._boundSamplers = null, this._mapFormatToInternalFormat = null, this._mapFormatToType = null, this._mapFormatToFormat = null, this._uploads = null, this._renderer = null;
  }
  resetState() {
    this._activeTextureLocation = -1, this._boundTextures.fill(B$1.EMPTY.source), this._boundSamplers = /* @__PURE__ */ Object.create(null);
    const e = this._gl;
    this._premultiplyAlpha = false, e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL, this._premultiplyAlpha);
  }
};
be.extension = {
  type: [
    E.WebGLSystem
  ],
  name: "texture"
};
let Q = be;
const qt = [
  ...Kt$1,
  $,
  X,
  w,
  j,
  L,
  Q,
  Y,
  V,
  q,
  z,
  W,
  Z,
  K,
  k
], Zt = [...Yt$1], Qt = [M, G, P], Me = [], Le = [], we = [];
G$1.handleByNamedList(E.WebGLSystem, Me);
G$1.handleByNamedList(E.WebGLPipes, Le);
G$1.handleByNamedList(E.WebGLPipesAdaptor, we);
G$1.add(...qt, ...Zt, ...Qt);
class tr extends Ei {
  constructor() {
    const e = {
      name: "webgl",
      type: Li.WEBGL,
      systems: Me,
      renderPipes: Le,
      renderPipeAdaptors: we
    };
    super(e);
  }
}
export {
  tr as WebGLRenderer
};
