import { r as ds, m as me, u as us, h as hs } from "./index-DmrzaVOt.js";
const a = class a2 extends ds {
  /**
   * @param options - The optional parameters of this filter.
   */
  constructor(e) {
    e = { ...a2.defaultOptions, ...e }, super(e), this.enabled = true, this._state = me.for2d(), this.blendMode = e.blendMode, this.padding = e.padding, typeof e.antialias == "boolean" ? this.antialias = e.antialias ? "on" : "off" : this.antialias = e.antialias, this.resolution = e.resolution, this.blendRequired = e.blendRequired, this.clipToViewport = e.clipToViewport, this.addResource("uTexture", 0, 1), e.blendRequired && this.addResource("uBackTexture", 0, 3);
  }
  /**
   * Applies the filter
   * @param filterManager - The renderer to retrieve the filter from
   * @param input - The input render target.
   * @param output - The target to output to.
   * @param clearMode - Should the output be cleared before rendering to it
   */
  apply(e, t, i, r) {
    e.applyFilter(this, t, i, r);
  }
  /**
   * Get the blend mode of the filter.
   * @default "normal"
   */
  get blendMode() {
    return this._state.blendMode;
  }
  /** Sets the blend mode of the filter. */
  set blendMode(e) {
    this._state.blendMode = e;
  }
  /**
   * A short hand function to create a filter based of a vertex and fragment shader src.
   * @param options
   * @returns A shiny new PixiJS filter!
   */
  static from(e) {
    const { gpu: t, gl: i, ...r } = e;
    let d, l;
    return t && (d = us.from(t)), i && (l = hs.from(i)), new a2({
      gpuProgram: d,
      glProgram: l,
      ...r
    });
  }
};
a.defaultOptions = {
  blendMode: "normal",
  resolution: 1,
  padding: 0,
  antialias: "off",
  blendRequired: false,
  clipToViewport: true
};
let s = a;
export {
  s
};
