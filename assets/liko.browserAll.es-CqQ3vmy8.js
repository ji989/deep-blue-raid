import { E as E$1, G as G$1, S as Si, p as pt, b as bc, Z as Zi, _ as _e, n as ns, q as qi, B as B$1, z as z$1, L as Li, J, e as et, M as Mn, a as p_, j, o as os, u as us, h as hs, c as Bt } from "./index-DmrzaVOt.js";
import { s } from "./liko.Filter.es-D9H45Cee.js";
class ee {
  constructor(e) {
    this._lastTransform = "", this._observer = null, this._tickerAttached = false, this.updateTranslation = () => {
      if (!this._canvas) return;
      const t = this._canvas.getBoundingClientRect(), r = this._canvas.width, n = this._canvas.height, i = t.width / r * this._renderer.resolution, s2 = t.height / n * this._renderer.resolution, a = t.left, o = t.top, l = `translate(${a}px, ${o}px) scale(${i}, ${s2})`;
      l !== this._lastTransform && (this._domElement.style.transform = l, this._lastTransform = l);
    }, this._domElement = e.domElement, this._renderer = e.renderer, !(globalThis.OffscreenCanvas && this._renderer.canvas instanceof OffscreenCanvas) && (this._canvas = this._renderer.canvas, this._attachObserver());
  }
  /** The canvas element that this CanvasObserver is associated with. */
  get canvas() {
    return this._canvas;
  }
  /** Attaches the DOM element to the canvas parent if it is not already attached. */
  ensureAttached() {
    !this._domElement.parentNode && this._canvas.parentNode && (this._canvas.parentNode.appendChild(this._domElement), this.updateTranslation());
  }
  /** Sets up a ResizeObserver if available. This ensures that the DOM element is kept in sync with the canvas size . */
  _attachObserver() {
    "ResizeObserver" in globalThis ? (this._observer && (this._observer.disconnect(), this._observer = null), this._observer = new ResizeObserver((e) => {
      for (const t of e) {
        if (t.target !== this._canvas)
          continue;
        const r = this.canvas.width, n = this.canvas.height, i = t.contentRect.width / r * this._renderer.resolution, s2 = t.contentRect.height / n * this._renderer.resolution;
        (this._lastScaleX !== i || this._lastScaleY !== s2) && (this.updateTranslation(), this._lastScaleX = i, this._lastScaleY = s2);
      }
    }), this._observer.observe(this._canvas)) : this._tickerAttached || j.shared.add(this.updateTranslation, this, os.HIGH);
  }
  /** Destroys the CanvasObserver instance, cleaning up observers and Ticker. */
  destroy() {
    this._observer ? (this._observer.disconnect(), this._observer = null) : this._tickerAttached && j.shared.remove(this.updateTranslation), this._domElement = null, this._renderer = null, this._canvas = null, this._tickerAttached = false, this._lastTransform = "", this._lastScaleX = null, this._lastScaleY = null;
  }
}
const P = class P2 {
  /**
   * Constructor for the DOMPipe class.
   * @param renderer - The renderer instance that this DOMPipe will be associated with.
   */
  constructor(e) {
    this._attachedDomElements = [], this._renderer = e, this._renderer.runners.postrender.add(this), this._renderer.runners.init.add(this), this._domElement = document.createElement("div"), this._domElement.style.position = "absolute", this._domElement.style.top = "0", this._domElement.style.left = "0", this._domElement.style.pointerEvents = "none", this._domElement.style.zIndex = "1000";
  }
  /** Initializes the DOMPipe, setting up the main DOM element and adding it to the document body. */
  init() {
    this._canvasObserver = new ee({
      domElement: this._domElement,
      renderer: this._renderer
    });
  }
  /**
   * Adds a renderable DOM container to the list of attached elements.
   * @param domContainer - The DOM container to be added.
   * @param _instructionSet - The instruction set (unused).
   */
  addRenderable(e, t) {
    this._attachedDomElements.includes(e) || this._attachedDomElements.push(e);
  }
  /**
   * Updates a renderable DOM container.
   * @param _domContainer - The DOM container to be updated (unused).
   */
  updateRenderable(e) {
  }
  /**
   * Validates a renderable DOM container.
   * @param _domContainer - The DOM container to be validated (unused).
   * @returns Always returns true as validation is not required.
   */
  validateRenderable(e) {
    return true;
  }
  /** Handles the post-rendering process, ensuring DOM elements are correctly positioned and visible. */
  postrender() {
    const e = this._attachedDomElements;
    if (e.length === 0) {
      this._domElement.remove();
      return;
    }
    this._canvasObserver.ensureAttached();
    for (let t = 0; t < e.length; t++) {
      const r = e[t], n = r.element;
      if (!r.parent || r.globalDisplayStatus < 7)
        n == null || n.remove(), e.splice(t, 1), t--;
      else {
        this._domElement.contains(n) || (n.style.position = "absolute", n.style.pointerEvents = "auto", this._domElement.appendChild(n));
        const i = r.worldTransform, s2 = r._anchor, a = r.width * s2.x, o = r.height * s2.y;
        n.style.transformOrigin = `${a}px ${o}px`, n.style.transform = `matrix(${i.a}, ${i.b}, ${i.c}, ${i.d}, ${i.tx - a}, ${i.ty - o})`, n.style.opacity = r.groupAlpha.toString();
      }
    }
  }
  /** Destroys the DOMPipe, removing all attached DOM elements and cleaning up resources. */
  destroy() {
    var e;
    this._renderer.runners.postrender.remove(this);
    for (let t = 0; t < this._attachedDomElements.length; t++)
      (e = this._attachedDomElements[t].element) == null || e.remove();
    this._attachedDomElements.length = 0, this._domElement.remove(), this._canvasObserver.destroy(), this._renderer = null;
  }
};
P.extension = {
  type: [
    E$1.WebGLPipes,
    E$1.WebGPUPipes,
    E$1.CanvasPipes
  ],
  name: "dom"
};
let w = P;
G$1.add(w);
G$1.add(Si);
G$1.mixin(pt, bc);
const O = new z$1();
function z(T, e) {
  e.clear();
  const t = e.matrix;
  for (let r = 0; r < T.length; r++) {
    const n = T[r];
    if (n.globalDisplayStatus < 7)
      continue;
    const i = n.renderGroup ?? n.parentRenderGroup;
    i != null && i.isCachedAsTexture ? e.matrix = O.copyFrom(i.textureOffsetInverseTransform).append(n.worldTransform) : i != null && i._parentCacheAsTextureRenderGroup ? e.matrix = O.copyFrom(i._parentCacheAsTextureRenderGroup.inverseWorldTransform).append(n.groupTransform) : e.matrix = n.worldTransform, e.addBounds(n.bounds);
  }
  return e.matrix = t, e;
}
function A(T) {
  return typeof T.getCanvasFilterString == "function";
}
class te {
  constructor() {
    this.skip = false, this.useClip = false, this.filters = null, this.container = null, this.bounds = new Bt(), this.cssFilterString = "";
  }
}
const C = class C2 {
  /**
   * @param renderer - The Canvas renderer
   * @param renderer.canvasContext
   * @param renderer.canvasContext.activeContext
   * @param renderer.canvasContext.activeResolution
   */
  constructor(e) {
    this._filterStack = [], this._filterStackIndex = 0, this._savedStates = [], this._alphaMultiplier = 1, this._warnedFilterTypes = /* @__PURE__ */ new Set(), this.renderer = e;
  }
  /**
   * Push a filter instruction onto the stack.
   * Called when entering a filtered container.
   * @param instruction - The filter instruction from FilterPipe
   */
  push(e) {
    const t = this._pushFilterFrame(), r = e.filterEffect.filters;
    if (t.skip = false, t.useClip = false, t.filters = r, t.container = e.container, t.cssFilterString = "", r.every((o) => !o.enabled)) {
      t.skip = true;
      return;
    }
    const n = [], i = 1;
    for (const o of r) {
      if (!o.enabled) continue;
      if (!A(o)) {
        this._warnUnsupportedFilter(o);
        continue;
      }
      const l = o.getCanvasFilterString();
      if (l === null) {
        this._warnUnsupportedFilter(o);
        continue;
      }
      l && n.push(l);
    }
    if (n.length === 0 && i === 1) {
      t.skip = true;
      return;
    }
    t.cssFilterString = n.join(" "), this._calculateFilterArea(e, t.bounds), t.useClip = !!e.filterEffect.filterArea;
    const s2 = this.renderer.canvasContext.activeContext, a = s2.filter || "none";
    if (this._savedStates.push({ filter: a, alphaMultiplier: this._alphaMultiplier }), t.useClip && Number.isFinite(t.bounds.width) && Number.isFinite(t.bounds.height) && t.bounds.width > 0 && t.bounds.height > 0) {
      const o = this.renderer.canvasContext.activeResolution || 1;
      s2.save(), s2.setTransform(1, 0, 0, 1, 0, 0), s2.beginPath(), s2.rect(
        t.bounds.x * o,
        t.bounds.y * o,
        t.bounds.width * o,
        t.bounds.height * o
      ), s2.clip();
    } else
      t.useClip = false;
    t.cssFilterString && (s2.filter = a !== "none" ? `${a} ${t.cssFilterString}` : t.cssFilterString);
  }
  /** Pop a filter from the stack. Called when exiting a filtered container. */
  pop() {
    const e = this._popFilterFrame();
    if (e.skip)
      return;
    const t = this._savedStates.pop();
    if (!t)
      return;
    const r = this.renderer.canvasContext.activeContext;
    e.useClip ? r.restore() : r.filter = t.filter, this._alphaMultiplier = t.alphaMultiplier;
  }
  /**
   * Applies supported filters to a texture and returns a new texture.
   * Unsupported filters are skipped with a warn-once message.
   * @param params - The parameters for applying filters.
   * @param params.texture
   * @param params.filters
   * @returns The resulting texture after filters are applied.
   */
  generateFilteredTexture({ texture: e, filters: t }) {
    if (!(t != null && t.length) || t.every((f) => !f.enabled))
      return e;
    const r = [], n = 1;
    for (const f of t) {
      if (!f.enabled) continue;
      if (!A(f)) {
        this._warnUnsupportedFilter(f);
        continue;
      }
      const x = f.getCanvasFilterString();
      if (x === null) {
        this._warnUnsupportedFilter(f);
        continue;
      }
      x && r.push(x);
    }
    if (r.length === 0 && n === 1)
      return e;
    const i = et.getCanvasSource(e);
    if (!i)
      return e;
    const s2 = e.frame, a = e.source._resolution ?? e.source.resolution ?? 1, o = s2.width, l = s2.height, h = Mn.getOptimalCanvasAndContext(o, l, a), { canvas: c, context: u } = h;
    u.setTransform(1, 0, 0, 1, 0, 0), u.clearRect(0, 0, c.width, c.height), r.length && (u.filter = r.join(" "));
    const d = s2.x * a, p = s2.y * a, m = o * a, v = l * a;
    return u.drawImage(
      i,
      d,
      p,
      m,
      v,
      0,
      0,
      m,
      v
    ), u.filter = "none", u.globalAlpha = 1, p_(c, o, l, a);
  }
  /**
   * Calculate the filter area bounds.
   * @param instruction - Filter instruction
   * @param bounds - Bounds object to populate
   */
  _calculateFilterArea(e, t) {
    if (e.renderables ? z(e.renderables, t) : e.filterEffect.filterArea ? (t.clear(), t.addRect(e.filterEffect.filterArea), t.applyMatrix(e.container.worldTransform)) : e.container.getFastGlobalBounds(true, t), e.container) {
      const r = e.container.renderGroup || e.container.parentRenderGroup, n = r == null ? void 0 : r.cacheToLocalTransform;
      n && t.applyMatrix(n);
    }
  }
  _warnUnsupportedFilter(e) {
    var r;
    const t = ((r = e == null ? void 0 : e.constructor) == null ? void 0 : r.name) || "Filter";
    this._warnedFilterTypes.has(t) || (this._warnedFilterTypes.add(t), console.warn(
      `CanvasRenderer: filter "${t}" is not supported in Canvas2D and will be skipped.`
    ));
  }
  get alphaMultiplier() {
    return this._alphaMultiplier;
  }
  _pushFilterFrame() {
    let e = this._filterStack[this._filterStackIndex];
    return e || (e = this._filterStack[this._filterStackIndex] = new te()), this._filterStackIndex++, e;
  }
  _popFilterFrame() {
    return this._filterStackIndex <= 0 ? this._filterStack[0] : (this._filterStackIndex--, this._filterStack[this._filterStackIndex]);
  }
  /** Destroys the system */
  destroy() {
    this._filterStack = null, this._savedStates = null, this._warnedFilterTypes = null, this._alphaMultiplier = 1;
  }
};
C.extension = {
  type: [E$1.CanvasSystem],
  name: "filter"
};
let S = C;
const E = class E2 {
  constructor(e) {
    this._renderer = e;
  }
  push(e, t, r) {
    this._renderer.renderPipes.batch.break(r), r.add({
      renderPipeId: "filter",
      canBundle: false,
      action: "pushFilter",
      container: t,
      filterEffect: e
    });
  }
  pop(e, t, r) {
    this._renderer.renderPipes.batch.break(r), r.add({
      renderPipeId: "filter",
      action: "popFilter",
      canBundle: false
    });
  }
  execute(e) {
    e.action === "pushFilter" ? this._renderer.filter.push(e) : e.action === "popFilter" && this._renderer.filter.pop();
  }
  destroy() {
    this._renderer = null;
  }
};
E.extension = {
  type: [
    E$1.WebGLPipes,
    E$1.WebGPUPipes,
    E$1.CanvasPipes
  ],
  name: "filter"
};
let k = E;
const re = `in vec2 aPosition;
out vec2 vTextureCoord;

uniform vec4 uInputSize;
uniform vec4 uOutputFrame;
uniform vec4 uOutputTexture;

vec4 filterVertexPosition( void )
{
    vec2 position = aPosition * uOutputFrame.zw + uOutputFrame.xy;
    
    position.x = position.x * (2.0 / uOutputTexture.x) - 1.0;
    position.y = position.y * (2.0*uOutputTexture.z / uOutputTexture.y) - uOutputTexture.z;

    return vec4(position, 0.0, 1.0);
}

vec2 filterTextureCoord( void )
{
    return aPosition * (uOutputFrame.zw * uInputSize.zw);
}

void main(void)
{
    gl_Position = filterVertexPosition();
    vTextureCoord = filterTextureCoord();
}
`, ne = `in vec2 vTextureCoord;
out vec4 finalColor;
uniform sampler2D uTexture;
void main() {
    finalColor = texture(uTexture, vTextureCoord);
}
`, B = `struct GlobalFilterUniforms {
  uInputSize: vec4<f32>,
  uInputPixel: vec4<f32>,
  uInputClamp: vec4<f32>,
  uOutputFrame: vec4<f32>,
  uGlobalFrame: vec4<f32>,
  uOutputTexture: vec4<f32>,
};

@group(0) @binding(0) var <uniform> gfu: GlobalFilterUniforms;
@group(0) @binding(1) var uTexture: texture_2d<f32>;
@group(0) @binding(2) var uSampler: sampler;

struct VSOutput {
  @builtin(position) position: vec4<f32>,
  @location(0) uv: vec2<f32>
};

fn filterVertexPosition(aPosition: vec2<f32>) -> vec4<f32>
{
    var position = aPosition * gfu.uOutputFrame.zw + gfu.uOutputFrame.xy;

    position.x = position.x * (2.0 / gfu.uOutputTexture.x) - 1.0;
    position.y = position.y * (2.0 * gfu.uOutputTexture.z / gfu.uOutputTexture.y) - gfu.uOutputTexture.z;

    return vec4(position, 0.0, 1.0);
}

fn filterTextureCoord(aPosition: vec2<f32>) -> vec2<f32>
{
    return aPosition * (gfu.uOutputFrame.zw * gfu.uInputSize.zw);
}

@vertex
fn mainVertex(
  @location(0) aPosition: vec2<f32>,
) -> VSOutput {
  return VSOutput(
   filterVertexPosition(aPosition),
   filterTextureCoord(aPosition)
  );
}

@fragment
fn mainFragment(
  @location(0) uv: vec2<f32>,
) -> @location(0) vec4<f32> {
    return textureSample(uTexture, uSampler, uv);
}
`;
class ie extends s {
  constructor() {
    const e = us.from({
      vertex: { source: B, entryPoint: "mainVertex" },
      fragment: { source: B, entryPoint: "mainFragment" },
      name: "passthrough-filter"
    }), t = hs.from({
      vertex: re,
      fragment: ne,
      name: "passthrough-filter"
    });
    super({
      gpuProgram: e,
      glProgram: t
    });
  }
}
const se = new Zi({
  attributes: {
    aPosition: {
      buffer: new Float32Array([0, 0, 1, 0, 1, 1, 0, 1]),
      format: "float32x2",
      stride: 8,
      offset: 0
    }
  },
  indexBuffer: new Uint32Array([0, 1, 2, 0, 2, 3])
});
class ae {
  constructor() {
    this.skip = false, this.inputTexture = null, this.backTexture = null, this.filters = null, this.bounds = new Bt(), this.container = null, this.blendRequired = false, this.outputRenderSurface = null, this.globalFrame = { x: 0, y: 0, width: 0, height: 0 }, this.firstEnabledIndex = -1, this.lastEnabledIndex = -1;
  }
}
const G = class G2 {
  constructor(e) {
    this._filterStackIndex = 0, this._filterStack = [], this._filterGlobalUniforms = new _e({
      uInputSize: { value: new Float32Array(4), type: "vec4<f32>" },
      uInputPixel: { value: new Float32Array(4), type: "vec4<f32>" },
      uInputClamp: { value: new Float32Array(4), type: "vec4<f32>" },
      uOutputFrame: { value: new Float32Array(4), type: "vec4<f32>" },
      uGlobalFrame: { value: new Float32Array(4), type: "vec4<f32>" },
      uOutputTexture: { value: new Float32Array(4), type: "vec4<f32>" }
    }), this._globalFilterBindGroup = new ns({}), this.renderer = e;
  }
  /**
   * The back texture of the currently active filter. Requires the filter to have `blendRequired` set to true.
   * @readonly
   */
  get activeBackTexture() {
    var e;
    return (e = this._activeFilterData) == null ? void 0 : e.backTexture;
  }
  /**
   * Pushes a filter instruction onto the filter stack.
   * @param instruction - The instruction containing the filter effect and container.
   * @internal
   */
  push(e) {
    const t = this.renderer, r = e.filterEffect.filters, n = this._pushFilterData();
    n.skip = false, n.filters = r, n.container = e.container, n.outputRenderSurface = t.renderTarget.renderSurface;
    const i = t.renderTarget.renderTarget.colorTexture.source, s2 = i.resolution, a = i.antialias;
    if (r.every((d) => !d.enabled)) {
      n.skip = true;
      return;
    }
    const o = n.bounds;
    if (this._calculateFilterArea(e, o), this._calculateFilterBounds(n, t.renderTarget.rootViewPort, a, s2, 1), n.skip)
      return;
    const l = this._getPreviousFilterData(), h = this._findFilterResolution(s2);
    let c = 0, u = 0;
    l && (c = l.bounds.minX, u = l.bounds.minY), this._calculateGlobalFrame(
      n,
      c,
      u,
      h,
      i.width,
      i.height
    ), this._setupFilterTextures(n, o, t, l);
  }
  /**
   * Applies filters to a texture.
   *
   * This method takes a texture and a list of filters, applies the filters to the texture,
   * and returns the resulting texture.
   * @param {object} params - The parameters for applying filters.
   * @param {Texture} params.texture - The texture to apply filters to.
   * @param {Filter[]} params.filters - The filters to apply.
   * @returns {Texture} The resulting texture after all filters have been applied.
   * @example
   *
   * ```ts
   * // Create a texture and a list of filters
   * const texture = new Texture(...);
   * const filters = [new BlurFilter(), new ColorMatrixFilter()];
   *
   * // Apply the filters to the texture
   * const resultTexture = filterSystem.applyToTexture({ texture, filters });
   *
   * // Use the resulting texture
   * sprite.texture = resultTexture;
   * ```
   *
   * Key Points:
   * 1. padding is not currently supported here - so clipping may occur with filters that use padding.
   * 2. If all filters are disabled or skipped, the original texture is returned.
   */
  generateFilteredTexture({ texture: e, filters: t }) {
    const r = this._pushFilterData();
    this._activeFilterData = r, r.skip = false, r.filters = t;
    const n = e.source, i = n.resolution, s2 = n.antialias;
    if (t.every((d) => !d.enabled))
      return r.skip = true, e;
    const a = r.bounds;
    if (a.addRect(e.frame), this._calculateFilterBounds(r, a.rectangle, s2, i, 0), r.skip)
      return e;
    const o = i;
    this._calculateGlobalFrame(
      r,
      0,
      0,
      o,
      n.width,
      n.height
    ), r.outputRenderSurface = qi.getOptimalTexture(
      a.width,
      a.height,
      r.resolution,
      r.antialias
    ), r.backTexture = B$1.EMPTY, r.inputTexture = e, this.renderer.renderTarget.finishRenderPass(), this._applyFiltersToTexture(r, true);
    const u = r.outputRenderSurface;
    return u.source.alphaMode = "premultiplied-alpha", u;
  }
  /** @internal */
  pop() {
    const e = this.renderer, t = this._popFilterData();
    t.skip || (e.globalUniforms.pop(), e.renderTarget.finishRenderPass(), this._activeFilterData = t, this._applyFiltersToTexture(t, false), t.blendRequired && qi.returnTexture(t.backTexture), qi.returnTexture(t.inputTexture));
  }
  /**
   * Copies the last render surface to a texture.
   * @param lastRenderSurface - The last render surface to copy from.
   * @param bounds - The bounds of the area to copy.
   * @param previousBounds - The previous bounds to use for offsetting the copy.
   */
  getBackTexture(e, t, r) {
    const n = e.colorTexture.source._resolution, i = qi.getOptimalTexture(
      t.width,
      t.height,
      n,
      false
    );
    let s2 = t.minX, a = t.minY;
    r && (s2 -= r.minX, a -= r.minY), s2 = Math.floor(s2 * n), a = Math.floor(a * n);
    const o = Math.ceil(t.width * n), l = Math.ceil(t.height * n);
    return this.renderer.renderTarget.copyToTexture(
      e,
      i,
      { x: s2, y: a },
      { width: o, height: l },
      { x: 0, y: 0 }
    ), i;
  }
  /**
   * Applies a filter to a texture.
   * @param filter - The filter to apply.
   * @param input - The input texture.
   * @param output - The output render surface.
   * @param clear - Whether to clear the output surface before applying the filter.
   */
  applyFilter(e, t, r, n) {
    const i = this.renderer, s2 = this._activeFilterData, o = s2.outputRenderSurface === r, l = i.renderTarget.rootRenderTarget.colorTexture.source._resolution, h = this._findFilterResolution(l);
    let c = 0, u = 0;
    if (o) {
      const p = this._findPreviousFilterOffset();
      c = p.x, u = p.y;
    }
    this._updateFilterUniforms(t, r, s2, c, u, h, o, n);
    const d = e.enabled ? e : this._getPassthroughFilter();
    this._setupBindGroupsAndRender(d, t, i);
  }
  /**
   * Multiply _input normalized coordinates_ to this matrix to get _sprite texture normalized coordinates_.
   *
   * Use `outputMatrix * vTextureCoord` in the shader.
   * @param outputMatrix - The matrix to output to.
   * @param {Sprite} sprite - The sprite to map to.
   * @returns The mapped matrix.
   */
  calculateSpriteMatrix(e, t) {
    const r = this._activeFilterData, n = e.set(
      r.inputTexture._source.width,
      0,
      0,
      r.inputTexture._source.height,
      r.bounds.minX,
      r.bounds.minY
    ), i = t.worldTransform.copyTo(z$1.shared), s2 = t.renderGroup || t.parentRenderGroup;
    return s2 && s2.cacheToLocalTransform && i.prepend(s2.cacheToLocalTransform), i.invert(), n.prepend(i), n.scale(
      1 / t.texture.orig.width,
      1 / t.texture.orig.height
    ), n.translate(t.anchor.x, t.anchor.y), n;
  }
  destroy() {
    var e;
    (e = this._passthroughFilter) == null || e.destroy(true), this._passthroughFilter = null;
  }
  _getPassthroughFilter() {
    return this._passthroughFilter ?? (this._passthroughFilter = new ie()), this._passthroughFilter;
  }
  /**
   * Sets up the bind groups and renders the filter.
   * @param filter - The filter to apply
   * @param input - The input texture
   * @param renderer - The renderer instance
   */
  _setupBindGroupsAndRender(e, t, r) {
    if (r.renderPipes.uniformBatch) {
      const n = r.renderPipes.uniformBatch.getUboResource(this._filterGlobalUniforms);
      this._globalFilterBindGroup.setResource(n, 0);
    } else
      this._globalFilterBindGroup.setResource(this._filterGlobalUniforms, 0);
    this._globalFilterBindGroup.setResource(t.source, 1), this._globalFilterBindGroup.setResource(t.source.style, 2), e.groups[0] = this._globalFilterBindGroup, r.encoder.draw({
      geometry: se,
      shader: e,
      state: e._state,
      topology: "triangle-list"
    }), r.type === Li.WEBGL && r.renderTarget.finishRenderPass();
  }
  /**
   * Sets up the filter textures including input texture and back texture if needed.
   * @param filterData - The filter data to update
   * @param bounds - The bounds for the texture
   * @param renderer - The renderer instance
   * @param previousFilterData - The previous filter data for back texture calculation
   */
  _setupFilterTextures(e, t, r, n) {
    if (e.backTexture = B$1.EMPTY, e.inputTexture = qi.getOptimalTexture(
      t.width,
      t.height,
      e.resolution,
      e.antialias
    ), e.blendRequired) {
      r.renderTarget.finishRenderPass();
      const i = r.renderTarget.getRenderTarget(e.outputRenderSurface);
      e.backTexture = this.getBackTexture(i, t, n == null ? void 0 : n.bounds);
    }
    r.renderTarget.bind(e.inputTexture, true), r.globalUniforms.push({
      offset: t
    });
  }
  /**
   * Calculates and sets the global frame for the filter.
   * @param filterData - The filter data to update
   * @param offsetX - The X offset
   * @param offsetY - The Y offset
   * @param globalResolution - The global resolution
   * @param sourceWidth - The source texture width
   * @param sourceHeight - The source texture height
   */
  _calculateGlobalFrame(e, t, r, n, i, s2) {
    const a = e.globalFrame;
    a.x = t * n, a.y = r * n, a.width = i * n, a.height = s2 * n;
  }
  /**
   * Updates the filter uniforms with the current filter state.
   * @param input - The input texture
   * @param output - The output render surface
   * @param filterData - The current filter data
   * @param offsetX - The X offset for positioning
   * @param offsetY - The Y offset for positioning
   * @param resolution - The current resolution
   * @param isFinalTarget - Whether this is the final render target
   * @param clear - Whether to clear the output surface
   */
  _updateFilterUniforms(e, t, r, n, i, s2, a, o) {
    const l = this._filterGlobalUniforms.uniforms, h = l.uOutputFrame, c = l.uInputSize, u = l.uInputPixel, d = l.uInputClamp, p = l.uGlobalFrame, m = l.uOutputTexture;
    a ? (h[0] = r.bounds.minX - n, h[1] = r.bounds.minY - i) : (h[0] = 0, h[1] = 0), h[2] = e.frame.width, h[3] = e.frame.height, c[0] = e.source.width, c[1] = e.source.height, c[2] = 1 / c[0], c[3] = 1 / c[1], u[0] = e.source.pixelWidth, u[1] = e.source.pixelHeight, u[2] = 1 / u[0], u[3] = 1 / u[1], d[0] = 0.5 * u[2], d[1] = 0.5 * u[3], d[2] = e.frame.width * c[2] - 0.5 * u[2], d[3] = e.frame.height * c[3] - 0.5 * u[3];
    const v = this.renderer.renderTarget.rootRenderTarget.colorTexture;
    p[0] = n * s2, p[1] = i * s2, p[2] = v.source.width * s2, p[3] = v.source.height * s2, t instanceof B$1 && (t.source.resource = null);
    const f = this.renderer.renderTarget.getRenderTarget(t);
    this.renderer.renderTarget.bind(t, !!o), t instanceof B$1 ? (m[0] = t.frame.width, m[1] = t.frame.height) : (m[0] = f.width, m[1] = f.height), m[2] = f.isRoot ? -1 : 1, this._filterGlobalUniforms.update();
  }
  /**
   * Finds the correct resolution by looking back through the filter stack.
   * @param rootResolution - The fallback root resolution to use
   * @returns The resolution from the previous filter or root resolution
   */
  _findFilterResolution(e) {
    let t = this._filterStackIndex - 1;
    for (; t > 0 && this._filterStack[t].skip; )
      --t;
    return t > 0 && this._filterStack[t].inputTexture ? this._filterStack[t].inputTexture.source._resolution : e;
  }
  /**
   * Finds the offset from the previous non-skipped filter in the stack.
   * @returns The offset coordinates from the previous filter
   */
  _findPreviousFilterOffset() {
    let e = 0, t = 0, r = this._filterStackIndex;
    for (; r > 0; ) {
      r--;
      const n = this._filterStack[r];
      if (!n.skip) {
        e = n.bounds.minX, t = n.bounds.minY;
        break;
      }
    }
    return { x: e, y: t };
  }
  /**
   * Calculates the filter area bounds based on the instruction type.
   * @param instruction - The filter instruction
   * @param bounds - The bounds object to populate
   */
  _calculateFilterArea(e, t) {
    if (e.renderables ? z(e.renderables, t) : e.filterEffect.filterArea ? (t.clear(), t.addRect(e.filterEffect.filterArea), t.applyMatrix(e.container.worldTransform)) : e.container.getFastGlobalBounds(true, t), e.container) {
      const n = (e.container.renderGroup || e.container.parentRenderGroup).cacheToLocalTransform;
      n && t.applyMatrix(n);
    }
  }
  _applyFiltersToTexture(e, t) {
    const r = e.inputTexture, n = e.bounds, i = e.filters, s2 = e.firstEnabledIndex, a = e.lastEnabledIndex;
    if (this._globalFilterBindGroup.setResource(r.source.style, 2), this._globalFilterBindGroup.setResource(e.backTexture.source, 3), s2 === a)
      i[s2].apply(this, r, e.outputRenderSurface, t);
    else {
      let o = e.inputTexture;
      const l = qi.getOptimalTexture(
        n.width,
        n.height,
        o.source._resolution,
        false
      );
      let h = l;
      for (let c = s2; c < a; c++) {
        const u = i[c];
        if (!u.enabled) continue;
        u.apply(this, o, h, true);
        const d = o;
        o = h, h = d;
      }
      i[a].apply(this, o, e.outputRenderSurface, t), qi.returnTexture(l);
    }
  }
  _calculateFilterBounds(e, t, r, n, i) {
    var f;
    const s2 = this.renderer, a = e.bounds, o = e.filters;
    let l = 1 / 0, h = 0, c = true, u = false, d = false, p = true, m = -1, v = -1;
    for (let x = 0; x < o.length; x++) {
      const _ = o[x];
      if (!_.enabled) continue;
      if (m === -1 && (m = x), v = x, l = Math.min(l, _.resolution === "inherit" ? n : _.resolution), h += _.padding, _.antialias === "off" ? c = false : _.antialias === "inherit" && c && (c = r), _.clipToViewport || (p = false), !!!(_.compatibleRenderers & s2.type)) {
        d = false;
        break;
      }
      if (_.blendRequired && !(((f = s2.backBuffer) == null ? void 0 : f.useBackBuffer) ?? true)) {
        J("Blend filter requires backBuffer on WebGL renderer to be enabled. Set `useBackBuffer: true` in the renderer options."), d = false;
        break;
      }
      d = true, u || (u = _.blendRequired);
    }
    if (!d) {
      e.skip = true;
      return;
    }
    if (p && a.fitBounds(0, t.width / n, 0, t.height / n), a.scale(l).ceil().scale(1 / l).pad((h | 0) * i), !a.isPositive) {
      e.skip = true;
      return;
    }
    e.antialias = c, e.resolution = l, e.blendRequired = u, e.firstEnabledIndex = m, e.lastEnabledIndex = v;
  }
  _popFilterData() {
    return this._filterStackIndex--, this._filterStack[this._filterStackIndex];
  }
  _getPreviousFilterData() {
    let e, t = this._filterStackIndex - 1;
    for (; t > 0 && (t--, e = this._filterStack[t], !!e.skip); )
      ;
    return e;
  }
  _pushFilterData() {
    let e = this._filterStack[this._filterStackIndex];
    return e || (e = this._filterStack[this._filterStackIndex] = new ae()), this._filterStackIndex++, e;
  }
};
G.extension = {
  type: [
    E$1.WebGLSystem,
    E$1.WebGPUSystem
  ],
  name: "filter"
};
let R = G;
G$1.add(R, S);
G$1.add(k);
