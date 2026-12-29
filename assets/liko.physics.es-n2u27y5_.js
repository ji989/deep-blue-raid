import { U as it$1, am as rc, j, an as ks$1 } from "./index-DmrzaVOt.js";
/**
 * Planck.js v1.4.2
 * @license The MIT license
 * @copyright Copyright (c) 2025 Erin Catto, Ali Shakiba
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */
/*! *****************************************************************************
Copyright (c) Microsoft Corporation.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
***************************************************************************** */
var ms = function(i, t) {
  return ms = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(e, r) {
    e.__proto__ = r;
  } || function(e, r) {
    for (var s in r) Object.prototype.hasOwnProperty.call(r, s) && (e[s] = r[s]);
  }, ms(i, t);
};
function xt(i, t) {
  if (typeof t != "function" && t !== null)
    throw new TypeError("Class extends value " + String(t) + " is not a constructor or null");
  ms(i, t);
  function e() {
    this.constructor = i;
  }
  i.prototype = t === null ? Object.create(t) : (e.prototype = t.prototype, new e());
}
var dt = function() {
  return dt = Object.assign || function(t) {
    for (var e, r = 1, s = arguments.length; r < s; r++) {
      e = arguments[r];
      for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && (t[o] = e[o]);
    }
    return t;
  }, dt.apply(this, arguments);
}, qt = function(i, t) {
  (i === null || typeof i > "u") && (i = {});
  var e = dt({}, i);
  for (var r in t)
    t.hasOwnProperty(r) && typeof i[r] > "u" && (e[r] = t[r]);
  if (typeof Object.getOwnPropertySymbols == "function")
    for (var s = Object.getOwnPropertySymbols(t), o = 0; o < s.length; o++) {
      var n = s[o];
      t.propertyIsEnumerable(n) && typeof i[n] > "u" && (e[n] = t[n]);
    }
  return e;
}, Fo = Math.random, gt = 1e-9, To = Number.isFinite;
function qo(i) {
  return i |= i >> 1, i |= i >> 2, i |= i >> 4, i |= i >> 8, i |= i >> 16, i + 1;
}
function No(i) {
  return i > 0 && (i & i - 1) === 0;
}
function uo(i, t, e) {
  return typeof t > "u" ? (e = 1, t = 0) : typeof e > "u" && (e = t, t = 0), e > t ? (i = (i - t) % (e - t), i + (i < 0 ? e : t)) : (i = (i - e) % (t - e), i + (i <= 0 ? t : e));
}
function pt(i, t, e) {
  return i < t ? t : i > e ? e : i;
}
function ko(i, t) {
  return typeof i > "u" ? (t = 1, i = 0) : typeof t > "u" && (t = i, i = 0), i === t ? i : Fo() * (t - i) + i;
}
var be = Object.create(Math);
be.EPSILON = gt;
be.isFinite = To;
be.nextPowerOfTwo = qo;
be.isPowerOfTwo = No;
be.mod = uo;
be.clamp = pt;
be.random = ko;
var ws = Math.abs, $r = Math.sqrt, Vs = Math.max, Cs = Math.min, a = (
  /** @class */
  (function() {
    function i(t, e) {
      if (!(this instanceof i))
        return new i(t, e);
      typeof t > "u" ? (this.x = 0, this.y = 0) : typeof t == "object" ? (this.x = t.x, this.y = t.y) : (this.x = t, this.y = e);
    }
    return i.prototype._serialize = function() {
      return {
        x: this.x,
        y: this.y
      };
    }, i._deserialize = function(t) {
      var e = Object.create(i.prototype);
      return e.x = t.x, e.y = t.y, e;
    }, i.zero = function() {
      var t = Object.create(i.prototype);
      return t.x = 0, t.y = 0, t;
    }, i.neo = function(t, e) {
      var r = Object.create(i.prototype);
      return r.x = t, r.y = e, r;
    }, i.clone = function(t) {
      return i.neo(t.x, t.y);
    }, i.prototype.toString = function() {
      return JSON.stringify(this);
    }, i.isValid = function(t) {
      return t === null || typeof t > "u" ? false : Number.isFinite(t.x) && Number.isFinite(t.y);
    }, i.assert = function(t) {
    }, i.prototype.clone = function() {
      return i.clone(this);
    }, i.prototype.setZero = function() {
      return this.x = 0, this.y = 0, this;
    }, i.prototype.set = function(t, e) {
      return typeof t == "object" ? (this.x = t.x, this.y = t.y) : (this.x = t, this.y = e), this;
    }, i.prototype.setNum = function(t, e) {
      return this.x = t, this.y = e, this;
    }, i.prototype.setVec2 = function(t) {
      return this.x = t.x, this.y = t.y, this;
    }, i.prototype.wSet = function(t, e, r, s) {
      return typeof r < "u" || typeof s < "u" ? this.setCombine(t, e, r, s) : this.setMul(t, e);
    }, i.prototype.setCombine = function(t, e, r, s) {
      var o = t * e.x + r * s.x, n = t * e.y + r * s.y;
      return this.x = o, this.y = n, this;
    }, i.prototype.setMul = function(t, e) {
      var r = t * e.x, s = t * e.y;
      return this.x = r, this.y = s, this;
    }, i.prototype.add = function(t) {
      return this.x += t.x, this.y += t.y, this;
    }, i.prototype.wAdd = function(t, e, r, s) {
      return typeof r < "u" || typeof s < "u" ? this.addCombine(t, e, r, s) : this.addMul(t, e);
    }, i.prototype.addCombine = function(t, e, r, s) {
      var o = t * e.x + r * s.x, n = t * e.y + r * s.y;
      return this.x += o, this.y += n, this;
    }, i.prototype.addMul = function(t, e) {
      var r = t * e.x, s = t * e.y;
      return this.x += r, this.y += s, this;
    }, i.prototype.wSub = function(t, e, r, s) {
      return typeof r < "u" || typeof s < "u" ? this.subCombine(t, e, r, s) : this.subMul(t, e);
    }, i.prototype.subCombine = function(t, e, r, s) {
      var o = t * e.x + r * s.x, n = t * e.y + r * s.y;
      return this.x -= o, this.y -= n, this;
    }, i.prototype.subMul = function(t, e) {
      var r = t * e.x, s = t * e.y;
      return this.x -= r, this.y -= s, this;
    }, i.prototype.sub = function(t) {
      return this.x -= t.x, this.y -= t.y, this;
    }, i.prototype.mul = function(t) {
      return this.x *= t, this.y *= t, this;
    }, i.prototype.length = function() {
      return i.lengthOf(this);
    }, i.prototype.lengthSquared = function() {
      return i.lengthSquared(this);
    }, i.prototype.normalize = function() {
      var t = this.length();
      if (t < gt)
        return 0;
      var e = 1 / t;
      return this.x *= e, this.y *= e, t;
    }, i.normalize = function(t) {
      var e = i.lengthOf(t);
      if (e < gt)
        return i.zero();
      var r = 1 / e;
      return i.neo(t.x * r, t.y * r);
    }, i.lengthOf = function(t) {
      return $r(t.x * t.x + t.y * t.y);
    }, i.lengthSquared = function(t) {
      return t.x * t.x + t.y * t.y;
    }, i.distance = function(t, e) {
      var r = t.x - e.x, s = t.y - e.y;
      return $r(r * r + s * s);
    }, i.distanceSquared = function(t, e) {
      var r = t.x - e.x, s = t.y - e.y;
      return r * r + s * s;
    }, i.areEqual = function(t, e) {
      return t === e || typeof e == "object" && e !== null && t.x === e.x && t.y === e.y;
    }, i.skew = function(t) {
      return i.neo(-t.y, t.x);
    }, i.dot = function(t, e) {
      return t.x * e.x + t.y * e.y;
    }, i.cross = function(t, e) {
      return typeof e == "number" ? i.neo(e * t.y, -e * t.x) : typeof t == "number" ? i.neo(-t * e.y, t * e.x) : t.x * e.y - t.y * e.x;
    }, i.crossVec2Vec2 = function(t, e) {
      return t.x * e.y - t.y * e.x;
    }, i.crossVec2Num = function(t, e) {
      return i.neo(e * t.y, -e * t.x);
    }, i.crossNumVec2 = function(t, e) {
      return i.neo(-t * e.y, t * e.x);
    }, i.addCross = function(t, e, r) {
      if (typeof r == "number")
        return i.neo(r * e.y + t.x, -r * e.x + t.y);
      if (typeof e == "number")
        return i.neo(-e * r.y + t.x, e * r.x + t.y);
    }, i.addCrossVec2Num = function(t, e, r) {
      return i.neo(r * e.y + t.x, -r * e.x + t.y);
    }, i.addCrossNumVec2 = function(t, e, r) {
      return i.neo(-e * r.y + t.x, e * r.x + t.y);
    }, i.add = function(t, e) {
      return i.neo(t.x + e.x, t.y + e.y);
    }, i.wAdd = function(t, e, r, s) {
      return typeof r < "u" || typeof s < "u" ? i.combine(t, e, r, s) : i.mulNumVec2(t, e);
    }, i.combine = function(t, e, r, s) {
      return i.zero().setCombine(t, e, r, s);
    }, i.sub = function(t, e) {
      return i.neo(t.x - e.x, t.y - e.y);
    }, i.mul = function(t, e) {
      if (typeof t == "object")
        return i.neo(t.x * e, t.y * e);
      if (typeof e == "object")
        return i.neo(t * e.x, t * e.y);
    }, i.mulVec2Num = function(t, e) {
      return i.neo(t.x * e, t.y * e);
    }, i.mulNumVec2 = function(t, e) {
      return i.neo(t * e.x, t * e.y);
    }, i.prototype.neg = function() {
      return this.x = -this.x, this.y = -this.y, this;
    }, i.neg = function(t) {
      return i.neo(-t.x, -t.y);
    }, i.abs = function(t) {
      return i.neo(ws(t.x), ws(t.y));
    }, i.mid = function(t, e) {
      return i.neo((t.x + e.x) * 0.5, (t.y + e.y) * 0.5);
    }, i.upper = function(t, e) {
      return i.neo(Vs(t.x, e.x), Vs(t.y, e.y));
    }, i.lower = function(t, e) {
      return i.neo(Cs(t.x, e.x), Cs(t.y, e.y));
    }, i.prototype.clamp = function(t) {
      var e = this.x * this.x + this.y * this.y;
      if (e > t * t) {
        var r = t / $r(e);
        this.x *= r, this.y *= r;
      }
      return this;
    }, i.clamp = function(t, e) {
      var r = i.neo(t.x, t.y);
      return r.clamp(e), r;
    }, i.clampVec2 = function(t, e, r) {
      return {
        x: pt(t.x, e == null ? void 0 : e.x, r == null ? void 0 : r.x),
        y: pt(t.y, e == null ? void 0 : e.y, r == null ? void 0 : r.y)
      };
    }, i.scaleFn = function(t, e) {
      return function(r) {
        return i.neo(r.x * t, r.y * e);
      };
    }, i.translateFn = function(t, e) {
      return function(r) {
        return i.neo(r.x + t, r.y + e);
      };
    }, i;
  })()
), kt = Math.max, Dt = Math.min, ct = (
  /** @class */
  (function() {
    function i(t, e) {
      if (!(this instanceof i))
        return new i(t, e);
      this.lowerBound = a.zero(), this.upperBound = a.zero(), typeof t == "object" && this.lowerBound.setVec2(t), typeof e == "object" ? this.upperBound.setVec2(e) : typeof t == "object" && this.upperBound.setVec2(t);
    }
    return i.prototype.isValid = function() {
      return i.isValid(this);
    }, i.isValid = function(t) {
      return t === null || typeof t > "u" ? false : a.isValid(t.lowerBound) && a.isValid(t.upperBound) && a.sub(t.upperBound, t.lowerBound).lengthSquared() >= 0;
    }, i.assert = function(t) {
    }, i.prototype.getCenter = function() {
      return a.neo((this.lowerBound.x + this.upperBound.x) * 0.5, (this.lowerBound.y + this.upperBound.y) * 0.5);
    }, i.prototype.getExtents = function() {
      return a.neo((this.upperBound.x - this.lowerBound.x) * 0.5, (this.upperBound.y - this.lowerBound.y) * 0.5);
    }, i.prototype.getPerimeter = function() {
      return 2 * (this.upperBound.x - this.lowerBound.x + this.upperBound.y - this.lowerBound.y);
    }, i.prototype.combine = function(t, e) {
      e = e || this;
      var r = t.lowerBound, s = t.upperBound, o = e.lowerBound, n = e.upperBound, m = Dt(r.x, o.x), h = Dt(r.y, o.y), u = kt(n.x, s.x), l = kt(n.y, s.y);
      this.lowerBound.setNum(m, h), this.upperBound.setNum(u, l);
    }, i.prototype.combinePoints = function(t, e) {
      this.lowerBound.setNum(Dt(t.x, e.x), Dt(t.y, e.y)), this.upperBound.setNum(kt(t.x, e.x), kt(t.y, e.y));
    }, i.prototype.set = function(t) {
      this.lowerBound.setNum(t.lowerBound.x, t.lowerBound.y), this.upperBound.setNum(t.upperBound.x, t.upperBound.y);
    }, i.prototype.contains = function(t) {
      var e = true;
      return e = e && this.lowerBound.x <= t.lowerBound.x, e = e && this.lowerBound.y <= t.lowerBound.y, e = e && t.upperBound.x <= this.upperBound.x, e = e && t.upperBound.y <= this.upperBound.y, e;
    }, i.prototype.extend = function(t) {
      return i.extend(this, t), this;
    }, i.extend = function(t, e) {
      return t.lowerBound.x -= e, t.lowerBound.y -= e, t.upperBound.x += e, t.upperBound.y += e, t;
    }, i.testOverlap = function(t, e) {
      var r = e.lowerBound.x - t.upperBound.x, s = t.lowerBound.x - e.upperBound.x, o = e.lowerBound.y - t.upperBound.y, n = t.lowerBound.y - e.upperBound.y;
      return !(r > 0 || o > 0 || s > 0 || n > 0);
    }, i.areEqual = function(t, e) {
      return a.areEqual(t.lowerBound, e.lowerBound) && a.areEqual(t.upperBound, e.upperBound);
    }, i.diff = function(t, e) {
      var r = kt(0, Dt(t.upperBound.x, e.upperBound.x) - kt(e.lowerBound.x, t.lowerBound.x)), s = kt(0, Dt(t.upperBound.y, e.upperBound.y) - kt(e.lowerBound.y, t.lowerBound.y)), o = t.upperBound.x - t.lowerBound.x, n = t.upperBound.y - t.lowerBound.y, m = e.upperBound.x - e.lowerBound.x, h = e.upperBound.y - e.lowerBound.y;
      return o * n + m * h - r * s;
    }, i.prototype.rayCast = function(t, e) {
      var r = -1 / 0, s = 1 / 0, o = e.p1, n = a.sub(e.p2, e.p1), m = a.abs(n), h = a.zero();
      if (m.x < gt) {
        if (o.x < this.lowerBound.x || this.upperBound.x < o.x)
          return false;
      } else {
        var u = 1 / n.x, l = (this.lowerBound.x - o.x) * u, p = (this.upperBound.x - o.x) * u, c = -1;
        if (l > p) {
          var _ = l;
          l = p, p = _, c = 1;
        }
        if (l > r && (h.setZero(), h.x = c, r = l), s = Dt(s, p), r > s)
          return false;
      }
      if (m.y < gt) {
        if (o.y < this.lowerBound.y || this.upperBound.y < o.y)
          return false;
      } else {
        var u = 1 / n.y, l = (this.lowerBound.y - o.y) * u, p = (this.upperBound.y - o.y) * u, c = -1;
        if (l > p) {
          var _ = l;
          l = p, p = _, c = 1;
        }
        if (l > r && (h.setZero(), h.y = c, r = l), s = Dt(s, p), r > s)
          return false;
      }
      return r < 0 || e.maxFraction < r ? false : (t.fraction = r, t.normal = h, true);
    }, i.prototype.toString = function() {
      return JSON.stringify(this);
    }, i.combinePoints = function(t, e, r) {
      return t.lowerBound.x = Dt(e.x, r.x), t.lowerBound.y = Dt(e.y, r.y), t.upperBound.x = kt(e.x, r.x), t.upperBound.y = kt(e.y, r.y), t;
    }, i.combinedPerimeter = function(t, e) {
      var r = Dt(t.lowerBound.x, e.lowerBound.x), s = Dt(t.lowerBound.y, e.lowerBound.y), o = kt(t.upperBound.x, e.upperBound.x), n = kt(t.upperBound.y, e.upperBound.y);
      return 2 * (o - r + n - s);
    }, i;
  })()
), Ei = Math.PI, D = (
  /** @class */
  (function() {
    function i() {
    }
    return Object.defineProperty(i, "polygonRadius", {
      /**
       * The radius of the polygon/edge shape skin. This should not be modified.
       * Making this smaller means polygons will have an insufficient buffer for
       * continuous collision. Making it larger may create artifacts for vertex
       * collision.
       */
      get: function() {
        return 2 * i.linearSlop;
      },
      enumerable: false,
      configurable: true
    }), i.lengthUnitsPerMeter = 1, i.maxManifoldPoints = 2, i.maxPolygonVertices = 12, i.aabbExtension = 0.1, i.aabbMultiplier = 2, i.linearSlop = 5e-3, i.angularSlop = 2 / 180 * Ei, i.maxSubSteps = 8, i.maxTOIContacts = 32, i.maxTOIIterations = 20, i.maxDistanceIterations = 20, i.velocityThreshold = 1, i.maxLinearCorrection = 0.2, i.maxAngularCorrection = 8 / 180 * Ei, i.maxTranslation = 2, i.maxRotation = 0.5 * Ei, i.baumgarte = 0.2, i.toiBaugarte = 0.75, i.timeToSleep = 0.5, i.linearSleepTolerance = 0.01, i.angularSleepTolerance = 2 / 180 * Ei, i;
  })()
), z = (
  /** @class */
  (function() {
    function i() {
    }
    return Object.defineProperty(i, "maxManifoldPoints", {
      get: function() {
        return D.maxManifoldPoints;
      },
      enumerable: false,
      configurable: true
    }), Object.defineProperty(i, "maxPolygonVertices", {
      get: function() {
        return D.maxPolygonVertices;
      },
      enumerable: false,
      configurable: true
    }), Object.defineProperty(i, "aabbExtension", {
      get: function() {
        return D.aabbExtension * D.lengthUnitsPerMeter;
      },
      enumerable: false,
      configurable: true
    }), Object.defineProperty(i, "aabbMultiplier", {
      get: function() {
        return D.aabbMultiplier;
      },
      enumerable: false,
      configurable: true
    }), Object.defineProperty(i, "linearSlop", {
      get: function() {
        return D.linearSlop * D.lengthUnitsPerMeter;
      },
      enumerable: false,
      configurable: true
    }), Object.defineProperty(i, "linearSlopSquared", {
      get: function() {
        return D.linearSlop * D.lengthUnitsPerMeter * D.linearSlop * D.lengthUnitsPerMeter;
      },
      enumerable: false,
      configurable: true
    }), Object.defineProperty(i, "angularSlop", {
      get: function() {
        return D.angularSlop;
      },
      enumerable: false,
      configurable: true
    }), Object.defineProperty(i, "polygonRadius", {
      get: function() {
        return 2 * D.linearSlop;
      },
      enumerable: false,
      configurable: true
    }), Object.defineProperty(i, "maxSubSteps", {
      get: function() {
        return D.maxSubSteps;
      },
      enumerable: false,
      configurable: true
    }), Object.defineProperty(i, "maxTOIContacts", {
      get: function() {
        return D.maxTOIContacts;
      },
      enumerable: false,
      configurable: true
    }), Object.defineProperty(i, "maxTOIIterations", {
      get: function() {
        return D.maxTOIIterations;
      },
      enumerable: false,
      configurable: true
    }), Object.defineProperty(i, "maxDistanceIterations", {
      get: function() {
        return D.maxDistanceIterations;
      },
      enumerable: false,
      configurable: true
    }), Object.defineProperty(i, "velocityThreshold", {
      get: function() {
        return D.velocityThreshold * D.lengthUnitsPerMeter;
      },
      enumerable: false,
      configurable: true
    }), Object.defineProperty(i, "maxLinearCorrection", {
      get: function() {
        return D.maxLinearCorrection * D.lengthUnitsPerMeter;
      },
      enumerable: false,
      configurable: true
    }), Object.defineProperty(i, "maxAngularCorrection", {
      get: function() {
        return D.maxAngularCorrection;
      },
      enumerable: false,
      configurable: true
    }), Object.defineProperty(i, "maxTranslation", {
      get: function() {
        return D.maxTranslation * D.lengthUnitsPerMeter;
      },
      enumerable: false,
      configurable: true
    }), Object.defineProperty(i, "maxTranslationSquared", {
      get: function() {
        return D.maxTranslation * D.lengthUnitsPerMeter * D.maxTranslation * D.lengthUnitsPerMeter;
      },
      enumerable: false,
      configurable: true
    }), Object.defineProperty(i, "maxRotation", {
      get: function() {
        return D.maxRotation;
      },
      enumerable: false,
      configurable: true
    }), Object.defineProperty(i, "maxRotationSquared", {
      get: function() {
        return D.maxRotation * D.maxRotation;
      },
      enumerable: false,
      configurable: true
    }), Object.defineProperty(i, "baumgarte", {
      get: function() {
        return D.baumgarte;
      },
      enumerable: false,
      configurable: true
    }), Object.defineProperty(i, "toiBaugarte", {
      get: function() {
        return D.toiBaugarte;
      },
      enumerable: false,
      configurable: true
    }), Object.defineProperty(i, "timeToSleep", {
      get: function() {
        return D.timeToSleep;
      },
      enumerable: false,
      configurable: true
    }), Object.defineProperty(i, "linearSleepTolerance", {
      get: function() {
        return D.linearSleepTolerance * D.lengthUnitsPerMeter;
      },
      enumerable: false,
      configurable: true
    }), Object.defineProperty(i, "linearSleepToleranceSqr", {
      get: function() {
        return D.linearSleepTolerance * D.lengthUnitsPerMeter * D.linearSleepTolerance * D.lengthUnitsPerMeter;
      },
      enumerable: false,
      configurable: true
    }), Object.defineProperty(i, "angularSleepTolerance", {
      get: function() {
        return D.angularSleepTolerance;
      },
      enumerable: false,
      configurable: true
    }), Object.defineProperty(i, "angularSleepToleranceSqr", {
      get: function() {
        return D.angularSleepTolerance * D.angularSleepTolerance;
      },
      enumerable: false,
      configurable: true
    }), i;
  })()
), zi = (
  /** @class */
  (function() {
    function i(t) {
      this._list = [], this._max = 1 / 0, this._hasCreateFn = false, this._createCount = 0, this._hasAllocateFn = false, this._allocateCount = 0, this._hasReleaseFn = false, this._releaseCount = 0, this._hasDisposeFn = false, this._disposeCount = 0, this._list = [], this._max = t.max || this._max, this._createFn = t.create, this._hasCreateFn = typeof this._createFn == "function", this._allocateFn = t.allocate, this._hasAllocateFn = typeof this._allocateFn == "function", this._releaseFn = t.release, this._hasReleaseFn = typeof this._releaseFn == "function", this._disposeFn = t.dispose, this._hasDisposeFn = typeof this._disposeFn == "function";
    }
    return i.prototype.max = function(t) {
      return typeof t == "number" ? (this._max = t, this) : this._max;
    }, i.prototype.size = function() {
      return this._list.length;
    }, i.prototype.allocate = function() {
      var t;
      return this._list.length > 0 ? t = this._list.shift() : (this._createCount++, this._hasCreateFn ? t = this._createFn() : t = {}), this._allocateCount++, this._hasAllocateFn && this._allocateFn(t), t;
    }, i.prototype.release = function(t) {
      this._list.length < this._max ? (this._releaseCount++, this._hasReleaseFn && this._releaseFn(t), this._list.push(t)) : (this._disposeCount++, this._hasDisposeFn && (t = this._disposeFn(t)));
    }, i.prototype.toString = function() {
      return " +" + this._createCount + " >" + this._allocateCount + " <" + this._releaseCount + " -" + this._disposeCount + " =" + this._list.length + "/" + this._max;
    }, i;
  })()
), Ms = Math.abs, zt = Math.max, hs = (
  /** @class */
  (function() {
    function i(t) {
      this.aabb = new ct(), this.userData = null, this.parent = null, this.child1 = null, this.child2 = null, this.height = -1, this.id = t;
    }
    return i.prototype.toString = function() {
      return this.id + ": " + this.userData;
    }, i.prototype.isLeaf = function() {
      return this.child1 == null;
    }, i;
  })()
), Is = new zi({
  create: function() {
    return new hs();
  },
  release: function(i) {
    i.userData = null, i.parent = null, i.child1 = null, i.child2 = null, i.height = -1, i.id = void 0;
  }
}), Fr = (
  /** @class */
  (function() {
    function i() {
      this.inputPool = new zi({
        create: function() {
          return {};
        },
        release: function(t) {
        }
      }), this.stackPool = new zi({
        create: function() {
          return [];
        },
        release: function(t) {
          t.length = 0;
        }
      }), this.iteratorPool = new zi({
        create: function() {
          return new Do();
        },
        release: function(t) {
          t.close();
        }
      }), this.m_root = null, this.m_nodes = {}, this.m_lastProxyId = 0;
    }
    return i.prototype.getUserData = function(t) {
      var e = this.m_nodes[t];
      return e.userData;
    }, i.prototype.getFatAABB = function(t) {
      var e = this.m_nodes[t];
      return e.aabb;
    }, i.prototype.allocateNode = function() {
      var t = Is.allocate();
      return t.id = ++this.m_lastProxyId, this.m_nodes[t.id] = t, t;
    }, i.prototype.freeNode = function(t) {
      delete this.m_nodes[t.id], Is.release(t);
    }, i.prototype.createProxy = function(t, e) {
      var r = this.allocateNode();
      return r.aabb.set(t), ct.extend(r.aabb, z.aabbExtension), r.userData = e, r.height = 0, this.insertLeaf(r), r.id;
    }, i.prototype.destroyProxy = function(t) {
      var e = this.m_nodes[t];
      this.removeLeaf(e), this.freeNode(e);
    }, i.prototype.moveProxy = function(t, e, r) {
      var s = this.m_nodes[t];
      return s.aabb.contains(e) ? false : (this.removeLeaf(s), s.aabb.set(e), e = s.aabb, ct.extend(e, z.aabbExtension), r.x < 0 ? e.lowerBound.x += r.x * z.aabbMultiplier : e.upperBound.x += r.x * z.aabbMultiplier, r.y < 0 ? e.lowerBound.y += r.y * z.aabbMultiplier : e.upperBound.y += r.y * z.aabbMultiplier, this.insertLeaf(s), true);
    }, i.prototype.insertLeaf = function(t) {
      if (this.m_root == null) {
        this.m_root = t, this.m_root.parent = null;
        return;
      }
      for (var e = t.aabb, r = this.m_root; !r.isLeaf(); ) {
        var s = r.child1, o = r.child2, n = r.aabb.getPerimeter(), m = ct.combinedPerimeter(r.aabb, e), h = 2 * m, u = 2 * (m - n), l = ct.combinedPerimeter(e, s.aabb), p = l + u;
        if (!s.isLeaf()) {
          var c = s.aabb.getPerimeter();
          p -= c;
        }
        var _ = ct.combinedPerimeter(e, o.aabb), y = _ + u;
        if (!o.isLeaf()) {
          var c = o.aabb.getPerimeter();
          y -= c;
        }
        if (h < p && h < y)
          break;
        p < y ? r = s : r = o;
      }
      var v = r, f = v.parent, d = this.allocateNode();
      for (d.parent = f, d.userData = null, d.aabb.combine(e, v.aabb), d.height = v.height + 1, f != null ? (f.child1 === v ? f.child1 = d : f.child2 = d, d.child1 = v, d.child2 = t, v.parent = d, t.parent = d) : (d.child1 = v, d.child2 = t, v.parent = d, t.parent = d, this.m_root = d), r = t.parent; r != null; ) {
        r = this.balance(r);
        var s = r.child1, o = r.child2;
        r.height = 1 + zt(s.height, o.height), r.aabb.combine(s.aabb, o.aabb), r = r.parent;
      }
    }, i.prototype.removeLeaf = function(t) {
      if (t === this.m_root) {
        this.m_root = null;
        return;
      }
      var e = t.parent, r = e.parent, s;
      if (e.child1 === t ? s = e.child2 : s = e.child1, r != null) {
        r.child1 === e ? r.child1 = s : r.child2 = s, s.parent = r, this.freeNode(e);
        for (var o = r; o != null; ) {
          o = this.balance(o);
          var n = o.child1, m = o.child2;
          o.aabb.combine(n.aabb, m.aabb), o.height = 1 + zt(n.height, m.height), o = o.parent;
        }
      } else
        this.m_root = s, s.parent = null, this.freeNode(e);
    }, i.prototype.balance = function(t) {
      var e = t;
      if (e.isLeaf() || e.height < 2)
        return t;
      var r = e.child1, s = e.child2, o = s.height - r.height;
      if (o > 1) {
        var n = s.child1, m = s.child2;
        return s.child1 = e, s.parent = e.parent, e.parent = s, s.parent != null ? s.parent.child1 === t ? s.parent.child1 = s : s.parent.child2 = s : this.m_root = s, n.height > m.height ? (s.child2 = n, e.child2 = m, m.parent = e, e.aabb.combine(r.aabb, m.aabb), s.aabb.combine(e.aabb, n.aabb), e.height = 1 + zt(r.height, m.height), s.height = 1 + zt(e.height, n.height)) : (s.child2 = m, e.child2 = n, n.parent = e, e.aabb.combine(r.aabb, n.aabb), s.aabb.combine(e.aabb, m.aabb), e.height = 1 + zt(r.height, n.height), s.height = 1 + zt(e.height, m.height)), s;
      }
      if (o < -1) {
        var h = r.child1, u = r.child2;
        return r.child1 = e, r.parent = e.parent, e.parent = r, r.parent != null ? r.parent.child1 === e ? r.parent.child1 = r : r.parent.child2 = r : this.m_root = r, h.height > u.height ? (r.child2 = h, e.child1 = u, u.parent = e, e.aabb.combine(s.aabb, u.aabb), r.aabb.combine(e.aabb, h.aabb), e.height = 1 + zt(s.height, u.height), r.height = 1 + zt(e.height, h.height)) : (r.child2 = u, e.child1 = h, h.parent = e, e.aabb.combine(s.aabb, h.aabb), r.aabb.combine(e.aabb, u.aabb), e.height = 1 + zt(s.height, h.height), r.height = 1 + zt(e.height, u.height)), r;
      }
      return e;
    }, i.prototype.getHeight = function() {
      return this.m_root == null ? 0 : this.m_root.height;
    }, i.prototype.getAreaRatio = function() {
      if (this.m_root == null)
        return 0;
      for (var t = this.m_root, e = t.aabb.getPerimeter(), r = 0, s, o = this.iteratorPool.allocate().preorder(this.m_root); s = o.next(); )
        s.height < 0 || (r += s.aabb.getPerimeter());
      return this.iteratorPool.release(o), r / e;
    }, i.prototype.computeHeight = function(t) {
      var e;
      if (typeof t < "u" ? e = this.m_nodes[t] : e = this.m_root, e.isLeaf())
        return 0;
      var r = this.computeHeight(e.child1.id), s = this.computeHeight(e.child2.id);
      return 1 + zt(r, s);
    }, i.prototype.validateStructure = function(t) {
      if (t != null) {
        this.m_root;
        var e = t.child1, r = t.child2;
        t.isLeaf() || (this.validateStructure(e), this.validateStructure(r));
      }
    }, i.prototype.validateMetrics = function(t) {
      if (t != null) {
        var e = t.child1, r = t.child2;
        t.isLeaf() || (this.validateMetrics(e), this.validateMetrics(r));
      }
    }, i.prototype.validate = function() {
    }, i.prototype.getMaxBalance = function() {
      for (var t = 0, e, r = this.iteratorPool.allocate().preorder(this.m_root); e = r.next(); )
        if (!(e.height <= 1)) {
          var s = Ms(e.child2.height - e.child1.height);
          t = zt(t, s);
        }
      return this.iteratorPool.release(r), t;
    }, i.prototype.rebuildBottomUp = function() {
      for (var t = [], e = 0, r, s = this.iteratorPool.allocate().preorder(this.m_root); r = s.next(); )
        r.height < 0 || (r.isLeaf() ? (r.parent = null, t[e] = r, ++e) : this.freeNode(r));
      for (this.iteratorPool.release(s); e > 1; ) {
        for (var o = 1 / 0, n = -1, m = -1, h = 0; h < e; ++h)
          for (var u = t[h].aabb, l = h + 1; l < e; ++l) {
            var p = t[l].aabb, c = ct.combinedPerimeter(u, p);
            c < o && (n = h, m = l, o = c);
          }
        var _ = t[n], y = t[m], v = this.allocateNode();
        v.child1 = _, v.child2 = y, v.height = 1 + zt(_.height, y.height), v.aabb.combine(_.aabb, y.aabb), v.parent = null, _.parent = v, y.parent = v, t[m] = t[e - 1], t[n] = v, --e;
      }
      this.m_root = t[0];
    }, i.prototype.shiftOrigin = function(t) {
      for (var e, r = this.iteratorPool.allocate().preorder(this.m_root); e = r.next(); ) {
        var s = e.aabb;
        s.lowerBound.x -= t.x, s.lowerBound.y -= t.y, s.upperBound.x -= t.x, s.upperBound.y -= t.y;
      }
      this.iteratorPool.release(r);
    }, i.prototype.query = function(t, e) {
      var r = this.stackPool.allocate();
      for (r.push(this.m_root); r.length > 0; ) {
        var s = r.pop();
        if (s != null && ct.testOverlap(s.aabb, t))
          if (s.isLeaf()) {
            var o = e(s.id);
            if (o === false)
              return;
          } else
            r.push(s.child1), r.push(s.child2);
      }
      this.stackPool.release(r);
    }, i.prototype.rayCast = function(t, e) {
      var r = t.p1, s = t.p2, o = a.sub(s, r);
      o.normalize();
      var n = a.crossNumVec2(1, o), m = a.abs(n), h = t.maxFraction, u = new ct(), l = a.combine(1 - h, r, h, s);
      u.combinePoints(r, l);
      var p = this.stackPool.allocate(), c = this.inputPool.allocate();
      for (p.push(this.m_root); p.length > 0; ) {
        var _ = p.pop();
        if (_ != null && ct.testOverlap(_.aabb, u) !== false) {
          var y = _.aabb.getCenter(), v = _.aabb.getExtents(), f = Ms(a.dot(n, a.sub(r, y))) - a.dot(m, v);
          if (!(f > 0))
            if (_.isLeaf()) {
              c.p1 = a.clone(t.p1), c.p2 = a.clone(t.p2), c.maxFraction = h;
              var d = e(c, _.id);
              if (d === 0)
                break;
              d > 0 && (h = d, l = a.combine(1 - h, r, h, s), u.combinePoints(r, l));
            } else
              p.push(_.child1), p.push(_.child2);
        }
      }
      this.stackPool.release(p), this.inputPool.release(c);
    }, i;
  })()
), Do = (
  /** @class */
  (function() {
    function i() {
      this.parents = [], this.states = [];
    }
    return i.prototype.preorder = function(t) {
      return this.parents.length = 0, this.parents.push(t), this.states.length = 0, this.states.push(0), this;
    }, i.prototype.next = function() {
      for (; this.parents.length > 0; ) {
        var t = this.parents.length - 1, e = this.parents[t];
        if (this.states[t] === 0)
          return this.states[t] = 1, e;
        if (this.states[t] === 1 && (this.states[t] = 2, e.child1))
          return this.parents.push(e.child1), this.states.push(1), e.child1;
        if (this.states[t] === 2 && (this.states[t] = 3, e.child2))
          return this.parents.push(e.child2), this.states.push(1), e.child2;
        this.parents.pop(), this.states.pop();
      }
    }, i.prototype.close = function() {
      this.parents.length = 0;
    }, i;
  })()
), Ro = Math.max, Eo = Math.min, ls = (
  /** @class */
  (function() {
    function i() {
      var t = this;
      this.m_tree = new Fr(), this.m_moveBuffer = [], this.query = function(e, r) {
        t.m_tree.query(e, r);
      }, this.queryCallback = function(e) {
        if (e === t.m_queryProxyId)
          return true;
        var r = Eo(e, t.m_queryProxyId), s = Ro(e, t.m_queryProxyId), o = t.m_tree.getUserData(r), n = t.m_tree.getUserData(s);
        return t.m_callback(o, n), true;
      };
    }
    return i.prototype.getUserData = function(t) {
      return this.m_tree.getUserData(t);
    }, i.prototype.testOverlap = function(t, e) {
      var r = this.m_tree.getFatAABB(t), s = this.m_tree.getFatAABB(e);
      return ct.testOverlap(r, s);
    }, i.prototype.getFatAABB = function(t) {
      return this.m_tree.getFatAABB(t);
    }, i.prototype.getProxyCount = function() {
      return this.m_moveBuffer.length;
    }, i.prototype.getTreeHeight = function() {
      return this.m_tree.getHeight();
    }, i.prototype.getTreeBalance = function() {
      return this.m_tree.getMaxBalance();
    }, i.prototype.getTreeQuality = function() {
      return this.m_tree.getAreaRatio();
    }, i.prototype.rayCast = function(t, e) {
      this.m_tree.rayCast(t, e);
    }, i.prototype.shiftOrigin = function(t) {
      this.m_tree.shiftOrigin(t);
    }, i.prototype.createProxy = function(t, e) {
      var r = this.m_tree.createProxy(t, e);
      return this.bufferMove(r), r;
    }, i.prototype.destroyProxy = function(t) {
      this.unbufferMove(t), this.m_tree.destroyProxy(t);
    }, i.prototype.moveProxy = function(t, e, r) {
      var s = this.m_tree.moveProxy(t, e, r);
      s && this.bufferMove(t);
    }, i.prototype.touchProxy = function(t) {
      this.bufferMove(t);
    }, i.prototype.bufferMove = function(t) {
      this.m_moveBuffer.push(t);
    }, i.prototype.unbufferMove = function(t) {
      for (var e = 0; e < this.m_moveBuffer.length; ++e)
        this.m_moveBuffer[e] === t && (this.m_moveBuffer[e] = null);
    }, i.prototype.updatePairs = function(t) {
      for (this.m_callback = t; this.m_moveBuffer.length > 0; )
        if (this.m_queryProxyId = this.m_moveBuffer.pop(), this.m_queryProxyId !== null) {
          var e = this.m_tree.getFatAABB(this.m_queryProxyId);
          this.m_tree.query(e, this.queryCallback);
        }
    }, i;
  })()
), po = Math.sin, vo = Math.cos, cs = Math.sqrt;
function g(i, t) {
  return { x: i, y: t };
}
function Oo(i) {
  return { s: po(i), c: vo(i) };
}
function ut(i, t, e) {
  return i.x = t, i.y = e, i;
}
function A(i, t) {
  return i.x = t.x, i.y = t.y, i;
}
function S(i) {
  return i.x = 0, i.y = 0, i;
}
function Li(i) {
  return i.x = -i.x, i.y = -i.y, i;
}
function $t(i, t) {
  return i.x += t.x, i.y += t.y, i;
}
function Jo(i, t, e) {
  return i.x = t.x + e.x, i.y = t.x + e.y, i;
}
function xe(i, t) {
  return i.x -= t.x, i.y -= t.y, i;
}
function k(i, t, e) {
  return i.x = t.x - e.x, i.y = t.y - e.y, i;
}
function Ps(i, t) {
  return i.x *= t, i.y *= t, i;
}
function L(i, t, e) {
  return i.x = t * e.x, i.y = t * e.y, i;
}
function Qt(i, t, e) {
  return i.x += t * e.x, i.y += t * e.y, i;
}
function Pi(i, t, e) {
  return i.x -= t * e.x, i.y -= t * e.y, i;
}
function G(i, t, e, r, s) {
  return i.x = t * e.x + r * s.x, i.y = t * e.y + r * s.y, i;
}
function ae(i, t, e, r, s, o, n) {
  return i.x = t * e.x + r * s.x + o * n.x, i.y = t * e.y + r * s.y + o * n.y, i;
}
function $o(i) {
  var t = cs(i.x * i.x + i.y * i.y);
  if (t !== 0) {
    var e = 1 / t;
    i.x *= e, i.y *= e;
  }
  return t;
}
function te(i) {
  var t = cs(i.x * i.x + i.y * i.y);
  if (t > 0) {
    var e = 1 / t;
    i.x *= e, i.y *= e;
  }
  return i;
}
function Ue(i, t, e) {
  var r = e * t.y, s = -e * t.x;
  return i.x = r, i.y = s, i;
}
function Ft(i, t, e) {
  var r = -t * e.y, s = t * e.x;
  return i.x = r, i.y = s, i;
}
function E(i, t) {
  return i.x * t.y - i.y * t.x;
}
function M(i, t) {
  return i.x * t.x + i.y * t.y;
}
function He(i) {
  return i.x * i.x + i.y * i.y;
}
function yo(i, t) {
  var e = i.x - t.x, r = i.y - t.y;
  return cs(e * e + r * r);
}
function Ze(i, t) {
  var e = i.x - t.x, r = i.y - t.y;
  return e * e + r * r;
}
function Yo(i, t) {
  return i.c = vo(t), i.s = po(t), i;
}
function Yt(i, t, e) {
  return i.x = t.c * e.x - t.s * e.y, i.y = t.s * e.x + t.c * e.y, i;
}
function pi(i, t, e) {
  var r = t.c * e.x + t.s * e.y, s = -t.s * e.x + t.c * e.y;
  return i.x = r, i.y = s, i;
}
function Wo(i, t, e, r) {
  var s = t.c * r.x + t.s * r.y, o = -t.s * r.x + t.c * r.y, n = e.c * s - e.s * o, m = e.s * s + e.c * o;
  return i.x = n, i.y = m, i;
}
function Ke(i, t, e) {
  return { p: g(i, t), q: Oo(e) };
}
function pr(i, t) {
  return i.p.x = t.p.x, i.p.y = t.p.y, i.q.s = t.q.s, i.q.c = t.q.c, i;
}
function N(i, t, e) {
  var r = t.q.c * e.x - t.q.s * e.y + t.p.x, s = t.q.s * e.x + t.q.c * e.y + t.p.y;
  return i.x = r, i.y = s, i;
}
function _s(i, t, e) {
  var r = e.x - t.p.x, s = e.y - t.p.y, o = t.q.c * r + t.q.s * s, n = -t.q.s * r + t.q.c * s;
  return i.x = o, i.y = n, i;
}
function fo(i, t, e, r) {
  var s = t.q.c * r.x - t.q.s * r.y + t.p.x, o = t.q.s * r.x + t.q.c * r.y + t.p.y, n = s - e.p.x, m = o - e.p.y, h = e.q.c * n + e.q.s * m, u = -e.q.s * n + e.q.c * m;
  return i.x = h, i.y = u, i;
}
function xo(i, t, e) {
  var r = t.q.c * e.q.c + t.q.s * e.q.s, s = t.q.c * e.q.s - t.q.s * e.q.c, o = t.q.c * (e.p.x - t.p.x) + t.q.s * (e.p.y - t.p.y), n = -t.q.s * (e.p.x - t.p.x) + t.q.c * (e.p.y - t.p.y);
  return i.q.c = r, i.q.s = s, i.p.x = o, i.p.y = n, i;
}
var zs = Math.sin, Ss = Math.cos, jo = Math.atan2, B = (
  /** @class */
  (function() {
    function i(t) {
      if (!(this instanceof i))
        return new i(t);
      typeof t == "number" ? this.setAngle(t) : typeof t == "object" ? this.setRot(t) : this.setIdentity();
    }
    return i.neo = function(t) {
      var e = Object.create(i.prototype);
      return e.setAngle(t), e;
    }, i.clone = function(t) {
      var e = Object.create(i.prototype);
      return e.s = t.s, e.c = t.c, e;
    }, i.identity = function() {
      var t = Object.create(i.prototype);
      return t.s = 0, t.c = 1, t;
    }, i.isValid = function(t) {
      return t === null || typeof t > "u" ? false : Number.isFinite(t.s) && Number.isFinite(t.c);
    }, i.assert = function(t) {
    }, i.prototype.setIdentity = function() {
      this.s = 0, this.c = 1;
    }, i.prototype.set = function(t) {
      typeof t == "object" ? (this.s = t.s, this.c = t.c) : (this.s = zs(t), this.c = Ss(t));
    }, i.prototype.setRot = function(t) {
      this.s = t.s, this.c = t.c;
    }, i.prototype.setAngle = function(t) {
      this.s = zs(t), this.c = Ss(t);
    }, i.prototype.getAngle = function() {
      return jo(this.s, this.c);
    }, i.prototype.getXAxis = function() {
      return a.neo(this.c, this.s);
    }, i.prototype.getYAxis = function() {
      return a.neo(-this.s, this.c);
    }, i.mul = function(t, e) {
      if ("c" in e && "s" in e) {
        var r = i.identity();
        return r.s = t.s * e.c + t.c * e.s, r.c = t.c * e.c - t.s * e.s, r;
      } else if ("x" in e && "y" in e)
        return a.neo(t.c * e.x - t.s * e.y, t.s * e.x + t.c * e.y);
    }, i.mulRot = function(t, e) {
      var r = i.identity();
      return r.s = t.s * e.c + t.c * e.s, r.c = t.c * e.c - t.s * e.s, r;
    }, i.mulVec2 = function(t, e) {
      return a.neo(t.c * e.x - t.s * e.y, t.s * e.x + t.c * e.y);
    }, i.mulSub = function(t, e, r) {
      var s = t.c * (e.x - r.x) - t.s * (e.y - r.y), o = t.s * (e.x - r.x) + t.c * (e.y - r.y);
      return a.neo(s, o);
    }, i.mulT = function(t, e) {
      if ("c" in e && "s" in e) {
        var r = i.identity();
        return r.s = t.c * e.s - t.s * e.c, r.c = t.c * e.c + t.s * e.s, r;
      } else if ("x" in e && "y" in e)
        return a.neo(t.c * e.x + t.s * e.y, -t.s * e.x + t.c * e.y);
    }, i.mulTRot = function(t, e) {
      var r = i.identity();
      return r.s = t.c * e.s - t.s * e.c, r.c = t.c * e.c + t.s * e.s, r;
    }, i.mulTVec2 = function(t, e) {
      return a.neo(t.c * e.x + t.s * e.y, -t.s * e.x + t.c * e.y);
    }, i;
  })()
), Uo = Math.atan2, Ls = Math.PI, qe = g(0, 0), ge = (
  /** @class */
  (function() {
    function i() {
      this.localCenter = a.zero(), this.c = a.zero(), this.a = 0, this.alpha0 = 0, this.c0 = a.zero(), this.a0 = 0;
    }
    return i.prototype.recycle = function() {
      S(this.localCenter), S(this.c), this.a = 0, this.alpha0 = 0, S(this.c0), this.a0 = 0;
    }, i.prototype.setTransform = function(t) {
      N(qe, t, this.localCenter), A(this.c, qe), A(this.c0, qe), this.a = this.a0 = Uo(t.q.s, t.q.c);
    }, i.prototype.setLocalCenter = function(t, e) {
      A(this.localCenter, t), N(qe, e, this.localCenter), A(this.c, qe), A(this.c0, qe);
    }, i.prototype.getTransform = function(t, e) {
      e === void 0 && (e = 0), Yo(t.q, (1 - e) * this.a0 + e * this.a), G(t.p, 1 - e, this.c0, e, this.c), xe(t.p, Yt(qe, t.q, this.localCenter));
    }, i.prototype.advance = function(t) {
      var e = (t - this.alpha0) / (1 - this.alpha0);
      G(this.c0, e, this.c, 1 - e, this.c0), this.a0 = e * this.a + (1 - e) * this.a0, this.alpha0 = t;
    }, i.prototype.forward = function() {
      this.a0 = this.a, A(this.c0, this.c);
    }, i.prototype.normalize = function() {
      var t = uo(this.a0, -Ls, +Ls);
      this.a -= this.a0 - t, this.a0 = t;
    }, i.prototype.set = function(t) {
      A(this.localCenter, t.localCenter), A(this.c, t.c), this.a = t.a, this.alpha0 = t.alpha0, A(this.c0, t.c0), this.a0 = t.a0;
    }, i;
  })()
), ft = (
  /** @class */
  (function() {
    function i(t, e) {
      if (!(this instanceof i))
        return new i(t, e);
      this.p = a.zero(), this.q = B.identity(), typeof t < "u" && this.p.setVec2(t), typeof e < "u" && this.q.setAngle(e);
    }
    return i.clone = function(t) {
      var e = Object.create(i.prototype);
      return e.p = a.clone(t.p), e.q = B.clone(t.q), e;
    }, i.neo = function(t, e) {
      var r = Object.create(i.prototype);
      return r.p = a.clone(t), r.q = B.clone(e), r;
    }, i.identity = function() {
      var t = Object.create(i.prototype);
      return t.p = a.zero(), t.q = B.identity(), t;
    }, i.prototype.setIdentity = function() {
      this.p.setZero(), this.q.setIdentity();
    }, i.prototype.set = function(t, e) {
      typeof e > "u" ? (this.p.set(t.p), this.q.set(t.q)) : (this.p.set(t), this.q.set(e));
    }, i.prototype.setNum = function(t, e) {
      this.p.setVec2(t), this.q.setAngle(e);
    }, i.prototype.setTransform = function(t) {
      this.p.setVec2(t.p), this.q.setRot(t.q);
    }, i.isValid = function(t) {
      return t === null || typeof t > "u" ? false : a.isValid(t.p) && B.isValid(t.q);
    }, i.assert = function(t) {
    }, i.mul = function(t, e) {
      if (Array.isArray(e)) {
        for (var r = [], s = 0; s < e.length; s++)
          r[s] = i.mul(t, e[s]);
        return r;
      } else {
        if ("x" in e && "y" in e)
          return i.mulVec2(t, e);
        if ("p" in e && "q" in e)
          return i.mulXf(t, e);
      }
    }, i.mulAll = function(t, e) {
      for (var r = [], s = 0; s < e.length; s++)
        r[s] = i.mul(t, e[s]);
      return r;
    }, i.mulFn = function(t) {
      return function(e) {
        return i.mul(t, e);
      };
    }, i.mulVec2 = function(t, e) {
      var r = t.q.c * e.x - t.q.s * e.y + t.p.x, s = t.q.s * e.x + t.q.c * e.y + t.p.y;
      return a.neo(r, s);
    }, i.mulXf = function(t, e) {
      var r = i.identity();
      return r.q = B.mulRot(t.q, e.q), r.p = a.add(B.mulVec2(t.q, e.p), t.p), r;
    }, i.mulT = function(t, e) {
      if ("x" in e && "y" in e)
        return i.mulTVec2(t, e);
      if ("p" in e && "q" in e)
        return i.mulTXf(t, e);
    }, i.mulTVec2 = function(t, e) {
      var r = e.x - t.p.x, s = e.y - t.p.y, o = t.q.c * r + t.q.s * s, n = -t.q.s * r + t.q.c * s;
      return a.neo(o, n);
    }, i.mulTXf = function(t, e) {
      var r = i.identity();
      return r.q.setRot(B.mulTRot(t.q, e.q)), r.p.setVec2(B.mulTVec2(t.q, a.sub(e.p, t.p))), r;
    }, i;
  })()
), Ho = (
  /** @class */
  /* @__PURE__ */ (function() {
    function i() {
      this.v = a.zero(), this.w = 0;
    }
    return i;
  })()
), Ao = Math.sin, go = Math.cos, Zo = (
  /** @class */
  (function() {
    function i() {
      this.c = a.zero(), this.a = 0;
    }
    return i.prototype.getTransform = function(t, e) {
      return t.q.c = go(this.a), t.q.s = Ao(this.a), t.p.x = this.c.x - (t.q.c * e.x - t.q.s * e.y), t.p.y = this.c.y - (t.q.s * e.x + t.q.c * e.y), t;
    }, i;
  })()
);
function Oi(i, t, e, r) {
  return i.q.c = go(r), i.q.s = Ao(r), i.p.x = e.x - (i.q.c * t.x - i.q.s * t.y), i.p.y = e.y - (i.q.s * t.x + i.q.c * t.y), i;
}
var we = (
  /** @class */
  (function() {
    function i() {
      this.style = {}, this.appData = {};
    }
    return i.isValid = function(t) {
      return t === null || typeof t > "u" ? false : typeof t.m_type == "string" && typeof t.m_radius == "number";
    }, i;
  })()
), Fs = new ct(), Ts = new ct(), qs = g(0, 0), Xo = {
  userData: null,
  friction: 0.2,
  restitution: 0,
  density: 0,
  isSensor: false,
  filterGroupIndex: 0,
  filterCategoryBits: 1,
  filterMaskBits: 65535
}, vr = (
  /** @class */
  /* @__PURE__ */ (function() {
    function i(t, e) {
      this.aabb = new ct(), this.fixture = t, this.childIndex = e;
    }
    return i;
  })()
), vi = (
  /** @class */
  (function() {
    function i(t, e, r) {
      this.style = {}, this.appData = {}, e.shape ? (r = e, e = e.shape) : typeof r == "number" && (r = { density: r }), r = qt(r, Xo), this.m_body = t, this.m_friction = r.friction, this.m_restitution = r.restitution, this.m_density = r.density, this.m_isSensor = r.isSensor, this.m_filterGroupIndex = r.filterGroupIndex, this.m_filterCategoryBits = r.filterCategoryBits, this.m_filterMaskBits = r.filterMaskBits, this.m_shape = e, this.m_next = null, this.m_proxies = [], this.m_proxyCount = 0;
      for (var s = this.m_shape.getChildCount(), o = 0; o < s; ++o)
        this.m_proxies[o] = new vr(this, o);
      this.m_userData = r.userData, typeof r.style == "object" && r.style !== null && (this.style = r.style);
    }
    return i.prototype._reset = function() {
      var t = this.getBody(), e = t.m_world.m_broadPhase;
      this.destroyProxies(e), this.m_shape._reset && this.m_shape._reset();
      for (var r = this.m_shape.getChildCount(), s = 0; s < r; ++s)
        this.m_proxies[s] = new vr(this, s);
      this.createProxies(e, t.m_xf), t.resetMassData();
    }, i.prototype._serialize = function() {
      return {
        friction: this.m_friction,
        restitution: this.m_restitution,
        density: this.m_density,
        isSensor: this.m_isSensor,
        filterGroupIndex: this.m_filterGroupIndex,
        filterCategoryBits: this.m_filterCategoryBits,
        filterMaskBits: this.m_filterMaskBits,
        shape: this.m_shape
      };
    }, i._deserialize = function(t, e, r) {
      var s = r(we, t.shape), o = s && new i(e, s, t);
      return o;
    }, i.prototype.getType = function() {
      return this.m_shape.m_type;
    }, i.prototype.getShape = function() {
      return this.m_shape;
    }, i.prototype.isSensor = function() {
      return this.m_isSensor;
    }, i.prototype.setSensor = function(t) {
      t != this.m_isSensor && (this.m_body.setAwake(true), this.m_isSensor = t);
    }, i.prototype.getUserData = function() {
      return this.m_userData;
    }, i.prototype.setUserData = function(t) {
      this.m_userData = t;
    }, i.prototype.getBody = function() {
      return this.m_body;
    }, i.prototype.getNext = function() {
      return this.m_next;
    }, i.prototype.getDensity = function() {
      return this.m_density;
    }, i.prototype.setDensity = function(t) {
      this.m_density = t;
    }, i.prototype.getFriction = function() {
      return this.m_friction;
    }, i.prototype.setFriction = function(t) {
      this.m_friction = t;
    }, i.prototype.getRestitution = function() {
      return this.m_restitution;
    }, i.prototype.setRestitution = function(t) {
      this.m_restitution = t;
    }, i.prototype.testPoint = function(t) {
      return this.m_shape.testPoint(this.m_body.getTransform(), t);
    }, i.prototype.rayCast = function(t, e, r) {
      return this.m_shape.rayCast(t, e, this.m_body.getTransform(), r);
    }, i.prototype.getMassData = function(t) {
      this.m_shape.computeMass(t, this.m_density);
    }, i.prototype.getAABB = function(t) {
      return this.m_proxies[t].aabb;
    }, i.prototype.createProxies = function(t, e) {
      this.m_proxyCount = this.m_shape.getChildCount();
      for (var r = 0; r < this.m_proxyCount; ++r) {
        var s = this.m_proxies[r];
        this.m_shape.computeAABB(s.aabb, e, r), s.proxyId = t.createProxy(s.aabb, s);
      }
    }, i.prototype.destroyProxies = function(t) {
      for (var e = 0; e < this.m_proxyCount; ++e) {
        var r = this.m_proxies[e];
        t.destroyProxy(r.proxyId), r.proxyId = null;
      }
      this.m_proxyCount = 0;
    }, i.prototype.synchronize = function(t, e, r) {
      for (var s = 0; s < this.m_proxyCount; ++s) {
        var o = this.m_proxies[s];
        this.m_shape.computeAABB(Fs, e, o.childIndex), this.m_shape.computeAABB(Ts, r, o.childIndex), o.aabb.combine(Fs, Ts), k(qs, r.p, e.p), t.moveProxy(o.proxyId, o.aabb, qs);
      }
    }, i.prototype.setFilterData = function(t) {
      this.m_filterGroupIndex = t.groupIndex, this.m_filterCategoryBits = t.categoryBits, this.m_filterMaskBits = t.maskBits, this.refilter();
    }, i.prototype.getFilterGroupIndex = function() {
      return this.m_filterGroupIndex;
    }, i.prototype.setFilterGroupIndex = function(t) {
      this.m_filterGroupIndex = t, this.refilter();
    }, i.prototype.getFilterCategoryBits = function() {
      return this.m_filterCategoryBits;
    }, i.prototype.setFilterCategoryBits = function(t) {
      this.m_filterCategoryBits = t, this.refilter();
    }, i.prototype.getFilterMaskBits = function() {
      return this.m_filterMaskBits;
    }, i.prototype.setFilterMaskBits = function(t) {
      this.m_filterMaskBits = t, this.refilter();
    }, i.prototype.refilter = function() {
      if (this.m_body != null) {
        for (var t = this.m_body.getContactList(); t; ) {
          var e = t.contact, r = e.getFixtureA(), s = e.getFixtureB();
          (r == this || s == this) && e.flagForFiltering(), t = t.next;
        }
        var o = this.m_body.getWorld();
        if (o != null)
          for (var n = o.m_broadPhase, m = 0; m < this.m_proxyCount; ++m)
            n.touchProxy(this.m_proxies[m].proxyId);
      }
    }, i.prototype.shouldCollide = function(t) {
      if (t.m_filterGroupIndex === this.m_filterGroupIndex && t.m_filterGroupIndex !== 0)
        return t.m_filterGroupIndex > 0;
      var e = (t.m_filterMaskBits & this.m_filterCategoryBits) !== 0, r = (t.m_filterCategoryBits & this.m_filterMaskBits) !== 0, s = e && r;
      return s;
    }, i;
  })()
), ui = "static", Ns = "kinematic", Zt = "dynamic", Ji = g(0, 0), Ne = g(0, 0), $i = g(0, 0), Yi = g(0, 0), ks = Ke(0, 0, 0), Ko = {
  type: ui,
  position: a.zero(),
  angle: 0,
  linearVelocity: a.zero(),
  angularVelocity: 0,
  linearDamping: 0,
  angularDamping: 0,
  fixedRotation: false,
  bullet: false,
  gravityScale: 1,
  allowSleep: true,
  awake: true,
  active: true,
  userData: null
}, W = (
  /** @class */
  (function() {
    function i(t, e) {
      this.style = {}, this.appData = {}, e = qt(e, Ko), this.m_world = t, this.m_awakeFlag = e.awake, this.m_autoSleepFlag = e.allowSleep, this.m_bulletFlag = e.bullet, this.m_fixedRotationFlag = e.fixedRotation, this.m_activeFlag = e.active, this.m_islandFlag = false, this.m_toiFlag = false, this.m_userData = e.userData, this.m_type = e.type, this.m_type == Zt ? (this.m_mass = 1, this.m_invMass = 1) : (this.m_mass = 0, this.m_invMass = 0), this.m_I = 0, this.m_invI = 0, this.m_xf = ft.identity(), this.m_xf.p.setVec2(e.position), this.m_xf.q.setAngle(e.angle), this.m_sweep = new ge(), this.m_sweep.setTransform(this.m_xf), this.c_velocity = new Ho(), this.c_position = new Zo(), this.m_force = a.zero(), this.m_torque = 0, this.m_linearVelocity = a.clone(e.linearVelocity), this.m_angularVelocity = e.angularVelocity, this.m_linearDamping = e.linearDamping, this.m_angularDamping = e.angularDamping, this.m_gravityScale = e.gravityScale, this.m_sleepTime = 0, this.m_jointList = null, this.m_contactList = null, this.m_fixtureList = null, this.m_prev = null, this.m_next = null, this.m_destroyed = false, typeof e.style == "object" && e.style !== null && (this.style = e.style);
    }
    return i.prototype._serialize = function() {
      for (var t = [], e = this.m_fixtureList; e; e = e.m_next)
        t.push(e);
      return {
        type: this.m_type,
        bullet: this.m_bulletFlag,
        position: this.m_xf.p,
        angle: this.m_xf.q.getAngle(),
        linearVelocity: this.m_linearVelocity,
        angularVelocity: this.m_angularVelocity,
        fixtures: t
      };
    }, i._deserialize = function(t, e, r) {
      var s = new i(e, t);
      if (t.fixtures)
        for (var o = t.fixtures.length - 1; o >= 0; o--) {
          var n = r(vi, t.fixtures[o], s);
          s._addFixture(n);
        }
      return s;
    }, i.prototype.isWorldLocked = function() {
      return !!(this.m_world && this.m_world.isLocked());
    }, i.prototype.getWorld = function() {
      return this.m_world;
    }, i.prototype.getNext = function() {
      return this.m_next;
    }, i.prototype.setUserData = function(t) {
      this.m_userData = t;
    }, i.prototype.getUserData = function() {
      return this.m_userData;
    }, i.prototype.getFixtureList = function() {
      return this.m_fixtureList;
    }, i.prototype.getJointList = function() {
      return this.m_jointList;
    }, i.prototype.getContactList = function() {
      return this.m_contactList;
    }, i.prototype.isStatic = function() {
      return this.m_type == ui;
    }, i.prototype.isDynamic = function() {
      return this.m_type == Zt;
    }, i.prototype.isKinematic = function() {
      return this.m_type == Ns;
    }, i.prototype.setStatic = function() {
      return this.setType(ui), this;
    }, i.prototype.setDynamic = function() {
      return this.setType(Zt), this;
    }, i.prototype.setKinematic = function() {
      return this.setType(Ns), this;
    }, i.prototype.getType = function() {
      return this.m_type;
    }, i.prototype.setType = function(t) {
      if (this.isWorldLocked() != true && this.m_type != t) {
        this.m_type = t, this.resetMassData(), this.m_type == ui && (this.m_linearVelocity.setZero(), this.m_angularVelocity = 0, this.m_sweep.forward(), this.synchronizeFixtures()), this.setAwake(true), this.m_force.setZero(), this.m_torque = 0;
        for (var e = this.m_contactList; e; ) {
          var r = e;
          e = e.next, this.m_world.destroyContact(r.contact);
        }
        this.m_contactList = null;
        for (var s = this.m_world.m_broadPhase, o = this.m_fixtureList; o; o = o.m_next)
          for (var n = 0; n < o.m_proxyCount; ++n)
            s.touchProxy(o.m_proxies[n].proxyId);
      }
    }, i.prototype.isBullet = function() {
      return this.m_bulletFlag;
    }, i.prototype.setBullet = function(t) {
      this.m_bulletFlag = !!t;
    }, i.prototype.isSleepingAllowed = function() {
      return this.m_autoSleepFlag;
    }, i.prototype.setSleepingAllowed = function(t) {
      this.m_autoSleepFlag = !!t, this.m_autoSleepFlag == false && this.setAwake(true);
    }, i.prototype.isAwake = function() {
      return this.m_awakeFlag;
    }, i.prototype.setAwake = function(t) {
      t ? (this.m_awakeFlag = true, this.m_sleepTime = 0) : (this.m_awakeFlag = false, this.m_sleepTime = 0, this.m_linearVelocity.setZero(), this.m_angularVelocity = 0, this.m_force.setZero(), this.m_torque = 0);
    }, i.prototype.isActive = function() {
      return this.m_activeFlag;
    }, i.prototype.setActive = function(t) {
      if (t != this.m_activeFlag)
        if (this.m_activeFlag = !!t, this.m_activeFlag) {
          for (var e = this.m_world.m_broadPhase, r = this.m_fixtureList; r; r = r.m_next)
            r.createProxies(e, this.m_xf);
          this.m_world.m_newFixture = true;
        } else {
          for (var e = this.m_world.m_broadPhase, r = this.m_fixtureList; r; r = r.m_next)
            r.destroyProxies(e);
          for (var s = this.m_contactList; s; ) {
            var o = s;
            s = s.next, this.m_world.destroyContact(o.contact);
          }
          this.m_contactList = null;
        }
    }, i.prototype.isFixedRotation = function() {
      return this.m_fixedRotationFlag;
    }, i.prototype.setFixedRotation = function(t) {
      this.m_fixedRotationFlag != t && (this.m_fixedRotationFlag = !!t, this.m_angularVelocity = 0, this.resetMassData());
    }, i.prototype.getTransform = function() {
      return this.m_xf;
    }, i.prototype.setTransform = function(t, e) {
      if (this.isWorldLocked() != true) {
        typeof e == "number" ? this.m_xf.setNum(t, e) : this.m_xf.setTransform(t), this.m_sweep.setTransform(this.m_xf);
        for (var r = this.m_world.m_broadPhase, s = this.m_fixtureList; s; s = s.m_next)
          s.synchronize(r, this.m_xf, this.m_xf);
        this.setAwake(true);
      }
    }, i.prototype.synchronizeTransform = function() {
      this.m_sweep.getTransform(this.m_xf, 1);
    }, i.prototype.synchronizeFixtures = function() {
      this.m_sweep.getTransform(ks, 0);
      for (var t = this.m_world.m_broadPhase, e = this.m_fixtureList; e; e = e.m_next)
        e.synchronize(t, ks, this.m_xf);
    }, i.prototype.advance = function(t) {
      this.m_sweep.advance(t), A(this.m_sweep.c, this.m_sweep.c0), this.m_sweep.a = this.m_sweep.a0, this.m_sweep.getTransform(this.m_xf, 1);
    }, i.prototype.getPosition = function() {
      return this.m_xf.p;
    }, i.prototype.setPosition = function(t) {
      this.setTransform(t, this.m_sweep.a);
    }, i.prototype.getAngle = function() {
      return this.m_sweep.a;
    }, i.prototype.setAngle = function(t) {
      this.setTransform(this.m_xf.p, t);
    }, i.prototype.getWorldCenter = function() {
      return this.m_sweep.c;
    }, i.prototype.getLocalCenter = function() {
      return this.m_sweep.localCenter;
    }, i.prototype.getLinearVelocity = function() {
      return this.m_linearVelocity;
    }, i.prototype.getLinearVelocityFromWorldPoint = function(t) {
      var e = a.sub(t, this.m_sweep.c);
      return a.add(this.m_linearVelocity, a.crossNumVec2(this.m_angularVelocity, e));
    }, i.prototype.getLinearVelocityFromLocalPoint = function(t) {
      return this.getLinearVelocityFromWorldPoint(this.getWorldPoint(t));
    }, i.prototype.setLinearVelocity = function(t) {
      this.m_type != ui && (a.dot(t, t) > 0 && this.setAwake(true), this.m_linearVelocity.setVec2(t));
    }, i.prototype.getAngularVelocity = function() {
      return this.m_angularVelocity;
    }, i.prototype.setAngularVelocity = function(t) {
      this.m_type != ui && (t * t > 0 && this.setAwake(true), this.m_angularVelocity = t);
    }, i.prototype.getLinearDamping = function() {
      return this.m_linearDamping;
    }, i.prototype.setLinearDamping = function(t) {
      this.m_linearDamping = t;
    }, i.prototype.getAngularDamping = function() {
      return this.m_angularDamping;
    }, i.prototype.setAngularDamping = function(t) {
      this.m_angularDamping = t;
    }, i.prototype.getGravityScale = function() {
      return this.m_gravityScale;
    }, i.prototype.setGravityScale = function(t) {
      this.m_gravityScale = t;
    }, i.prototype.getMass = function() {
      return this.m_mass;
    }, i.prototype.getInertia = function() {
      return this.m_I + this.m_mass * a.dot(this.m_sweep.localCenter, this.m_sweep.localCenter);
    }, i.prototype.getMassData = function(t) {
      t.mass = this.m_mass, t.I = this.getInertia(), A(t.center, this.m_sweep.localCenter);
    }, i.prototype.resetMassData = function() {
      if (this.m_mass = 0, this.m_invMass = 0, this.m_I = 0, this.m_invI = 0, S(this.m_sweep.localCenter), this.isStatic() || this.isKinematic()) {
        A(this.m_sweep.c0, this.m_xf.p), A(this.m_sweep.c, this.m_xf.p), this.m_sweep.a0 = this.m_sweep.a;
        return;
      }
      S(Ne);
      for (var t = this.m_fixtureList; t; t = t.m_next)
        if (t.m_density != 0) {
          var e = {
            mass: 0,
            center: g(0, 0),
            I: 0
          };
          t.getMassData(e), this.m_mass += e.mass, Qt(Ne, e.mass, e.center), this.m_I += e.I;
        }
      this.m_mass > 0 ? (this.m_invMass = 1 / this.m_mass, L(Ne, this.m_invMass, Ne)) : (this.m_mass = 1, this.m_invMass = 1), this.m_I > 0 && this.m_fixedRotationFlag == false ? (this.m_I -= this.m_mass * M(Ne, Ne), this.m_invI = 1 / this.m_I) : (this.m_I = 0, this.m_invI = 0), A(Ji, this.m_sweep.c), this.m_sweep.setLocalCenter(Ne, this.m_xf), k($i, this.m_sweep.c, Ji), Ft(Yi, this.m_angularVelocity, $i), $t(this.m_linearVelocity, Yi);
    }, i.prototype.setMassData = function(t) {
      this.isWorldLocked() != true && this.m_type == Zt && (this.m_invMass = 0, this.m_I = 0, this.m_invI = 0, this.m_mass = t.mass, this.m_mass <= 0 && (this.m_mass = 1), this.m_invMass = 1 / this.m_mass, t.I > 0 && this.m_fixedRotationFlag == false && (this.m_I = t.I - this.m_mass * M(t.center, t.center), this.m_invI = 1 / this.m_I), A(Ji, this.m_sweep.c), this.m_sweep.setLocalCenter(t.center, this.m_xf), k($i, this.m_sweep.c, Ji), Ft(Yi, this.m_angularVelocity, $i), $t(this.m_linearVelocity, Yi));
    }, i.prototype.applyForce = function(t, e, r) {
      r === void 0 && (r = true), this.m_type == Zt && (r && this.m_awakeFlag == false && this.setAwake(true), this.m_awakeFlag && (this.m_force.add(t), this.m_torque += a.crossVec2Vec2(a.sub(e, this.m_sweep.c), t)));
    }, i.prototype.applyForceToCenter = function(t, e) {
      e === void 0 && (e = true), this.m_type == Zt && (e && this.m_awakeFlag == false && this.setAwake(true), this.m_awakeFlag && this.m_force.add(t));
    }, i.prototype.applyTorque = function(t, e) {
      e === void 0 && (e = true), this.m_type == Zt && (e && this.m_awakeFlag == false && this.setAwake(true), this.m_awakeFlag && (this.m_torque += t));
    }, i.prototype.applyLinearImpulse = function(t, e, r) {
      r === void 0 && (r = true), this.m_type == Zt && (r && this.m_awakeFlag == false && this.setAwake(true), this.m_awakeFlag && (this.m_linearVelocity.addMul(this.m_invMass, t), this.m_angularVelocity += this.m_invI * a.crossVec2Vec2(a.sub(e, this.m_sweep.c), t)));
    }, i.prototype.applyAngularImpulse = function(t, e) {
      e === void 0 && (e = true), this.m_type == Zt && (e && this.m_awakeFlag == false && this.setAwake(true), this.m_awakeFlag && (this.m_angularVelocity += this.m_invI * t));
    }, i.prototype.shouldCollide = function(t) {
      if (this.m_type != Zt && t.m_type != Zt)
        return false;
      for (var e = this.m_jointList; e; e = e.next)
        if (e.other == t && e.joint.m_collideConnected == false)
          return false;
      return true;
    }, i.prototype._addFixture = function(t) {
      if (this.isWorldLocked() == true)
        return null;
      if (this.m_activeFlag) {
        var e = this.m_world.m_broadPhase;
        t.createProxies(e, this.m_xf);
      }
      return t.m_next = this.m_fixtureList, this.m_fixtureList = t, t.m_density > 0 && this.resetMassData(), this.m_world.m_newFixture = true, t;
    }, i.prototype.createFixture = function(t, e) {
      if (this.isWorldLocked() == true)
        return null;
      var r = new vi(this, t, e);
      return this._addFixture(r), r;
    }, i.prototype.destroyFixture = function(t) {
      if (this.isWorldLocked() != true) {
        if (this.m_fixtureList === t)
          this.m_fixtureList = t.m_next;
        else
          for (var e = this.m_fixtureList; e != null; ) {
            if (e.m_next === t) {
              e.m_next = t.m_next;
              break;
            }
            e = e.m_next;
          }
        for (var r = this.m_contactList; r; ) {
          var s = r.contact;
          r = r.next;
          var o = s.getFixtureA(), n = s.getFixtureB();
          (t == o || t == n) && this.m_world.destroyContact(s);
        }
        if (this.m_activeFlag) {
          var m = this.m_world.m_broadPhase;
          t.destroyProxies(m);
        }
        t.m_body = null, t.m_next = null, this.m_world.publish("remove-fixture", t), this.resetMassData();
      }
    }, i.prototype.getWorldPoint = function(t) {
      return ft.mulVec2(this.m_xf, t);
    }, i.prototype.getWorldVector = function(t) {
      return B.mulVec2(this.m_xf.q, t);
    }, i.prototype.getLocalPoint = function(t) {
      return ft.mulTVec2(this.m_xf, t);
    }, i.prototype.getLocalVector = function(t) {
      return B.mulTVec2(this.m_xf.q, t);
    }, i.STATIC = "static", i.KINEMATIC = "kinematic", i.DYNAMIC = "dynamic", i;
  })()
), yr = (
  /** @class */
  /* @__PURE__ */ (function() {
    function i() {
      this.other = null, this.joint = null, this.prev = null, this.next = null;
    }
    return i;
  })()
), vt = (
  /** @class */
  (function() {
    function i(t, e, r) {
      this.m_type = "unknown-joint", this.m_prev = null, this.m_next = null, this.m_edgeA = new yr(), this.m_edgeB = new yr(), this.m_islandFlag = false, this.style = {}, this.appData = {}, e = "bodyA" in t ? t.bodyA : e, r = "bodyB" in t ? t.bodyB : r, this.m_bodyA = e, this.m_bodyB = r, this.m_collideConnected = !!t.collideConnected, this.m_userData = t.userData, typeof t.style == "object" && t.style !== null && (this.style = t.style);
    }
    return i.prototype.isActive = function() {
      return this.m_bodyA.isActive() && this.m_bodyB.isActive();
    }, i.prototype.getType = function() {
      return this.m_type;
    }, i.prototype.getBodyA = function() {
      return this.m_bodyA;
    }, i.prototype.getBodyB = function() {
      return this.m_bodyB;
    }, i.prototype.getNext = function() {
      return this.m_next;
    }, i.prototype.getUserData = function() {
      return this.m_userData;
    }, i.prototype.setUserData = function(t) {
      this.m_userData = t;
    }, i.prototype.getCollideConnected = function() {
      return this.m_collideConnected;
    }, i.prototype.shiftOrigin = function(t) {
    }, i.prototype._resetAnchors = function(t) {
      return this._reset(t);
    }, i;
  })()
), K = {
  gjkCalls: 0,
  gjkIters: 0,
  gjkMaxIters: 0,
  toiTime: 0,
  toiMaxTime: 0,
  toiCalls: 0,
  toiIters: 0,
  toiMaxIters: 0,
  toiRootIters: 0,
  toiMaxRootIters: 0,
  toString: function(i) {
    i = typeof i == "string" ? i : `
`;
    var t = "";
    for (var e in this)
      typeof this[e] != "function" && typeof this[e] != "object" && (t += e + ": " + this[e] + i);
    return t;
  }
}, Go = function() {
  return Date.now();
}, Qo = function(i) {
  return Date.now() - i;
};
const Ds = {
  now: Go,
  diff: Qo
};
var ur = Math.max, Wi = g(0, 0), ji = g(0, 0), St = g(0, 0), Ui = g(0, 0), Yr = g(0, 0), tn = g(0, 0), en = g(0, 0);
K.gjkCalls = 0;
K.gjkIters = 0;
K.gjkMaxIters = 0;
var Fi = (
  /** @class */
  (function() {
    function i() {
      this.proxyA = new Be(), this.proxyB = new Be(), this.transformA = ft.identity(), this.transformB = ft.identity(), this.useRadii = false;
    }
    return i.prototype.recycle = function() {
      this.proxyA.recycle(), this.proxyB.recycle(), this.transformA.setIdentity(), this.transformB.setIdentity(), this.useRadii = false;
    }, i;
  })()
), Ti = (
  /** @class */
  (function() {
    function i() {
      this.pointA = g(0, 0), this.pointB = g(0, 0), this.distance = 0, this.iterations = 0;
    }
    return i.prototype.recycle = function() {
      S(this.pointA), S(this.pointB), this.distance = 0, this.iterations = 0;
    }, i;
  })()
), qi = (
  /** @class */
  (function() {
    function i() {
      this.metric = 0, this.indexA = [], this.indexB = [], this.count = 0;
    }
    return i.prototype.recycle = function() {
      this.metric = 0, this.indexA.length = 0, this.indexB.length = 0, this.count = 0;
    }, i;
  })()
), ce = function(i, t, e) {
  ++K.gjkCalls;
  var r = e.proxyA, s = e.proxyB, o = e.transformA, n = e.transformB;
  Xt.recycle(), Xt.readCache(t, r, o, s, n);
  for (var m = Xt.m_v, h = z.maxDistanceIterations, u = [], l = [], p = 0, c = 0; c < h; ) {
    p = Xt.m_count;
    for (var _ = 0; _ < p; ++_)
      u[_] = m[_].indexA, l[_] = m[_].indexB;
    if (Xt.solve(), Xt.m_count === 3)
      break;
    var y = Xt.getSearchDirection();
    if (He(y) < gt * gt)
      break;
    var v = m[Xt.m_count];
    v.indexA = r.getSupport(pi(Wi, o.q, L(Wi, -1, y))), N(v.wA, o, r.getVertex(v.indexA)), v.indexB = s.getSupport(pi(Wi, n.q, y)), N(v.wB, n, s.getVertex(v.indexB)), k(v.w, v.wB, v.wA), ++c, ++K.gjkIters;
    for (var f = false, _ = 0; _ < p; ++_)
      if (v.indexA === u[_] && v.indexB === l[_]) {
        f = true;
        break;
      }
    if (f)
      break;
    ++Xt.m_count;
  }
  if (K.gjkMaxIters = ur(K.gjkMaxIters, c), Xt.getWitnessPoints(i.pointA, i.pointB), i.distance = yo(i.pointA, i.pointB), i.iterations = c, Xt.writeCache(t), e.useRadii) {
    var d = r.m_radius, x = s.m_radius;
    if (i.distance > d + x && i.distance > gt)
      i.distance -= d + x, k(ji, i.pointB, i.pointA), te(ji), Qt(i.pointA, d, ji), Pi(i.pointB, x, ji);
    else {
      var b = k(Wi, i.pointA, i.pointB);
      A(i.pointA, b), A(i.pointB, b), i.distance = 0;
    }
  }
}, Be = (
  /** @class */
  (function() {
    function i() {
      this.m_vertices = [], this.m_count = 0, this.m_radius = 0;
    }
    return i.prototype.recycle = function() {
      this.m_vertices.length = 0, this.m_count = 0, this.m_radius = 0;
    }, i.prototype.getVertexCount = function() {
      return this.m_count;
    }, i.prototype.getVertex = function(t) {
      return this.m_vertices[t];
    }, i.prototype.getSupport = function(t) {
      for (var e = -1, r = -1 / 0, s = 0; s < this.m_count; ++s) {
        var o = M(this.m_vertices[s], t);
        o > r && (e = s, r = o);
      }
      return e;
    }, i.prototype.getSupportVertex = function(t) {
      return this.m_vertices[this.getSupport(t)];
    }, i.prototype.set = function(t, e) {
      t.computeDistanceProxy(this, e);
    }, i.prototype.setVertices = function(t, e, r) {
      this.m_vertices = t, this.m_count = e, this.m_radius = r;
    }, i;
  })()
), Wr = (
  /** @class */
  (function() {
    function i() {
      this.wA = g(0, 0), this.indexA = 0, this.wB = g(0, 0), this.indexB = 0, this.w = g(0, 0), this.a = 0;
    }
    return i.prototype.recycle = function() {
      this.indexA = 0, this.indexB = 0, S(this.wA), S(this.wB), S(this.w), this.a = 0;
    }, i.prototype.set = function(t) {
      this.indexA = t.indexA, this.indexB = t.indexB, A(this.wA, t.wA), A(this.wB, t.wB), A(this.w, t.w), this.a = t.a;
    }, i;
  })()
), Hi = g(0, 0), xi = g(0, 0), Bo = (
  /** @class */
  (function() {
    function i() {
      this.m_v1 = new Wr(), this.m_v2 = new Wr(), this.m_v3 = new Wr(), this.m_v = [this.m_v1, this.m_v2, this.m_v3];
    }
    return i.prototype.recycle = function() {
      this.m_v1.recycle(), this.m_v2.recycle(), this.m_v3.recycle(), this.m_count = 0;
    }, i.prototype.toString = function() {
      return this.m_count === 3 ? [
        "+" + this.m_count,
        this.m_v1.a,
        this.m_v1.wA.x,
        this.m_v1.wA.y,
        this.m_v1.wB.x,
        this.m_v1.wB.y,
        this.m_v2.a,
        this.m_v2.wA.x,
        this.m_v2.wA.y,
        this.m_v2.wB.x,
        this.m_v2.wB.y,
        this.m_v3.a,
        this.m_v3.wA.x,
        this.m_v3.wA.y,
        this.m_v3.wB.x,
        this.m_v3.wB.y
      ].toString() : this.m_count === 2 ? [
        "+" + this.m_count,
        this.m_v1.a,
        this.m_v1.wA.x,
        this.m_v1.wA.y,
        this.m_v1.wB.x,
        this.m_v1.wB.y,
        this.m_v2.a,
        this.m_v2.wA.x,
        this.m_v2.wA.y,
        this.m_v2.wB.x,
        this.m_v2.wB.y
      ].toString() : this.m_count === 1 ? [
        "+" + this.m_count,
        this.m_v1.a,
        this.m_v1.wA.x,
        this.m_v1.wA.y,
        this.m_v1.wB.x,
        this.m_v1.wB.y
      ].toString() : "+" + this.m_count;
    }, i.prototype.readCache = function(t, e, r, s, o) {
      this.m_count = t.count;
      for (var n = 0; n < this.m_count; ++n) {
        var m = this.m_v[n];
        m.indexA = t.indexA[n], m.indexB = t.indexB[n];
        var h = e.getVertex(m.indexA), u = s.getVertex(m.indexB);
        N(m.wA, r, h), N(m.wB, o, u), k(m.w, m.wB, m.wA), m.a = 0;
      }
      if (this.m_count > 1) {
        var l = t.metric, p = this.getMetric();
        (p < 0.5 * l || 2 * l < p || p < gt) && (this.m_count = 0);
      }
      if (this.m_count === 0) {
        var m = this.m_v[0];
        m.indexA = 0, m.indexB = 0;
        var h = e.getVertex(0), u = s.getVertex(0);
        N(m.wA, r, h), N(m.wB, o, u), k(m.w, m.wB, m.wA), m.a = 1, this.m_count = 1;
      }
    }, i.prototype.writeCache = function(t) {
      t.metric = this.getMetric(), t.count = this.m_count;
      for (var e = 0; e < this.m_count; ++e)
        t.indexA[e] = this.m_v[e].indexA, t.indexB[e] = this.m_v[e].indexB;
    }, i.prototype.getSearchDirection = function() {
      var t = this.m_v1, e = this.m_v2;
      switch (this.m_count) {
        case 1:
          return ut(Hi, -t.w.x, -t.w.y);
        case 2: {
          k(St, e.w, t.w);
          var r = -E(St, t.w);
          return r > 0 ? ut(Hi, -St.y, St.x) : ut(Hi, St.y, -St.x);
        }
        default:
          return S(Hi);
      }
    }, i.prototype.getClosestPoint = function() {
      var t = this.m_v1, e = this.m_v2;
      switch (this.m_count) {
        case 0:
          return S(xi);
        case 1:
          return A(xi, t.w);
        case 2:
          return G(xi, t.a, t.w, e.a, e.w);
        case 3:
          return S(xi);
        default:
          return S(xi);
      }
    }, i.prototype.getWitnessPoints = function(t, e) {
      var r = this.m_v1, s = this.m_v2, o = this.m_v3;
      switch (this.m_count) {
        case 0:
          break;
        case 1:
          A(t, r.wA), A(e, r.wB);
          break;
        case 2:
          G(t, r.a, r.wA, s.a, s.wA), G(e, r.a, r.wB, s.a, s.wB);
          break;
        case 3:
          ae(t, r.a, r.wA, s.a, s.wA, o.a, o.wA), A(e, t);
          break;
      }
    }, i.prototype.getMetric = function() {
      switch (this.m_count) {
        case 0:
          return 0;
        case 1:
          return 0;
        case 2:
          return yo(this.m_v1.w, this.m_v2.w);
        case 3:
          return E(k(tn, this.m_v2.w, this.m_v1.w), k(en, this.m_v3.w, this.m_v1.w));
        default:
          return 0;
      }
    }, i.prototype.solve = function() {
      switch (this.m_count) {
        case 1:
          break;
        case 2:
          this.solve2();
          break;
        case 3:
          this.solve3();
          break;
      }
    }, i.prototype.solve2 = function() {
      var t = this.m_v1.w, e = this.m_v2.w;
      k(St, e, t);
      var r = -M(t, St);
      if (r <= 0) {
        this.m_v1.a = 1, this.m_count = 1;
        return;
      }
      var s = M(e, St);
      if (s <= 0) {
        this.m_v2.a = 1, this.m_count = 1, this.m_v1.set(this.m_v2);
        return;
      }
      var o = 1 / (s + r);
      this.m_v1.a = s * o, this.m_v2.a = r * o, this.m_count = 2;
    }, i.prototype.solve3 = function() {
      var t = this.m_v1.w, e = this.m_v2.w, r = this.m_v3.w;
      k(St, e, t);
      var s = M(t, St), o = M(e, St), n = o, m = -s;
      k(Ui, r, t);
      var h = M(t, Ui), u = M(r, Ui), l = u, p = -h;
      k(Yr, r, e);
      var c = M(e, Yr), _ = M(r, Yr), y = _, v = -c, f = E(St, Ui), d = f * E(e, r), x = f * E(r, t), b = f * E(t, e);
      if (m <= 0 && p <= 0) {
        this.m_v1.a = 1, this.m_count = 1;
        return;
      }
      if (n > 0 && m > 0 && b <= 0) {
        var w = 1 / (n + m);
        this.m_v1.a = n * w, this.m_v2.a = m * w, this.m_count = 2;
        return;
      }
      if (l > 0 && p > 0 && x <= 0) {
        var V = 1 / (l + p);
        this.m_v1.a = l * V, this.m_v3.a = p * V, this.m_count = 2, this.m_v2.set(this.m_v3);
        return;
      }
      if (n <= 0 && v <= 0) {
        this.m_v2.a = 1, this.m_count = 1, this.m_v1.set(this.m_v2);
        return;
      }
      if (l <= 0 && y <= 0) {
        this.m_v3.a = 1, this.m_count = 1, this.m_v1.set(this.m_v3);
        return;
      }
      if (y > 0 && v > 0 && d <= 0) {
        var I = 1 / (y + v);
        this.m_v2.a = y * I, this.m_v3.a = v * I, this.m_count = 2, this.m_v1.set(this.m_v3);
        return;
      }
      var C = 1 / (d + x + b);
      this.m_v1.a = d * C, this.m_v2.a = x * C, this.m_v3.a = b * C, this.m_count = 3;
    }, i;
  })()
), Xt = new Bo(), ke = new Fi(), Rs = new qi(), jr = new Ti(), Tr = function(i, t, e, r, s, o) {
  return ke.recycle(), ke.proxyA.set(i, t), ke.proxyB.set(e, r), pr(ke.transformA, s), pr(ke.transformB, o), ke.useRadii = true, jr.recycle(), Rs.recycle(), ce(jr, Rs, ke), jr.distance < 10 * gt;
};
ce.testOverlap = Tr;
ce.Input = Fi;
ce.Output = Ti;
ce.Proxy = Be;
ce.Cache = qi;
var bo = (
  /** @class */
  (function() {
    function i() {
      this.proxyA = new Be(), this.proxyB = new Be(), this.transformA = ft.identity(), this.transformB = ft.identity(), this.translationB = a.zero();
    }
    return i.prototype.recycle = function() {
      this.proxyA.recycle(), this.proxyB.recycle(), this.transformA.setIdentity(), this.transformB.setIdentity(), S(this.translationB);
    }, i;
  })()
), wo = (
  /** @class */
  /* @__PURE__ */ (function() {
    function i() {
      this.point = a.zero(), this.normal = a.zero(), this.lambda = 1, this.iterations = 0;
    }
    return i;
  })()
), Vo = function(i, t) {
  i.iterations = 0, i.lambda = 1, i.normal.setZero(), i.point.setZero();
  var e = t.proxyA, r = t.proxyB, s = ur(e.m_radius, z.polygonRadius), o = ur(r.m_radius, z.polygonRadius), n = s + o, m = t.transformA, h = t.transformB, u = t.translationB, l = a.zero(), p = 0, c = new Bo();
  c.m_count = 0;
  for (var _ = c.m_v, y = e.getSupport(B.mulTVec2(m.q, a.neg(u))), v = ft.mulVec2(m, e.getVertex(y)), f = r.getSupport(B.mulTVec2(h.q, u)), d = ft.mulVec2(h, r.getVertex(f)), x = a.sub(v, d), b = ur(z.polygonRadius, n - z.polygonRadius), w = 0.5 * z.linearSlop, V = 20, I = 0; I < V && x.length() - b > w; ) {
    i.iterations += 1, y = e.getSupport(B.mulTVec2(m.q, a.neg(x))), v = ft.mulVec2(m, e.getVertex(y)), f = r.getSupport(B.mulTVec2(h.q, x)), d = ft.mulVec2(h, r.getVertex(f));
    var C = a.sub(v, d);
    x.normalize();
    var P = a.dot(x, C), F = a.dot(x, u);
    if (P - b > p * F) {
      if (F <= 0 || (p = (P - b) / F, p > 1))
        return false;
      l.setMul(-1, x), c.m_count = 0;
    }
    var T = _[c.m_count];
    switch (T.indexA = f, T.wA = a.combine(1, d, p, u), T.indexB = y, T.wB = v, T.w = a.sub(T.wB, T.wA), T.a = 1, c.m_count += 1, c.m_count) {
      case 1:
        break;
      case 2:
        c.solve2();
        break;
      case 3:
        c.solve3();
        break;
    }
    if (c.m_count == 3)
      return false;
    x.setVec2(c.getClosestPoint()), ++I;
  }
  if (I == 0)
    return false;
  var O = a.zero(), Y = a.zero();
  return c.getWitnessPoints(Y, O), x.lengthSquared() > 0 && (l.setMul(-1, x), l.normalize()), i.point = a.combine(1, O, s, l), i.normal = l, i.lambda = p, i.iterations = I, true;
}, rn = Math.abs, Zi = Math.max, qr = (
  /** @class */
  (function() {
    function i() {
      this.proxyA = new Be(), this.proxyB = new Be(), this.sweepA = new ge(), this.sweepB = new ge();
    }
    return i.prototype.recycle = function() {
      this.proxyA.recycle(), this.proxyB.recycle(), this.sweepA.recycle(), this.sweepB.recycle(), this.tMax = -1;
    }, i;
  })()
), It;
(function(i) {
  i[i.e_unset = -1] = "e_unset", i[i.e_unknown = 0] = "e_unknown", i[i.e_failed = 1] = "e_failed", i[i.e_overlapped = 2] = "e_overlapped", i[i.e_touching = 3] = "e_touching", i[i.e_separated = 4] = "e_separated";
})(It || (It = {}));
var Nr = (
  /** @class */
  (function() {
    function i() {
      this.state = It.e_unset, this.t = -1;
    }
    return i.prototype.recycle = function() {
      this.state = It.e_unset, this.t = -1;
    }, i;
  })()
);
K.toiTime = 0;
K.toiMaxTime = 0;
K.toiCalls = 0;
K.toiIters = 0;
K.toiMaxIters = 0;
K.toiRootIters = 0;
K.toiMaxRootIters = 0;
var ti = new Fi(), Ur = new Ti(), Hr = new qi(), Vt = Ke(0, 0, 0), Ct = Ke(0, 0, 0), Ai = g(0, 0), ie = g(0, 0), Rt = g(0, 0), wt = g(0, 0), Xi = g(0, 0), Ki = g(0, 0), Gi = g(0, 0), Qi = g(0, 0), yi = function(i, t) {
  var e = Ds.now();
  ++K.toiCalls, i.state = It.e_unknown, i.t = t.tMax;
  var r = t.proxyA, s = t.proxyB, o = t.sweepA, n = t.sweepB;
  o.normalize(), n.normalize();
  var m = t.tMax, h = r.m_radius + s.m_radius, u = Zi(z.linearSlop, h - 3 * z.linearSlop), l = 0.25 * z.linearSlop, p = 0, c = z.maxTOIIterations, _ = 0;
  for (Hr.recycle(), ti.proxyA.setVertices(r.m_vertices, r.m_count, r.m_radius), ti.proxyB.setVertices(s.m_vertices, s.m_count, s.m_radius), ti.useRadii = false; ; ) {
    if (o.getTransform(Vt, p), n.getTransform(Ct, p), pr(ti.transformA, Vt), pr(ti.transformB, Ct), ce(Ur, Hr, ti), Ur.distance <= 0) {
      i.state = It.e_overlapped, i.t = 0;
      break;
    }
    if (Ur.distance < u + l) {
      i.state = It.e_touching, i.t = p;
      break;
    }
    gi.initialize(Hr, r, o, s, n, p);
    for (var y = false, v = m, f = 0; ; ) {
      var d = gi.findMinSeparation(v);
      if (d > u + l) {
        i.state = It.e_separated, i.t = m, y = true;
        break;
      }
      if (d > u - l) {
        p = v;
        break;
      }
      var x = gi.evaluate(p);
      if (x < u - l) {
        i.state = It.e_failed, i.t = p, y = true;
        break;
      }
      if (x <= u + l) {
        i.state = It.e_touching, i.t = p, y = true;
        break;
      }
      for (var b = 0, w = p, V = v; ; ) {
        var I = void 0;
        b & 1 ? I = w + (u - x) * (V - w) / (d - x) : I = 0.5 * (w + V), ++b, ++K.toiRootIters;
        var C = gi.evaluate(I);
        if (rn(C - u) < l) {
          v = I;
          break;
        }
        if (C > u ? (w = I, x = C) : (V = I, d = C), b === 50)
          break;
      }
      if (K.toiMaxRootIters = Zi(K.toiMaxRootIters, b), ++f, f === z.maxPolygonVertices)
        break;
    }
    if (++_, ++K.toiIters, y)
      break;
    if (_ === c) {
      i.state = It.e_failed, i.t = p;
      break;
    }
  }
  K.toiMaxIters = Zi(K.toiMaxIters, _);
  var P = Ds.diff(e);
  K.toiMaxTime = Zi(K.toiMaxTime, P), K.toiTime += P, gi.recycle();
}, me;
(function(i) {
  i[i.e_unset = -1] = "e_unset", i[i.e_points = 1] = "e_points", i[i.e_faceA = 2] = "e_faceA", i[i.e_faceB = 3] = "e_faceB";
})(me || (me = {}));
var sn = (
  /** @class */
  (function() {
    function i() {
      this.m_proxyA = null, this.m_proxyB = null, this.m_sweepA = null, this.m_sweepB = null, this.m_type = me.e_unset, this.m_localPoint = g(0, 0), this.m_axis = g(0, 0), this.indexA = -1, this.indexB = -1;
    }
    return i.prototype.recycle = function() {
      this.m_proxyA = null, this.m_proxyB = null, this.m_sweepA = null, this.m_sweepB = null, this.m_type = me.e_unset, S(this.m_localPoint), S(this.m_axis), this.indexA = -1, this.indexB = -1;
    }, i.prototype.initialize = function(t, e, r, s, o, n) {
      var m = t.count;
      if (this.m_proxyA = e, this.m_proxyB = s, this.m_sweepA = r, this.m_sweepB = o, this.m_sweepA.getTransform(Vt, n), this.m_sweepB.getTransform(Ct, n), m === 1) {
        this.m_type = me.e_points;
        var h = this.m_proxyA.getVertex(t.indexA[0]), u = this.m_proxyB.getVertex(t.indexB[0]);
        N(ie, Vt, h), N(Rt, Ct, u), k(this.m_axis, Rt, ie);
        var l = $o(this.m_axis);
        return l;
      } else if (t.indexA[0] === t.indexA[1]) {
        this.m_type = me.e_faceB;
        var p = s.getVertex(t.indexB[0]), c = s.getVertex(t.indexB[1]);
        Ue(this.m_axis, k(Ai, c, p), 1), te(this.m_axis), Yt(wt, Ct.q, this.m_axis), G(this.m_localPoint, 0.5, p, 0.5, c), N(Rt, Ct, this.m_localPoint);
        var _ = e.getVertex(t.indexA[0]), y = ft.mulVec2(Vt, _), l = M(y, wt) - M(Rt, wt);
        return l < 0 && (Li(this.m_axis), l = -l), l;
      } else {
        this.m_type = me.e_faceA;
        var v = this.m_proxyA.getVertex(t.indexA[0]), f = this.m_proxyA.getVertex(t.indexA[1]);
        Ue(this.m_axis, k(Ai, f, v), 1), te(this.m_axis), Yt(wt, Vt.q, this.m_axis), G(this.m_localPoint, 0.5, v, 0.5, f), N(ie, Vt, this.m_localPoint);
        var d = this.m_proxyB.getVertex(t.indexB[0]);
        N(Rt, Ct, d);
        var l = M(Rt, wt) - M(ie, wt);
        return l < 0 && (Li(this.m_axis), l = -l), l;
      }
    }, i.prototype.compute = function(t, e) {
      switch (this.m_sweepA.getTransform(Vt, e), this.m_sweepB.getTransform(Ct, e), this.m_type) {
        case me.e_points: {
          t && (pi(Xi, Vt.q, this.m_axis), pi(Ki, Ct.q, L(Ai, -1, this.m_axis)), this.indexA = this.m_proxyA.getSupport(Xi), this.indexB = this.m_proxyB.getSupport(Ki)), A(Gi, this.m_proxyA.getVertex(this.indexA)), A(Qi, this.m_proxyB.getVertex(this.indexB)), N(ie, Vt, Gi), N(Rt, Ct, Qi);
          var r = M(Rt, this.m_axis) - M(ie, this.m_axis);
          return r;
        }
        case me.e_faceA: {
          Yt(wt, Vt.q, this.m_axis), N(ie, Vt, this.m_localPoint), t && (pi(Ki, Ct.q, L(Ai, -1, wt)), this.indexA = -1, this.indexB = this.m_proxyB.getSupport(Ki)), A(Qi, this.m_proxyB.getVertex(this.indexB)), N(Rt, Ct, Qi);
          var r = M(Rt, wt) - M(ie, wt);
          return r;
        }
        case me.e_faceB: {
          Yt(wt, Ct.q, this.m_axis), N(Rt, Ct, this.m_localPoint), t && (pi(Xi, Vt.q, L(Ai, -1, wt)), this.indexB = -1, this.indexA = this.m_proxyA.getSupport(Xi)), A(Gi, this.m_proxyA.getVertex(this.indexA)), N(ie, Vt, Gi);
          var r = M(ie, wt) - M(Rt, wt);
          return r;
        }
        default:
          return t && (this.indexA = -1, this.indexB = -1), 0;
      }
    }, i.prototype.findMinSeparation = function(t) {
      return this.compute(true, t);
    }, i.prototype.evaluate = function(t) {
      return this.compute(false, t);
    }, i;
  })()
), gi = new sn();
yi.Input = qr;
yi.Output = Nr;
var Es = Math.abs, Os = Math.sqrt, tr = Math.min, Ni = (
  /** @class */
  (function() {
    function i() {
      this.dt = 0, this.inv_dt = 0, this.velocityIterations = 0, this.positionIterations = 0, this.warmStarting = false, this.blockSolve = true, this.inv_dt0 = 0, this.dtRatio = 1;
    }
    return i.prototype.reset = function(t) {
      this.dt > 0 && (this.inv_dt0 = this.inv_dt), this.dt = t, this.inv_dt = t == 0 ? 0 : 1 / t, this.dtRatio = t * this.inv_dt0;
    }, i;
  })()
), ei = new Ni(), _e = g(0, 0), yt = g(0, 0), er = g(0, 0), ii = new qr(), Zr = new Nr(), Js = new ge(), $s = new ge(), Ys = new ge(), us = (
  /** @class */
  (function() {
    function i(t) {
      this.contact = t, this.normals = [], this.tangents = [];
    }
    return i.prototype.recycle = function() {
      this.normals.length = 0, this.tangents.length = 0;
    }, Object.defineProperty(i.prototype, "normalImpulses", {
      get: function() {
        var t = this.contact, e = this.normals;
        e.length = 0;
        for (var r = 0; r < t.v_points.length; ++r)
          e.push(t.v_points[r].normalImpulse);
        return e;
      },
      enumerable: false,
      configurable: true
    }), Object.defineProperty(i.prototype, "tangentImpulses", {
      get: function() {
        var t = this.contact, e = this.tangents;
        e.length = 0;
        for (var r = 0; r < t.v_points.length; ++r)
          e.push(t.v_points[r].tangentImpulse);
        return e;
      },
      enumerable: false,
      configurable: true
    }), i;
  })()
), kr = (
  /** @class */
  (function() {
    function i(t) {
      this.m_world = t, this.m_stack = [], this.m_bodies = [], this.m_contacts = [], this.m_joints = [];
    }
    return i.prototype.clear = function() {
      this.m_stack.length = 0, this.m_bodies.length = 0, this.m_contacts.length = 0, this.m_joints.length = 0;
    }, i.prototype.addBody = function(t) {
      this.m_bodies.push(t);
    }, i.prototype.addContact = function(t) {
      this.m_contacts.push(t);
    }, i.prototype.addJoint = function(t) {
      this.m_joints.push(t);
    }, i.prototype.solveWorld = function(t) {
      for (var e = this.m_world, r = e.m_bodyList; r; r = r.m_next)
        r.m_islandFlag = false;
      for (var s = e.m_contactList; s; s = s.m_next)
        s.m_islandFlag = false;
      for (var o = e.m_jointList; o; o = o.m_next)
        o.m_islandFlag = false;
      for (var n = this.m_stack, m = e.m_bodyList; m; m = m.m_next)
        if (!m.m_islandFlag && !(m.isAwake() == false || m.isActive() == false) && !m.isStatic()) {
          for (this.clear(), n.push(m), m.m_islandFlag = true; n.length > 0; ) {
            var r = n.pop();
            if (this.addBody(r), r.m_awakeFlag = true, !r.isStatic()) {
              for (var h = r.m_contactList; h; h = h.next) {
                var u = h.contact;
                if (!u.m_islandFlag && !(u.isEnabled() == false || u.isTouching() == false)) {
                  var l = u.m_fixtureA.m_isSensor, p = u.m_fixtureB.m_isSensor;
                  if (!(l || p)) {
                    this.addContact(u), u.m_islandFlag = true;
                    var c = h.other;
                    c.m_islandFlag || (n.push(c), c.m_islandFlag = true);
                  }
                }
              }
              for (var _ = r.m_jointList; _; _ = _.next)
                if (_.joint.m_islandFlag != true) {
                  var c = _.other;
                  c.isActive() != false && (this.addJoint(_.joint), _.joint.m_islandFlag = true, !c.m_islandFlag && (n.push(c), c.m_islandFlag = true));
                }
            }
          }
          this.solveIsland(t);
          for (var y = 0; y < this.m_bodies.length; ++y) {
            var r = this.m_bodies[y];
            r.isStatic() && (r.m_islandFlag = false);
          }
        }
    }, i.prototype.solveIsland = function(t) {
      for (var e = this.m_world, r = e.m_gravity, s = e.m_allowSleep, o = t.dt, n = 0; n < this.m_bodies.length; ++n) {
        var m = this.m_bodies[n];
        A(_e, m.m_sweep.c);
        var h = m.m_sweep.a;
        A(yt, m.m_linearVelocity);
        var u = m.m_angularVelocity;
        A(m.m_sweep.c0, m.m_sweep.c), m.m_sweep.a0 = m.m_sweep.a, m.isDynamic() && (Qt(yt, o * m.m_gravityScale, r), Qt(yt, o * m.m_invMass, m.m_force), u += o * m.m_invI * m.m_torque, L(yt, 1 / (1 + o * m.m_linearDamping), yt), u *= 1 / (1 + o * m.m_angularDamping)), A(m.c_position.c, _e), m.c_position.a = h, A(m.c_velocity.v, yt), m.c_velocity.w = u;
      }
      for (var n = 0; n < this.m_contacts.length; ++n) {
        var l = this.m_contacts[n];
        l.initConstraint(t);
      }
      for (var n = 0; n < this.m_contacts.length; ++n) {
        var l = this.m_contacts[n];
        l.initVelocityConstraint(t);
      }
      if (t.warmStarting)
        for (var n = 0; n < this.m_contacts.length; ++n) {
          var l = this.m_contacts[n];
          l.warmStartConstraint(t);
        }
      for (var n = 0; n < this.m_joints.length; ++n) {
        var p = this.m_joints[n];
        p.initVelocityConstraints(t);
      }
      for (var n = 0; n < t.velocityIterations; ++n) {
        for (var c = 0; c < this.m_joints.length; ++c) {
          var p = this.m_joints[c];
          p.solveVelocityConstraints(t);
        }
        for (var c = 0; c < this.m_contacts.length; ++c) {
          var l = this.m_contacts[c];
          l.solveVelocityConstraint(t);
        }
      }
      for (var n = 0; n < this.m_contacts.length; ++n) {
        var l = this.m_contacts[n];
        l.storeConstraintImpulses(t);
      }
      for (var n = 0; n < this.m_bodies.length; ++n) {
        var m = this.m_bodies[n];
        A(_e, m.c_position.c);
        var h = m.c_position.a;
        A(yt, m.c_velocity.v);
        var u = m.c_velocity.w;
        L(er, o, yt);
        var _ = He(er);
        if (_ > z.maxTranslationSquared) {
          var y = z.maxTranslation / Os(_);
          Ps(yt, y);
        }
        var v = o * u;
        if (v * v > z.maxRotationSquared) {
          var y = z.maxRotation / Es(v);
          u *= y;
        }
        Qt(_e, o, yt), h += o * u, A(m.c_position.c, _e), m.c_position.a = h, A(m.c_velocity.v, yt), m.c_velocity.w = u;
      }
      for (var f = false, n = 0; n < t.positionIterations; ++n) {
        for (var d = 0, c = 0; c < this.m_contacts.length; ++c) {
          var l = this.m_contacts[c], x = l.solvePositionConstraint(t);
          d = tr(d, x);
        }
        for (var b = d >= -3 * z.linearSlop, w = true, c = 0; c < this.m_joints.length; ++c) {
          var p = this.m_joints[c], V = p.solvePositionConstraints(t);
          w = w && V;
        }
        if (b && w) {
          f = true;
          break;
        }
      }
      for (var n = 0; n < this.m_bodies.length; ++n) {
        var m = this.m_bodies[n];
        A(m.m_sweep.c, m.c_position.c), m.m_sweep.a = m.c_position.a, A(m.m_linearVelocity, m.c_velocity.v), m.m_angularVelocity = m.c_velocity.w, m.synchronizeTransform();
      }
      if (this.postSolveIsland(), s) {
        for (var I = 1 / 0, C = z.linearSleepToleranceSqr, P = z.angularSleepToleranceSqr, n = 0; n < this.m_bodies.length; ++n) {
          var m = this.m_bodies[n];
          m.isStatic() || (m.m_autoSleepFlag == false || m.m_angularVelocity * m.m_angularVelocity > P || He(m.m_linearVelocity) > C ? (m.m_sleepTime = 0, I = 0) : (m.m_sleepTime += o, I = tr(I, m.m_sleepTime)));
        }
        if (I >= z.timeToSleep && f)
          for (var n = 0; n < this.m_bodies.length; ++n) {
            var m = this.m_bodies[n];
            m.setAwake(false);
          }
      }
    }, i.prototype.solveWorldTOI = function(t) {
      var e = this.m_world;
      if (e.m_stepComplete) {
        for (var r = e.m_bodyList; r; r = r.m_next)
          r.m_islandFlag = false, r.m_sweep.alpha0 = 0;
        for (var s = e.m_contactList; s; s = s.m_next)
          s.m_toiFlag = false, s.m_islandFlag = false, s.m_toiCount = 0, s.m_toi = 1;
      }
      for (; ; ) {
        for (var o = null, n = 1, m = e.m_contactList; m; m = m.m_next)
          if (m.isEnabled() != false && !(m.m_toiCount > z.maxSubSteps)) {
            var h = 1;
            if (m.m_toiFlag)
              h = m.m_toi;
            else {
              var u = m.getFixtureA(), l = m.getFixtureB();
              if (u.isSensor() || l.isSensor())
                continue;
              var p = u.getBody(), c = l.getBody(), _ = p.isAwake() && !p.isStatic(), y = c.isAwake() && !c.isStatic();
              if (_ == false && y == false)
                continue;
              var v = p.isBullet() || !p.isDynamic(), f = c.isBullet() || !c.isDynamic();
              if (v == false && f == false)
                continue;
              var d = p.m_sweep.alpha0;
              p.m_sweep.alpha0 < c.m_sweep.alpha0 ? (d = c.m_sweep.alpha0, p.m_sweep.advance(d)) : c.m_sweep.alpha0 < p.m_sweep.alpha0 && (d = p.m_sweep.alpha0, c.m_sweep.advance(d));
              var x = m.getChildIndexA(), b = m.getChildIndexB();
              ii.proxyA.set(u.getShape(), x), ii.proxyB.set(l.getShape(), b), ii.sweepA.set(p.m_sweep), ii.sweepB.set(c.m_sweep), ii.tMax = 1, yi(Zr, ii);
              var w = Zr.t;
              Zr.state == It.e_touching ? h = tr(d + (1 - d) * w, 1) : h = 1, m.m_toi = h, m.m_toiFlag = true;
            }
            h < n && (o = m, n = h);
          }
        if (o == null || 1 - 10 * gt < n) {
          e.m_stepComplete = true;
          break;
        }
        var V = o.getFixtureA(), I = o.getFixtureB(), C = V.getBody(), P = I.getBody();
        if ($s.set(C.m_sweep), Ys.set(P.m_sweep), C.advance(n), P.advance(n), o.update(e), o.m_toiFlag = false, ++o.m_toiCount, o.isEnabled() == false || o.isTouching() == false) {
          o.setEnabled(false), C.m_sweep.set($s), P.m_sweep.set(Ys), C.synchronizeTransform(), P.synchronizeTransform();
          continue;
        }
        C.setAwake(true), P.setAwake(true), this.clear(), this.addBody(C), this.addBody(P), this.addContact(o), C.m_islandFlag = true, P.m_islandFlag = true, o.m_islandFlag = true;
        for (var F = [C, P], T = 0; T < F.length; ++T) {
          var O = F[T];
          if (O.isDynamic())
            for (var Y = O.m_contactList; Y; Y = Y.next) {
              var j2 = Y.contact;
              if (!j2.m_islandFlag) {
                var H = Y.other;
                if (!(H.isDynamic() && !O.isBullet() && !H.isBullet())) {
                  var Pt = j2.m_fixtureA.m_isSensor, _t = j2.m_fixtureB.m_isSensor;
                  if (!(Pt || _t)) {
                    if (Js.set(H.m_sweep), H.m_islandFlag == false && H.advance(n), j2.update(e), j2.isEnabled() == false || j2.isTouching() == false) {
                      H.m_sweep.set(Js), H.synchronizeTransform();
                      continue;
                    }
                    j2.m_islandFlag = true, this.addContact(j2), !H.m_islandFlag && (H.m_islandFlag = true, H.isStatic() || H.setAwake(true), this.addBody(H));
                  }
                }
              }
            }
        }
        ei.reset((1 - n) * t.dt), ei.dtRatio = 1, ei.positionIterations = 20, ei.velocityIterations = t.velocityIterations, ei.warmStarting = false, this.solveIslandTOI(ei, C, P);
        for (var T = 0; T < this.m_bodies.length; ++T) {
          var O = this.m_bodies[T];
          if (O.m_islandFlag = false, !!O.isDynamic()) {
            O.synchronizeFixtures();
            for (var Y = O.m_contactList; Y; Y = Y.next)
              Y.contact.m_toiFlag = false, Y.contact.m_islandFlag = false;
          }
        }
        if (e.findNewContacts(), e.m_subStepping) {
          e.m_stepComplete = false;
          break;
        }
      }
    }, i.prototype.solveIslandTOI = function(t, e, r) {
      for (var l = 0; l < this.m_bodies.length; ++l) {
        var s = this.m_bodies[l];
        A(s.c_position.c, s.m_sweep.c), s.c_position.a = s.m_sweep.a, A(s.c_velocity.v, s.m_linearVelocity), s.c_velocity.w = s.m_angularVelocity;
      }
      for (var l = 0; l < this.m_contacts.length; ++l) {
        var o = this.m_contacts[l];
        o.initConstraint(t);
      }
      for (var l = 0; l < t.positionIterations; ++l) {
        for (var n = 0, m = 0; m < this.m_contacts.length; ++m) {
          var o = this.m_contacts[m], h = o.solvePositionConstraintTOI(t, e, r);
          n = tr(n, h);
        }
        var u = n >= -1.5 * z.linearSlop;
        if (u)
          break;
      }
      var l;
      A(e.m_sweep.c0, e.c_position.c), e.m_sweep.a0 = e.c_position.a, A(r.m_sweep.c0, r.c_position.c), r.m_sweep.a0 = r.c_position.a;
      for (var l = 0; l < this.m_contacts.length; ++l) {
        var o = this.m_contacts[l];
        o.initVelocityConstraint(t);
      }
      for (var l = 0; l < t.velocityIterations; ++l)
        for (var m = 0; m < this.m_contacts.length; ++m) {
          var o = this.m_contacts[m];
          o.solveVelocityConstraint(t);
        }
      for (var p = t.dt, l = 0; l < this.m_bodies.length; ++l) {
        var s = this.m_bodies[l];
        A(_e, s.c_position.c);
        var c = s.c_position.a;
        A(yt, s.c_velocity.v);
        var _ = s.c_velocity.w;
        L(er, p, yt);
        var y = He(er);
        if (y > z.maxTranslationSquared) {
          var v = z.maxTranslation / Os(y);
          Ps(yt, v);
        }
        var f = p * _;
        if (f * f > z.maxRotationSquared) {
          var v = z.maxRotation / Es(f);
          _ *= v;
        }
        Qt(_e, p, yt), c += p * _, A(s.c_position.c, _e), s.c_position.a = c, A(s.c_velocity.v, yt), s.c_velocity.w = _, A(s.m_sweep.c, _e), s.m_sweep.a = c, A(s.m_linearVelocity, yt), s.m_angularVelocity = _, s.synchronizeTransform();
      }
      this.postSolveIsland();
    }, i.prototype.postSolveIsland = function() {
      for (var t = 0; t < this.m_contacts.length; ++t) {
        var e = this.m_contacts[t];
        this.m_world.postSolve(e, e.m_impulse);
      }
    }, i;
  })()
);
kr.TimeStep = Ni;
var Tt = (
  /** @class */
  (function() {
    function i(t, e, r, s) {
      typeof t == "object" && t !== null ? (this.ex = a.clone(t), this.ey = a.clone(e)) : typeof t == "number" ? (this.ex = a.neo(t, r), this.ey = a.neo(e, s)) : (this.ex = a.zero(), this.ey = a.zero());
    }
    return i.prototype.toString = function() {
      return JSON.stringify(this);
    }, i.isValid = function(t) {
      return t === null || typeof t > "u" ? false : a.isValid(t.ex) && a.isValid(t.ey);
    }, i.assert = function(t) {
    }, i.prototype.set = function(t, e, r, s) {
      typeof t == "number" && typeof e == "number" && typeof r == "number" && typeof s == "number" ? (this.ex.setNum(t, r), this.ey.setNum(e, s)) : typeof t == "object" && typeof e == "object" ? (this.ex.setVec2(t), this.ey.setVec2(e)) : typeof t == "object" && (this.ex.setVec2(t.ex), this.ey.setVec2(t.ey));
    }, i.prototype.setIdentity = function() {
      this.ex.x = 1, this.ey.x = 0, this.ex.y = 0, this.ey.y = 1;
    }, i.prototype.setZero = function() {
      this.ex.x = 0, this.ey.x = 0, this.ex.y = 0, this.ey.y = 0;
    }, i.prototype.getInverse = function() {
      var t = this.ex.x, e = this.ey.x, r = this.ex.y, s = this.ey.y, o = t * s - e * r;
      o !== 0 && (o = 1 / o);
      var n = new i();
      return n.ex.x = o * s, n.ey.x = -o * e, n.ex.y = -o * r, n.ey.y = o * t, n;
    }, i.prototype.solve = function(t) {
      var e = this.ex.x, r = this.ey.x, s = this.ex.y, o = this.ey.y, n = e * o - r * s;
      n !== 0 && (n = 1 / n);
      var m = a.zero();
      return m.x = n * (o * t.x - r * t.y), m.y = n * (e * t.y - s * t.x), m;
    }, i.mul = function(t, e) {
      if (e && "x" in e && "y" in e) {
        var r = t.ex.x * e.x + t.ey.x * e.y, s = t.ex.y * e.x + t.ey.y * e.y;
        return a.neo(r, s);
      } else if (e && "ex" in e && "ey" in e) {
        var o = t.ex.x * e.ex.x + t.ey.x * e.ex.y, n = t.ex.x * e.ey.x + t.ey.x * e.ey.y, m = t.ex.y * e.ex.x + t.ey.y * e.ex.y, h = t.ex.y * e.ey.x + t.ey.y * e.ey.y;
        return new i(o, n, m, h);
      }
    }, i.mulVec2 = function(t, e) {
      var r = t.ex.x * e.x + t.ey.x * e.y, s = t.ex.y * e.x + t.ey.y * e.y;
      return a.neo(r, s);
    }, i.mulMat22 = function(t, e) {
      var r = t.ex.x * e.ex.x + t.ey.x * e.ex.y, s = t.ex.x * e.ey.x + t.ey.x * e.ey.y, o = t.ex.y * e.ex.x + t.ey.y * e.ex.y, n = t.ex.y * e.ey.x + t.ey.y * e.ey.y;
      return new i(r, s, o, n);
    }, i.mulT = function(t, e) {
      if (e && "x" in e && "y" in e)
        return a.neo(a.dot(e, t.ex), a.dot(e, t.ey));
      if (e && "ex" in e && "ey" in e) {
        var r = a.neo(a.dot(t.ex, e.ex), a.dot(t.ey, e.ex)), s = a.neo(a.dot(t.ex, e.ey), a.dot(t.ey, e.ey));
        return new i(r, s);
      }
    }, i.mulTVec2 = function(t, e) {
      return a.neo(a.dot(e, t.ex), a.dot(e, t.ey));
    }, i.mulTMat22 = function(t, e) {
      var r = a.neo(a.dot(t.ex, e.ex), a.dot(t.ey, e.ex)), s = a.neo(a.dot(t.ex, e.ey), a.dot(t.ey, e.ey));
      return new i(r, s);
    }, i.abs = function(t) {
      return new i(a.abs(t.ex), a.abs(t.ey));
    }, i.add = function(t, e) {
      return new i(a.add(t.ex, e.ex), a.add(t.ey, e.ey));
    }, i;
  })()
), on = Math.sqrt, Xr = g(0, 0), Kr = g(0, 0), Bi = g(0, 0), ue = g(0, 0), pe = g(0, 0), Gr = g(0, 0), ir = g(0, 0), Ce = g(0, 0), Q;
(function(i) {
  i[i.e_unset = -1] = "e_unset", i[i.e_circles = 0] = "e_circles", i[i.e_faceA = 1] = "e_faceA", i[i.e_faceB = 2] = "e_faceB";
})(Q || (Q = {}));
var J;
(function(i) {
  i[i.e_unset = -1] = "e_unset", i[i.e_vertex = 0] = "e_vertex", i[i.e_face = 1] = "e_face";
})(J || (J = {}));
var Ae;
(function(i) {
  i[i.nullState = 0] = "nullState", i[i.addState = 1] = "addState", i[i.persistState = 2] = "persistState", i[i.removeState = 3] = "removeState";
})(Ae || (Ae = {}));
var Bt = (
  /** @class */
  (function() {
    function i() {
      this.v = g(0, 0), this.id = new Dr();
    }
    return i.prototype.set = function(t) {
      A(this.v, t.v), this.id.set(t.id);
    }, i.prototype.recycle = function() {
      S(this.v), this.id.recycle();
    }, i;
  })()
), ki = (
  /** @class */
  (function() {
    function i() {
      this.localNormal = g(0, 0), this.localPoint = g(0, 0), this.points = [new fr(), new fr()], this.pointCount = 0;
    }
    return i.prototype.set = function(t) {
      this.type = t.type, A(this.localNormal, t.localNormal), A(this.localPoint, t.localPoint), this.pointCount = t.pointCount, this.points[0].set(t.points[0]), this.points[1].set(t.points[1]);
    }, i.prototype.recycle = function() {
      this.type = Q.e_unset, S(this.localNormal), S(this.localPoint), this.pointCount = 0, this.points[0].recycle(), this.points[1].recycle();
    }, i.prototype.getWorldManifold = function(t, e, r, s, o) {
      if (this.pointCount == 0)
        return t;
      t = t || new Di(), t.pointCount = this.pointCount;
      var n = t.normal, m = t.points, h = t.separations;
      switch (this.type) {
        case Q.e_circles: {
          ut(n, 1, 0);
          var u = this.points[0];
          N(Xr, e, this.localPoint), N(Kr, s, u.localPoint), k(Gr, Kr, Xr);
          var l = He(Gr);
          if (l > gt * gt) {
            var p = on(l);
            L(n, 1 / p, Gr);
          }
          G(ue, 1, Xr, r, n), G(pe, 1, Kr, -o, n), G(m[0], 0.5, ue, 0.5, pe), h[0] = M(k(Bi, pe, ue), n);
          break;
        }
        case Q.e_faceA: {
          Yt(n, e.q, this.localNormal), N(ir, e, this.localPoint);
          for (var c = 0; c < this.pointCount; ++c) {
            var u = this.points[c];
            N(Ce, s, u.localPoint), G(ue, 1, Ce, r - M(k(Bi, Ce, ir), n), n), G(pe, 1, Ce, -o, n), G(m[c], 0.5, ue, 0.5, pe), h[c] = M(k(Bi, pe, ue), n);
          }
          break;
        }
        case Q.e_faceB: {
          Yt(n, s.q, this.localNormal), N(ir, s, this.localPoint);
          for (var c = 0; c < this.pointCount; ++c) {
            var u = this.points[c];
            N(Ce, e, u.localPoint), G(pe, 1, Ce, o - M(k(Bi, Ce, ir), n), n), G(ue, 1, Ce, -r, n), G(m[c], 0.5, ue, 0.5, pe), h[c] = M(k(Bi, ue, pe), n);
          }
          Li(n);
          break;
        }
      }
      return t;
    }, i.clipSegmentToLine = Xe, i.ClipVertex = Bt, i.getPointStates = ps, i.PointState = Ae, i;
  })()
), fr = (
  /** @class */
  (function() {
    function i() {
      this.localPoint = g(0, 0), this.normalImpulse = 0, this.tangentImpulse = 0, this.id = new Dr();
    }
    return i.prototype.set = function(t) {
      A(this.localPoint, t.localPoint), this.normalImpulse = t.normalImpulse, this.tangentImpulse = t.tangentImpulse, this.id.set(t.id);
    }, i.prototype.recycle = function() {
      S(this.localPoint), this.normalImpulse = 0, this.tangentImpulse = 0, this.id.recycle();
    }, i;
  })()
), Dr = (
  /** @class */
  (function() {
    function i() {
      this.key = -1, this.indexA = -1, this.indexB = -1, this.typeA = J.e_unset, this.typeB = J.e_unset;
    }
    return i.prototype.setFeatures = function(t, e, r, s) {
      this.indexA = t, this.indexB = r, this.typeA = e, this.typeB = s, this.key = this.indexA + this.indexB * 4 + this.typeA * 16 + this.typeB * 64;
    }, i.prototype.set = function(t) {
      this.indexA = t.indexA, this.indexB = t.indexB, this.typeA = t.typeA, this.typeB = t.typeB, this.key = this.indexA + this.indexB * 4 + this.typeA * 16 + this.typeB * 64;
    }, i.prototype.swapFeatures = function() {
      var t = this.indexA, e = this.indexB, r = this.typeA, s = this.typeB;
      this.indexA = e, this.indexB = t, this.typeA = s, this.typeB = r, this.key = this.indexA + this.indexB * 4 + this.typeA * 16 + this.typeB * 64;
    }, i.prototype.recycle = function() {
      this.indexA = 0, this.indexB = 0, this.typeA = J.e_unset, this.typeB = J.e_unset, this.key = -1;
    }, i;
  })()
), Di = (
  /** @class */
  (function() {
    function i() {
      this.normal = g(0, 0), this.points = [g(0, 0), g(0, 0)], this.separations = [0, 0], this.pointCount = 0;
    }
    return i.prototype.recycle = function() {
      S(this.normal), S(this.points[0]), S(this.points[1]), this.separations[0] = 0, this.separations[1] = 0, this.pointCount = 0;
    }, i;
  })()
);
function ps(i, t, e, r) {
  for (var s = 0; s < e.pointCount; ++s) {
    var o = e.points[s].id;
    i[s] = Ae.removeState;
    for (var n = 0; n < r.pointCount; ++n)
      if (r.points[n].id.key === o.key) {
        i[s] = Ae.persistState;
        break;
      }
  }
  for (var s = 0; s < r.pointCount; ++s) {
    var o = r.points[s].id;
    t[s] = Ae.addState;
    for (var n = 0; n < e.pointCount; ++n)
      if (e.points[n].id.key === o.key) {
        t[s] = Ae.persistState;
        break;
      }
  }
}
function Xe(i, t, e, r, s) {
  var o = 0, n = M(e, t[0].v) - r, m = M(e, t[1].v) - r;
  if (n <= 0 && i[o++].set(t[0]), m <= 0 && i[o++].set(t[1]), n * m < 0) {
    var h = n / (n - m);
    G(i[o].v, 1 - h, t[0].v, h, t[1].v), i[o].id.setFeatures(s, J.e_vertex, t[0].id.indexB, J.e_face), ++o;
  }
  return o;
}
var nn = Math.sqrt, an = Math.max, mn = Math.min, Ws = new zi({
  create: function() {
    return new Wt();
  },
  release: function(i) {
    i.recycle();
  }
}), ri = new ki(), rr = new Di(), dr = (
  /** @class */
  (function() {
    function i(t) {
      this.prev = null, this.next = null, this.other = null, this.contact = t;
    }
    return i.prototype.recycle = function() {
      this.prev = null, this.next = null, this.other = null;
    }, i;
  })()
);
function xr(i, t) {
  return nn(i * t);
}
function Ar(i, t) {
  return i > t ? i : t;
}
var De = [], gr = (
  /** @class */
  (function() {
    function i() {
      this.rA = g(0, 0), this.rB = g(0, 0), this.normalImpulse = 0, this.tangentImpulse = 0, this.normalMass = 0, this.tangentMass = 0, this.velocityBias = 0;
    }
    return i.prototype.recycle = function() {
      S(this.rA), S(this.rB), this.normalImpulse = 0, this.tangentImpulse = 0, this.normalMass = 0, this.tangentMass = 0, this.velocityBias = 0;
    }, i;
  })()
), ve = g(0, 0), et = g(0, 0), ye = g(0, 0), it = g(0, 0), Me = g(0, 0), Re = Ke(0, 0, 0), Ee = Ke(0, 0, 0), sr = g(0, 0), or = g(0, 0), si = g(0, 0), nr = g(0, 0), Qr = g(0, 0), ts = g(0, 0), rt = g(0, 0), U = g(0, 0), bi = g(0, 0), Et = g(0, 0), oi = g(0, 0), ni = g(0, 0), Lt = g(0, 0), fe = g(0, 0), X = g(0, 0), Ot = g(0, 0), st = g(0, 0), ot = g(0, 0), re = g(0, 0), Wt = (
  /** @class */
  (function() {
    function i() {
      this.m_nodeA = new dr(this), this.m_nodeB = new dr(this), this.m_fixtureA = null, this.m_fixtureB = null, this.m_indexA = -1, this.m_indexB = -1, this.m_evaluateFcn = null, this.m_manifold = new ki(), this.m_prev = null, this.m_next = null, this.m_toi = 1, this.m_toiCount = 0, this.m_toiFlag = false, this.m_friction = 0, this.m_restitution = 0, this.m_tangentSpeed = 0, this.m_enabledFlag = true, this.m_islandFlag = false, this.m_touchingFlag = false, this.m_filterFlag = false, this.m_bulletHitFlag = false, this.m_impulse = new us(this), this.v_points = [new gr(), new gr()], this.v_normal = g(0, 0), this.v_normalMass = new Tt(), this.v_K = new Tt(), this.v_pointCount = 0, this.v_tangentSpeed = 0, this.v_friction = 0, this.v_restitution = 0, this.v_invMassA = 0, this.v_invMassB = 0, this.v_invIA = 0, this.v_invIB = 0, this.p_localPoints = [g(0, 0), g(0, 0)], this.p_localNormal = g(0, 0), this.p_localPoint = g(0, 0), this.p_localCenterA = g(0, 0), this.p_localCenterB = g(0, 0), this.p_type = Q.e_unset, this.p_radiusA = 0, this.p_radiusB = 0, this.p_pointCount = 0, this.p_invMassA = 0, this.p_invMassB = 0, this.p_invIA = 0, this.p_invIB = 0;
    }
    return i.prototype.initialize = function(t, e, r, s, o) {
      this.m_fixtureA = t, this.m_fixtureB = r, this.m_indexA = e, this.m_indexB = s, this.m_evaluateFcn = o, this.m_friction = xr(this.m_fixtureA.m_friction, this.m_fixtureB.m_friction), this.m_restitution = Ar(this.m_fixtureA.m_restitution, this.m_fixtureB.m_restitution);
    }, i.prototype.recycle = function() {
      this.m_nodeA.recycle(), this.m_nodeB.recycle(), this.m_fixtureA = null, this.m_fixtureB = null, this.m_indexA = -1, this.m_indexB = -1, this.m_evaluateFcn = null, this.m_manifold.recycle(), this.m_prev = null, this.m_next = null, this.m_toi = 1, this.m_toiCount = 0, this.m_toiFlag = false, this.m_friction = 0, this.m_restitution = 0, this.m_tangentSpeed = 0, this.m_enabledFlag = true, this.m_islandFlag = false, this.m_touchingFlag = false, this.m_filterFlag = false, this.m_bulletHitFlag = false, this.m_impulse.recycle();
      for (var t = 0, e = this.v_points; t < e.length; t++) {
        var r = e[t];
        r.recycle();
      }
      S(this.v_normal), this.v_normalMass.setZero(), this.v_K.setZero(), this.v_pointCount = 0, this.v_tangentSpeed = 0, this.v_friction = 0, this.v_restitution = 0, this.v_invMassA = 0, this.v_invMassB = 0, this.v_invIA = 0, this.v_invIB = 0;
      for (var s = 0, o = this.p_localPoints; s < o.length; s++) {
        var n = o[s];
        S(n);
      }
      S(this.p_localNormal), S(this.p_localPoint), S(this.p_localCenterA), S(this.p_localCenterB), this.p_type = Q.e_unset, this.p_radiusA = 0, this.p_radiusB = 0, this.p_pointCount = 0, this.p_invMassA = 0, this.p_invMassB = 0, this.p_invIA = 0, this.p_invIB = 0;
    }, i.prototype.initConstraint = function(t) {
      var e = this.m_fixtureA, r = this.m_fixtureB;
      if (!(e === null || r === null)) {
        var s = e.m_body, o = r.m_body;
        if (!(s === null || o === null)) {
          var n = e.m_shape, m = r.m_shape;
          if (!(n === null || m === null)) {
            var h = this.m_manifold, u = h.pointCount;
            this.v_invMassA = s.m_invMass, this.v_invMassB = o.m_invMass, this.v_invIA = s.m_invI, this.v_invIB = o.m_invI, this.v_friction = this.m_friction, this.v_restitution = this.m_restitution, this.v_tangentSpeed = this.m_tangentSpeed, this.v_pointCount = u, this.v_K.setZero(), this.v_normalMass.setZero(), this.p_invMassA = s.m_invMass, this.p_invMassB = o.m_invMass, this.p_invIA = s.m_invI, this.p_invIB = o.m_invI, A(this.p_localCenterA, s.m_sweep.localCenter), A(this.p_localCenterB, o.m_sweep.localCenter), this.p_radiusA = n.m_radius, this.p_radiusB = m.m_radius, this.p_type = h.type, A(this.p_localNormal, h.localNormal), A(this.p_localPoint, h.localPoint), this.p_pointCount = u;
            for (var l = 0; l < z.maxManifoldPoints; ++l)
              this.v_points[l].recycle(), S(this.p_localPoints[l]);
            for (var l = 0; l < u; ++l) {
              var p = h.points[l], c = this.v_points[l];
              t.warmStarting && (c.normalImpulse = t.dtRatio * p.normalImpulse, c.tangentImpulse = t.dtRatio * p.tangentImpulse), A(this.p_localPoints[l], p.localPoint);
            }
          }
        }
      }
    }, i.prototype.getManifold = function() {
      return this.m_manifold;
    }, i.prototype.getWorldManifold = function(t) {
      var e = this.m_fixtureA, r = this.m_fixtureB;
      if (!(e === null || r === null)) {
        var s = e.m_body, o = r.m_body;
        if (!(s === null || o === null)) {
          var n = e.m_shape, m = r.m_shape;
          if (!(n === null || m === null))
            return this.m_manifold.getWorldManifold(t, s.getTransform(), n.m_radius, o.getTransform(), m.m_radius);
        }
      }
    }, i.prototype.setEnabled = function(t) {
      this.m_enabledFlag = !!t;
    }, i.prototype.isEnabled = function() {
      return this.m_enabledFlag;
    }, i.prototype.isTouching = function() {
      return this.m_touchingFlag;
    }, i.prototype.getNext = function() {
      return this.m_next;
    }, i.prototype.getFixtureA = function() {
      return this.m_fixtureA;
    }, i.prototype.getFixtureB = function() {
      return this.m_fixtureB;
    }, i.prototype.getChildIndexA = function() {
      return this.m_indexA;
    }, i.prototype.getChildIndexB = function() {
      return this.m_indexB;
    }, i.prototype.flagForFiltering = function() {
      this.m_filterFlag = true;
    }, i.prototype.setFriction = function(t) {
      this.m_friction = t;
    }, i.prototype.getFriction = function() {
      return this.m_friction;
    }, i.prototype.resetFriction = function() {
      var t = this.m_fixtureA, e = this.m_fixtureB;
      t === null || e === null || (this.m_friction = xr(t.m_friction, e.m_friction));
    }, i.prototype.setRestitution = function(t) {
      this.m_restitution = t;
    }, i.prototype.getRestitution = function() {
      return this.m_restitution;
    }, i.prototype.resetRestitution = function() {
      var t = this.m_fixtureA, e = this.m_fixtureB;
      t === null || e === null || (this.m_restitution = Ar(t.m_restitution, e.m_restitution));
    }, i.prototype.setTangentSpeed = function(t) {
      this.m_tangentSpeed = t;
    }, i.prototype.getTangentSpeed = function() {
      return this.m_tangentSpeed;
    }, i.prototype.evaluate = function(t, e, r) {
      var s = this.m_fixtureA, o = this.m_fixtureB;
      s === null || o === null || this.m_evaluateFcn(t, e, s, this.m_indexA, r, o, this.m_indexB);
    }, i.prototype.update = function(t) {
      var e = this.m_fixtureA, r = this.m_fixtureB;
      if (!(e === null || r === null)) {
        var s = e.m_body, o = r.m_body;
        if (!(s === null || o === null)) {
          var n = e.m_shape, m = r.m_shape;
          if (!(n === null || m === null)) {
            this.m_enabledFlag = true;
            var h = false, u = this.m_touchingFlag, l = e.m_isSensor, p = r.m_isSensor, c = l || p, _ = s.m_xf, y = o.m_xf;
            if (c)
              h = Tr(n, this.m_indexA, m, this.m_indexB, _, y), this.m_manifold.pointCount = 0;
            else {
              ri.recycle(), ri.set(this.m_manifold), this.m_manifold.recycle(), this.evaluate(this.m_manifold, _, y), h = this.m_manifold.pointCount > 0;
              for (var v = 0; v < this.m_manifold.pointCount; ++v) {
                var f = this.m_manifold.points[v];
                f.normalImpulse = 0, f.tangentImpulse = 0;
                for (var d = 0; d < ri.pointCount; ++d) {
                  var x = ri.points[d];
                  if (x.id.key === f.id.key) {
                    f.normalImpulse = x.normalImpulse, f.tangentImpulse = x.tangentImpulse;
                    break;
                  }
                }
              }
              h !== u && (s.setAwake(true), o.setAwake(true));
            }
            this.m_touchingFlag = h;
            var b = typeof t == "object" && t !== null;
            !u && h && b && t.beginContact(this), u && !h && b && t.endContact(this), !c && h && b && ri && t.preSolve(this, ri);
          }
        }
      }
    }, i.prototype.solvePositionConstraint = function(t) {
      return this._solvePositionConstraint(t, null, null);
    }, i.prototype.solvePositionConstraintTOI = function(t, e, r) {
      return this._solvePositionConstraint(t, e, r);
    }, i.prototype._solvePositionConstraint = function(t, e, r) {
      var s = e !== null && r !== null, o = 0, n = this.m_fixtureA, m = this.m_fixtureB;
      if (n === null || m === null)
        return o;
      var h = n.m_body, u = m.m_body;
      if (h === null || u === null)
        return o;
      var l = h.c_position, p = u.c_position, c = this.p_localCenterA, _ = this.p_localCenterB, y = 0, v = 0;
      (!s || h === e || h === r) && (y = this.p_invMassA, v = this.p_invIA);
      var f = 0, d = 0;
      (!s || u === e || u === r) && (f = this.p_invMassB, d = this.p_invIB), A(ve, l.c);
      var x = l.a;
      A(ye, p.c);
      for (var b = p.a, w = 0; w < this.p_pointCount; ++w) {
        Oi(Re, c, ve, x), Oi(Ee, _, ye, b);
        var V = void 0;
        switch (this.p_type) {
          case Q.e_circles: {
            N(sr, Re, this.p_localPoint), N(or, Ee, this.p_localPoints[0]), k(U, or, sr), te(U), G(bi, 0.5, sr, 0.5, or), V = M(or, U) - M(sr, U) - this.p_radiusA - this.p_radiusB;
            break;
          }
          case Q.e_faceA: {
            Yt(U, Re.q, this.p_localNormal), N(nr, Re, this.p_localPoint), N(si, Ee, this.p_localPoints[w]), V = M(si, U) - M(nr, U) - this.p_radiusA - this.p_radiusB, A(bi, si);
            break;
          }
          case Q.e_faceB: {
            Yt(U, Ee.q, this.p_localNormal), N(nr, Ee, this.p_localPoint), N(si, Re, this.p_localPoints[w]), V = M(si, U) - M(nr, U) - this.p_radiusA - this.p_radiusB, A(bi, si), Li(U);
            break;
          }
          default:
            return o;
        }
        k(Qr, bi, ve), k(ts, bi, ye), o = mn(o, V);
        var I = s ? z.toiBaugarte : z.baumgarte, C = z.linearSlop, P = z.maxLinearCorrection, F = pt(I * (V + C), -P, 0), T = E(Qr, U), O = E(ts, U), Y = y + f + v * T * T + d * O * O, j2 = Y > 0 ? -F / Y : 0;
        L(rt, j2, U), Pi(ve, y, rt), x -= v * E(Qr, rt), Qt(ye, f, rt), b += d * E(ts, rt);
      }
      return A(l.c, ve), l.a = x, A(p.c, ye), p.a = b, o;
    }, i.prototype.initVelocityConstraint = function(t) {
      var e = this.m_fixtureA, r = this.m_fixtureB;
      if (!(e === null || r === null)) {
        var s = e.m_body, o = r.m_body;
        if (!(s === null || o === null)) {
          var n = s.c_velocity, m = o.c_velocity, h = s.c_position, u = o.c_position, l = this.p_radiusA, p = this.p_radiusB, c = this.m_manifold, _ = this.v_invMassA, y = this.v_invMassB, v = this.v_invIA, f = this.v_invIB, d = this.p_localCenterA, x = this.p_localCenterB;
          A(ve, h.c);
          var b = h.a;
          A(et, n.v);
          var w = n.w;
          A(ye, u.c);
          var V = u.a;
          A(it, m.v);
          var I = m.w;
          Oi(Re, d, ve, b), Oi(Ee, x, ye, V), rr.recycle(), c.getWorldManifold(rr, Re, l, Ee, p), A(this.v_normal, rr.normal);
          for (var C = 0; C < this.v_pointCount; ++C) {
            var P = this.v_points[C], F = rr.points[C];
            k(P.rA, F, ve), k(P.rB, F, ye);
            var T = E(P.rA, this.v_normal), O = E(P.rB, this.v_normal), Y = _ + y + v * T * T + f * O * O;
            P.normalMass = Y > 0 ? 1 / Y : 0, Ue(Me, this.v_normal, 1);
            var j2 = E(P.rA, Me), H = E(P.rB, Me), Pt = _ + y + v * j2 * j2 + f * H * H;
            P.tangentMass = Pt > 0 ? 1 / Pt : 0, P.velocityBias = 0;
            var _t = 0;
            _t += M(this.v_normal, it), _t += M(this.v_normal, Ft(re, I, P.rB)), _t -= M(this.v_normal, et), _t -= M(this.v_normal, Ft(re, w, P.rA)), _t < -z.velocityThreshold && (P.velocityBias = -this.v_restitution * _t);
          }
          if (this.v_pointCount == 2 && t.blockSolve) {
            var Ht = this.v_points[0], bt = this.v_points[1], tt = E(Ht.rA, this.v_normal), fi = E(Ht.rB, this.v_normal), Nt = E(bt.rA, this.v_normal), Ve = E(bt.rB, this.v_normal), Fe = _ + y + v * tt * tt + f * fi * fi, di = _ + y + v * Nt * Nt + f * Ve * Ve, Qe = _ + y + v * tt * Nt + f * fi * Ve, Jr = 1e3;
            if (Fe * Fe < Jr * (Fe * di - Qe * Qe)) {
              this.v_K.ex.setNum(Fe, Qe), this.v_K.ey.setNum(Qe, di);
              var ds = this.v_K.ex.x, xs = this.v_K.ey.x, As = this.v_K.ex.y, gs = this.v_K.ey.y, Te = ds * gs - xs * As;
              Te !== 0 && (Te = 1 / Te), this.v_normalMass.ex.x = Te * gs, this.v_normalMass.ey.x = -Te * xs, this.v_normalMass.ex.y = -Te * As, this.v_normalMass.ey.y = Te * ds;
            } else
              this.v_pointCount = 1;
          }
          A(h.c, ve), h.a = b, A(n.v, et), n.w = w, A(u.c, ye), u.a = V, A(m.v, it), m.w = I;
        }
      }
    }, i.prototype.warmStartConstraint = function(t) {
      var e = this.m_fixtureA, r = this.m_fixtureB;
      if (!(e === null || r === null)) {
        var s = e.m_body, o = r.m_body;
        if (!(s === null || o === null)) {
          var n = s.c_velocity, m = o.c_velocity, h = this.v_invMassA, u = this.v_invIA, l = this.v_invMassB, p = this.v_invIB;
          A(et, n.v);
          var c = n.w;
          A(it, m.v);
          var _ = m.w;
          A(U, this.v_normal), Ue(Me, U, 1);
          for (var y = 0; y < this.v_pointCount; ++y) {
            var v = this.v_points[y];
            G(rt, v.normalImpulse, U, v.tangentImpulse, Me), c -= u * E(v.rA, rt), Pi(et, h, rt), _ += p * E(v.rB, rt), Qt(it, l, rt);
          }
          A(n.v, et), n.w = c, A(m.v, it), m.w = _;
        }
      }
    }, i.prototype.storeConstraintImpulses = function(t) {
      for (var e = this.m_manifold, r = 0; r < this.v_pointCount; ++r)
        e.points[r].normalImpulse = this.v_points[r].normalImpulse, e.points[r].tangentImpulse = this.v_points[r].tangentImpulse;
    }, i.prototype.solveVelocityConstraint = function(t) {
      var e = this.m_fixtureA, r = this.m_fixtureB;
      if (!(e === null || r === null)) {
        var s = e.m_body, o = r.m_body;
        if (!(s === null || o === null)) {
          var n = s.c_velocity, m = o.c_velocity, h = this.v_invMassA, u = this.v_invIA, l = this.v_invMassB, p = this.v_invIB;
          A(et, n.v);
          var c = n.w;
          A(it, m.v);
          var _ = m.w;
          A(U, this.v_normal), Ue(Me, U, 1);
          for (var y = this.v_friction, v = 0; v < this.v_pointCount; ++v) {
            var f = this.v_points[v];
            S(Et), $t(Et, it), $t(Et, Ft(re, _, f.rB)), xe(Et, et), xe(Et, Ft(re, c, f.rA));
            var d = M(Et, Me) - this.v_tangentSpeed, x = f.tangentMass * -d, b = y * f.normalImpulse, w = pt(f.tangentImpulse + x, -b, b);
            x = w - f.tangentImpulse, f.tangentImpulse = w, L(rt, x, Me), Pi(et, h, rt), c -= u * E(f.rA, rt), Qt(it, l, rt), _ += p * E(f.rB, rt);
          }
          if (this.v_pointCount == 1 || t.blockSolve == false)
            for (var V = 0; V < this.v_pointCount; ++V) {
              var f = this.v_points[V];
              S(Et), $t(Et, it), $t(Et, Ft(re, _, f.rB)), xe(Et, et), xe(Et, Ft(re, c, f.rA));
              var I = M(Et, U), x = -f.normalMass * (I - f.velocityBias), w = an(f.normalImpulse + x, 0);
              x = w - f.normalImpulse, f.normalImpulse = w, L(rt, x, U), Pi(et, h, rt), c -= u * E(f.rA, rt), Qt(it, l, rt), _ += p * E(f.rB, rt);
            }
          else {
            var C = this.v_points[0], P = this.v_points[1];
            ut(fe, C.normalImpulse, P.normalImpulse), S(oi), $t(oi, it), $t(oi, Ft(re, _, C.rB)), xe(oi, et), xe(oi, Ft(re, c, C.rA)), S(ni), $t(ni, it), $t(ni, Ft(re, _, P.rB)), xe(ni, et), xe(ni, Ft(re, c, P.rA));
            var F = M(oi, U), T = M(ni, U);
            for (ut(Lt, F - C.velocityBias, T - P.velocityBias), Lt.x -= this.v_K.ex.x * fe.x + this.v_K.ey.x * fe.y, Lt.y -= this.v_K.ex.y * fe.x + this.v_K.ey.y * fe.y; ; ) {
              if (S(X), X.x = -(this.v_normalMass.ex.x * Lt.x + this.v_normalMass.ey.x * Lt.y), X.y = -(this.v_normalMass.ex.y * Lt.x + this.v_normalMass.ey.y * Lt.y), X.x >= 0 && X.y >= 0) {
                k(Ot, X, fe), L(st, Ot.x, U), L(ot, Ot.y, U), ae(et, -h, st, -h, ot, 1, et), c -= u * (E(C.rA, st) + E(P.rA, ot)), ae(it, l, st, l, ot, 1, it), _ += p * (E(C.rB, st) + E(P.rB, ot)), C.normalImpulse = X.x, P.normalImpulse = X.y;
                break;
              }
              if (X.x = -C.normalMass * Lt.x, X.y = 0, F = 0, T = this.v_K.ex.y * X.x + Lt.y, X.x >= 0 && T >= 0) {
                k(Ot, X, fe), L(st, Ot.x, U), L(ot, Ot.y, U), ae(et, -h, st, -h, ot, 1, et), c -= u * (E(C.rA, st) + E(P.rA, ot)), ae(it, l, st, l, ot, 1, it), _ += p * (E(C.rB, st) + E(P.rB, ot)), C.normalImpulse = X.x, P.normalImpulse = X.y;
                break;
              }
              if (X.x = 0, X.y = -P.normalMass * Lt.y, F = this.v_K.ey.x * X.y + Lt.x, T = 0, X.y >= 0 && F >= 0) {
                k(Ot, X, fe), L(st, Ot.x, U), L(ot, Ot.y, U), ae(et, -h, st, -h, ot, 1, et), c -= u * (E(C.rA, st) + E(P.rA, ot)), ae(it, l, st, l, ot, 1, it), _ += p * (E(C.rB, st) + E(P.rB, ot)), C.normalImpulse = X.x, P.normalImpulse = X.y;
                break;
              }
              if (X.x = 0, X.y = 0, F = Lt.x, T = Lt.y, F >= 0 && T >= 0) {
                k(Ot, X, fe), L(st, Ot.x, U), L(ot, Ot.y, U), ae(et, -h, st, -h, ot, 1, et), c -= u * (E(C.rA, st) + E(P.rA, ot)), ae(it, l, st, l, ot, 1, it), _ += p * (E(C.rB, st) + E(P.rB, ot)), C.normalImpulse = X.x, P.normalImpulse = X.y;
                break;
              }
              break;
            }
          }
          A(n.v, et), n.w = c, A(m.v, it), m.w = _;
        }
      }
    }, i.addType = function(t, e, r) {
      De[t] = De[t] || {}, De[t][e] = r;
    }, i.create = function(t, e, r, s) {
      var o = t.m_shape.m_type, n = r.m_shape.m_type, m = Ws.allocate(), h;
      if (h = De[o] && De[o][n])
        m.initialize(t, e, r, s, h);
      else if (h = De[n] && De[n][o])
        m.initialize(r, s, t, e, h);
      else
        return null;
      t = m.m_fixtureA, r = m.m_fixtureB, e = m.getChildIndexA(), s = m.getChildIndexB();
      var u = t.m_body, l = r.m_body;
      return m.m_nodeA.contact = m, m.m_nodeA.other = l, m.m_nodeA.prev = null, m.m_nodeA.next = u.m_contactList, u.m_contactList != null && (u.m_contactList.prev = m.m_nodeA), u.m_contactList = m.m_nodeA, m.m_nodeB.contact = m, m.m_nodeB.other = u, m.m_nodeB.prev = null, m.m_nodeB.next = l.m_contactList, l.m_contactList != null && (l.m_contactList.prev = m.m_nodeB), l.m_contactList = m.m_nodeB, t.isSensor() == false && r.isSensor() == false && (u.setAwake(true), l.setAwake(true)), m;
    }, i.destroy = function(t, e) {
      var r = t.m_fixtureA, s = t.m_fixtureB;
      if (!(r === null || s === null)) {
        var o = r.m_body, n = s.m_body;
        o === null || n === null || (t.isTouching() && e.endContact(t), t.m_nodeA.prev && (t.m_nodeA.prev.next = t.m_nodeA.next), t.m_nodeA.next && (t.m_nodeA.next.prev = t.m_nodeA.prev), t.m_nodeA == o.m_contactList && (o.m_contactList = t.m_nodeA.next), t.m_nodeB.prev && (t.m_nodeB.prev.next = t.m_nodeB.next), t.m_nodeB.next && (t.m_nodeB.next.prev = t.m_nodeB.prev), t.m_nodeB == n.m_contactList && (n.m_contactList = t.m_nodeB.next), t.m_manifold.pointCount > 0 && !r.m_isSensor && !s.m_isSensor && (o.setAwake(true), n.setAwake(true)), Ws.release(t));
      }
    }, i;
  })()
), hn = {
  gravity: a.zero(),
  allowSleep: true,
  warmStarting: true,
  continuousPhysics: true,
  subStepping: false,
  blockSolve: true,
  velocityIterations: 8,
  positionIterations: 3
}, Ge = (
  /** @class */
  (function() {
    function i(t) {
      if (!(this instanceof i))
        return new i(t);
      this.s_step = new Ni(), t ? a.isValid(t) && (t = { gravity: t }) : t = {}, t = qt(t, hn), this.m_solver = new kr(this), this.m_broadPhase = new ls(), this.m_contactList = null, this.m_contactCount = 0, this.m_bodyList = null, this.m_bodyCount = 0, this.m_jointList = null, this.m_jointCount = 0, this.m_stepComplete = true, this.m_allowSleep = t.allowSleep, this.m_gravity = a.clone(t.gravity), this.m_clearForces = true, this.m_newFixture = false, this.m_locked = false, this.m_warmStarting = t.warmStarting, this.m_continuousPhysics = t.continuousPhysics, this.m_subStepping = t.subStepping, this.m_blockSolve = t.blockSolve, this.m_velocityIterations = t.velocityIterations, this.m_positionIterations = t.positionIterations, this.m_t = 0, this.m_step_callback = [];
    }
    return i.prototype._serialize = function() {
      for (var t = [], e = [], r = this.getBodyList(); r; r = r.getNext())
        t.push(r);
      for (var s = this.getJointList(); s; s = s.getNext())
        typeof s._serialize == "function" && e.push(s);
      return {
        gravity: this.m_gravity,
        bodies: t,
        joints: e
      };
    }, i._deserialize = function(t, e, r) {
      if (!t)
        return new i();
      var s = new i(t.gravity);
      if (t.bodies)
        for (var o = t.bodies.length - 1; o >= 0; o -= 1)
          s._addBody(r(W, t.bodies[o], s));
      if (t.joints)
        for (var o = t.joints.length - 1; o >= 0; o--)
          s.createJoint(r(vt, t.joints[o], s));
      return s;
    }, i.prototype.getBodyList = function() {
      return this.m_bodyList;
    }, i.prototype.getJointList = function() {
      return this.m_jointList;
    }, i.prototype.getContactList = function() {
      return this.m_contactList;
    }, i.prototype.getBodyCount = function() {
      return this.m_bodyCount;
    }, i.prototype.getJointCount = function() {
      return this.m_jointCount;
    }, i.prototype.getContactCount = function() {
      return this.m_contactCount;
    }, i.prototype.setGravity = function(t) {
      this.m_gravity.set(t);
    }, i.prototype.getGravity = function() {
      return this.m_gravity;
    }, i.prototype.isLocked = function() {
      return this.m_locked;
    }, i.prototype.setAllowSleeping = function(t) {
      if (t != this.m_allowSleep && (this.m_allowSleep = t, this.m_allowSleep == false))
        for (var e = this.m_bodyList; e; e = e.m_next)
          e.setAwake(true);
    }, i.prototype.getAllowSleeping = function() {
      return this.m_allowSleep;
    }, i.prototype.setWarmStarting = function(t) {
      this.m_warmStarting = t;
    }, i.prototype.getWarmStarting = function() {
      return this.m_warmStarting;
    }, i.prototype.setContinuousPhysics = function(t) {
      this.m_continuousPhysics = t;
    }, i.prototype.getContinuousPhysics = function() {
      return this.m_continuousPhysics;
    }, i.prototype.setSubStepping = function(t) {
      this.m_subStepping = t;
    }, i.prototype.getSubStepping = function() {
      return this.m_subStepping;
    }, i.prototype.setAutoClearForces = function(t) {
      this.m_clearForces = t;
    }, i.prototype.getAutoClearForces = function() {
      return this.m_clearForces;
    }, i.prototype.clearForces = function() {
      for (var t = this.m_bodyList; t; t = t.getNext())
        t.m_force.setZero(), t.m_torque = 0;
    }, i.prototype.queryAABB = function(t, e) {
      var r = this.m_broadPhase;
      this.m_broadPhase.query(t, function(s) {
        var o = r.getUserData(s);
        return e(o.fixture);
      });
    }, i.prototype.rayCast = function(t, e, r) {
      var s = this.m_broadPhase;
      this.m_broadPhase.rayCast({
        maxFraction: 1,
        p1: t,
        p2: e
      }, function(o, n) {
        var m = s.getUserData(n), h = m.fixture, u = m.childIndex, l = {}, p = h.rayCast(l, o, u);
        if (p) {
          var c = l.fraction, _ = a.add(a.mulNumVec2(1 - c, o.p1), a.mulNumVec2(c, o.p2));
          return r(h, _, l.normal, c);
        }
        return o.maxFraction;
      });
    }, i.prototype.getProxyCount = function() {
      return this.m_broadPhase.getProxyCount();
    }, i.prototype.getTreeHeight = function() {
      return this.m_broadPhase.getTreeHeight();
    }, i.prototype.getTreeBalance = function() {
      return this.m_broadPhase.getTreeBalance();
    }, i.prototype.getTreeQuality = function() {
      return this.m_broadPhase.getTreeQuality();
    }, i.prototype.shiftOrigin = function(t) {
      if (!this.isLocked()) {
        for (var e = this.m_bodyList; e; e = e.m_next)
          e.m_xf.p.sub(t), e.m_sweep.c0.sub(t), e.m_sweep.c.sub(t);
        for (var r = this.m_jointList; r; r = r.m_next)
          r.shiftOrigin(t);
        this.m_broadPhase.shiftOrigin(t);
      }
    }, i.prototype._addBody = function(t) {
      this.isLocked() || (t.m_prev = null, t.m_next = this.m_bodyList, this.m_bodyList && (this.m_bodyList.m_prev = t), this.m_bodyList = t, ++this.m_bodyCount);
    }, i.prototype.createBody = function(t, e) {
      if (this.isLocked())
        return null;
      var r = {};
      t && (a.isValid(t) ? r = { position: t, angle: e } : typeof t == "object" && (r = t));
      var s = new W(this, r);
      return this._addBody(s), s;
    }, i.prototype.createDynamicBody = function(t, e) {
      var r = {};
      return t && (a.isValid(t) ? r = { position: t, angle: e } : typeof t == "object" && (r = t)), r.type = "dynamic", this.createBody(r);
    }, i.prototype.createKinematicBody = function(t, e) {
      var r = {};
      return t && (a.isValid(t) ? r = { position: t, angle: e } : typeof t == "object" && (r = t)), r.type = "kinematic", this.createBody(r);
    }, i.prototype.destroyBody = function(t) {
      if (!this.isLocked()) {
        if (t.m_destroyed)
          return false;
        for (var e = t.m_jointList; e; ) {
          var r = e;
          e = e.next, this.publish("remove-joint", r.joint), this.destroyJoint(r.joint), t.m_jointList = e;
        }
        t.m_jointList = null;
        for (var s = t.m_contactList; s; ) {
          var o = s;
          s = s.next, this.destroyContact(o.contact), t.m_contactList = s;
        }
        t.m_contactList = null;
        for (var n = t.m_fixtureList; n; ) {
          var m = n;
          n = n.m_next, this.publish("remove-fixture", m), m.destroyProxies(this.m_broadPhase), t.m_fixtureList = n;
        }
        return t.m_fixtureList = null, t.m_prev && (t.m_prev.m_next = t.m_next), t.m_next && (t.m_next.m_prev = t.m_prev), t == this.m_bodyList && (this.m_bodyList = t.m_next), t.m_destroyed = true, --this.m_bodyCount, this.publish("remove-body", t), true;
      }
    }, i.prototype.createJoint = function(t) {
      if (this.isLocked())
        return null;
      if (t.m_prev = null, t.m_next = this.m_jointList, this.m_jointList && (this.m_jointList.m_prev = t), this.m_jointList = t, ++this.m_jointCount, t.m_edgeA.joint = t, t.m_edgeA.other = t.m_bodyB, t.m_edgeA.prev = null, t.m_edgeA.next = t.m_bodyA.m_jointList, t.m_bodyA.m_jointList && (t.m_bodyA.m_jointList.prev = t.m_edgeA), t.m_bodyA.m_jointList = t.m_edgeA, t.m_edgeB.joint = t, t.m_edgeB.other = t.m_bodyA, t.m_edgeB.prev = null, t.m_edgeB.next = t.m_bodyB.m_jointList, t.m_bodyB.m_jointList && (t.m_bodyB.m_jointList.prev = t.m_edgeB), t.m_bodyB.m_jointList = t.m_edgeB, t.m_collideConnected == false)
        for (var e = t.m_bodyB.getContactList(); e; e = e.next)
          e.other == t.m_bodyA && e.contact.flagForFiltering();
      return t;
    }, i.prototype.destroyJoint = function(t) {
      if (!this.isLocked()) {
        t.m_prev && (t.m_prev.m_next = t.m_next), t.m_next && (t.m_next.m_prev = t.m_prev), t == this.m_jointList && (this.m_jointList = t.m_next);
        var e = t.m_bodyA, r = t.m_bodyB;
        if (e.setAwake(true), r.setAwake(true), t.m_edgeA.prev && (t.m_edgeA.prev.next = t.m_edgeA.next), t.m_edgeA.next && (t.m_edgeA.next.prev = t.m_edgeA.prev), t.m_edgeA == e.m_jointList && (e.m_jointList = t.m_edgeA.next), t.m_edgeA.prev = null, t.m_edgeA.next = null, t.m_edgeB.prev && (t.m_edgeB.prev.next = t.m_edgeB.next), t.m_edgeB.next && (t.m_edgeB.next.prev = t.m_edgeB.prev), t.m_edgeB == r.m_jointList && (r.m_jointList = t.m_edgeB.next), t.m_edgeB.prev = null, t.m_edgeB.next = null, --this.m_jointCount, t.m_collideConnected == false)
          for (var s = r.getContactList(); s; )
            s.other == e && s.contact.flagForFiltering(), s = s.next;
        this.publish("remove-joint", t);
      }
    }, i.prototype.step = function(t, e, r) {
      if (this.publish("pre-step", t), (e | 0) !== e && (e = 0), e = e || this.m_velocityIterations, r = r || this.m_positionIterations, this.m_newFixture && (this.findNewContacts(), this.m_newFixture = false), this.m_locked = true, this.s_step.reset(t), this.s_step.velocityIterations = e, this.s_step.positionIterations = r, this.s_step.warmStarting = this.m_warmStarting, this.s_step.blockSolve = this.m_blockSolve, this.updateContacts(), this.m_stepComplete && t > 0) {
        this.m_solver.solveWorld(this.s_step);
        for (var s = this.m_bodyList; s; s = s.getNext())
          s.m_islandFlag != false && (s.isStatic() || s.synchronizeFixtures());
        this.findNewContacts();
      }
      this.m_continuousPhysics && t > 0 && this.m_solver.solveWorldTOI(this.s_step), this.m_clearForces && this.clearForces(), this.m_locked = false;
      for (var o; o = this.m_step_callback.shift(); )
        o(this);
      this.publish("post-step", t);
    }, i.prototype.queueUpdate = function(t) {
      this.isLocked() ? this.m_step_callback.push(t) : t(this);
    }, i.prototype.findNewContacts = function() {
      var t = this;
      this.m_broadPhase.updatePairs(function(e, r) {
        return t.createContact(e, r);
      });
    }, i.prototype.createContact = function(t, e) {
      var r = t.fixture, s = e.fixture, o = t.childIndex, n = e.childIndex, m = r.getBody(), h = s.getBody();
      if (m != h) {
        for (var u = h.getContactList(); u; ) {
          if (u.other == m) {
            var l = u.contact.getFixtureA(), p = u.contact.getFixtureB(), c = u.contact.getChildIndexA(), _ = u.contact.getChildIndexB();
            if (l == r && p == s && c == o && _ == n || l == s && p == r && c == n && _ == o)
              return;
          }
          u = u.next;
        }
        if (h.shouldCollide(m) != false && s.shouldCollide(r) != false) {
          var y = Wt.create(r, o, s, n);
          y != null && (y.m_prev = null, this.m_contactList != null && (y.m_next = this.m_contactList, this.m_contactList.m_prev = y), this.m_contactList = y, ++this.m_contactCount);
        }
      }
    }, i.prototype.updateContacts = function() {
      for (var t, e = this.m_contactList; t = e; ) {
        e = t.getNext();
        var r = t.getFixtureA(), s = t.getFixtureB(), o = t.getChildIndexA(), n = t.getChildIndexB(), m = r.getBody(), h = s.getBody();
        if (t.m_filterFlag) {
          if (h.shouldCollide(m) == false) {
            this.destroyContact(t);
            continue;
          }
          if (s.shouldCollide(r) == false) {
            this.destroyContact(t);
            continue;
          }
          t.m_filterFlag = false;
        }
        var u = m.isAwake() && !m.isStatic(), l = h.isAwake() && !h.isStatic();
        if (!(u == false && l == false)) {
          var p = r.m_proxies[o].proxyId, c = s.m_proxies[n].proxyId, _ = this.m_broadPhase.testOverlap(p, c);
          if (_ == false) {
            this.destroyContact(t);
            continue;
          }
          t.update(this);
        }
      }
    }, i.prototype.destroyContact = function(t) {
      t.m_prev && (t.m_prev.m_next = t.m_next), t.m_next && (t.m_next.m_prev = t.m_prev), t == this.m_contactList && (this.m_contactList = t.m_next), Wt.destroy(t, this), --this.m_contactCount;
    }, i.prototype.on = function(t, e) {
      return typeof t != "string" || typeof e != "function" ? this : (this._listeners || (this._listeners = {}), this._listeners[t] || (this._listeners[t] = []), this._listeners[t].push(e), this);
    }, i.prototype.off = function(t, e) {
      if (typeof t != "string" || typeof e != "function")
        return this;
      var r = this._listeners && this._listeners[t];
      if (!r || !r.length)
        return this;
      var s = r.indexOf(e);
      return s >= 0 && r.splice(s, 1), this;
    }, i.prototype.publish = function(t, e, r, s) {
      var o = this._listeners && this._listeners[t];
      if (!o || !o.length)
        return 0;
      for (var n = 0; n < o.length; n++)
        o[n].call(this, e, r, s);
      return o.length;
    }, i.prototype.beginContact = function(t) {
      this.publish("begin-contact", t);
    }, i.prototype.endContact = function(t) {
      this.publish("end-contact", t);
    }, i.prototype.preSolve = function(t, e) {
      this.publish("pre-solve", t, e);
    }, i.prototype.postSolve = function(t, e) {
      this.publish("post-solve", t, e);
    }, i;
  })()
), $ = (
  /** @class */
  (function() {
    function i(t, e, r) {
      if (!(this instanceof i))
        return new i(t, e, r);
      typeof t > "u" ? (this.x = 0, this.y = 0, this.z = 0) : typeof t == "object" ? (this.x = t.x, this.y = t.y, this.z = t.z) : (this.x = t, this.y = e, this.z = r);
    }
    return i.prototype._serialize = function() {
      return {
        x: this.x,
        y: this.y,
        z: this.z
      };
    }, i._deserialize = function(t) {
      var e = Object.create(i.prototype);
      return e.x = t.x, e.y = t.y, e.z = t.z, e;
    }, i.neo = function(t, e, r) {
      var s = Object.create(i.prototype);
      return s.x = t, s.y = e, s.z = r, s;
    }, i.zero = function() {
      var t = Object.create(i.prototype);
      return t.x = 0, t.y = 0, t.z = 0, t;
    }, i.clone = function(t) {
      return i.neo(t.x, t.y, t.z);
    }, i.prototype.toString = function() {
      return JSON.stringify(this);
    }, i.isValid = function(t) {
      return t === null || typeof t > "u" ? false : Number.isFinite(t.x) && Number.isFinite(t.y) && Number.isFinite(t.z);
    }, i.assert = function(t) {
    }, i.prototype.setZero = function() {
      return this.x = 0, this.y = 0, this.z = 0, this;
    }, i.prototype.set = function(t, e, r) {
      return this.x = t, this.y = e, this.z = r, this;
    }, i.prototype.add = function(t) {
      return this.x += t.x, this.y += t.y, this.z += t.z, this;
    }, i.prototype.sub = function(t) {
      return this.x -= t.x, this.y -= t.y, this.z -= t.z, this;
    }, i.prototype.mul = function(t) {
      return this.x *= t, this.y *= t, this.z *= t, this;
    }, i.areEqual = function(t, e) {
      return t === e || typeof t == "object" && t !== null && typeof e == "object" && e !== null && t.x === e.x && t.y === e.y && t.z === e.z;
    }, i.dot = function(t, e) {
      return t.x * e.x + t.y * e.y + t.z * e.z;
    }, i.cross = function(t, e) {
      return new i(t.y * e.z - t.z * e.y, t.z * e.x - t.x * e.z, t.x * e.y - t.y * e.x);
    }, i.add = function(t, e) {
      return new i(t.x + e.x, t.y + e.y, t.z + e.z);
    }, i.sub = function(t, e) {
      return new i(t.x - e.x, t.y - e.y, t.z - e.z);
    }, i.mul = function(t, e) {
      return new i(e * t.x, e * t.y, e * t.z);
    }, i.prototype.neg = function() {
      return this.x = -this.x, this.y = -this.y, this.z = -this.z, this;
    }, i.neg = function(t) {
      return new i(-t.x, -t.y, -t.z);
    }, i;
  })()
), js = g(0, 0), Us = g(0, 0), jt = (
  /** @class */
  (function(i) {
    xt(t, i);
    function t(e, r) {
      var s = this;
      return s instanceof t ? (s = i.call(this) || this, s.m_type = t.TYPE, s.m_radius = z.polygonRadius, s.m_vertex1 = e ? a.clone(e) : a.zero(), s.m_vertex2 = r ? a.clone(r) : a.zero(), s.m_vertex0 = a.zero(), s.m_vertex3 = a.zero(), s.m_hasVertex0 = false, s.m_hasVertex3 = false, s) : new t(e, r);
    }
    return t.prototype._serialize = function() {
      return {
        type: this.m_type,
        vertex1: this.m_vertex1,
        vertex2: this.m_vertex2,
        vertex0: this.m_vertex0,
        vertex3: this.m_vertex3,
        hasVertex0: this.m_hasVertex0,
        hasVertex3: this.m_hasVertex3
      };
    }, t._deserialize = function(e) {
      var r = new t(e.vertex1, e.vertex2);
      return r.m_hasVertex0 && r.setPrevVertex(e.vertex0), r.m_hasVertex3 && r.setNextVertex(e.vertex3), r;
    }, t.prototype._reset = function() {
    }, t.prototype.getRadius = function() {
      return this.m_radius;
    }, t.prototype.getType = function() {
      return this.m_type;
    }, t.prototype.setNext = function(e) {
      return this.setNextVertex(e);
    }, t.prototype.setNextVertex = function(e) {
      return e ? (this.m_vertex3.setVec2(e), this.m_hasVertex3 = true) : (this.m_vertex3.setZero(), this.m_hasVertex3 = false), this;
    }, t.prototype.getNextVertex = function() {
      return this.m_vertex3;
    }, t.prototype.setPrev = function(e) {
      return this.setPrevVertex(e);
    }, t.prototype.setPrevVertex = function(e) {
      return e ? (this.m_vertex0.setVec2(e), this.m_hasVertex0 = true) : (this.m_vertex0.setZero(), this.m_hasVertex0 = false), this;
    }, t.prototype.getPrevVertex = function() {
      return this.m_vertex0;
    }, t.prototype._set = function(e, r) {
      return this.m_vertex1.setVec2(e), this.m_vertex2.setVec2(r), this.m_hasVertex0 = false, this.m_hasVertex3 = false, this;
    }, t.prototype._clone = function() {
      var e = new t();
      return e.m_type = this.m_type, e.m_radius = this.m_radius, e.m_vertex1.setVec2(this.m_vertex1), e.m_vertex2.setVec2(this.m_vertex2), e.m_vertex0.setVec2(this.m_vertex0), e.m_vertex3.setVec2(this.m_vertex3), e.m_hasVertex0 = this.m_hasVertex0, e.m_hasVertex3 = this.m_hasVertex3, e;
    }, t.prototype.getChildCount = function() {
      return 1;
    }, t.prototype.testPoint = function(e, r) {
      return false;
    }, t.prototype.rayCast = function(e, r, s, o) {
      var n = B.mulTVec2(s.q, a.sub(r.p1, s.p)), m = B.mulTVec2(s.q, a.sub(r.p2, s.p)), h = a.sub(m, n), u = this.m_vertex1, l = this.m_vertex2, p = a.sub(l, u), c = a.neo(p.y, -p.x);
      c.normalize();
      var _ = a.dot(c, a.sub(u, n)), y = a.dot(c, h);
      if (y == 0)
        return false;
      var v = _ / y;
      if (v < 0 || r.maxFraction < v)
        return false;
      var f = a.add(n, a.mulNumVec2(v, h)), d = a.sub(l, u), x = a.dot(d, d);
      if (x == 0)
        return false;
      var b = a.dot(a.sub(f, u), d) / x;
      return b < 0 || 1 < b ? false : (e.fraction = v, _ > 0 ? e.normal = B.mulVec2(s.q, c).neg() : e.normal = B.mulVec2(s.q, c), true);
    }, t.prototype.computeAABB = function(e, r, s) {
      N(js, r, this.m_vertex1), N(Us, r, this.m_vertex2), ct.combinePoints(e, js, Us), ct.extend(e, this.m_radius);
    }, t.prototype.computeMass = function(e, r) {
      e.mass = 0, G(e.center, 0.5, this.m_vertex1, 0.5, this.m_vertex2), e.I = 0;
    }, t.prototype.computeDistanceProxy = function(e) {
      e.m_vertices[0] = this.m_vertex1, e.m_vertices[1] = this.m_vertex2, e.m_vertices.length = 2, e.m_count = 2, e.m_radius = this.m_radius;
    }, t.TYPE = "edge", t;
  })(we)
), Hs = g(0, 0), Zs = g(0, 0), Le = (
  /** @class */
  (function(i) {
    xt(t, i);
    function t(e, r) {
      var s = this;
      return s instanceof t ? (s = i.call(this) || this, s.m_type = t.TYPE, s.m_radius = z.polygonRadius, s.m_vertices = [], s.m_count = 0, s.m_prevVertex = null, s.m_nextVertex = null, s.m_hasPrevVertex = false, s.m_hasNextVertex = false, s.m_isLoop = !!r, e && e.length && (r ? s._createLoop(e) : s._createChain(e)), s) : new t(e, r);
    }
    return t.prototype._serialize = function() {
      var e = {
        type: this.m_type,
        vertices: this.m_isLoop ? this.m_vertices.slice(0, this.m_vertices.length - 1) : this.m_vertices,
        isLoop: this.m_isLoop,
        hasPrevVertex: this.m_hasPrevVertex,
        hasNextVertex: this.m_hasNextVertex,
        prevVertex: null,
        nextVertex: null
      };
      return this.m_prevVertex && (e.prevVertex = this.m_prevVertex), this.m_nextVertex && (e.nextVertex = this.m_nextVertex), e;
    }, t._deserialize = function(e, r, s) {
      var o = [];
      if (e.vertices)
        for (var n = 0; n < e.vertices.length; n++)
          o.push(s(a, e.vertices[n]));
      var m = new t(o, e.isLoop);
      return e.prevVertex && m.setPrevVertex(e.prevVertex), e.nextVertex && m.setNextVertex(e.nextVertex), m;
    }, t.prototype.getType = function() {
      return this.m_type;
    }, t.prototype.getRadius = function() {
      return this.m_radius;
    }, t.prototype._createLoop = function(e) {
      if (!(e.length < 3)) {
        var r;
        this.m_vertices = [], this.m_count = e.length + 1;
        for (var r = 0; r < e.length; ++r)
          this.m_vertices[r] = a.clone(e[r]);
        return this.m_vertices[e.length] = a.clone(e[0]), this.m_prevVertex = this.m_vertices[this.m_count - 2], this.m_nextVertex = this.m_vertices[1], this.m_hasPrevVertex = true, this.m_hasNextVertex = true, this;
      }
    }, t.prototype._createChain = function(e) {
      var r;
      this.m_vertices = [], this.m_count = e.length;
      for (var r = 0; r < e.length; ++r)
        this.m_vertices[r] = a.clone(e[r]);
      return this.m_prevVertex = null, this.m_nextVertex = null, this.m_hasPrevVertex = false, this.m_hasNextVertex = false, this;
    }, t.prototype._reset = function() {
      this.m_isLoop ? this._createLoop(this.m_vertices.slice(0, this.m_vertices.length - 1)) : this._createChain(this.m_vertices);
    }, t.prototype.setPrevVertex = function(e) {
      this.m_prevVertex = e, this.m_hasPrevVertex = true;
    }, t.prototype.getPrevVertex = function() {
      return this.m_prevVertex;
    }, t.prototype.setNextVertex = function(e) {
      this.m_nextVertex = e, this.m_hasNextVertex = true;
    }, t.prototype.getNextVertex = function() {
      return this.m_nextVertex;
    }, t.prototype._clone = function() {
      var e = new t();
      return e._createChain(this.m_vertices), e.m_type = this.m_type, e.m_radius = this.m_radius, e.m_prevVertex = this.m_prevVertex, e.m_nextVertex = this.m_nextVertex, e.m_hasPrevVertex = this.m_hasPrevVertex, e.m_hasNextVertex = this.m_hasNextVertex, e;
    }, t.prototype.getChildCount = function() {
      return this.m_count - 1;
    }, t.prototype.getChildEdge = function(e, r) {
      e.m_type = jt.TYPE, e.m_radius = this.m_radius, e.m_vertex1 = this.m_vertices[r], e.m_vertex2 = this.m_vertices[r + 1], r > 0 ? (e.m_vertex0 = this.m_vertices[r - 1], e.m_hasVertex0 = true) : (e.m_vertex0 = this.m_prevVertex, e.m_hasVertex0 = this.m_hasPrevVertex), r < this.m_count - 2 ? (e.m_vertex3 = this.m_vertices[r + 2], e.m_hasVertex3 = true) : (e.m_vertex3 = this.m_nextVertex, e.m_hasVertex3 = this.m_hasNextVertex);
    }, t.prototype.getVertex = function(e) {
      return e < this.m_count ? this.m_vertices[e] : this.m_vertices[0];
    }, t.prototype.isLoop = function() {
      return this.m_isLoop;
    }, t.prototype.testPoint = function(e, r) {
      return false;
    }, t.prototype.rayCast = function(e, r, s, o) {
      var n = new jt(this.getVertex(o), this.getVertex(o + 1));
      return n.rayCast(e, r, s, 0);
    }, t.prototype.computeAABB = function(e, r, s) {
      N(Hs, r, this.getVertex(s)), N(Zs, r, this.getVertex(s + 1)), ct.combinePoints(e, Hs, Zs);
    }, t.prototype.computeMass = function(e, r) {
      e.mass = 0, S(e.center), e.I = 0;
    }, t.prototype.computeDistanceProxy = function(e, r) {
      e.m_vertices[0] = this.getVertex(r), e.m_vertices[1] = this.getVertex(r + 1), e.m_count = 2, e.m_radius = this.m_radius;
    }, t.TYPE = "chain", t;
  })(we)
), Xs = Math.max, es = Math.min, je = g(0, 0), Ks = g(0, 0), wi = g(0, 0), ai = g(0, 0), Oe = g(0, 0), Ie = g(0, 0), Ut = (
  /** @class */
  (function(i) {
    xt(t, i);
    function t(e) {
      var r = this;
      return r instanceof t ? (r = i.call(this) || this, r.m_type = t.TYPE, r.m_radius = z.polygonRadius, r.m_centroid = a.zero(), r.m_vertices = [], r.m_normals = [], r.m_count = 0, e && e.length && r._set(e), r) : new t(e);
    }
    return t.prototype._serialize = function() {
      return {
        type: this.m_type,
        vertices: this.m_vertices
      };
    }, t._deserialize = function(e, r, s) {
      var o = [];
      if (e.vertices)
        for (var n = 0; n < e.vertices.length; n++)
          o.push(s(a, e.vertices[n]));
      var m = new t(o);
      return m;
    }, t.prototype.getType = function() {
      return this.m_type;
    }, t.prototype.getRadius = function() {
      return this.m_radius;
    }, t.prototype._clone = function() {
      var e = new t();
      e.m_type = this.m_type, e.m_radius = this.m_radius, e.m_count = this.m_count, e.m_centroid.setVec2(this.m_centroid);
      for (var r = 0; r < this.m_count; r++)
        e.m_vertices.push(this.m_vertices[r].clone());
      for (var r = 0; r < this.m_normals.length; r++)
        e.m_normals.push(this.m_normals[r].clone());
      return e;
    }, t.prototype.getChildCount = function() {
      return 1;
    }, t.prototype._reset = function() {
      this._set(this.m_vertices);
    }, t.prototype._set = function(e) {
      if (e.length < 3) {
        this._setAsBox(1, 1);
        return;
      }
      for (var r = es(e.length, z.maxPolygonVertices), s = [], o = 0; o < r; ++o) {
        for (var n = e[o], m = true, h = 0; h < s.length; ++h)
          if (a.distanceSquared(n, s[h]) < 0.25 * z.linearSlopSquared) {
            m = false;
            break;
          }
        m && s.push(a.clone(n));
      }
      if (r = s.length, r < 3) {
        this._setAsBox(1, 1);
        return;
      }
      for (var u = 0, l = s[0].x, o = 1; o < r; ++o) {
        var p = s[o].x;
        (p > l || p === l && s[o].y < s[u].y) && (u = o, l = p);
      }
      for (var c = [], _ = 0, y = u; ; ) {
        c[_] = y;
        for (var v = 0, h = 1; h < r; ++h) {
          if (v === y) {
            v = h;
            continue;
          }
          var f = a.sub(s[v], s[c[_]]), n = a.sub(s[h], s[c[_]]), d = a.crossVec2Vec2(f, n);
          d < 0 && (v = h), d === 0 && n.lengthSquared() > f.lengthSquared() && (v = h);
        }
        if (++_, y = v, v === u)
          break;
      }
      if (_ < 3) {
        this._setAsBox(1, 1);
        return;
      }
      this.m_count = _, this.m_vertices = [];
      for (var o = 0; o < _; ++o)
        this.m_vertices[o] = s[c[o]];
      for (var o = 0; o < _; ++o) {
        var x = o, b = o + 1 < _ ? o + 1 : 0, w = a.sub(this.m_vertices[b], this.m_vertices[x]);
        this.m_normals[o] = a.crossVec2Num(w, 1), this.m_normals[o].normalize();
      }
      this.m_centroid = ln(this.m_vertices, _);
    }, t.prototype._setAsBox = function(e, r, s, o) {
      if (this.m_vertices[0] = a.neo(e, -r), this.m_vertices[1] = a.neo(e, r), this.m_vertices[2] = a.neo(-e, r), this.m_vertices[3] = a.neo(-e, -r), this.m_normals[0] = a.neo(1, 0), this.m_normals[1] = a.neo(0, 1), this.m_normals[2] = a.neo(-1, 0), this.m_normals[3] = a.neo(0, -1), this.m_count = 4, s && a.isValid(s)) {
        o = o || 0, A(this.m_centroid, s);
        var n = ft.identity();
        n.p.setVec2(s), n.q.setAngle(o);
        for (var m = 0; m < this.m_count; ++m)
          this.m_vertices[m] = ft.mulVec2(n, this.m_vertices[m]), this.m_normals[m] = B.mulVec2(n.q, this.m_normals[m]);
      }
    }, t.prototype.testPoint = function(e, r) {
      for (var s = _s(je, e, r), o = 0; o < this.m_count; ++o) {
        var n = M(this.m_normals[o], s) - M(this.m_normals[o], this.m_vertices[o]);
        if (n > 0)
          return false;
      }
      return true;
    }, t.prototype.rayCast = function(e, r, s, o) {
      for (var n = B.mulTVec2(s.q, a.sub(r.p1, s.p)), m = B.mulTVec2(s.q, a.sub(r.p2, s.p)), h = a.sub(m, n), u = 0, l = r.maxFraction, p = -1, c = 0; c < this.m_count; ++c) {
        var _ = a.dot(this.m_normals[c], a.sub(this.m_vertices[c], n)), y = a.dot(this.m_normals[c], h);
        if (y == 0) {
          if (_ < 0)
            return false;
        } else
          y < 0 && _ < u * y ? (u = _ / y, p = c) : y > 0 && _ < l * y && (l = _ / y);
        if (l < u)
          return false;
      }
      return p >= 0 ? (e.fraction = u, e.normal = B.mulVec2(s.q, this.m_normals[p]), true) : false;
    }, t.prototype.computeAABB = function(e, r, s) {
      for (var o = 1 / 0, n = 1 / 0, m = -1 / 0, h = -1 / 0, u = 0; u < this.m_count; ++u) {
        var l = N(je, r, this.m_vertices[u]);
        o = es(o, l.x), m = Xs(m, l.x), n = es(n, l.y), h = Xs(h, l.y);
      }
      ut(e.lowerBound, o - this.m_radius, n - this.m_radius), ut(e.upperBound, m + this.m_radius, h + this.m_radius);
    }, t.prototype.computeMass = function(e, r) {
      S(Oe);
      var s = 0, o = 0;
      S(Ie);
      for (var n = 0; n < this.m_count; ++n)
        $t(Ie, this.m_vertices[n]);
      L(Ie, 1 / this.m_count, Ie);
      for (var m = 1 / 3, n = 0; n < this.m_count; ++n) {
        k(wi, this.m_vertices[n], Ie), n + 1 < this.m_count ? k(ai, this.m_vertices[n + 1], Ie) : k(ai, this.m_vertices[0], Ie);
        var h = E(wi, ai), u = 0.5 * h;
        s += u, G(je, u * m, wi, u * m, ai), $t(Oe, je);
        var l = wi.x, p = wi.y, c = ai.x, _ = ai.y, y = l * l + c * l + c * c, v = p * p + _ * p + _ * _;
        o += 0.25 * m * h * (y + v);
      }
      e.mass = r * s, L(Oe, 1 / s, Oe), Jo(e.center, Oe, Ie), e.I = r * o, e.I += e.mass * (M(e.center, e.center) - M(Oe, Oe));
    }, t.prototype.validate = function() {
      for (var e = 0; e < this.m_count; ++e) {
        var r = e, s = e < this.m_count - 1 ? r + 1 : 0, o = this.m_vertices[r];
        k(Ks, this.m_vertices[s], o);
        for (var n = 0; n < this.m_count; ++n)
          if (!(n == r || n == s)) {
            var m = E(Ks, k(je, this.m_vertices[n], o));
            if (m < 0)
              return false;
          }
      }
      return true;
    }, t.prototype.computeDistanceProxy = function(e) {
      for (var r = 0; r < this.m_count; ++r)
        e.m_vertices[r] = this.m_vertices[r];
      e.m_vertices.length = this.m_count, e.m_count = this.m_count, e.m_radius = this.m_radius;
    }, t.TYPE = "polygon", t;
  })(we)
);
function ln(i, t) {
  for (var e = a.zero(), r = 0, s = a.zero(), o, n = 1 / 3, o = 0; o < t; ++o) {
    var m = s, h = i[o], u = o + 1 < t ? i[o + 1] : i[0], l = a.sub(h, m), p = a.sub(u, m), c = a.crossVec2Vec2(l, p), _ = 0.5 * c;
    r += _, ae(je, 1, m, 1, h, 1, u), Qt(e, _ * n, je);
  }
  return e.mul(1 / r), e;
}
var cn = Math.sqrt, _n = Math.PI, Gs = g(0, 0), ee = (
  /** @class */
  (function(i) {
    xt(t, i);
    function t(e, r) {
      var s = this;
      return s instanceof t ? (s = i.call(this) || this, s.m_type = t.TYPE, s.m_p = a.zero(), s.m_radius = 1, typeof e == "object" && a.isValid(e) ? (s.m_p.setVec2(e), typeof r == "number" && (s.m_radius = r)) : typeof e == "number" && (s.m_radius = e), s) : new t(e, r);
    }
    return t.prototype._serialize = function() {
      return {
        type: this.m_type,
        p: this.m_p,
        radius: this.m_radius
      };
    }, t._deserialize = function(e) {
      return new t(e.p, e.radius);
    }, t.prototype._reset = function() {
    }, t.prototype.getType = function() {
      return this.m_type;
    }, t.prototype.getRadius = function() {
      return this.m_radius;
    }, t.prototype.getCenter = function() {
      return this.m_p;
    }, t.prototype._clone = function() {
      var e = new t();
      return e.m_type = this.m_type, e.m_radius = this.m_radius, e.m_p = this.m_p.clone(), e;
    }, t.prototype.getChildCount = function() {
      return 1;
    }, t.prototype.testPoint = function(e, r) {
      var s = N(Gs, e, this.m_p);
      return Ze(r, s) <= this.m_radius * this.m_radius;
    }, t.prototype.rayCast = function(e, r, s, o) {
      var n = a.add(s.p, B.mulVec2(s.q, this.m_p)), m = a.sub(r.p1, n), h = a.dot(m, m) - this.m_radius * this.m_radius, u = a.sub(r.p2, r.p1), l = a.dot(m, u), p = a.dot(u, u), c = l * l - p * h;
      if (c < 0 || p < gt)
        return false;
      var _ = -(l + cn(c));
      return 0 <= _ && _ <= r.maxFraction * p ? (_ /= p, e.fraction = _, e.normal = a.add(m, a.mulNumVec2(_, u)), e.normal.normalize(), true) : false;
    }, t.prototype.computeAABB = function(e, r, s) {
      var o = N(Gs, r, this.m_p);
      ut(e.lowerBound, o.x - this.m_radius, o.y - this.m_radius), ut(e.upperBound, o.x + this.m_radius, o.y + this.m_radius);
    }, t.prototype.computeMass = function(e, r) {
      e.mass = r * _n * this.m_radius * this.m_radius, A(e.center, this.m_p), e.I = e.mass * (0.5 * this.m_radius * this.m_radius + He(this.m_p));
    }, t.prototype.computeDistanceProxy = function(e) {
      e.m_vertices[0] = this.m_p, e.m_vertices.length = 1, e.m_count = 1, e.m_radius = this.m_radius;
    }, t.TYPE = "circle", t;
  })(we)
), un = Math.abs, pn = Math.PI, vn = {
  frequencyHz: 0,
  dampingRatio: 0
}, Br = (
  /** @class */
  (function(i) {
    xt(t, i);
    function t(e, r, s, o, n) {
      var m = this;
      if (!(m instanceof t))
        return new t(e, r, s, o, n);
      if (s && o && "m_type" in o && "x" in s && "y" in s) {
        var h = s;
        s = o, o = h;
      }
      return e = qt(e, vn), m = i.call(this, e, r, s) || this, r = m.m_bodyA, s = m.m_bodyB, m.m_type = t.TYPE, m.m_localAnchorA = a.clone(o ? r.getLocalPoint(o) : e.localAnchorA || a.zero()), m.m_localAnchorB = a.clone(n ? s.getLocalPoint(n) : e.localAnchorB || a.zero()), m.m_length = Number.isFinite(e.length) ? e.length : a.distance(r.getWorldPoint(m.m_localAnchorA), s.getWorldPoint(m.m_localAnchorB)), m.m_frequencyHz = e.frequencyHz, m.m_dampingRatio = e.dampingRatio, m.m_impulse = 0, m.m_gamma = 0, m.m_bias = 0, m;
    }
    return t.prototype._serialize = function() {
      return {
        type: this.m_type,
        bodyA: this.m_bodyA,
        bodyB: this.m_bodyB,
        collideConnected: this.m_collideConnected,
        frequencyHz: this.m_frequencyHz,
        dampingRatio: this.m_dampingRatio,
        localAnchorA: this.m_localAnchorA,
        localAnchorB: this.m_localAnchorB,
        length: this.m_length,
        impulse: this.m_impulse,
        gamma: this.m_gamma,
        bias: this.m_bias
      };
    }, t._deserialize = function(e, r, s) {
      e = dt({}, e), e.bodyA = s(W, e.bodyA, r), e.bodyB = s(W, e.bodyB, r);
      var o = new t(e);
      return o;
    }, t.prototype._reset = function(e) {
      e.anchorA ? this.m_localAnchorA.setVec2(this.m_bodyA.getLocalPoint(e.anchorA)) : e.localAnchorA && this.m_localAnchorA.setVec2(e.localAnchorA), e.anchorB ? this.m_localAnchorB.setVec2(this.m_bodyB.getLocalPoint(e.anchorB)) : e.localAnchorB && this.m_localAnchorB.setVec2(e.localAnchorB), e.length > 0 ? this.m_length = +e.length : e.length < 0 || (e.anchorA || e.anchorA || e.anchorA || e.anchorA) && (this.m_length = a.distance(this.m_bodyA.getWorldPoint(this.m_localAnchorA), this.m_bodyB.getWorldPoint(this.m_localAnchorB))), Number.isFinite(e.frequencyHz) && (this.m_frequencyHz = e.frequencyHz), Number.isFinite(e.dampingRatio) && (this.m_dampingRatio = e.dampingRatio);
    }, t.prototype.getLocalAnchorA = function() {
      return this.m_localAnchorA;
    }, t.prototype.getLocalAnchorB = function() {
      return this.m_localAnchorB;
    }, t.prototype.setLength = function(e) {
      this.m_length = e;
    }, t.prototype.getLength = function() {
      return this.m_length;
    }, t.prototype.setFrequency = function(e) {
      this.m_frequencyHz = e;
    }, t.prototype.getFrequency = function() {
      return this.m_frequencyHz;
    }, t.prototype.setDampingRatio = function(e) {
      this.m_dampingRatio = e;
    }, t.prototype.getDampingRatio = function() {
      return this.m_dampingRatio;
    }, t.prototype.getAnchorA = function() {
      return this.m_bodyA.getWorldPoint(this.m_localAnchorA);
    }, t.prototype.getAnchorB = function() {
      return this.m_bodyB.getWorldPoint(this.m_localAnchorB);
    }, t.prototype.getReactionForce = function(e) {
      return a.mulNumVec2(this.m_impulse, this.m_u).mul(e);
    }, t.prototype.getReactionTorque = function(e) {
      return 0;
    }, t.prototype.initVelocityConstraints = function(e) {
      this.m_localCenterA = this.m_bodyA.m_sweep.localCenter, this.m_localCenterB = this.m_bodyB.m_sweep.localCenter, this.m_invMassA = this.m_bodyA.m_invMass, this.m_invMassB = this.m_bodyB.m_invMass, this.m_invIA = this.m_bodyA.m_invI, this.m_invIB = this.m_bodyB.m_invI;
      var r = this.m_bodyA.c_position.c, s = this.m_bodyA.c_position.a, o = this.m_bodyA.c_velocity.v, n = this.m_bodyA.c_velocity.w, m = this.m_bodyB.c_position.c, h = this.m_bodyB.c_position.a, u = this.m_bodyB.c_velocity.v, l = this.m_bodyB.c_velocity.w, p = B.neo(s), c = B.neo(h);
      this.m_rA = B.mulVec2(p, a.sub(this.m_localAnchorA, this.m_localCenterA)), this.m_rB = B.mulVec2(c, a.sub(this.m_localAnchorB, this.m_localCenterB)), this.m_u = a.sub(a.add(m, this.m_rB), a.add(r, this.m_rA));
      var _ = this.m_u.length();
      _ > z.linearSlop ? this.m_u.mul(1 / _) : this.m_u.setNum(0, 0);
      var y = a.crossVec2Vec2(this.m_rA, this.m_u), v = a.crossVec2Vec2(this.m_rB, this.m_u), f = this.m_invMassA + this.m_invIA * y * y + this.m_invMassB + this.m_invIB * v * v;
      if (this.m_mass = f != 0 ? 1 / f : 0, this.m_frequencyHz > 0) {
        var d = _ - this.m_length, x = 2 * pn * this.m_frequencyHz, b = 2 * this.m_mass * this.m_dampingRatio * x, w = this.m_mass * x * x, V = e.dt;
        this.m_gamma = V * (b + V * w), this.m_gamma = this.m_gamma != 0 ? 1 / this.m_gamma : 0, this.m_bias = d * V * w * this.m_gamma, f += this.m_gamma, this.m_mass = f != 0 ? 1 / f : 0;
      } else
        this.m_gamma = 0, this.m_bias = 0;
      if (e.warmStarting) {
        this.m_impulse *= e.dtRatio;
        var I = a.mulNumVec2(this.m_impulse, this.m_u);
        o.subMul(this.m_invMassA, I), n -= this.m_invIA * a.crossVec2Vec2(this.m_rA, I), u.addMul(this.m_invMassB, I), l += this.m_invIB * a.crossVec2Vec2(this.m_rB, I);
      } else
        this.m_impulse = 0;
      this.m_bodyA.c_velocity.v.setVec2(o), this.m_bodyA.c_velocity.w = n, this.m_bodyB.c_velocity.v.setVec2(u), this.m_bodyB.c_velocity.w = l;
    }, t.prototype.solveVelocityConstraints = function(e) {
      var r = this.m_bodyA.c_velocity.v, s = this.m_bodyA.c_velocity.w, o = this.m_bodyB.c_velocity.v, n = this.m_bodyB.c_velocity.w, m = a.add(r, a.crossNumVec2(s, this.m_rA)), h = a.add(o, a.crossNumVec2(n, this.m_rB)), u = a.dot(this.m_u, h) - a.dot(this.m_u, m), l = -this.m_mass * (u + this.m_bias + this.m_gamma * this.m_impulse);
      this.m_impulse += l;
      var p = a.mulNumVec2(l, this.m_u);
      r.subMul(this.m_invMassA, p), s -= this.m_invIA * a.crossVec2Vec2(this.m_rA, p), o.addMul(this.m_invMassB, p), n += this.m_invIB * a.crossVec2Vec2(this.m_rB, p), this.m_bodyA.c_velocity.v.setVec2(r), this.m_bodyA.c_velocity.w = s, this.m_bodyB.c_velocity.v.setVec2(o), this.m_bodyB.c_velocity.w = n;
    }, t.prototype.solvePositionConstraints = function(e) {
      if (this.m_frequencyHz > 0)
        return true;
      var r = this.m_bodyA.c_position.c, s = this.m_bodyA.c_position.a, o = this.m_bodyB.c_position.c, n = this.m_bodyB.c_position.a, m = B.neo(s), h = B.neo(n), u = B.mulSub(m, this.m_localAnchorA, this.m_localCenterA), l = B.mulSub(h, this.m_localAnchorB, this.m_localCenterB), p = a.sub(a.add(o, l), a.add(r, u)), c = p.normalize(), _ = pt(c - this.m_length, -z.maxLinearCorrection, z.maxLinearCorrection), y = -this.m_mass * _, v = a.mulNumVec2(y, p);
      return r.subMul(this.m_invMassA, v), s -= this.m_invIA * a.crossVec2Vec2(u, v), o.addMul(this.m_invMassB, v), n += this.m_invIB * a.crossVec2Vec2(l, v), this.m_bodyA.c_position.c.setVec2(r), this.m_bodyA.c_position.a = s, this.m_bodyB.c_position.c.setVec2(o), this.m_bodyB.c_position.a = n, un(_) < z.linearSlop;
    }, t.TYPE = "distance-joint", t;
  })(vt)
), yn = {
  maxForce: 0,
  maxTorque: 0
}, br = (
  /** @class */
  (function(i) {
    xt(t, i);
    function t(e, r, s, o) {
      var n = this;
      return n instanceof t ? (e = qt(e, yn), n = i.call(this, e, r, s) || this, r = n.m_bodyA, s = n.m_bodyB, n.m_type = t.TYPE, n.m_localAnchorA = a.clone(o ? r.getLocalPoint(o) : e.localAnchorA || a.zero()), n.m_localAnchorB = a.clone(o ? s.getLocalPoint(o) : e.localAnchorB || a.zero()), n.m_linearImpulse = a.zero(), n.m_angularImpulse = 0, n.m_maxForce = e.maxForce, n.m_maxTorque = e.maxTorque, n) : new t(e, r, s, o);
    }
    return t.prototype._serialize = function() {
      return {
        type: this.m_type,
        bodyA: this.m_bodyA,
        bodyB: this.m_bodyB,
        collideConnected: this.m_collideConnected,
        maxForce: this.m_maxForce,
        maxTorque: this.m_maxTorque,
        localAnchorA: this.m_localAnchorA,
        localAnchorB: this.m_localAnchorB
      };
    }, t._deserialize = function(e, r, s) {
      e = dt({}, e), e.bodyA = s(W, e.bodyA, r), e.bodyB = s(W, e.bodyB, r);
      var o = new t(e);
      return o;
    }, t.prototype._reset = function(e) {
      e.anchorA ? this.m_localAnchorA.setVec2(this.m_bodyA.getLocalPoint(e.anchorA)) : e.localAnchorA && this.m_localAnchorA.setVec2(e.localAnchorA), e.anchorB ? this.m_localAnchorB.setVec2(this.m_bodyB.getLocalPoint(e.anchorB)) : e.localAnchorB && this.m_localAnchorB.setVec2(e.localAnchorB), Number.isFinite(e.maxForce) && (this.m_maxForce = e.maxForce), Number.isFinite(e.maxTorque) && (this.m_maxTorque = e.maxTorque);
    }, t.prototype.getLocalAnchorA = function() {
      return this.m_localAnchorA;
    }, t.prototype.getLocalAnchorB = function() {
      return this.m_localAnchorB;
    }, t.prototype.setMaxForce = function(e) {
      this.m_maxForce = e;
    }, t.prototype.getMaxForce = function() {
      return this.m_maxForce;
    }, t.prototype.setMaxTorque = function(e) {
      this.m_maxTorque = e;
    }, t.prototype.getMaxTorque = function() {
      return this.m_maxTorque;
    }, t.prototype.getAnchorA = function() {
      return this.m_bodyA.getWorldPoint(this.m_localAnchorA);
    }, t.prototype.getAnchorB = function() {
      return this.m_bodyB.getWorldPoint(this.m_localAnchorB);
    }, t.prototype.getReactionForce = function(e) {
      return a.mulNumVec2(e, this.m_linearImpulse);
    }, t.prototype.getReactionTorque = function(e) {
      return e * this.m_angularImpulse;
    }, t.prototype.initVelocityConstraints = function(e) {
      this.m_localCenterA = this.m_bodyA.m_sweep.localCenter, this.m_localCenterB = this.m_bodyB.m_sweep.localCenter, this.m_invMassA = this.m_bodyA.m_invMass, this.m_invMassB = this.m_bodyB.m_invMass, this.m_invIA = this.m_bodyA.m_invI, this.m_invIB = this.m_bodyB.m_invI;
      var r = this.m_bodyA.c_position.a, s = this.m_bodyA.c_velocity.v, o = this.m_bodyA.c_velocity.w, n = this.m_bodyB.c_position.a, m = this.m_bodyB.c_velocity.v, h = this.m_bodyB.c_velocity.w, u = B.neo(r), l = B.neo(n);
      this.m_rA = B.mulVec2(u, a.sub(this.m_localAnchorA, this.m_localCenterA)), this.m_rB = B.mulVec2(l, a.sub(this.m_localAnchorB, this.m_localCenterB));
      var p = this.m_invMassA, c = this.m_invMassB, _ = this.m_invIA, y = this.m_invIB, v = new Tt();
      if (v.ex.x = p + c + _ * this.m_rA.y * this.m_rA.y + y * this.m_rB.y * this.m_rB.y, v.ex.y = -_ * this.m_rA.x * this.m_rA.y - y * this.m_rB.x * this.m_rB.y, v.ey.x = v.ex.y, v.ey.y = p + c + _ * this.m_rA.x * this.m_rA.x + y * this.m_rB.x * this.m_rB.x, this.m_linearMass = v.getInverse(), this.m_angularMass = _ + y, this.m_angularMass > 0 && (this.m_angularMass = 1 / this.m_angularMass), e.warmStarting) {
        this.m_linearImpulse.mul(e.dtRatio), this.m_angularImpulse *= e.dtRatio;
        var f = a.neo(this.m_linearImpulse.x, this.m_linearImpulse.y);
        s.subMul(p, f), o -= _ * (a.crossVec2Vec2(this.m_rA, f) + this.m_angularImpulse), m.addMul(c, f), h += y * (a.crossVec2Vec2(this.m_rB, f) + this.m_angularImpulse);
      } else
        this.m_linearImpulse.setZero(), this.m_angularImpulse = 0;
      this.m_bodyA.c_velocity.v = s, this.m_bodyA.c_velocity.w = o, this.m_bodyB.c_velocity.v = m, this.m_bodyB.c_velocity.w = h;
    }, t.prototype.solveVelocityConstraints = function(e) {
      var r = this.m_bodyA.c_velocity.v, s = this.m_bodyA.c_velocity.w, o = this.m_bodyB.c_velocity.v, n = this.m_bodyB.c_velocity.w, m = this.m_invMassA, h = this.m_invMassB, u = this.m_invIA, l = this.m_invIB, p = e.dt;
      {
        var c = n - s, _ = -this.m_angularMass * c, y = this.m_angularImpulse, v = p * this.m_maxTorque;
        this.m_angularImpulse = pt(this.m_angularImpulse + _, -v, v), _ = this.m_angularImpulse - y, s -= u * _, n += l * _;
      }
      {
        var c = a.sub(a.add(o, a.crossNumVec2(n, this.m_rB)), a.add(r, a.crossNumVec2(s, this.m_rA))), _ = a.neg(Tt.mulVec2(this.m_linearMass, c)), y = this.m_linearImpulse;
        this.m_linearImpulse.add(_);
        var v = p * this.m_maxForce;
        this.m_linearImpulse.lengthSquared() > v * v && (this.m_linearImpulse.normalize(), this.m_linearImpulse.mul(v)), _ = a.sub(this.m_linearImpulse, y), r.subMul(m, _), s -= u * a.crossVec2Vec2(this.m_rA, _), o.addMul(h, _), n += l * a.crossVec2Vec2(this.m_rB, _);
      }
      this.m_bodyA.c_velocity.v = r, this.m_bodyA.c_velocity.w = s, this.m_bodyB.c_velocity.v = o, this.m_bodyB.c_velocity.w = n;
    }, t.prototype.solvePositionConstraints = function(e) {
      return true;
    }, t.TYPE = "friction-joint", t;
  })(vt)
), le = (
  /** @class */
  (function() {
    function i(t, e, r) {
      typeof t == "object" && t !== null ? (this.ex = $.clone(t), this.ey = $.clone(e), this.ez = $.clone(r)) : (this.ex = $.zero(), this.ey = $.zero(), this.ez = $.zero());
    }
    return i.prototype.toString = function() {
      return JSON.stringify(this);
    }, i.isValid = function(t) {
      return t === null || typeof t > "u" ? false : $.isValid(t.ex) && $.isValid(t.ey) && $.isValid(t.ez);
    }, i.assert = function(t) {
    }, i.prototype.setZero = function() {
      return this.ex.setZero(), this.ey.setZero(), this.ez.setZero(), this;
    }, i.prototype.solve33 = function(t) {
      var e = this.ey.y * this.ez.z - this.ey.z * this.ez.y, r = this.ey.z * this.ez.x - this.ey.x * this.ez.z, s = this.ey.x * this.ez.y - this.ey.y * this.ez.x, o = this.ex.x * e + this.ex.y * r + this.ex.z * s;
      o !== 0 && (o = 1 / o);
      var n = new $();
      return e = this.ey.y * this.ez.z - this.ey.z * this.ez.y, r = this.ey.z * this.ez.x - this.ey.x * this.ez.z, s = this.ey.x * this.ez.y - this.ey.y * this.ez.x, n.x = o * (t.x * e + t.y * r + t.z * s), e = t.y * this.ez.z - t.z * this.ez.y, r = t.z * this.ez.x - t.x * this.ez.z, s = t.x * this.ez.y - t.y * this.ez.x, n.y = o * (this.ex.x * e + this.ex.y * r + this.ex.z * s), e = this.ey.y * t.z - this.ey.z * t.y, r = this.ey.z * t.x - this.ey.x * t.z, s = this.ey.x * t.y - this.ey.y * t.x, n.z = o * (this.ex.x * e + this.ex.y * r + this.ex.z * s), n;
    }, i.prototype.solve22 = function(t) {
      var e = this.ex.x, r = this.ey.x, s = this.ex.y, o = this.ey.y, n = e * o - r * s;
      n !== 0 && (n = 1 / n);
      var m = a.zero();
      return m.x = n * (o * t.x - r * t.y), m.y = n * (e * t.y - s * t.x), m;
    }, i.prototype.getInverse22 = function(t) {
      var e = this.ex.x, r = this.ey.x, s = this.ex.y, o = this.ey.y, n = e * o - r * s;
      n !== 0 && (n = 1 / n), t.ex.x = n * o, t.ey.x = -n * r, t.ex.z = 0, t.ex.y = -n * s, t.ey.y = n * e, t.ey.z = 0, t.ez.x = 0, t.ez.y = 0, t.ez.z = 0;
    }, i.prototype.getSymInverse33 = function(t) {
      var e = $.dot(this.ex, $.cross(this.ey, this.ez));
      e !== 0 && (e = 1 / e);
      var r = this.ex.x, s = this.ey.x, o = this.ez.x, n = this.ey.y, m = this.ez.y, h = this.ez.z;
      t.ex.x = e * (n * h - m * m), t.ex.y = e * (o * m - s * h), t.ex.z = e * (s * m - o * n), t.ey.x = t.ex.y, t.ey.y = e * (r * h - o * o), t.ey.z = e * (o * s - r * m), t.ez.x = t.ex.z, t.ez.y = t.ey.z, t.ez.z = e * (r * n - s * s);
    }, i.mul = function(t, e) {
      if (e && "z" in e && "y" in e && "x" in e) {
        var r = t.ex.x * e.x + t.ey.x * e.y + t.ez.x * e.z, s = t.ex.y * e.x + t.ey.y * e.y + t.ez.y * e.z, o = t.ex.z * e.x + t.ey.z * e.y + t.ez.z * e.z;
        return new $(r, s, o);
      } else if (e && "y" in e && "x" in e) {
        var r = t.ex.x * e.x + t.ey.x * e.y, s = t.ex.y * e.x + t.ey.y * e.y;
        return a.neo(r, s);
      }
    }, i.mulVec3 = function(t, e) {
      var r = t.ex.x * e.x + t.ey.x * e.y + t.ez.x * e.z, s = t.ex.y * e.x + t.ey.y * e.y + t.ez.y * e.z, o = t.ex.z * e.x + t.ey.z * e.y + t.ez.z * e.z;
      return new $(r, s, o);
    }, i.mulVec2 = function(t, e) {
      var r = t.ex.x * e.x + t.ey.x * e.y, s = t.ex.y * e.x + t.ey.y * e.y;
      return a.neo(r, s);
    }, i.add = function(t, e) {
      return new i($.add(t.ex, e.ex), $.add(t.ey, e.ey), $.add(t.ez, e.ez));
    }, i;
  })()
), Qs = Math.abs, lt;
(function(i) {
  i[i.inactiveLimit = 0] = "inactiveLimit", i[i.atLowerLimit = 1] = "atLowerLimit", i[i.atUpperLimit = 2] = "atUpperLimit", i[i.equalLimits = 3] = "equalLimits";
})(lt || (lt = {}));
var mi = {
  lowerAngle: 0,
  upperAngle: 0,
  maxMotorTorque: 0,
  motorSpeed: 0,
  enableLimit: false,
  enableMotor: false
}, he = (
  /** @class */
  (function(i) {
    xt(t, i);
    function t(e, r, s, o) {
      var n = this, m, h, u, l, p, c;
      return n instanceof t ? (e = e ?? {}, n = i.call(this, e, r, s) || this, r = n.m_bodyA, s = n.m_bodyB, n.m_mass = new le(), n.m_limitState = lt.inactiveLimit, n.m_type = t.TYPE, a.isValid(o) ? n.m_localAnchorA = r.getLocalPoint(o) : a.isValid(e.localAnchorA) ? n.m_localAnchorA = a.clone(e.localAnchorA) : n.m_localAnchorA = a.zero(), a.isValid(o) ? n.m_localAnchorB = s.getLocalPoint(o) : a.isValid(e.localAnchorB) ? n.m_localAnchorB = a.clone(e.localAnchorB) : n.m_localAnchorB = a.zero(), Number.isFinite(e.referenceAngle) ? n.m_referenceAngle = e.referenceAngle : n.m_referenceAngle = s.getAngle() - r.getAngle(), n.m_impulse = new $(), n.m_motorImpulse = 0, n.m_lowerAngle = (m = e.lowerAngle) !== null && m !== void 0 ? m : mi.lowerAngle, n.m_upperAngle = (h = e.upperAngle) !== null && h !== void 0 ? h : mi.upperAngle, n.m_maxMotorTorque = (u = e.maxMotorTorque) !== null && u !== void 0 ? u : mi.maxMotorTorque, n.m_motorSpeed = (l = e.motorSpeed) !== null && l !== void 0 ? l : mi.motorSpeed, n.m_enableLimit = (p = e.enableLimit) !== null && p !== void 0 ? p : mi.enableLimit, n.m_enableMotor = (c = e.enableMotor) !== null && c !== void 0 ? c : mi.enableMotor, n) : new t(e, r, s, o);
    }
    return t.prototype._serialize = function() {
      return {
        type: this.m_type,
        bodyA: this.m_bodyA,
        bodyB: this.m_bodyB,
        collideConnected: this.m_collideConnected,
        lowerAngle: this.m_lowerAngle,
        upperAngle: this.m_upperAngle,
        maxMotorTorque: this.m_maxMotorTorque,
        motorSpeed: this.m_motorSpeed,
        enableLimit: this.m_enableLimit,
        enableMotor: this.m_enableMotor,
        localAnchorA: this.m_localAnchorA,
        localAnchorB: this.m_localAnchorB,
        referenceAngle: this.m_referenceAngle
      };
    }, t._deserialize = function(e, r, s) {
      e = dt({}, e), e.bodyA = s(W, e.bodyA, r), e.bodyB = s(W, e.bodyB, r);
      var o = new t(e);
      return o;
    }, t.prototype._reset = function(e) {
      e.anchorA ? this.m_localAnchorA.setVec2(this.m_bodyA.getLocalPoint(e.anchorA)) : e.localAnchorA && this.m_localAnchorA.setVec2(e.localAnchorA), e.anchorB ? this.m_localAnchorB.setVec2(this.m_bodyB.getLocalPoint(e.anchorB)) : e.localAnchorB && this.m_localAnchorB.setVec2(e.localAnchorB), Number.isFinite(e.referenceAngle) && (this.m_referenceAngle = e.referenceAngle), e.enableLimit !== void 0 && (this.m_enableLimit = e.enableLimit), Number.isFinite(e.lowerAngle) && (this.m_lowerAngle = e.lowerAngle), Number.isFinite(e.upperAngle) && (this.m_upperAngle = e.upperAngle), Number.isFinite(e.maxMotorTorque) && (this.m_maxMotorTorque = e.maxMotorTorque), Number.isFinite(e.motorSpeed) && (this.m_motorSpeed = e.motorSpeed), e.enableMotor !== void 0 && (this.m_enableMotor = e.enableMotor);
    }, t.prototype.getLocalAnchorA = function() {
      return this.m_localAnchorA;
    }, t.prototype.getLocalAnchorB = function() {
      return this.m_localAnchorB;
    }, t.prototype.getReferenceAngle = function() {
      return this.m_referenceAngle;
    }, t.prototype.getJointAngle = function() {
      var e = this.m_bodyA, r = this.m_bodyB;
      return r.m_sweep.a - e.m_sweep.a - this.m_referenceAngle;
    }, t.prototype.getJointSpeed = function() {
      var e = this.m_bodyA, r = this.m_bodyB;
      return r.m_angularVelocity - e.m_angularVelocity;
    }, t.prototype.isMotorEnabled = function() {
      return this.m_enableMotor;
    }, t.prototype.enableMotor = function(e) {
      e != this.m_enableMotor && (this.m_bodyA.setAwake(true), this.m_bodyB.setAwake(true), this.m_enableMotor = e);
    }, t.prototype.getMotorTorque = function(e) {
      return e * this.m_motorImpulse;
    }, t.prototype.setMotorSpeed = function(e) {
      e != this.m_motorSpeed && (this.m_bodyA.setAwake(true), this.m_bodyB.setAwake(true), this.m_motorSpeed = e);
    }, t.prototype.getMotorSpeed = function() {
      return this.m_motorSpeed;
    }, t.prototype.setMaxMotorTorque = function(e) {
      e != this.m_maxMotorTorque && (this.m_bodyA.setAwake(true), this.m_bodyB.setAwake(true), this.m_maxMotorTorque = e);
    }, t.prototype.getMaxMotorTorque = function() {
      return this.m_maxMotorTorque;
    }, t.prototype.isLimitEnabled = function() {
      return this.m_enableLimit;
    }, t.prototype.enableLimit = function(e) {
      e != this.m_enableLimit && (this.m_bodyA.setAwake(true), this.m_bodyB.setAwake(true), this.m_enableLimit = e, this.m_impulse.z = 0);
    }, t.prototype.getLowerLimit = function() {
      return this.m_lowerAngle;
    }, t.prototype.getUpperLimit = function() {
      return this.m_upperAngle;
    }, t.prototype.setLimits = function(e, r) {
      (e != this.m_lowerAngle || r != this.m_upperAngle) && (this.m_bodyA.setAwake(true), this.m_bodyB.setAwake(true), this.m_impulse.z = 0, this.m_lowerAngle = e, this.m_upperAngle = r);
    }, t.prototype.getAnchorA = function() {
      return this.m_bodyA.getWorldPoint(this.m_localAnchorA);
    }, t.prototype.getAnchorB = function() {
      return this.m_bodyB.getWorldPoint(this.m_localAnchorB);
    }, t.prototype.getReactionForce = function(e) {
      return a.neo(this.m_impulse.x, this.m_impulse.y).mul(e);
    }, t.prototype.getReactionTorque = function(e) {
      return e * this.m_impulse.z;
    }, t.prototype.initVelocityConstraints = function(e) {
      this.m_localCenterA = this.m_bodyA.m_sweep.localCenter, this.m_localCenterB = this.m_bodyB.m_sweep.localCenter, this.m_invMassA = this.m_bodyA.m_invMass, this.m_invMassB = this.m_bodyB.m_invMass, this.m_invIA = this.m_bodyA.m_invI, this.m_invIB = this.m_bodyB.m_invI;
      var r = this.m_bodyA.c_position.a, s = this.m_bodyA.c_velocity.v, o = this.m_bodyA.c_velocity.w, n = this.m_bodyB.c_position.a, m = this.m_bodyB.c_velocity.v, h = this.m_bodyB.c_velocity.w, u = B.neo(r), l = B.neo(n);
      this.m_rA = B.mulVec2(u, a.sub(this.m_localAnchorA, this.m_localCenterA)), this.m_rB = B.mulVec2(l, a.sub(this.m_localAnchorB, this.m_localCenterB));
      var p = this.m_invMassA, c = this.m_invMassB, _ = this.m_invIA, y = this.m_invIB, v = _ + y === 0;
      if (this.m_mass.ex.x = p + c + this.m_rA.y * this.m_rA.y * _ + this.m_rB.y * this.m_rB.y * y, this.m_mass.ey.x = -this.m_rA.y * this.m_rA.x * _ - this.m_rB.y * this.m_rB.x * y, this.m_mass.ez.x = -this.m_rA.y * _ - this.m_rB.y * y, this.m_mass.ex.y = this.m_mass.ey.x, this.m_mass.ey.y = p + c + this.m_rA.x * this.m_rA.x * _ + this.m_rB.x * this.m_rB.x * y, this.m_mass.ez.y = this.m_rA.x * _ + this.m_rB.x * y, this.m_mass.ex.z = this.m_mass.ez.x, this.m_mass.ey.z = this.m_mass.ez.y, this.m_mass.ez.z = _ + y, this.m_motorMass = _ + y, this.m_motorMass > 0 && (this.m_motorMass = 1 / this.m_motorMass), (this.m_enableMotor == false || v) && (this.m_motorImpulse = 0), this.m_enableLimit && v == false) {
        var f = n - r - this.m_referenceAngle;
        Qs(this.m_upperAngle - this.m_lowerAngle) < 2 * z.angularSlop ? this.m_limitState = lt.equalLimits : f <= this.m_lowerAngle ? (this.m_limitState != lt.atLowerLimit && (this.m_impulse.z = 0), this.m_limitState = lt.atLowerLimit) : f >= this.m_upperAngle ? (this.m_limitState != lt.atUpperLimit && (this.m_impulse.z = 0), this.m_limitState = lt.atUpperLimit) : (this.m_limitState = lt.inactiveLimit, this.m_impulse.z = 0);
      } else
        this.m_limitState = lt.inactiveLimit;
      if (e.warmStarting) {
        this.m_impulse.mul(e.dtRatio), this.m_motorImpulse *= e.dtRatio;
        var d = a.neo(this.m_impulse.x, this.m_impulse.y);
        s.subMul(p, d), o -= _ * (a.crossVec2Vec2(this.m_rA, d) + this.m_motorImpulse + this.m_impulse.z), m.addMul(c, d), h += y * (a.crossVec2Vec2(this.m_rB, d) + this.m_motorImpulse + this.m_impulse.z);
      } else
        this.m_impulse.setZero(), this.m_motorImpulse = 0;
      this.m_bodyA.c_velocity.v = s, this.m_bodyA.c_velocity.w = o, this.m_bodyB.c_velocity.v = m, this.m_bodyB.c_velocity.w = h;
    }, t.prototype.solveVelocityConstraints = function(e) {
      var r = this.m_bodyA.c_velocity.v, s = this.m_bodyA.c_velocity.w, o = this.m_bodyB.c_velocity.v, n = this.m_bodyB.c_velocity.w, m = this.m_invMassA, h = this.m_invMassB, u = this.m_invIA, l = this.m_invIB, p = u + l === 0;
      if (this.m_enableMotor && this.m_limitState != lt.equalLimits && p == false) {
        var c = n - s - this.m_motorSpeed, _ = -this.m_motorMass * c, y = this.m_motorImpulse, v = e.dt * this.m_maxMotorTorque;
        this.m_motorImpulse = pt(this.m_motorImpulse + _, -v, v), _ = this.m_motorImpulse - y, s -= u * _, n += l * _;
      }
      if (this.m_enableLimit && this.m_limitState != lt.inactiveLimit && p == false) {
        var f = a.zero();
        f.addCombine(1, o, 1, a.crossNumVec2(n, this.m_rB)), f.subCombine(1, r, 1, a.crossNumVec2(s, this.m_rA));
        var d = n - s, c = new $(f.x, f.y, d), _ = $.neg(this.m_mass.solve33(c));
        if (this.m_limitState == lt.equalLimits)
          this.m_impulse.add(_);
        else if (this.m_limitState == lt.atLowerLimit) {
          var x = this.m_impulse.z + _.z;
          if (x < 0) {
            var b = a.combine(-1, f, this.m_impulse.z, a.neo(this.m_mass.ez.x, this.m_mass.ez.y)), w = this.m_mass.solve22(b);
            _.x = w.x, _.y = w.y, _.z = -this.m_impulse.z, this.m_impulse.x += w.x, this.m_impulse.y += w.y, this.m_impulse.z = 0;
          } else
            this.m_impulse.add(_);
        } else if (this.m_limitState == lt.atUpperLimit) {
          var x = this.m_impulse.z + _.z;
          if (x > 0) {
            var b = a.combine(-1, f, this.m_impulse.z, a.neo(this.m_mass.ez.x, this.m_mass.ez.y)), w = this.m_mass.solve22(b);
            _.x = w.x, _.y = w.y, _.z = -this.m_impulse.z, this.m_impulse.x += w.x, this.m_impulse.y += w.y, this.m_impulse.z = 0;
          } else
            this.m_impulse.add(_);
        }
        var V = a.neo(_.x, _.y);
        r.subMul(m, V), s -= u * (a.crossVec2Vec2(this.m_rA, V) + _.z), o.addMul(h, V), n += l * (a.crossVec2Vec2(this.m_rB, V) + _.z);
      } else {
        var c = a.zero();
        c.addCombine(1, o, 1, a.crossNumVec2(n, this.m_rB)), c.subCombine(1, r, 1, a.crossNumVec2(s, this.m_rA));
        var _ = this.m_mass.solve22(a.neg(c));
        this.m_impulse.x += _.x, this.m_impulse.y += _.y, r.subMul(m, _), s -= u * a.crossVec2Vec2(this.m_rA, _), o.addMul(h, _), n += l * a.crossVec2Vec2(this.m_rB, _);
      }
      this.m_bodyA.c_velocity.v = r, this.m_bodyA.c_velocity.w = s, this.m_bodyB.c_velocity.v = o, this.m_bodyB.c_velocity.w = n;
    }, t.prototype.solvePositionConstraints = function(e) {
      var r = this.m_bodyA.c_position.c, s = this.m_bodyA.c_position.a, o = this.m_bodyB.c_position.c, n = this.m_bodyB.c_position.a, m = B.neo(s), h = B.neo(n), u = 0, l = 0, p = this.m_invIA + this.m_invIB == 0;
      if (this.m_enableLimit && this.m_limitState != lt.inactiveLimit && p == false) {
        var c = n - s - this.m_referenceAngle, _ = 0;
        if (this.m_limitState == lt.equalLimits) {
          var y = pt(c - this.m_lowerAngle, -z.maxAngularCorrection, z.maxAngularCorrection);
          _ = -this.m_motorMass * y, u = Qs(y);
        } else if (this.m_limitState == lt.atLowerLimit) {
          var y = c - this.m_lowerAngle;
          u = -y, y = pt(y + z.angularSlop, -z.maxAngularCorrection, 0), _ = -this.m_motorMass * y;
        } else if (this.m_limitState == lt.atUpperLimit) {
          var y = c - this.m_upperAngle;
          u = y, y = pt(y - z.angularSlop, 0, z.maxAngularCorrection), _ = -this.m_motorMass * y;
        }
        s -= this.m_invIA * _, n += this.m_invIB * _;
      }
      {
        m.setAngle(s), h.setAngle(n);
        var v = B.mulVec2(m, a.sub(this.m_localAnchorA, this.m_localCenterA)), f = B.mulVec2(h, a.sub(this.m_localAnchorB, this.m_localCenterB)), y = a.zero();
        y.addCombine(1, o, 1, f), y.subCombine(1, r, 1, v), l = y.length();
        var d = this.m_invMassA, x = this.m_invMassB, b = this.m_invIA, w = this.m_invIB, V = new Tt();
        V.ex.x = d + x + b * v.y * v.y + w * f.y * f.y, V.ex.y = -b * v.x * v.y - w * f.x * f.y, V.ey.x = V.ex.y, V.ey.y = d + x + b * v.x * v.x + w * f.x * f.x;
        var I = a.neg(V.solve(y));
        r.subMul(d, I), s -= b * a.crossVec2Vec2(v, I), o.addMul(x, I), n += w * a.crossVec2Vec2(f, I);
      }
      return this.m_bodyA.c_position.c.setVec2(r), this.m_bodyA.c_position.a = s, this.m_bodyB.c_position.c.setVec2(o), this.m_bodyB.c_position.a = n, l <= z.linearSlop && u <= z.angularSlop;
    }, t.TYPE = "revolute-joint", t;
  })(vt)
), Vi = Math.abs, to = Math.max, fn = Math.min, Mt;
(function(i) {
  i[i.inactiveLimit = 0] = "inactiveLimit", i[i.atLowerLimit = 1] = "atLowerLimit", i[i.atUpperLimit = 2] = "atUpperLimit", i[i.equalLimits = 3] = "equalLimits";
})(Mt || (Mt = {}));
var dn = {
  enableLimit: false,
  lowerTranslation: 0,
  upperTranslation: 0,
  enableMotor: false,
  maxMotorForce: 0,
  motorSpeed: 0
}, wr = (
  /** @class */
  (function(i) {
    xt(t, i);
    function t(e, r, s, o, n) {
      var m = this;
      return m instanceof t ? (e = qt(e, dn), m = i.call(this, e, r, s) || this, r = m.m_bodyA, s = m.m_bodyB, m.m_type = t.TYPE, m.m_localAnchorA = a.clone(o ? r.getLocalPoint(o) : e.localAnchorA || a.zero()), m.m_localAnchorB = a.clone(o ? s.getLocalPoint(o) : e.localAnchorB || a.zero()), m.m_localXAxisA = a.clone(n ? r.getLocalVector(n) : e.localAxisA || a.neo(1, 0)), m.m_localXAxisA.normalize(), m.m_localYAxisA = a.crossNumVec2(1, m.m_localXAxisA), m.m_referenceAngle = Number.isFinite(e.referenceAngle) ? e.referenceAngle : s.getAngle() - r.getAngle(), m.m_impulse = new $(), m.m_motorMass = 0, m.m_motorImpulse = 0, m.m_lowerTranslation = e.lowerTranslation, m.m_upperTranslation = e.upperTranslation, m.m_maxMotorForce = e.maxMotorForce, m.m_motorSpeed = e.motorSpeed, m.m_enableLimit = e.enableLimit, m.m_enableMotor = e.enableMotor, m.m_limitState = Mt.inactiveLimit, m.m_axis = a.zero(), m.m_perp = a.zero(), m.m_K = new le(), m) : new t(e, r, s, o, n);
    }
    return t.prototype._serialize = function() {
      return {
        type: this.m_type,
        bodyA: this.m_bodyA,
        bodyB: this.m_bodyB,
        collideConnected: this.m_collideConnected,
        lowerTranslation: this.m_lowerTranslation,
        upperTranslation: this.m_upperTranslation,
        maxMotorForce: this.m_maxMotorForce,
        motorSpeed: this.m_motorSpeed,
        enableLimit: this.m_enableLimit,
        enableMotor: this.m_enableMotor,
        localAnchorA: this.m_localAnchorA,
        localAnchorB: this.m_localAnchorB,
        localAxisA: this.m_localXAxisA,
        referenceAngle: this.m_referenceAngle
      };
    }, t._deserialize = function(e, r, s) {
      e = dt({}, e), e.bodyA = s(W, e.bodyA, r), e.bodyB = s(W, e.bodyB, r), e.localAxisA = a.clone(e.localAxisA);
      var o = new t(e);
      return o;
    }, t.prototype._reset = function(e) {
      e.anchorA ? this.m_localAnchorA.setVec2(this.m_bodyA.getLocalPoint(e.anchorA)) : e.localAnchorA && this.m_localAnchorA.setVec2(e.localAnchorA), e.anchorB ? this.m_localAnchorB.setVec2(this.m_bodyB.getLocalPoint(e.anchorB)) : e.localAnchorB && this.m_localAnchorB.setVec2(e.localAnchorB), e.localAxisA && (this.m_localXAxisA.setVec2(e.localAxisA), this.m_localYAxisA.setVec2(a.crossNumVec2(1, e.localAxisA))), Number.isFinite(e.referenceAngle) && (this.m_referenceAngle = e.referenceAngle), typeof e.enableLimit < "u" && (this.m_enableLimit = !!e.enableLimit), Number.isFinite(e.lowerTranslation) && (this.m_lowerTranslation = e.lowerTranslation), Number.isFinite(e.upperTranslation) && (this.m_upperTranslation = e.upperTranslation), typeof e.enableMotor < "u" && (this.m_enableMotor = !!e.enableMotor), Number.isFinite(e.maxMotorForce) && (this.m_maxMotorForce = e.maxMotorForce), Number.isFinite(e.motorSpeed) && (this.m_motorSpeed = e.motorSpeed);
    }, t.prototype.getLocalAnchorA = function() {
      return this.m_localAnchorA;
    }, t.prototype.getLocalAnchorB = function() {
      return this.m_localAnchorB;
    }, t.prototype.getLocalAxisA = function() {
      return this.m_localXAxisA;
    }, t.prototype.getReferenceAngle = function() {
      return this.m_referenceAngle;
    }, t.prototype.getJointTranslation = function() {
      var e = this.m_bodyA.getWorldPoint(this.m_localAnchorA), r = this.m_bodyB.getWorldPoint(this.m_localAnchorB), s = a.sub(r, e), o = this.m_bodyA.getWorldVector(this.m_localXAxisA), n = a.dot(s, o);
      return n;
    }, t.prototype.getJointSpeed = function() {
      var e = this.m_bodyA, r = this.m_bodyB, s = B.mulVec2(e.m_xf.q, a.sub(this.m_localAnchorA, e.m_sweep.localCenter)), o = B.mulVec2(r.m_xf.q, a.sub(this.m_localAnchorB, r.m_sweep.localCenter)), n = a.add(e.m_sweep.c, s), m = a.add(r.m_sweep.c, o), h = a.sub(m, n), u = B.mulVec2(e.m_xf.q, this.m_localXAxisA), l = e.m_linearVelocity, p = r.m_linearVelocity, c = e.m_angularVelocity, _ = r.m_angularVelocity, y = a.dot(h, a.crossNumVec2(c, u)) + a.dot(u, a.sub(a.addCrossNumVec2(p, _, o), a.addCrossNumVec2(l, c, s)));
      return y;
    }, t.prototype.isLimitEnabled = function() {
      return this.m_enableLimit;
    }, t.prototype.enableLimit = function(e) {
      e != this.m_enableLimit && (this.m_bodyA.setAwake(true), this.m_bodyB.setAwake(true), this.m_enableLimit = e, this.m_impulse.z = 0);
    }, t.prototype.getLowerLimit = function() {
      return this.m_lowerTranslation;
    }, t.prototype.getUpperLimit = function() {
      return this.m_upperTranslation;
    }, t.prototype.setLimits = function(e, r) {
      (e != this.m_lowerTranslation || r != this.m_upperTranslation) && (this.m_bodyA.setAwake(true), this.m_bodyB.setAwake(true), this.m_lowerTranslation = e, this.m_upperTranslation = r, this.m_impulse.z = 0);
    }, t.prototype.isMotorEnabled = function() {
      return this.m_enableMotor;
    }, t.prototype.enableMotor = function(e) {
      e != this.m_enableMotor && (this.m_bodyA.setAwake(true), this.m_bodyB.setAwake(true), this.m_enableMotor = e);
    }, t.prototype.setMotorSpeed = function(e) {
      e != this.m_motorSpeed && (this.m_bodyA.setAwake(true), this.m_bodyB.setAwake(true), this.m_motorSpeed = e);
    }, t.prototype.setMaxMotorForce = function(e) {
      e != this.m_maxMotorForce && (this.m_bodyA.setAwake(true), this.m_bodyB.setAwake(true), this.m_maxMotorForce = e);
    }, t.prototype.getMaxMotorForce = function() {
      return this.m_maxMotorForce;
    }, t.prototype.getMotorSpeed = function() {
      return this.m_motorSpeed;
    }, t.prototype.getMotorForce = function(e) {
      return e * this.m_motorImpulse;
    }, t.prototype.getAnchorA = function() {
      return this.m_bodyA.getWorldPoint(this.m_localAnchorA);
    }, t.prototype.getAnchorB = function() {
      return this.m_bodyB.getWorldPoint(this.m_localAnchorB);
    }, t.prototype.getReactionForce = function(e) {
      return a.combine(this.m_impulse.x, this.m_perp, this.m_motorImpulse + this.m_impulse.z, this.m_axis).mul(e);
    }, t.prototype.getReactionTorque = function(e) {
      return e * this.m_impulse.y;
    }, t.prototype.initVelocityConstraints = function(e) {
      this.m_localCenterA = this.m_bodyA.m_sweep.localCenter, this.m_localCenterB = this.m_bodyB.m_sweep.localCenter, this.m_invMassA = this.m_bodyA.m_invMass, this.m_invMassB = this.m_bodyB.m_invMass, this.m_invIA = this.m_bodyA.m_invI, this.m_invIB = this.m_bodyB.m_invI;
      var r = this.m_bodyA.c_position.c, s = this.m_bodyA.c_position.a, o = this.m_bodyA.c_velocity.v, n = this.m_bodyA.c_velocity.w, m = this.m_bodyB.c_position.c, h = this.m_bodyB.c_position.a, u = this.m_bodyB.c_velocity.v, l = this.m_bodyB.c_velocity.w, p = B.neo(s), c = B.neo(h), _ = B.mulVec2(p, a.sub(this.m_localAnchorA, this.m_localCenterA)), y = B.mulVec2(c, a.sub(this.m_localAnchorB, this.m_localCenterB)), v = a.zero();
      v.addCombine(1, m, 1, y), v.subCombine(1, r, 1, _);
      var f = this.m_invMassA, d = this.m_invMassB, x = this.m_invIA, b = this.m_invIB;
      this.m_axis = B.mulVec2(p, this.m_localXAxisA), this.m_a1 = a.crossVec2Vec2(a.add(v, _), this.m_axis), this.m_a2 = a.crossVec2Vec2(y, this.m_axis), this.m_motorMass = f + d + x * this.m_a1 * this.m_a1 + b * this.m_a2 * this.m_a2, this.m_motorMass > 0 && (this.m_motorMass = 1 / this.m_motorMass);
      {
        this.m_perp = B.mulVec2(p, this.m_localYAxisA), this.m_s1 = a.crossVec2Vec2(a.add(v, _), this.m_perp), this.m_s2 = a.crossVec2Vec2(y, this.m_perp), a.crossVec2Vec2(_, this.m_perp);
        var w = f + d + x * this.m_s1 * this.m_s1 + b * this.m_s2 * this.m_s2, V = x * this.m_s1 + b * this.m_s2, I = x * this.m_s1 * this.m_a1 + b * this.m_s2 * this.m_a2, C = x + b;
        C == 0 && (C = 1);
        var P = x * this.m_a1 + b * this.m_a2, F = f + d + x * this.m_a1 * this.m_a1 + b * this.m_a2 * this.m_a2;
        this.m_K.ex.set(w, V, I), this.m_K.ey.set(V, C, P), this.m_K.ez.set(I, P, F);
      }
      if (this.m_enableLimit) {
        var T = a.dot(this.m_axis, v);
        Vi(this.m_upperTranslation - this.m_lowerTranslation) < 2 * z.linearSlop ? this.m_limitState = Mt.equalLimits : T <= this.m_lowerTranslation ? this.m_limitState != Mt.atLowerLimit && (this.m_limitState = Mt.atLowerLimit, this.m_impulse.z = 0) : T >= this.m_upperTranslation ? this.m_limitState != Mt.atUpperLimit && (this.m_limitState = Mt.atUpperLimit, this.m_impulse.z = 0) : (this.m_limitState = Mt.inactiveLimit, this.m_impulse.z = 0);
      } else
        this.m_limitState = Mt.inactiveLimit, this.m_impulse.z = 0;
      if (this.m_enableMotor == false && (this.m_motorImpulse = 0), e.warmStarting) {
        this.m_impulse.mul(e.dtRatio), this.m_motorImpulse *= e.dtRatio;
        var O = a.combine(this.m_impulse.x, this.m_perp, this.m_motorImpulse + this.m_impulse.z, this.m_axis), Y = this.m_impulse.x * this.m_s1 + this.m_impulse.y + (this.m_motorImpulse + this.m_impulse.z) * this.m_a1, j2 = this.m_impulse.x * this.m_s2 + this.m_impulse.y + (this.m_motorImpulse + this.m_impulse.z) * this.m_a2;
        o.subMul(f, O), n -= x * Y, u.addMul(d, O), l += b * j2;
      } else
        this.m_impulse.setZero(), this.m_motorImpulse = 0;
      this.m_bodyA.c_velocity.v.setVec2(o), this.m_bodyA.c_velocity.w = n, this.m_bodyB.c_velocity.v.setVec2(u), this.m_bodyB.c_velocity.w = l;
    }, t.prototype.solveVelocityConstraints = function(e) {
      var r = this.m_bodyA.c_velocity.v, s = this.m_bodyA.c_velocity.w, o = this.m_bodyB.c_velocity.v, n = this.m_bodyB.c_velocity.w, m = this.m_invMassA, h = this.m_invMassB, u = this.m_invIA, l = this.m_invIB;
      if (this.m_enableMotor && this.m_limitState != Mt.equalLimits) {
        var p = a.dot(this.m_axis, a.sub(o, r)) + this.m_a2 * n - this.m_a1 * s, c = this.m_motorMass * (this.m_motorSpeed - p), _ = this.m_motorImpulse, y = e.dt * this.m_maxMotorForce;
        this.m_motorImpulse = pt(this.m_motorImpulse + c, -y, y), c = this.m_motorImpulse - _;
        var v = a.mulNumVec2(c, this.m_axis), f = c * this.m_a1, d = c * this.m_a2;
        r.subMul(m, v), s -= u * f, o.addMul(h, v), n += l * d;
      }
      var x = a.zero();
      if (x.x += a.dot(this.m_perp, o) + this.m_s2 * n, x.x -= a.dot(this.m_perp, r) + this.m_s1 * s, x.y = n - s, this.m_enableLimit && this.m_limitState != Mt.inactiveLimit) {
        var b = 0;
        b += a.dot(this.m_axis, o) + this.m_a2 * n, b -= a.dot(this.m_axis, r) + this.m_a1 * s;
        var p = new $(x.x, x.y, b), w = $.clone(this.m_impulse), V = this.m_K.solve33($.neg(p));
        this.m_impulse.add(V), this.m_limitState == Mt.atLowerLimit ? this.m_impulse.z = to(this.m_impulse.z, 0) : this.m_limitState == Mt.atUpperLimit && (this.m_impulse.z = fn(this.m_impulse.z, 0));
        var I = a.combine(-1, x, -(this.m_impulse.z - w.z), a.neo(this.m_K.ez.x, this.m_K.ez.y)), C = a.add(this.m_K.solve22(I), a.neo(w.x, w.y));
        this.m_impulse.x = C.x, this.m_impulse.y = C.y, V = $.sub(this.m_impulse, w);
        var v = a.combine(V.x, this.m_perp, V.z, this.m_axis), f = V.x * this.m_s1 + V.y + V.z * this.m_a1, d = V.x * this.m_s2 + V.y + V.z * this.m_a2;
        r.subMul(m, v), s -= u * f, o.addMul(h, v), n += l * d;
      } else {
        var V = this.m_K.solve22(a.neg(x));
        this.m_impulse.x += V.x, this.m_impulse.y += V.y;
        var v = a.mulNumVec2(V.x, this.m_perp), f = V.x * this.m_s1 + V.y, d = V.x * this.m_s2 + V.y;
        r.subMul(m, v), s -= u * f, o.addMul(h, v), n += l * d;
      }
      this.m_bodyA.c_velocity.v = r, this.m_bodyA.c_velocity.w = s, this.m_bodyB.c_velocity.v = o, this.m_bodyB.c_velocity.w = n;
    }, t.prototype.solvePositionConstraints = function(e) {
      var r = this.m_bodyA.c_position.c, s = this.m_bodyA.c_position.a, o = this.m_bodyB.c_position.c, n = this.m_bodyB.c_position.a, m = B.neo(s), h = B.neo(n), u = this.m_invMassA, l = this.m_invMassB, p = this.m_invIA, c = this.m_invIB, _ = B.mulVec2(m, a.sub(this.m_localAnchorA, this.m_localCenterA)), y = B.mulVec2(h, a.sub(this.m_localAnchorB, this.m_localCenterB)), v = a.sub(a.add(o, y), a.add(r, _)), f = B.mulVec2(m, this.m_localXAxisA), d = a.crossVec2Vec2(a.add(v, _), f), x = a.crossVec2Vec2(y, f), b = B.mulVec2(m, this.m_localYAxisA), w = a.crossVec2Vec2(a.add(v, _), b), V = a.crossVec2Vec2(y, b), I = new $(), C = a.zero();
      C.x = a.dot(b, v), C.y = n - s - this.m_referenceAngle;
      var P = Vi(C.x), F = Vi(C.y), T = z.linearSlop, O = z.maxLinearCorrection, Y = false, j2 = 0;
      if (this.m_enableLimit) {
        var H = a.dot(f, v);
        Vi(this.m_upperTranslation - this.m_lowerTranslation) < 2 * T ? (j2 = pt(H, -O, O), P = to(P, Vi(H)), Y = true) : H <= this.m_lowerTranslation ? (j2 = pt(H - this.m_lowerTranslation + T, -O, 0), P = Math.max(P, this.m_lowerTranslation - H), Y = true) : H >= this.m_upperTranslation && (j2 = pt(H - this.m_upperTranslation - T, 0, O), P = Math.max(P, H - this.m_upperTranslation), Y = true);
      }
      if (Y) {
        var Pt = u + l + p * w * w + c * V * V, _t = p * w + c * V, Ht = p * w * d + c * V * x, bt = p + c;
        bt == 0 && (bt = 1);
        var tt = p * d + c * x, fi = u + l + p * d * d + c * x * x, Nt = new le();
        Nt.ex.set(Pt, _t, Ht), Nt.ey.set(_t, bt, tt), Nt.ez.set(Ht, tt, fi);
        var Ve = new $();
        Ve.x = C.x, Ve.y = C.y, Ve.z = j2, I = Nt.solve33($.neg(Ve));
      } else {
        var Pt = u + l + p * w * w + c * V * V, _t = p * w + c * V, bt = p + c;
        bt == 0 && (bt = 1);
        var Nt = new Tt();
        Nt.ex.setNum(Pt, _t), Nt.ey.setNum(_t, bt);
        var Fe = Nt.solve(a.neg(C));
        I.x = Fe.x, I.y = Fe.y, I.z = 0;
      }
      var di = a.combine(I.x, b, I.z, f), Qe = I.x * w + I.y + I.z * d, Jr = I.x * V + I.y + I.z * x;
      return r.subMul(u, di), s -= p * Qe, o.addMul(l, di), n += c * Jr, this.m_bodyA.c_position.c = r, this.m_bodyA.c_position.a = s, this.m_bodyB.c_position.c = o, this.m_bodyB.c_position.a = n, P <= z.linearSlop && F <= z.angularSlop;
    }, t.TYPE = "prismatic-joint", t;
  })(vt)
), xn = {
  ratio: 1
}, Vr = (
  /** @class */
  (function(i) {
    xt(t, i);
    function t(e, r, s, o, n, m) {
      var h = this;
      if (!(h instanceof t))
        return new t(e, r, s, o, n, m);
      e = qt(e, xn), h = i.call(this, e, r, s) || this, r = h.m_bodyA, s = h.m_bodyB, h.m_type = t.TYPE, h.m_joint1 = o || e.joint1, h.m_joint2 = n || e.joint2, h.m_ratio = Number.isFinite(m) ? m : e.ratio, h.m_type1 = h.m_joint1.getType(), h.m_type2 = h.m_joint2.getType();
      var u, l;
      h.m_bodyC = h.m_joint1.getBodyA(), h.m_bodyA = h.m_joint1.getBodyB();
      var p = h.m_bodyA.m_xf, c = h.m_bodyA.m_sweep.a, _ = h.m_bodyC.m_xf, y = h.m_bodyC.m_sweep.a;
      if (h.m_type1 === he.TYPE) {
        var v = h.m_joint1;
        h.m_localAnchorC = v.m_localAnchorA, h.m_localAnchorA = v.m_localAnchorB, h.m_referenceAngleA = v.m_referenceAngle, h.m_localAxisC = a.zero(), u = c - y - h.m_referenceAngleA;
      } else {
        var f = h.m_joint1;
        h.m_localAnchorC = f.m_localAnchorA, h.m_localAnchorA = f.m_localAnchorB, h.m_referenceAngleA = f.m_referenceAngle, h.m_localAxisC = f.m_localXAxisA;
        var d = h.m_localAnchorC, x = B.mulTVec2(_.q, a.add(B.mulVec2(p.q, h.m_localAnchorA), a.sub(p.p, _.p)));
        u = a.dot(x, h.m_localAxisC) - a.dot(d, h.m_localAxisC);
      }
      h.m_bodyD = h.m_joint2.getBodyA(), h.m_bodyB = h.m_joint2.getBodyB();
      var b = h.m_bodyB.m_xf, w = h.m_bodyB.m_sweep.a, V = h.m_bodyD.m_xf, I = h.m_bodyD.m_sweep.a;
      if (h.m_type2 === he.TYPE) {
        var v = h.m_joint2;
        h.m_localAnchorD = v.m_localAnchorA, h.m_localAnchorB = v.m_localAnchorB, h.m_referenceAngleB = v.m_referenceAngle, h.m_localAxisD = a.zero(), l = w - I - h.m_referenceAngleB;
      } else {
        var f = h.m_joint2;
        h.m_localAnchorD = f.m_localAnchorA, h.m_localAnchorB = f.m_localAnchorB, h.m_referenceAngleB = f.m_referenceAngle, h.m_localAxisD = f.m_localXAxisA;
        var C = h.m_localAnchorD, P = B.mulTVec2(V.q, a.add(B.mulVec2(b.q, h.m_localAnchorB), a.sub(b.p, V.p)));
        l = a.dot(P, h.m_localAxisD) - a.dot(C, h.m_localAxisD);
      }
      return h.m_constant = u + h.m_ratio * l, h.m_impulse = 0, h;
    }
    return t.prototype._serialize = function() {
      return {
        type: this.m_type,
        bodyA: this.m_bodyA,
        bodyB: this.m_bodyB,
        collideConnected: this.m_collideConnected,
        joint1: this.m_joint1,
        joint2: this.m_joint2,
        ratio: this.m_ratio
        // _constant: this.m_constant,
      };
    }, t._deserialize = function(e, r, s) {
      e = dt({}, e), e.bodyA = s(W, e.bodyA, r), e.bodyB = s(W, e.bodyB, r), e.joint1 = s(vt, e.joint1, r), e.joint2 = s(vt, e.joint2, r);
      var o = new t(e);
      return o;
    }, t.prototype._reset = function(e) {
      Number.isFinite(e.ratio) && (this.m_ratio = e.ratio);
    }, t.prototype.getJoint1 = function() {
      return this.m_joint1;
    }, t.prototype.getJoint2 = function() {
      return this.m_joint2;
    }, t.prototype.setRatio = function(e) {
      this.m_ratio = e;
    }, t.prototype.getRatio = function() {
      return this.m_ratio;
    }, t.prototype.getAnchorA = function() {
      return this.m_bodyA.getWorldPoint(this.m_localAnchorA);
    }, t.prototype.getAnchorB = function() {
      return this.m_bodyB.getWorldPoint(this.m_localAnchorB);
    }, t.prototype.getReactionForce = function(e) {
      return a.mulNumVec2(this.m_impulse, this.m_JvAC).mul(e);
    }, t.prototype.getReactionTorque = function(e) {
      var r = this.m_impulse * this.m_JwA;
      return e * r;
    }, t.prototype.initVelocityConstraints = function(e) {
      this.m_lcA = this.m_bodyA.m_sweep.localCenter, this.m_lcB = this.m_bodyB.m_sweep.localCenter, this.m_lcC = this.m_bodyC.m_sweep.localCenter, this.m_lcD = this.m_bodyD.m_sweep.localCenter, this.m_mA = this.m_bodyA.m_invMass, this.m_mB = this.m_bodyB.m_invMass, this.m_mC = this.m_bodyC.m_invMass, this.m_mD = this.m_bodyD.m_invMass, this.m_iA = this.m_bodyA.m_invI, this.m_iB = this.m_bodyB.m_invI, this.m_iC = this.m_bodyC.m_invI, this.m_iD = this.m_bodyD.m_invI;
      var r = this.m_bodyA.c_position.a, s = this.m_bodyA.c_velocity.v, o = this.m_bodyA.c_velocity.w, n = this.m_bodyB.c_position.a, m = this.m_bodyB.c_velocity.v, h = this.m_bodyB.c_velocity.w, u = this.m_bodyC.c_position.a, l = this.m_bodyC.c_velocity.v, p = this.m_bodyC.c_velocity.w, c = this.m_bodyD.c_position.a, _ = this.m_bodyD.c_velocity.v, y = this.m_bodyD.c_velocity.w, v = B.neo(r), f = B.neo(n), d = B.neo(u), x = B.neo(c);
      if (this.m_mass = 0, this.m_type1 == he.TYPE)
        this.m_JvAC = a.zero(), this.m_JwA = 1, this.m_JwC = 1, this.m_mass += this.m_iA + this.m_iC;
      else {
        var b = B.mulVec2(d, this.m_localAxisC), w = B.mulSub(d, this.m_localAnchorC, this.m_lcC), V = B.mulSub(v, this.m_localAnchorA, this.m_lcA);
        this.m_JvAC = b, this.m_JwC = a.crossVec2Vec2(w, b), this.m_JwA = a.crossVec2Vec2(V, b), this.m_mass += this.m_mC + this.m_mA + this.m_iC * this.m_JwC * this.m_JwC + this.m_iA * this.m_JwA * this.m_JwA;
      }
      if (this.m_type2 == he.TYPE)
        this.m_JvBD = a.zero(), this.m_JwB = this.m_ratio, this.m_JwD = this.m_ratio, this.m_mass += this.m_ratio * this.m_ratio * (this.m_iB + this.m_iD);
      else {
        var b = B.mulVec2(x, this.m_localAxisD), I = B.mulSub(x, this.m_localAnchorD, this.m_lcD), C = B.mulSub(f, this.m_localAnchorB, this.m_lcB);
        this.m_JvBD = a.mulNumVec2(this.m_ratio, b), this.m_JwD = this.m_ratio * a.crossVec2Vec2(I, b), this.m_JwB = this.m_ratio * a.crossVec2Vec2(C, b), this.m_mass += this.m_ratio * this.m_ratio * (this.m_mD + this.m_mB) + this.m_iD * this.m_JwD * this.m_JwD + this.m_iB * this.m_JwB * this.m_JwB;
      }
      this.m_mass = this.m_mass > 0 ? 1 / this.m_mass : 0, e.warmStarting ? (s.addMul(this.m_mA * this.m_impulse, this.m_JvAC), o += this.m_iA * this.m_impulse * this.m_JwA, m.addMul(this.m_mB * this.m_impulse, this.m_JvBD), h += this.m_iB * this.m_impulse * this.m_JwB, l.subMul(this.m_mC * this.m_impulse, this.m_JvAC), p -= this.m_iC * this.m_impulse * this.m_JwC, _.subMul(this.m_mD * this.m_impulse, this.m_JvBD), y -= this.m_iD * this.m_impulse * this.m_JwD) : this.m_impulse = 0, this.m_bodyA.c_velocity.v.setVec2(s), this.m_bodyA.c_velocity.w = o, this.m_bodyB.c_velocity.v.setVec2(m), this.m_bodyB.c_velocity.w = h, this.m_bodyC.c_velocity.v.setVec2(l), this.m_bodyC.c_velocity.w = p, this.m_bodyD.c_velocity.v.setVec2(_), this.m_bodyD.c_velocity.w = y;
    }, t.prototype.solveVelocityConstraints = function(e) {
      var r = this.m_bodyA.c_velocity.v, s = this.m_bodyA.c_velocity.w, o = this.m_bodyB.c_velocity.v, n = this.m_bodyB.c_velocity.w, m = this.m_bodyC.c_velocity.v, h = this.m_bodyC.c_velocity.w, u = this.m_bodyD.c_velocity.v, l = this.m_bodyD.c_velocity.w, p = a.dot(this.m_JvAC, r) - a.dot(this.m_JvAC, m) + a.dot(this.m_JvBD, o) - a.dot(this.m_JvBD, u);
      p += this.m_JwA * s - this.m_JwC * h + (this.m_JwB * n - this.m_JwD * l);
      var c = -this.m_mass * p;
      this.m_impulse += c, r.addMul(this.m_mA * c, this.m_JvAC), s += this.m_iA * c * this.m_JwA, o.addMul(this.m_mB * c, this.m_JvBD), n += this.m_iB * c * this.m_JwB, m.subMul(this.m_mC * c, this.m_JvAC), h -= this.m_iC * c * this.m_JwC, u.subMul(this.m_mD * c, this.m_JvBD), l -= this.m_iD * c * this.m_JwD, this.m_bodyA.c_velocity.v.setVec2(r), this.m_bodyA.c_velocity.w = s, this.m_bodyB.c_velocity.v.setVec2(o), this.m_bodyB.c_velocity.w = n, this.m_bodyC.c_velocity.v.setVec2(m), this.m_bodyC.c_velocity.w = h, this.m_bodyD.c_velocity.v.setVec2(u), this.m_bodyD.c_velocity.w = l;
    }, t.prototype.solvePositionConstraints = function(e) {
      var r = this.m_bodyA.c_position.c, s = this.m_bodyA.c_position.a, o = this.m_bodyB.c_position.c, n = this.m_bodyB.c_position.a, m = this.m_bodyC.c_position.c, h = this.m_bodyC.c_position.a, u = this.m_bodyD.c_position.c, l = this.m_bodyD.c_position.a, p = B.neo(s), c = B.neo(n), _ = B.neo(h), y = B.neo(l), v = 0, f, d, x, b, w, V, I, C, P = 0;
      if (this.m_type1 == he.TYPE)
        x = a.zero(), w = 1, I = 1, P += this.m_iA + this.m_iC, f = s - h - this.m_referenceAngleA;
      else {
        var F = B.mulVec2(_, this.m_localAxisC), T = B.mulSub(_, this.m_localAnchorC, this.m_lcC), O = B.mulSub(p, this.m_localAnchorA, this.m_lcA);
        x = F, I = a.crossVec2Vec2(T, F), w = a.crossVec2Vec2(O, F), P += this.m_mC + this.m_mA + this.m_iC * I * I + this.m_iA * w * w;
        var Y = a.sub(this.m_localAnchorC, this.m_lcC), j2 = B.mulTVec2(_, a.add(O, a.sub(r, m)));
        f = a.dot(a.sub(j2, Y), this.m_localAxisC);
      }
      if (this.m_type2 == he.TYPE)
        b = a.zero(), V = this.m_ratio, C = this.m_ratio, P += this.m_ratio * this.m_ratio * (this.m_iB + this.m_iD), d = n - l - this.m_referenceAngleB;
      else {
        var F = B.mulVec2(y, this.m_localAxisD), H = B.mulSub(y, this.m_localAnchorD, this.m_lcD), Pt = B.mulSub(c, this.m_localAnchorB, this.m_lcB);
        b = a.mulNumVec2(this.m_ratio, F), C = this.m_ratio * a.crossVec2Vec2(H, F), V = this.m_ratio * a.crossVec2Vec2(Pt, F), P += this.m_ratio * this.m_ratio * (this.m_mD + this.m_mB) + this.m_iD * C * C + this.m_iB * V * V;
        var _t = a.sub(this.m_localAnchorD, this.m_lcD), Ht = B.mulTVec2(y, a.add(Pt, a.sub(o, u)));
        d = a.dot(Ht, this.m_localAxisD) - a.dot(_t, this.m_localAxisD);
      }
      var bt = f + this.m_ratio * d - this.m_constant, tt = 0;
      return P > 0 && (tt = -bt / P), r.addMul(this.m_mA * tt, x), s += this.m_iA * tt * w, o.addMul(this.m_mB * tt, b), n += this.m_iB * tt * V, m.subMul(this.m_mC * tt, x), h -= this.m_iC * tt * I, u.subMul(this.m_mD * tt, b), l -= this.m_iD * tt * C, this.m_bodyA.c_position.c.setVec2(r), this.m_bodyA.c_position.a = s, this.m_bodyB.c_position.c.setVec2(o), this.m_bodyB.c_position.a = n, this.m_bodyC.c_position.c.setVec2(m), this.m_bodyC.c_position.a = h, this.m_bodyD.c_position.c.setVec2(u), this.m_bodyD.c_position.a = l, v < z.linearSlop;
    }, t.TYPE = "gear-joint", t;
  })(vt)
), An = {
  maxForce: 1,
  maxTorque: 1,
  correctionFactor: 0.3
}, Cr = (
  /** @class */
  (function(i) {
    xt(t, i);
    function t(e, r, s) {
      var o = this;
      return o instanceof t ? (e = qt(e, An), o = i.call(this, e, r, s) || this, r = o.m_bodyA, s = o.m_bodyB, o.m_type = t.TYPE, o.m_linearOffset = a.isValid(e.linearOffset) ? a.clone(e.linearOffset) : r.getLocalPoint(s.getPosition()), o.m_angularOffset = Number.isFinite(e.angularOffset) ? e.angularOffset : s.getAngle() - r.getAngle(), o.m_linearImpulse = a.zero(), o.m_angularImpulse = 0, o.m_maxForce = e.maxForce, o.m_maxTorque = e.maxTorque, o.m_correctionFactor = e.correctionFactor, o) : new t(e, r, s);
    }
    return t.prototype._serialize = function() {
      return {
        type: this.m_type,
        bodyA: this.m_bodyA,
        bodyB: this.m_bodyB,
        collideConnected: this.m_collideConnected,
        maxForce: this.m_maxForce,
        maxTorque: this.m_maxTorque,
        correctionFactor: this.m_correctionFactor,
        linearOffset: this.m_linearOffset,
        angularOffset: this.m_angularOffset
      };
    }, t._deserialize = function(e, r, s) {
      e = dt({}, e), e.bodyA = s(W, e.bodyA, r), e.bodyB = s(W, e.bodyB, r);
      var o = new t(e);
      return o;
    }, t.prototype._reset = function(e) {
      Number.isFinite(e.angularOffset) && (this.m_angularOffset = e.angularOffset), Number.isFinite(e.maxForce) && (this.m_maxForce = e.maxForce), Number.isFinite(e.maxTorque) && (this.m_maxTorque = e.maxTorque), Number.isFinite(e.correctionFactor) && (this.m_correctionFactor = e.correctionFactor), a.isValid(e.linearOffset) && this.m_linearOffset.set(e.linearOffset);
    }, t.prototype.setMaxForce = function(e) {
      this.m_maxForce = e;
    }, t.prototype.getMaxForce = function() {
      return this.m_maxForce;
    }, t.prototype.setMaxTorque = function(e) {
      this.m_maxTorque = e;
    }, t.prototype.getMaxTorque = function() {
      return this.m_maxTorque;
    }, t.prototype.setCorrectionFactor = function(e) {
      this.m_correctionFactor = e;
    }, t.prototype.getCorrectionFactor = function() {
      return this.m_correctionFactor;
    }, t.prototype.setLinearOffset = function(e) {
      (e.x != this.m_linearOffset.x || e.y != this.m_linearOffset.y) && (this.m_bodyA.setAwake(true), this.m_bodyB.setAwake(true), this.m_linearOffset.set(e));
    }, t.prototype.getLinearOffset = function() {
      return this.m_linearOffset;
    }, t.prototype.setAngularOffset = function(e) {
      e != this.m_angularOffset && (this.m_bodyA.setAwake(true), this.m_bodyB.setAwake(true), this.m_angularOffset = e);
    }, t.prototype.getAngularOffset = function() {
      return this.m_angularOffset;
    }, t.prototype.getAnchorA = function() {
      return this.m_bodyA.getPosition();
    }, t.prototype.getAnchorB = function() {
      return this.m_bodyB.getPosition();
    }, t.prototype.getReactionForce = function(e) {
      return a.mulNumVec2(e, this.m_linearImpulse);
    }, t.prototype.getReactionTorque = function(e) {
      return e * this.m_angularImpulse;
    }, t.prototype.initVelocityConstraints = function(e) {
      this.m_localCenterA = this.m_bodyA.m_sweep.localCenter, this.m_localCenterB = this.m_bodyB.m_sweep.localCenter, this.m_invMassA = this.m_bodyA.m_invMass, this.m_invMassB = this.m_bodyB.m_invMass, this.m_invIA = this.m_bodyA.m_invI, this.m_invIB = this.m_bodyB.m_invI;
      var r = this.m_bodyA.c_position.c, s = this.m_bodyA.c_position.a, o = this.m_bodyA.c_velocity.v, n = this.m_bodyA.c_velocity.w, m = this.m_bodyB.c_position.c, h = this.m_bodyB.c_position.a, u = this.m_bodyB.c_velocity.v, l = this.m_bodyB.c_velocity.w, p = B.neo(s), c = B.neo(h);
      this.m_rA = B.mulVec2(p, a.sub(this.m_linearOffset, this.m_localCenterA)), this.m_rB = B.mulVec2(c, a.neg(this.m_localCenterB));
      var _ = this.m_invMassA, y = this.m_invMassB, v = this.m_invIA, f = this.m_invIB, d = new Tt();
      if (d.ex.x = _ + y + v * this.m_rA.y * this.m_rA.y + f * this.m_rB.y * this.m_rB.y, d.ex.y = -v * this.m_rA.x * this.m_rA.y - f * this.m_rB.x * this.m_rB.y, d.ey.x = d.ex.y, d.ey.y = _ + y + v * this.m_rA.x * this.m_rA.x + f * this.m_rB.x * this.m_rB.x, this.m_linearMass = d.getInverse(), this.m_angularMass = v + f, this.m_angularMass > 0 && (this.m_angularMass = 1 / this.m_angularMass), this.m_linearError = a.zero(), this.m_linearError.addCombine(1, m, 1, this.m_rB), this.m_linearError.subCombine(1, r, 1, this.m_rA), this.m_angularError = h - s - this.m_angularOffset, e.warmStarting) {
        this.m_linearImpulse.mul(e.dtRatio), this.m_angularImpulse *= e.dtRatio;
        var x = a.neo(this.m_linearImpulse.x, this.m_linearImpulse.y);
        o.subMul(_, x), n -= v * (a.crossVec2Vec2(this.m_rA, x) + this.m_angularImpulse), u.addMul(y, x), l += f * (a.crossVec2Vec2(this.m_rB, x) + this.m_angularImpulse);
      } else
        this.m_linearImpulse.setZero(), this.m_angularImpulse = 0;
      this.m_bodyA.c_velocity.v = o, this.m_bodyA.c_velocity.w = n, this.m_bodyB.c_velocity.v = u, this.m_bodyB.c_velocity.w = l;
    }, t.prototype.solveVelocityConstraints = function(e) {
      var r = this.m_bodyA.c_velocity.v, s = this.m_bodyA.c_velocity.w, o = this.m_bodyB.c_velocity.v, n = this.m_bodyB.c_velocity.w, m = this.m_invMassA, h = this.m_invMassB, u = this.m_invIA, l = this.m_invIB, p = e.dt, c = e.inv_dt;
      {
        var _ = n - s + c * this.m_correctionFactor * this.m_angularError, y = -this.m_angularMass * _, v = this.m_angularImpulse, f = p * this.m_maxTorque;
        this.m_angularImpulse = pt(this.m_angularImpulse + y, -f, f), y = this.m_angularImpulse - v, s -= u * y, n += l * y;
      }
      {
        var _ = a.zero();
        _.addCombine(1, o, 1, a.crossNumVec2(n, this.m_rB)), _.subCombine(1, r, 1, a.crossNumVec2(s, this.m_rA)), _.addMul(c * this.m_correctionFactor, this.m_linearError);
        var y = a.neg(Tt.mulVec2(this.m_linearMass, _)), v = a.clone(this.m_linearImpulse);
        this.m_linearImpulse.add(y);
        var f = p * this.m_maxForce;
        this.m_linearImpulse.clamp(f), y = a.sub(this.m_linearImpulse, v), r.subMul(m, y), s -= u * a.crossVec2Vec2(this.m_rA, y), o.addMul(h, y), n += l * a.crossVec2Vec2(this.m_rB, y);
      }
      this.m_bodyA.c_velocity.v = r, this.m_bodyA.c_velocity.w = s, this.m_bodyB.c_velocity.v = o, this.m_bodyB.c_velocity.w = n;
    }, t.prototype.solvePositionConstraints = function(e) {
      return true;
    }, t.TYPE = "motor-joint", t;
  })(vt)
), gn = Math.PI, Bn = {
  maxForce: 0,
  frequencyHz: 5,
  dampingRatio: 0.7
}, Mr = (
  /** @class */
  (function(i) {
    xt(t, i);
    function t(e, r, s, o) {
      var n = this;
      return n instanceof t ? (e = qt(e, Bn), n = i.call(this, e, r, s) || this, r = n.m_bodyA, s = n.m_bodyB, n.m_type = t.TYPE, a.isValid(o) ? n.m_targetA = a.clone(o) : a.isValid(e.target) ? n.m_targetA = a.clone(e.target) : n.m_targetA = a.zero(), n.m_localAnchorB = ft.mulTVec2(s.getTransform(), n.m_targetA), n.m_maxForce = e.maxForce, n.m_impulse = a.zero(), n.m_frequencyHz = e.frequencyHz, n.m_dampingRatio = e.dampingRatio, n.m_beta = 0, n.m_gamma = 0, n.m_rB = a.zero(), n.m_localCenterB = a.zero(), n.m_invMassB = 0, n.m_invIB = 0, n.m_mass = new Tt(), n.m_C = a.zero(), n) : new t(e, r, s, o);
    }
    return t.prototype._serialize = function() {
      return {
        type: this.m_type,
        bodyA: this.m_bodyA,
        bodyB: this.m_bodyB,
        collideConnected: this.m_collideConnected,
        target: this.m_targetA,
        maxForce: this.m_maxForce,
        frequencyHz: this.m_frequencyHz,
        dampingRatio: this.m_dampingRatio,
        _localAnchorB: this.m_localAnchorB
      };
    }, t._deserialize = function(e, r, s) {
      e = dt({}, e), e.bodyA = s(W, e.bodyA, r), e.bodyB = s(W, e.bodyB, r), e.target = a.clone(e.target);
      var o = new t(e);
      return e._localAnchorB && (o.m_localAnchorB = e._localAnchorB), o;
    }, t.prototype._reset = function(e) {
      Number.isFinite(e.maxForce) && (this.m_maxForce = e.maxForce), Number.isFinite(e.frequencyHz) && (this.m_frequencyHz = e.frequencyHz), Number.isFinite(e.dampingRatio) && (this.m_dampingRatio = e.dampingRatio);
    }, t.prototype.setTarget = function(e) {
      a.areEqual(e, this.m_targetA) || (this.m_bodyB.setAwake(true), this.m_targetA.set(e));
    }, t.prototype.getTarget = function() {
      return this.m_targetA;
    }, t.prototype.setMaxForce = function(e) {
      this.m_maxForce = e;
    }, t.prototype.getMaxForce = function() {
      return this.m_maxForce;
    }, t.prototype.setFrequency = function(e) {
      this.m_frequencyHz = e;
    }, t.prototype.getFrequency = function() {
      return this.m_frequencyHz;
    }, t.prototype.setDampingRatio = function(e) {
      this.m_dampingRatio = e;
    }, t.prototype.getDampingRatio = function() {
      return this.m_dampingRatio;
    }, t.prototype.getAnchorA = function() {
      return a.clone(this.m_targetA);
    }, t.prototype.getAnchorB = function() {
      return this.m_bodyB.getWorldPoint(this.m_localAnchorB);
    }, t.prototype.getReactionForce = function(e) {
      return a.mulNumVec2(e, this.m_impulse);
    }, t.prototype.getReactionTorque = function(e) {
      return e * 0;
    }, t.prototype.shiftOrigin = function(e) {
      this.m_targetA.sub(e);
    }, t.prototype.initVelocityConstraints = function(e) {
      this.m_localCenterB = this.m_bodyB.m_sweep.localCenter, this.m_invMassB = this.m_bodyB.m_invMass, this.m_invIB = this.m_bodyB.m_invI;
      var r = this.m_bodyB.c_position, s = this.m_bodyB.c_velocity, o = r.c, n = r.a, m = s.v, h = s.w, u = B.neo(n), l = this.m_bodyB.getMass(), p = 2 * gn * this.m_frequencyHz, c = 2 * l * this.m_dampingRatio * p, _ = l * (p * p), y = e.dt;
      this.m_gamma = y * (c + y * _), this.m_gamma != 0 && (this.m_gamma = 1 / this.m_gamma), this.m_beta = y * _ * this.m_gamma, this.m_rB = B.mulVec2(u, a.sub(this.m_localAnchorB, this.m_localCenterB));
      var v = new Tt();
      v.ex.x = this.m_invMassB + this.m_invIB * this.m_rB.y * this.m_rB.y + this.m_gamma, v.ex.y = -this.m_invIB * this.m_rB.x * this.m_rB.y, v.ey.x = v.ex.y, v.ey.y = this.m_invMassB + this.m_invIB * this.m_rB.x * this.m_rB.x + this.m_gamma, this.m_mass = v.getInverse(), this.m_C.setVec2(o), this.m_C.addCombine(1, this.m_rB, -1, this.m_targetA), this.m_C.mul(this.m_beta), h *= 0.98, e.warmStarting ? (this.m_impulse.mul(e.dtRatio), m.addMul(this.m_invMassB, this.m_impulse), h += this.m_invIB * a.crossVec2Vec2(this.m_rB, this.m_impulse)) : this.m_impulse.setZero(), s.v.setVec2(m), s.w = h;
    }, t.prototype.solveVelocityConstraints = function(e) {
      var r = this.m_bodyB.c_velocity, s = a.clone(r.v), o = r.w, n = a.crossNumVec2(o, this.m_rB);
      n.add(s), n.addCombine(1, this.m_C, this.m_gamma, this.m_impulse), n.neg();
      var m = Tt.mulVec2(this.m_mass, n), h = a.clone(this.m_impulse);
      this.m_impulse.add(m);
      var u = e.dt * this.m_maxForce;
      this.m_impulse.clamp(u), m = a.sub(this.m_impulse, h), s.addMul(this.m_invMassB, m), o += this.m_invIB * a.crossVec2Vec2(this.m_rB, m), r.v.setVec2(s), r.w = o;
    }, t.prototype.solvePositionConstraints = function(e) {
      return true;
    }, t.TYPE = "mouse-joint", t;
  })(vt)
), bn = Math.abs, wn = {
  collideConnected: true
}, Ir = (
  /** @class */
  (function(i) {
    xt(t, i);
    function t(e, r, s, o, n, m, h, u) {
      var l = this;
      return l instanceof t ? (e = qt(e, wn), l = i.call(this, e, r, s) || this, r = l.m_bodyA, s = l.m_bodyB, l.m_type = t.TYPE, l.m_groundAnchorA = a.clone(o || e.groundAnchorA || a.neo(-1, 1)), l.m_groundAnchorB = a.clone(n || e.groundAnchorB || a.neo(1, 1)), l.m_localAnchorA = a.clone(m ? r.getLocalPoint(m) : e.localAnchorA || a.neo(-1, 0)), l.m_localAnchorB = a.clone(h ? s.getLocalPoint(h) : e.localAnchorB || a.neo(1, 0)), l.m_lengthA = Number.isFinite(e.lengthA) ? e.lengthA : a.distance(m, o), l.m_lengthB = Number.isFinite(e.lengthB) ? e.lengthB : a.distance(h, n), l.m_ratio = Number.isFinite(u) ? u : e.ratio, l.m_constant = l.m_lengthA + l.m_ratio * l.m_lengthB, l.m_impulse = 0, l) : new t(e, r, s, o, n, m, h, u);
    }
    return t.prototype._serialize = function() {
      return {
        type: this.m_type,
        bodyA: this.m_bodyA,
        bodyB: this.m_bodyB,
        collideConnected: this.m_collideConnected,
        groundAnchorA: this.m_groundAnchorA,
        groundAnchorB: this.m_groundAnchorB,
        localAnchorA: this.m_localAnchorA,
        localAnchorB: this.m_localAnchorB,
        lengthA: this.m_lengthA,
        lengthB: this.m_lengthB,
        ratio: this.m_ratio
      };
    }, t._deserialize = function(e, r, s) {
      e = dt({}, e), e.bodyA = s(W, e.bodyA, r), e.bodyB = s(W, e.bodyB, r);
      var o = new t(e);
      return o;
    }, t.prototype._reset = function(e) {
      a.isValid(e.groundAnchorA) && this.m_groundAnchorA.set(e.groundAnchorA), a.isValid(e.groundAnchorB) && this.m_groundAnchorB.set(e.groundAnchorB), a.isValid(e.localAnchorA) ? this.m_localAnchorA.set(e.localAnchorA) : a.isValid(e.anchorA) && this.m_localAnchorA.set(this.m_bodyA.getLocalPoint(e.anchorA)), a.isValid(e.localAnchorB) ? this.m_localAnchorB.set(e.localAnchorB) : a.isValid(e.anchorB) && this.m_localAnchorB.set(this.m_bodyB.getLocalPoint(e.anchorB)), Number.isFinite(e.lengthA) && (this.m_lengthA = e.lengthA), Number.isFinite(e.lengthB) && (this.m_lengthB = e.lengthB), Number.isFinite(e.ratio) && (this.m_ratio = e.ratio);
    }, t.prototype.getGroundAnchorA = function() {
      return this.m_groundAnchorA;
    }, t.prototype.getGroundAnchorB = function() {
      return this.m_groundAnchorB;
    }, t.prototype.getLengthA = function() {
      return this.m_lengthA;
    }, t.prototype.getLengthB = function() {
      return this.m_lengthB;
    }, t.prototype.getRatio = function() {
      return this.m_ratio;
    }, t.prototype.getCurrentLengthA = function() {
      var e = this.m_bodyA.getWorldPoint(this.m_localAnchorA), r = this.m_groundAnchorA;
      return a.distance(e, r);
    }, t.prototype.getCurrentLengthB = function() {
      var e = this.m_bodyB.getWorldPoint(this.m_localAnchorB), r = this.m_groundAnchorB;
      return a.distance(e, r);
    }, t.prototype.shiftOrigin = function(e) {
      this.m_groundAnchorA.sub(e), this.m_groundAnchorB.sub(e);
    }, t.prototype.getAnchorA = function() {
      return this.m_bodyA.getWorldPoint(this.m_localAnchorA);
    }, t.prototype.getAnchorB = function() {
      return this.m_bodyB.getWorldPoint(this.m_localAnchorB);
    }, t.prototype.getReactionForce = function(e) {
      return a.mulNumVec2(this.m_impulse, this.m_uB).mul(e);
    }, t.prototype.getReactionTorque = function(e) {
      return 0;
    }, t.prototype.initVelocityConstraints = function(e) {
      this.m_localCenterA = this.m_bodyA.m_sweep.localCenter, this.m_localCenterB = this.m_bodyB.m_sweep.localCenter, this.m_invMassA = this.m_bodyA.m_invMass, this.m_invMassB = this.m_bodyB.m_invMass, this.m_invIA = this.m_bodyA.m_invI, this.m_invIB = this.m_bodyB.m_invI;
      var r = this.m_bodyA.c_position.c, s = this.m_bodyA.c_position.a, o = this.m_bodyA.c_velocity.v, n = this.m_bodyA.c_velocity.w, m = this.m_bodyB.c_position.c, h = this.m_bodyB.c_position.a, u = this.m_bodyB.c_velocity.v, l = this.m_bodyB.c_velocity.w, p = B.neo(s), c = B.neo(h);
      this.m_rA = B.mulVec2(p, a.sub(this.m_localAnchorA, this.m_localCenterA)), this.m_rB = B.mulVec2(c, a.sub(this.m_localAnchorB, this.m_localCenterB)), this.m_uA = a.sub(a.add(r, this.m_rA), this.m_groundAnchorA), this.m_uB = a.sub(a.add(m, this.m_rB), this.m_groundAnchorB);
      var _ = this.m_uA.length(), y = this.m_uB.length();
      _ > 10 * z.linearSlop ? this.m_uA.mul(1 / _) : this.m_uA.setZero(), y > 10 * z.linearSlop ? this.m_uB.mul(1 / y) : this.m_uB.setZero();
      var v = a.crossVec2Vec2(this.m_rA, this.m_uA), f = a.crossVec2Vec2(this.m_rB, this.m_uB), d = this.m_invMassA + this.m_invIA * v * v, x = this.m_invMassB + this.m_invIB * f * f;
      if (this.m_mass = d + this.m_ratio * this.m_ratio * x, this.m_mass > 0 && (this.m_mass = 1 / this.m_mass), e.warmStarting) {
        this.m_impulse *= e.dtRatio;
        var b = a.mulNumVec2(-this.m_impulse, this.m_uA), w = a.mulNumVec2(-this.m_ratio * this.m_impulse, this.m_uB);
        o.addMul(this.m_invMassA, b), n += this.m_invIA * a.crossVec2Vec2(this.m_rA, b), u.addMul(this.m_invMassB, w), l += this.m_invIB * a.crossVec2Vec2(this.m_rB, w);
      } else
        this.m_impulse = 0;
      this.m_bodyA.c_velocity.v = o, this.m_bodyA.c_velocity.w = n, this.m_bodyB.c_velocity.v = u, this.m_bodyB.c_velocity.w = l;
    }, t.prototype.solveVelocityConstraints = function(e) {
      var r = this.m_bodyA.c_velocity.v, s = this.m_bodyA.c_velocity.w, o = this.m_bodyB.c_velocity.v, n = this.m_bodyB.c_velocity.w, m = a.add(r, a.crossNumVec2(s, this.m_rA)), h = a.add(o, a.crossNumVec2(n, this.m_rB)), u = -a.dot(this.m_uA, m) - this.m_ratio * a.dot(this.m_uB, h), l = -this.m_mass * u;
      this.m_impulse += l;
      var p = a.mulNumVec2(-l, this.m_uA), c = a.mulNumVec2(-this.m_ratio * l, this.m_uB);
      r.addMul(this.m_invMassA, p), s += this.m_invIA * a.crossVec2Vec2(this.m_rA, p), o.addMul(this.m_invMassB, c), n += this.m_invIB * a.crossVec2Vec2(this.m_rB, c), this.m_bodyA.c_velocity.v = r, this.m_bodyA.c_velocity.w = s, this.m_bodyB.c_velocity.v = o, this.m_bodyB.c_velocity.w = n;
    }, t.prototype.solvePositionConstraints = function(e) {
      var r = this.m_bodyA.c_position.c, s = this.m_bodyA.c_position.a, o = this.m_bodyB.c_position.c, n = this.m_bodyB.c_position.a, m = B.neo(s), h = B.neo(n), u = B.mulVec2(m, a.sub(this.m_localAnchorA, this.m_localCenterA)), l = B.mulVec2(h, a.sub(this.m_localAnchorB, this.m_localCenterB)), p = a.sub(a.add(r, this.m_rA), this.m_groundAnchorA), c = a.sub(a.add(o, this.m_rB), this.m_groundAnchorB), _ = p.length(), y = c.length();
      _ > 10 * z.linearSlop ? p.mul(1 / _) : p.setZero(), y > 10 * z.linearSlop ? c.mul(1 / y) : c.setZero();
      var v = a.crossVec2Vec2(u, p), f = a.crossVec2Vec2(l, c), d = this.m_invMassA + this.m_invIA * v * v, x = this.m_invMassB + this.m_invIB * f * f, b = d + this.m_ratio * this.m_ratio * x;
      b > 0 && (b = 1 / b);
      var w = this.m_constant - _ - this.m_ratio * y, V = bn(w), I = -b * w, C = a.mulNumVec2(-I, p), P = a.mulNumVec2(-this.m_ratio * I, c);
      return r.addMul(this.m_invMassA, C), s += this.m_invIA * a.crossVec2Vec2(u, C), o.addMul(this.m_invMassB, P), n += this.m_invIB * a.crossVec2Vec2(l, P), this.m_bodyA.c_position.c = r, this.m_bodyA.c_position.a = s, this.m_bodyB.c_position.c = o, this.m_bodyB.c_position.a = n, V < z.linearSlop;
    }, t.TYPE = "pulley-joint", t;
  })(vt)
), Vn = Math.min, Si;
(function(i) {
  i[i.inactiveLimit = 0] = "inactiveLimit", i[i.atLowerLimit = 1] = "atLowerLimit", i[i.atUpperLimit = 2] = "atUpperLimit", i[i.equalLimits = 3] = "equalLimits";
})(Si || (Si = {}));
var Cn = {
  maxLength: 0
}, Pr = (
  /** @class */
  (function(i) {
    xt(t, i);
    function t(e, r, s, o) {
      var n = this;
      return n instanceof t ? (e = qt(e, Cn), n = i.call(this, e, r, s) || this, r = n.m_bodyA, s = n.m_bodyB, n.m_type = t.TYPE, n.m_localAnchorA = a.clone(o ? r.getLocalPoint(o) : e.localAnchorA || a.neo(-1, 0)), n.m_localAnchorB = a.clone(o ? s.getLocalPoint(o) : e.localAnchorB || a.neo(1, 0)), n.m_maxLength = e.maxLength, n.m_mass = 0, n.m_impulse = 0, n.m_length = 0, n.m_state = Si.inactiveLimit, n) : new t(e, r, s, o);
    }
    return t.prototype._serialize = function() {
      return {
        type: this.m_type,
        bodyA: this.m_bodyA,
        bodyB: this.m_bodyB,
        collideConnected: this.m_collideConnected,
        localAnchorA: this.m_localAnchorA,
        localAnchorB: this.m_localAnchorB,
        maxLength: this.m_maxLength
      };
    }, t._deserialize = function(e, r, s) {
      e = dt({}, e), e.bodyA = s(W, e.bodyA, r), e.bodyB = s(W, e.bodyB, r);
      var o = new t(e);
      return o;
    }, t.prototype._reset = function(e) {
      Number.isFinite(e.maxLength) && (this.m_maxLength = e.maxLength);
    }, t.prototype.getLocalAnchorA = function() {
      return this.m_localAnchorA;
    }, t.prototype.getLocalAnchorB = function() {
      return this.m_localAnchorB;
    }, t.prototype.setMaxLength = function(e) {
      this.m_maxLength = e;
    }, t.prototype.getMaxLength = function() {
      return this.m_maxLength;
    }, t.prototype.getLimitState = function() {
      return this.m_state;
    }, t.prototype.getAnchorA = function() {
      return this.m_bodyA.getWorldPoint(this.m_localAnchorA);
    }, t.prototype.getAnchorB = function() {
      return this.m_bodyB.getWorldPoint(this.m_localAnchorB);
    }, t.prototype.getReactionForce = function(e) {
      return a.mulNumVec2(this.m_impulse, this.m_u).mul(e);
    }, t.prototype.getReactionTorque = function(e) {
      return 0;
    }, t.prototype.initVelocityConstraints = function(e) {
      this.m_localCenterA = this.m_bodyA.m_sweep.localCenter, this.m_localCenterB = this.m_bodyB.m_sweep.localCenter, this.m_invMassA = this.m_bodyA.m_invMass, this.m_invMassB = this.m_bodyB.m_invMass, this.m_invIA = this.m_bodyA.m_invI, this.m_invIB = this.m_bodyB.m_invI;
      var r = this.m_bodyA.c_position.c, s = this.m_bodyA.c_position.a, o = this.m_bodyA.c_velocity.v, n = this.m_bodyA.c_velocity.w, m = this.m_bodyB.c_position.c, h = this.m_bodyB.c_position.a, u = this.m_bodyB.c_velocity.v, l = this.m_bodyB.c_velocity.w, p = B.neo(s), c = B.neo(h);
      this.m_rA = B.mulSub(p, this.m_localAnchorA, this.m_localCenterA), this.m_rB = B.mulSub(c, this.m_localAnchorB, this.m_localCenterB), this.m_u = a.zero(), this.m_u.addCombine(1, m, 1, this.m_rB), this.m_u.subCombine(1, r, 1, this.m_rA), this.m_length = this.m_u.length();
      var _ = this.m_length - this.m_maxLength;
      if (_ > 0 ? this.m_state = Si.atUpperLimit : this.m_state = Si.inactiveLimit, this.m_length > z.linearSlop)
        this.m_u.mul(1 / this.m_length);
      else {
        this.m_u.setZero(), this.m_mass = 0, this.m_impulse = 0;
        return;
      }
      var y = a.crossVec2Vec2(this.m_rA, this.m_u), v = a.crossVec2Vec2(this.m_rB, this.m_u), f = this.m_invMassA + this.m_invIA * y * y + this.m_invMassB + this.m_invIB * v * v;
      if (this.m_mass = f != 0 ? 1 / f : 0, e.warmStarting) {
        this.m_impulse *= e.dtRatio;
        var d = a.mulNumVec2(this.m_impulse, this.m_u);
        o.subMul(this.m_invMassA, d), n -= this.m_invIA * a.crossVec2Vec2(this.m_rA, d), u.addMul(this.m_invMassB, d), l += this.m_invIB * a.crossVec2Vec2(this.m_rB, d);
      } else
        this.m_impulse = 0;
      this.m_bodyA.c_velocity.v.setVec2(o), this.m_bodyA.c_velocity.w = n, this.m_bodyB.c_velocity.v.setVec2(u), this.m_bodyB.c_velocity.w = l;
    }, t.prototype.solveVelocityConstraints = function(e) {
      var r = this.m_bodyA.c_velocity.v, s = this.m_bodyA.c_velocity.w, o = this.m_bodyB.c_velocity.v, n = this.m_bodyB.c_velocity.w, m = a.addCrossNumVec2(r, s, this.m_rA), h = a.addCrossNumVec2(o, n, this.m_rB), u = this.m_length - this.m_maxLength, l = a.dot(this.m_u, a.sub(h, m));
      u < 0 && (l += e.inv_dt * u);
      var p = -this.m_mass * l, c = this.m_impulse;
      this.m_impulse = Vn(0, this.m_impulse + p), p = this.m_impulse - c;
      var _ = a.mulNumVec2(p, this.m_u);
      r.subMul(this.m_invMassA, _), s -= this.m_invIA * a.crossVec2Vec2(this.m_rA, _), o.addMul(this.m_invMassB, _), n += this.m_invIB * a.crossVec2Vec2(this.m_rB, _), this.m_bodyA.c_velocity.v = r, this.m_bodyA.c_velocity.w = s, this.m_bodyB.c_velocity.v = o, this.m_bodyB.c_velocity.w = n;
    }, t.prototype.solvePositionConstraints = function(e) {
      var r = this.m_bodyA.c_position.c, s = this.m_bodyA.c_position.a, o = this.m_bodyB.c_position.c, n = this.m_bodyB.c_position.a, m = B.neo(s), h = B.neo(n), u = B.mulSub(m, this.m_localAnchorA, this.m_localCenterA), l = B.mulSub(h, this.m_localAnchorB, this.m_localCenterB), p = a.zero();
      p.addCombine(1, o, 1, l), p.subCombine(1, r, 1, u);
      var c = p.normalize(), _ = c - this.m_maxLength;
      _ = pt(_, 0, z.maxLinearCorrection);
      var y = -this.m_mass * _, v = a.mulNumVec2(y, p);
      return r.subMul(this.m_invMassA, v), s -= this.m_invIA * a.crossVec2Vec2(u, v), o.addMul(this.m_invMassB, v), n += this.m_invIB * a.crossVec2Vec2(l, v), this.m_bodyA.c_position.c.setVec2(r), this.m_bodyA.c_position.a = s, this.m_bodyB.c_position.c.setVec2(o), this.m_bodyB.c_position.a = n, c - this.m_maxLength < z.linearSlop;
    }, t.TYPE = "rope-joint", t;
  })(vt)
), Mn = Math.abs, In = Math.PI, Pn = {
  frequencyHz: 0,
  dampingRatio: 0
}, zr = (
  /** @class */
  (function(i) {
    xt(t, i);
    function t(e, r, s, o) {
      var n = this;
      return n instanceof t ? (e = qt(e, Pn), n = i.call(this, e, r, s) || this, r = n.m_bodyA, s = n.m_bodyB, n.m_type = t.TYPE, n.m_localAnchorA = a.clone(o ? r.getLocalPoint(o) : e.localAnchorA || a.zero()), n.m_localAnchorB = a.clone(o ? s.getLocalPoint(o) : e.localAnchorB || a.zero()), n.m_referenceAngle = Number.isFinite(e.referenceAngle) ? e.referenceAngle : s.getAngle() - r.getAngle(), n.m_frequencyHz = e.frequencyHz, n.m_dampingRatio = e.dampingRatio, n.m_impulse = new $(), n.m_bias = 0, n.m_gamma = 0, n.m_mass = new le(), n) : new t(e, r, s, o);
    }
    return t.prototype._serialize = function() {
      return {
        type: this.m_type,
        bodyA: this.m_bodyA,
        bodyB: this.m_bodyB,
        collideConnected: this.m_collideConnected,
        frequencyHz: this.m_frequencyHz,
        dampingRatio: this.m_dampingRatio,
        localAnchorA: this.m_localAnchorA,
        localAnchorB: this.m_localAnchorB,
        referenceAngle: this.m_referenceAngle
      };
    }, t._deserialize = function(e, r, s) {
      e = dt({}, e), e.bodyA = s(W, e.bodyA, r), e.bodyB = s(W, e.bodyB, r);
      var o = new t(e);
      return o;
    }, t.prototype._reset = function(e) {
      e.anchorA ? this.m_localAnchorA.setVec2(this.m_bodyA.getLocalPoint(e.anchorA)) : e.localAnchorA && this.m_localAnchorA.setVec2(e.localAnchorA), e.anchorB ? this.m_localAnchorB.setVec2(this.m_bodyB.getLocalPoint(e.anchorB)) : e.localAnchorB && this.m_localAnchorB.setVec2(e.localAnchorB), Number.isFinite(e.frequencyHz) && (this.m_frequencyHz = e.frequencyHz), Number.isFinite(e.dampingRatio) && (this.m_dampingRatio = e.dampingRatio);
    }, t.prototype.getLocalAnchorA = function() {
      return this.m_localAnchorA;
    }, t.prototype.getLocalAnchorB = function() {
      return this.m_localAnchorB;
    }, t.prototype.getReferenceAngle = function() {
      return this.m_referenceAngle;
    }, t.prototype.setFrequency = function(e) {
      this.m_frequencyHz = e;
    }, t.prototype.getFrequency = function() {
      return this.m_frequencyHz;
    }, t.prototype.setDampingRatio = function(e) {
      this.m_dampingRatio = e;
    }, t.prototype.getDampingRatio = function() {
      return this.m_dampingRatio;
    }, t.prototype.getAnchorA = function() {
      return this.m_bodyA.getWorldPoint(this.m_localAnchorA);
    }, t.prototype.getAnchorB = function() {
      return this.m_bodyB.getWorldPoint(this.m_localAnchorB);
    }, t.prototype.getReactionForce = function(e) {
      return a.neo(this.m_impulse.x, this.m_impulse.y).mul(e);
    }, t.prototype.getReactionTorque = function(e) {
      return e * this.m_impulse.z;
    }, t.prototype.initVelocityConstraints = function(e) {
      this.m_localCenterA = this.m_bodyA.m_sweep.localCenter, this.m_localCenterB = this.m_bodyB.m_sweep.localCenter, this.m_invMassA = this.m_bodyA.m_invMass, this.m_invMassB = this.m_bodyB.m_invMass, this.m_invIA = this.m_bodyA.m_invI, this.m_invIB = this.m_bodyB.m_invI;
      var r = this.m_bodyA.c_position.a, s = this.m_bodyA.c_velocity.v, o = this.m_bodyA.c_velocity.w, n = this.m_bodyB.c_position.a, m = this.m_bodyB.c_velocity.v, h = this.m_bodyB.c_velocity.w, u = B.neo(r), l = B.neo(n);
      this.m_rA = B.mulVec2(u, a.sub(this.m_localAnchorA, this.m_localCenterA)), this.m_rB = B.mulVec2(l, a.sub(this.m_localAnchorB, this.m_localCenterB));
      var p = this.m_invMassA, c = this.m_invMassB, _ = this.m_invIA, y = this.m_invIB, v = new le();
      if (v.ex.x = p + c + this.m_rA.y * this.m_rA.y * _ + this.m_rB.y * this.m_rB.y * y, v.ey.x = -this.m_rA.y * this.m_rA.x * _ - this.m_rB.y * this.m_rB.x * y, v.ez.x = -this.m_rA.y * _ - this.m_rB.y * y, v.ex.y = v.ey.x, v.ey.y = p + c + this.m_rA.x * this.m_rA.x * _ + this.m_rB.x * this.m_rB.x * y, v.ez.y = this.m_rA.x * _ + this.m_rB.x * y, v.ex.z = v.ez.x, v.ey.z = v.ez.y, v.ez.z = _ + y, this.m_frequencyHz > 0) {
        v.getInverse22(this.m_mass);
        var f = _ + y, d = f > 0 ? 1 / f : 0, x = n - r - this.m_referenceAngle, b = 2 * In * this.m_frequencyHz, w = 2 * d * this.m_dampingRatio * b, V = d * b * b, I = e.dt;
        this.m_gamma = I * (w + I * V), this.m_gamma = this.m_gamma != 0 ? 1 / this.m_gamma : 0, this.m_bias = x * I * V * this.m_gamma, f += this.m_gamma, this.m_mass.ez.z = f != 0 ? 1 / f : 0;
      } else v.ez.z == 0 ? (v.getInverse22(this.m_mass), this.m_gamma = 0, this.m_bias = 0) : (v.getSymInverse33(this.m_mass), this.m_gamma = 0, this.m_bias = 0);
      if (e.warmStarting) {
        this.m_impulse.mul(e.dtRatio);
        var C = a.neo(this.m_impulse.x, this.m_impulse.y);
        s.subMul(p, C), o -= _ * (a.crossVec2Vec2(this.m_rA, C) + this.m_impulse.z), m.addMul(c, C), h += y * (a.crossVec2Vec2(this.m_rB, C) + this.m_impulse.z);
      } else
        this.m_impulse.setZero();
      this.m_bodyA.c_velocity.v = s, this.m_bodyA.c_velocity.w = o, this.m_bodyB.c_velocity.v = m, this.m_bodyB.c_velocity.w = h;
    }, t.prototype.solveVelocityConstraints = function(e) {
      var r = this.m_bodyA.c_velocity.v, s = this.m_bodyA.c_velocity.w, o = this.m_bodyB.c_velocity.v, n = this.m_bodyB.c_velocity.w, m = this.m_invMassA, h = this.m_invMassB, u = this.m_invIA, l = this.m_invIB;
      if (this.m_frequencyHz > 0) {
        var p = n - s, c = -this.m_mass.ez.z * (p + this.m_bias + this.m_gamma * this.m_impulse.z);
        this.m_impulse.z += c, s -= u * c, n += l * c;
        var _ = a.zero();
        _.addCombine(1, o, 1, a.crossNumVec2(n, this.m_rB)), _.subCombine(1, r, 1, a.crossNumVec2(s, this.m_rA));
        var y = a.neg(le.mulVec2(this.m_mass, _));
        this.m_impulse.x += y.x, this.m_impulse.y += y.y;
        var v = a.clone(y);
        r.subMul(m, v), s -= u * a.crossVec2Vec2(this.m_rA, v), o.addMul(h, v), n += l * a.crossVec2Vec2(this.m_rB, v);
      } else {
        var _ = a.zero();
        _.addCombine(1, o, 1, a.crossNumVec2(n, this.m_rB)), _.subCombine(1, r, 1, a.crossNumVec2(s, this.m_rA));
        var p = n - s, f = new $(_.x, _.y, p), d = $.neg(le.mulVec3(this.m_mass, f));
        this.m_impulse.add(d);
        var v = a.neo(d.x, d.y);
        r.subMul(m, v), s -= u * (a.crossVec2Vec2(this.m_rA, v) + d.z), o.addMul(h, v), n += l * (a.crossVec2Vec2(this.m_rB, v) + d.z);
      }
      this.m_bodyA.c_velocity.v = r, this.m_bodyA.c_velocity.w = s, this.m_bodyB.c_velocity.v = o, this.m_bodyB.c_velocity.w = n;
    }, t.prototype.solvePositionConstraints = function(e) {
      var r = this.m_bodyA.c_position.c, s = this.m_bodyA.c_position.a, o = this.m_bodyB.c_position.c, n = this.m_bodyB.c_position.a, m = B.neo(s), h = B.neo(n), u = this.m_invMassA, l = this.m_invMassB, p = this.m_invIA, c = this.m_invIB, _ = B.mulVec2(m, a.sub(this.m_localAnchorA, this.m_localCenterA)), y = B.mulVec2(h, a.sub(this.m_localAnchorB, this.m_localCenterB)), v, f, d = new le();
      if (d.ex.x = u + l + _.y * _.y * p + y.y * y.y * c, d.ey.x = -_.y * _.x * p - y.y * y.x * c, d.ez.x = -_.y * p - y.y * c, d.ex.y = d.ey.x, d.ey.y = u + l + _.x * _.x * p + y.x * y.x * c, d.ez.y = _.x * p + y.x * c, d.ex.z = d.ez.x, d.ey.z = d.ez.y, d.ez.z = p + c, this.m_frequencyHz > 0) {
        var x = a.zero();
        x.addCombine(1, o, 1, y), x.subCombine(1, r, 1, _), v = x.length(), f = 0;
        var b = a.neg(d.solve22(x));
        r.subMul(u, b), s -= p * a.crossVec2Vec2(_, b), o.addMul(l, b), n += c * a.crossVec2Vec2(y, b);
      } else {
        var x = a.zero();
        x.addCombine(1, o, 1, y), x.subCombine(1, r, 1, _);
        var w = n - s - this.m_referenceAngle;
        v = x.length(), f = Mn(w);
        var V = new $(x.x, x.y, w), I = new $();
        if (d.ez.z > 0)
          I = $.neg(d.solve33(V));
        else {
          var C = a.neg(d.solve22(x));
          I.set(C.x, C.y, 0);
        }
        var b = a.neo(I.x, I.y);
        r.subMul(u, b), s -= p * (a.crossVec2Vec2(_, b) + I.z), o.addMul(l, b), n += c * (a.crossVec2Vec2(y, b) + I.z);
      }
      return this.m_bodyA.c_position.c = r, this.m_bodyA.c_position.a = s, this.m_bodyB.c_position.c = o, this.m_bodyB.c_position.a = n, v <= z.linearSlop && f <= z.angularSlop;
    }, t.TYPE = "weld-joint", t;
  })(vt)
), zn = Math.abs, Sn = Math.PI, Ln = {
  enableMotor: false,
  maxMotorTorque: 0,
  motorSpeed: 0,
  frequencyHz: 2,
  dampingRatio: 0.7
}, Sr = (
  /** @class */
  (function(i) {
    xt(t, i);
    function t(e, r, s, o, n) {
      var m = this;
      return m instanceof t ? (e = qt(e, Ln), m = i.call(this, e, r, s) || this, r = m.m_bodyA, s = m.m_bodyB, m.m_ax = a.zero(), m.m_ay = a.zero(), m.m_type = t.TYPE, m.m_localAnchorA = a.clone(o ? r.getLocalPoint(o) : e.localAnchorA || a.zero()), m.m_localAnchorB = a.clone(o ? s.getLocalPoint(o) : e.localAnchorB || a.zero()), a.isValid(n) ? m.m_localXAxisA = r.getLocalVector(n) : a.isValid(e.localAxisA) ? m.m_localXAxisA = a.clone(e.localAxisA) : a.isValid(e.localAxis) ? m.m_localXAxisA = a.clone(e.localAxis) : m.m_localXAxisA = a.neo(1, 0), m.m_localYAxisA = a.crossNumVec2(1, m.m_localXAxisA), m.m_mass = 0, m.m_impulse = 0, m.m_motorMass = 0, m.m_motorImpulse = 0, m.m_springMass = 0, m.m_springImpulse = 0, m.m_maxMotorTorque = e.maxMotorTorque, m.m_motorSpeed = e.motorSpeed, m.m_enableMotor = e.enableMotor, m.m_frequencyHz = e.frequencyHz, m.m_dampingRatio = e.dampingRatio, m.m_bias = 0, m.m_gamma = 0, m) : new t(e, r, s, o, n);
    }
    return t.prototype._serialize = function() {
      return {
        type: this.m_type,
        bodyA: this.m_bodyA,
        bodyB: this.m_bodyB,
        collideConnected: this.m_collideConnected,
        enableMotor: this.m_enableMotor,
        maxMotorTorque: this.m_maxMotorTorque,
        motorSpeed: this.m_motorSpeed,
        frequencyHz: this.m_frequencyHz,
        dampingRatio: this.m_dampingRatio,
        localAnchorA: this.m_localAnchorA,
        localAnchorB: this.m_localAnchorB,
        localAxisA: this.m_localXAxisA
      };
    }, t._deserialize = function(e, r, s) {
      e = dt({}, e), e.bodyA = s(W, e.bodyA, r), e.bodyB = s(W, e.bodyB, r);
      var o = new t(e);
      return o;
    }, t.prototype._reset = function(e) {
      e.anchorA ? this.m_localAnchorA.setVec2(this.m_bodyA.getLocalPoint(e.anchorA)) : e.localAnchorA && this.m_localAnchorA.setVec2(e.localAnchorA), e.anchorB ? this.m_localAnchorB.setVec2(this.m_bodyB.getLocalPoint(e.anchorB)) : e.localAnchorB && this.m_localAnchorB.setVec2(e.localAnchorB), e.localAxisA && (this.m_localXAxisA.setVec2(e.localAxisA), this.m_localYAxisA.setVec2(a.crossNumVec2(1, e.localAxisA))), e.enableMotor !== void 0 && (this.m_enableMotor = e.enableMotor), Number.isFinite(e.maxMotorTorque) && (this.m_maxMotorTorque = e.maxMotorTorque), Number.isFinite(e.motorSpeed) && (this.m_motorSpeed = e.motorSpeed), Number.isFinite(e.frequencyHz) && (this.m_frequencyHz = e.frequencyHz), Number.isFinite(e.dampingRatio) && (this.m_dampingRatio = e.dampingRatio);
    }, t.prototype.getLocalAnchorA = function() {
      return this.m_localAnchorA;
    }, t.prototype.getLocalAnchorB = function() {
      return this.m_localAnchorB;
    }, t.prototype.getLocalAxisA = function() {
      return this.m_localXAxisA;
    }, t.prototype.getJointTranslation = function() {
      var e = this.m_bodyA, r = this.m_bodyB, s = e.getWorldPoint(this.m_localAnchorA), o = r.getWorldPoint(this.m_localAnchorB), n = a.sub(o, s), m = e.getWorldVector(this.m_localXAxisA), h = a.dot(n, m);
      return h;
    }, t.prototype.getJointSpeed = function() {
      var e = this.m_bodyA.m_angularVelocity, r = this.m_bodyB.m_angularVelocity;
      return r - e;
    }, t.prototype.isMotorEnabled = function() {
      return this.m_enableMotor;
    }, t.prototype.enableMotor = function(e) {
      e != this.m_enableMotor && (this.m_bodyA.setAwake(true), this.m_bodyB.setAwake(true), this.m_enableMotor = e);
    }, t.prototype.setMotorSpeed = function(e) {
      e != this.m_motorSpeed && (this.m_bodyA.setAwake(true), this.m_bodyB.setAwake(true), this.m_motorSpeed = e);
    }, t.prototype.getMotorSpeed = function() {
      return this.m_motorSpeed;
    }, t.prototype.setMaxMotorTorque = function(e) {
      e != this.m_maxMotorTorque && (this.m_bodyA.setAwake(true), this.m_bodyB.setAwake(true), this.m_maxMotorTorque = e);
    }, t.prototype.getMaxMotorTorque = function() {
      return this.m_maxMotorTorque;
    }, t.prototype.getMotorTorque = function(e) {
      return e * this.m_motorImpulse;
    }, t.prototype.setSpringFrequencyHz = function(e) {
      this.m_frequencyHz = e;
    }, t.prototype.getSpringFrequencyHz = function() {
      return this.m_frequencyHz;
    }, t.prototype.setSpringDampingRatio = function(e) {
      this.m_dampingRatio = e;
    }, t.prototype.getSpringDampingRatio = function() {
      return this.m_dampingRatio;
    }, t.prototype.getAnchorA = function() {
      return this.m_bodyA.getWorldPoint(this.m_localAnchorA);
    }, t.prototype.getAnchorB = function() {
      return this.m_bodyB.getWorldPoint(this.m_localAnchorB);
    }, t.prototype.getReactionForce = function(e) {
      return a.combine(this.m_impulse, this.m_ay, this.m_springImpulse, this.m_ax).mul(e);
    }, t.prototype.getReactionTorque = function(e) {
      return e * this.m_motorImpulse;
    }, t.prototype.initVelocityConstraints = function(e) {
      this.m_localCenterA = this.m_bodyA.m_sweep.localCenter, this.m_localCenterB = this.m_bodyB.m_sweep.localCenter, this.m_invMassA = this.m_bodyA.m_invMass, this.m_invMassB = this.m_bodyB.m_invMass, this.m_invIA = this.m_bodyA.m_invI, this.m_invIB = this.m_bodyB.m_invI;
      var r = this.m_invMassA, s = this.m_invMassB, o = this.m_invIA, n = this.m_invIB, m = this.m_bodyA.c_position.c, h = this.m_bodyA.c_position.a, u = this.m_bodyA.c_velocity.v, l = this.m_bodyA.c_velocity.w, p = this.m_bodyB.c_position.c, c = this.m_bodyB.c_position.a, _ = this.m_bodyB.c_velocity.v, y = this.m_bodyB.c_velocity.w, v = B.neo(h), f = B.neo(c), d = B.mulVec2(v, a.sub(this.m_localAnchorA, this.m_localCenterA)), x = B.mulVec2(f, a.sub(this.m_localAnchorB, this.m_localCenterB)), b = a.zero();
      if (b.addCombine(1, p, 1, x), b.subCombine(1, m, 1, d), this.m_ay = B.mulVec2(v, this.m_localYAxisA), this.m_sAy = a.crossVec2Vec2(a.add(b, d), this.m_ay), this.m_sBy = a.crossVec2Vec2(x, this.m_ay), this.m_mass = r + s + o * this.m_sAy * this.m_sAy + n * this.m_sBy * this.m_sBy, this.m_mass > 0 && (this.m_mass = 1 / this.m_mass), this.m_springMass = 0, this.m_bias = 0, this.m_gamma = 0, this.m_frequencyHz > 0) {
        this.m_ax = B.mulVec2(v, this.m_localXAxisA), this.m_sAx = a.crossVec2Vec2(a.add(b, d), this.m_ax), this.m_sBx = a.crossVec2Vec2(x, this.m_ax);
        var w = r + s + o * this.m_sAx * this.m_sAx + n * this.m_sBx * this.m_sBx;
        if (w > 0) {
          this.m_springMass = 1 / w;
          var V = a.dot(b, this.m_ax), I = 2 * Sn * this.m_frequencyHz, C = 2 * this.m_springMass * this.m_dampingRatio * I, P = this.m_springMass * I * I, F = e.dt;
          this.m_gamma = F * (C + F * P), this.m_gamma > 0 && (this.m_gamma = 1 / this.m_gamma), this.m_bias = V * F * P * this.m_gamma, this.m_springMass = w + this.m_gamma, this.m_springMass > 0 && (this.m_springMass = 1 / this.m_springMass);
        }
      } else
        this.m_springImpulse = 0;
      if (this.m_enableMotor ? (this.m_motorMass = o + n, this.m_motorMass > 0 && (this.m_motorMass = 1 / this.m_motorMass)) : (this.m_motorMass = 0, this.m_motorImpulse = 0), e.warmStarting) {
        this.m_impulse *= e.dtRatio, this.m_springImpulse *= e.dtRatio, this.m_motorImpulse *= e.dtRatio;
        var T = a.combine(this.m_impulse, this.m_ay, this.m_springImpulse, this.m_ax), O = this.m_impulse * this.m_sAy + this.m_springImpulse * this.m_sAx + this.m_motorImpulse, Y = this.m_impulse * this.m_sBy + this.m_springImpulse * this.m_sBx + this.m_motorImpulse;
        u.subMul(this.m_invMassA, T), l -= this.m_invIA * O, _.addMul(this.m_invMassB, T), y += this.m_invIB * Y;
      } else
        this.m_impulse = 0, this.m_springImpulse = 0, this.m_motorImpulse = 0;
      this.m_bodyA.c_velocity.v.setVec2(u), this.m_bodyA.c_velocity.w = l, this.m_bodyB.c_velocity.v.setVec2(_), this.m_bodyB.c_velocity.w = y;
    }, t.prototype.solveVelocityConstraints = function(e) {
      var r = this.m_invMassA, s = this.m_invMassB, o = this.m_invIA, n = this.m_invIB, m = this.m_bodyA.c_velocity.v, h = this.m_bodyA.c_velocity.w, u = this.m_bodyB.c_velocity.v, l = this.m_bodyB.c_velocity.w;
      {
        var p = a.dot(this.m_ax, u) - a.dot(this.m_ax, m) + this.m_sBx * l - this.m_sAx * h, c = -this.m_springMass * (p + this.m_bias + this.m_gamma * this.m_springImpulse);
        this.m_springImpulse += c;
        var _ = a.mulNumVec2(c, this.m_ax), y = c * this.m_sAx, v = c * this.m_sBx;
        m.subMul(r, _), h -= o * y, u.addMul(s, _), l += n * v;
      }
      {
        var p = l - h - this.m_motorSpeed, c = -this.m_motorMass * p, f = this.m_motorImpulse, d = e.dt * this.m_maxMotorTorque;
        this.m_motorImpulse = pt(this.m_motorImpulse + c, -d, d), c = this.m_motorImpulse - f, h -= o * c, l += n * c;
      }
      {
        var p = a.dot(this.m_ay, u) - a.dot(this.m_ay, m) + this.m_sBy * l - this.m_sAy * h, c = -this.m_mass * p;
        this.m_impulse += c;
        var _ = a.mulNumVec2(c, this.m_ay), y = c * this.m_sAy, v = c * this.m_sBy;
        m.subMul(r, _), h -= o * y, u.addMul(s, _), l += n * v;
      }
      this.m_bodyA.c_velocity.v.setVec2(m), this.m_bodyA.c_velocity.w = h, this.m_bodyB.c_velocity.v.setVec2(u), this.m_bodyB.c_velocity.w = l;
    }, t.prototype.solvePositionConstraints = function(e) {
      var r = this.m_bodyA.c_position.c, s = this.m_bodyA.c_position.a, o = this.m_bodyB.c_position.c, n = this.m_bodyB.c_position.a, m = B.neo(s), h = B.neo(n), u = B.mulVec2(m, a.sub(this.m_localAnchorA, this.m_localCenterA)), l = B.mulVec2(h, a.sub(this.m_localAnchorB, this.m_localCenterB)), p = a.zero();
      p.addCombine(1, o, 1, l), p.subCombine(1, r, 1, u);
      var c = B.mulVec2(m, this.m_localYAxisA), _ = a.crossVec2Vec2(a.add(p, u), c), y = a.crossVec2Vec2(l, c), v = a.dot(p, c), f = this.m_invMassA + this.m_invMassB + this.m_invIA * this.m_sAy * this.m_sAy + this.m_invIB * this.m_sBy * this.m_sBy, d = f != 0 ? -v / f : 0, x = a.mulNumVec2(d, c), b = d * _, w = d * y;
      return r.subMul(this.m_invMassA, x), s -= this.m_invIA * b, o.addMul(this.m_invMassB, x), n += this.m_invIB * w, this.m_bodyA.c_position.c.setVec2(r), this.m_bodyA.c_position.a = s, this.m_bodyB.c_position.c.setVec2(o), this.m_bodyB.c_position.a = n, zn(v) <= z.linearSlop;
    }, t.TYPE = "wheel-joint", t;
  })(vt)
), nt, Fn = 0, eo = {
  World: Ge,
  Body: W,
  Joint: vt,
  Fixture: vi,
  Shape: we
}, io = {
  Vec2: a,
  Vec3: $,
  World: Ge,
  Body: W,
  Joint: vt,
  Fixture: vi,
  Shape: we
}, Tn = (nt = {}, nt[W.STATIC] = W, nt[W.DYNAMIC] = W, nt[W.KINEMATIC] = W, nt[Le.TYPE] = Le, // [BoxShape.TYPE]: BoxShape,
nt[Ut.TYPE] = Ut, nt[jt.TYPE] = jt, nt[ee.TYPE] = ee, nt[Br.TYPE] = Br, nt[br.TYPE] = br, nt[Vr.TYPE] = Vr, nt[Cr.TYPE] = Cr, nt[Mr.TYPE] = Mr, nt[wr.TYPE] = wr, nt[Ir.TYPE] = Ir, nt[he.TYPE] = he, nt[Pr.TYPE] = Pr, nt[zr.TYPE] = zr, nt[Sr.TYPE] = Sr, nt), qn = {
  rootClass: Ge,
  preSerialize: function(i) {
    return i;
  },
  postSerialize: function(i, t) {
    return i;
  },
  preDeserialize: function(i) {
    return i;
  },
  postDeserialize: function(i, t) {
    return i;
  }
}, Ri = (
  /** @class */
  /* @__PURE__ */ (function() {
    function i(t) {
      var e = this;
      this.toJson = function(r) {
        var s = e.options.preSerialize, o = e.options.postSerialize, n = [], m = [r], h = {};
        function u(y, v) {
          if (y.__sid = y.__sid || ++Fn, !h[y.__sid]) {
            m.push(y);
            var f = n.length + m.length, d = {
              refIndex: f,
              refType: v
            };
            h[y.__sid] = d;
          }
          return h[y.__sid];
        }
        function l(y) {
          y = s(y);
          var v = y._serialize();
          return v = o(v, y), v;
        }
        function p(y, v) {
          if (v === void 0 && (v = false), typeof y != "object" || y === null)
            return y;
          if (typeof y._serialize == "function") {
            if (!v) {
              for (var f in eo)
                if (y instanceof eo[f])
                  return u(y, f);
            }
            y = l(y);
          }
          if (Array.isArray(y)) {
            for (var d = [], x = 0; x < y.length; x++)
              d[x] = p(y[x]);
            y = d;
          } else {
            var d = {};
            for (var x in y)
              y.hasOwnProperty(x) && (d[x] = p(y[x]));
            y = d;
          }
          return y;
        }
        for (; m.length; ) {
          var c = m.shift(), _ = p(c, true);
          n.push(_);
        }
        return n;
      }, this.fromJson = function(r) {
        var s = e.options.preDeserialize, o = e.options.postDeserialize, n = e.options.rootClass, m = {};
        function h(p, c, _) {
          (!p || !p._deserialize) && (p = Tn[c.type]);
          var y = p && p._deserialize;
          if (y) {
            c = s(c);
            var v = p._deserialize, f = v(c, _, u);
            return f = o(f, c), f;
          }
        }
        function u(p, c, _) {
          var y = c.refIndex && c.refType;
          if (!y)
            return h(p, c, _);
          var v = c;
          io[v.refType] && (p = io[v.refType]);
          var f = v.refIndex;
          if (!m[f]) {
            var d = r[f], x = h(p, d, _);
            m[f] = x;
          }
          return m[f];
        }
        var l = h(n, r[0], null);
        return l;
      }, this.options = dt(dt({}, qn), t);
    }
    return i;
  })()
), Co = new Ri({
  rootClass: Ge
});
Ri.fromJson = Co.fromJson;
Ri.toJson = Co.toJson;
var vs = (
  /** @class */
  (function() {
    function i() {
    }
    return i.mount = function(t) {
      throw new Error("Not implemented");
    }, i.start = function(t) {
      var e = i.mount();
      return e.start(t), e;
    }, i;
  })()
);
function Mo(i, t) {
  var e, r;
  typeof i == "function" ? (e = i, r = t) : typeof t == "function" ? (e = t, r = i) : r = i ?? t;
  var s = vs.mount(r);
  if (e) {
    var o = e(s) || s.world;
    s.start(o);
  } else
    return s;
}
var Lr = (
  /** @class */
  (function(i) {
    xt(t, i);
    function t(e, r, s, o) {
      var n = this;
      return n instanceof t ? (n = i.call(this) || this, n._setAsBox(e, r, s, o), n) : new t(e, r, s, o);
    }
    return t.TYPE = "polygon", t;
  })(Ut)
);
Wt.addType(ee.TYPE, ee.TYPE, Nn);
function Nn(i, t, e, r, s, o, n) {
  ys(i, e.getShape(), t, o.getShape(), s);
}
var ro = g(0, 0), so = g(0, 0), ys = function(i, t, e, r, s) {
  i.pointCount = 0, N(ro, e, t.m_p), N(so, s, r.m_p);
  var o = Ze(so, ro), n = t.m_radius, m = r.m_radius, h = n + m;
  o > h * h || (i.type = Q.e_circles, A(i.localPoint, t.m_p), S(i.localNormal), i.pointCount = 1, A(i.points[0].localPoint, r.m_p), i.points[0].id.setFeatures(0, J.e_vertex, 0, J.e_vertex));
};
Wt.addType(jt.TYPE, ee.TYPE, kn);
Wt.addType(Le.TYPE, ee.TYPE, Dn);
function kn(i, t, e, r, s, o, n) {
  var m = e.getShape(), h = o.getShape();
  Rr(i, m, t, h, s);
}
function Dn(i, t, e, r, s, o, n) {
  var m = e.getShape(), h = new jt();
  m.getChildEdge(h, r);
  var u = h, l = o.getShape();
  Rr(i, u, t, l, s);
}
var Je = g(0, 0), is = g(0, 0), rs = g(0, 0), de = g(0, 0), $e = g(0, 0), hi = g(0, 0), Rr = function(i, t, e, r, s) {
  i.pointCount = 0, fo(de, s, e, r.m_p);
  var o = t.m_vertex1, n = t.m_vertex2;
  k(Je, n, o);
  var m = M(Je, n) - M(Je, de), h = M(Je, de) - M(Je, o), u = t.m_radius + r.m_radius;
  if (h <= 0) {
    A($e, o);
    var l = Ze(de, o);
    if (l > u * u)
      return;
    if (t.m_hasVertex0) {
      var p = t.m_vertex0, c = o;
      k(is, c, p);
      var _ = M(is, c) - M(is, de);
      if (_ > 0)
        return;
    }
    i.type = Q.e_circles, S(i.localNormal), A(i.localPoint, $e), i.pointCount = 1, A(i.points[0].localPoint, r.m_p), i.points[0].id.setFeatures(0, J.e_vertex, 0, J.e_vertex);
    return;
  }
  if (m <= 0) {
    A($e, n);
    var y = Ze(de, $e);
    if (y > u * u)
      return;
    if (t.m_hasVertex3) {
      var v = t.m_vertex3, f = n;
      k(rs, v, f);
      var d = M(rs, de) - M(rs, f);
      if (d > 0)
        return;
    }
    i.type = Q.e_circles, S(i.localNormal), A(i.localPoint, $e), i.pointCount = 1, A(i.points[0].localPoint, r.m_p), i.points[0].id.setFeatures(1, J.e_vertex, 0, J.e_vertex);
    return;
  }
  var x = He(Je);
  G($e, m / x, o, h / x, n);
  var b = Ze(de, $e);
  b > u * u || (Ft(hi, 1, Je), M(hi, de) - M(hi, o) < 0 && Li(hi), te(hi), i.type = Q.e_faceA, A(i.localNormal, hi), A(i.localPoint, o), i.pointCount = 1, A(i.points[0].localPoint, r.m_p), i.points[0].id.setFeatures(0, J.e_face, 0, J.e_vertex));
}, ar = [new Bt(), new Bt()], mr = [new Bt(), new Bt()], Ye = [new Bt(), new Bt()], hr = g(0, 0), oo = g(0, 0), ss = g(0, 0), os = Ke(0, 0, 0), We = g(0, 0), li = g(0, 0), lr = g(0, 0), no = g(0, 0), ao = g(0, 0), Pe = g(0, 0), ns = g(0, 0), mo = g(0, 0);
Wt.addType(Ut.TYPE, Ut.TYPE, Rn);
function Rn(i, t, e, r, s, o, n) {
  Er(i, e.getShape(), t, o.getShape(), s);
}
function ho(i, t, e, r, s) {
  var o = i.m_count, n = e.m_count, m = i.m_normals, h = i.m_vertices, u = e.m_vertices;
  xo(os, r, t);
  for (var l = 0, p = -1 / 0, c = 0; c < o; ++c) {
    Yt(ss, os.q, m[c]), N(oo, os, h[c]);
    for (var _ = 1 / 0, y = 0; y < n; ++y) {
      var v = M(ss, u[y]) - M(ss, oo);
      v < _ && (_ = v);
    }
    _ > p && (p = _, l = c);
  }
  s.maxSeparation = p, s.bestIndex = l;
}
function En(i, t, e, r, s, o) {
  var n = t.m_normals, m = s.m_count, h = s.m_vertices, u = s.m_normals;
  Wo(mo, o.q, e.q, n[r]);
  for (var l = 0, p = 1 / 0, c = 0; c < m; ++c) {
    var _ = M(mo, u[c]);
    _ < p && (p = _, l = c);
  }
  var y = l, v = y + 1 < m ? y + 1 : 0;
  N(i[0].v, o, h[y]), i[0].id.setFeatures(r, J.e_face, y, J.e_vertex), N(i[1].v, o, h[v]), i[1].id.setFeatures(r, J.e_face, v, J.e_vertex);
}
var ci = {
  maxSeparation: 0,
  bestIndex: 0
}, Er = function(i, t, e, r, s) {
  i.pointCount = 0;
  var o = t.m_radius + r.m_radius;
  ho(t, e, r, s, ci);
  var n = ci.bestIndex, m = ci.maxSeparation;
  if (!(m > o)) {
    ho(r, s, t, e, ci);
    var h = ci.bestIndex, u = ci.maxSeparation;
    if (!(u > o)) {
      var l, p, c, _, y, v, f = 0.1 * z.linearSlop;
      u > m + f ? (l = r, p = t, c = s, _ = e, y = h, i.type = Q.e_faceB, v = true) : (l = t, p = r, c = e, _ = s, y = n, i.type = Q.e_faceA, v = false), ar[0].recycle(), ar[1].recycle(), En(ar, l, c, y, p, _);
      var d = l.m_count, x = l.m_vertices, b = y, w = y + 1 < d ? y + 1 : 0;
      A(We, x[b]), A(li, x[w]), k(lr, li, We), te(lr), Ue(no, lr, 1), G(ao, 0.5, We, 0.5, li), Yt(Pe, c.q, lr), Ue(ns, Pe, 1), N(We, c, We), N(li, c, li);
      var V = M(ns, We), I = -M(Pe, We) + o, C = M(Pe, li) + o;
      mr[0].recycle(), mr[1].recycle(), Ye[0].recycle(), Ye[1].recycle(), ut(hr, -Pe.x, -Pe.y);
      var P = Xe(mr, ar, hr, I, b);
      if (!(P < 2)) {
        ut(hr, Pe.x, Pe.y);
        var F = Xe(Ye, mr, hr, C, w);
        if (!(F < 2)) {
          A(i.localNormal, no), A(i.localPoint, ao);
          for (var T = 0, O = 0; O < Ye.length; ++O) {
            var Y = M(ns, Ye[O].v) - V;
            if (Y <= o) {
              var j2 = i.points[T];
              _s(j2.localPoint, _, Ye[O].v), j2.id.set(Ye[O].id), v && j2.id.swapFeatures(), ++T;
            }
          }
          i.pointCount = T;
        }
      }
    }
  }
};
Wt.addType(Ut.TYPE, ee.TYPE, On);
function On(i, t, e, r, s, o, n) {
  fs(i, e.getShape(), t, o.getShape(), s);
}
var Kt = g(0, 0), as = g(0, 0), fs = function(i, t, e, r, s) {
  i.pointCount = 0, fo(Kt, s, e, r.m_p);
  for (var o = 0, n = -1 / 0, m = t.m_radius + r.m_radius, h = t.m_count, u = t.m_vertices, l = t.m_normals, p = 0; p < h; ++p) {
    var c = M(l[p], Kt) - M(l[p], u[p]);
    if (c > m)
      return;
    c > n && (n = c, o = p);
  }
  var _ = o, y = _ + 1 < h ? _ + 1 : 0, v = u[_], f = u[y];
  if (n < gt) {
    i.pointCount = 1, i.type = Q.e_faceA, A(i.localNormal, l[o]), G(i.localPoint, 0.5, v, 0.5, f), A(i.points[0].localPoint, r.m_p), i.points[0].id.setFeatures(0, J.e_vertex, 0, J.e_vertex);
    return;
  }
  var d = M(Kt, f) - M(Kt, v) - M(v, f) + M(v, v), x = M(Kt, v) - M(Kt, f) - M(f, v) + M(f, f);
  if (d <= 0) {
    if (Ze(Kt, v) > m * m)
      return;
    i.pointCount = 1, i.type = Q.e_faceA, k(i.localNormal, Kt, v), te(i.localNormal), A(i.localPoint, v), A(i.points[0].localPoint, r.m_p), i.points[0].id.setFeatures(0, J.e_vertex, 0, J.e_vertex);
  } else if (x <= 0) {
    if (Ze(Kt, f) > m * m)
      return;
    i.pointCount = 1, i.type = Q.e_faceA, k(i.localNormal, Kt, f), te(i.localNormal), A(i.localPoint, f), A(i.points[0].localPoint, r.m_p), i.points[0].id.setFeatures(0, J.e_vertex, 0, J.e_vertex);
  } else {
    G(as, 0.5, v, 0.5, f);
    var b = M(Kt, l[_]) - M(as, l[_]);
    if (b > m)
      return;
    i.pointCount = 1, i.type = Q.e_faceA, A(i.localNormal, l[_]), A(i.localPoint, as), A(i.points[0].localPoint, r.m_p), i.points[0].id.setFeatures(0, J.e_vertex, 0, J.e_vertex);
  }
}, Jn = Math.min;
Wt.addType(jt.TYPE, Ut.TYPE, $n);
Wt.addType(Le.TYPE, Ut.TYPE, Yn);
function $n(i, t, e, r, s, o, n) {
  Or(i, e.getShape(), t, o.getShape(), s);
}
var lo = new jt();
function Yn(i, t, e, r, s, o, n) {
  var m = e.getShape();
  m.getChildEdge(lo, r), Or(i, lo, t, o.getShape(), s);
}
var Jt;
(function(i) {
  i[i.e_unknown = -1] = "e_unknown", i[i.e_edgeA = 1] = "e_edgeA", i[i.e_edgeB = 2] = "e_edgeB";
})(Jt || (Jt = {}));
var co;
(function(i) {
  i[i.e_isolated = 0] = "e_isolated", i[i.e_concave = 1] = "e_concave", i[i.e_convex = 2] = "e_convex";
})(co || (co = {}));
var Io = (
  /** @class */
  /* @__PURE__ */ (function() {
    function i() {
    }
    return i;
  })()
), Wn = (
  /** @class */
  /* @__PURE__ */ (function() {
    function i() {
      this.vertices = [], this.normals = [], this.count = 0;
      for (var t = 0; t < z.maxPolygonVertices; t++)
        this.vertices.push(g(0, 0)), this.normals.push(g(0, 0));
    }
    return i;
  })()
), jn = (
  /** @class */
  (function() {
    function i() {
      this.v1 = g(0, 0), this.v2 = g(0, 0), this.normal = g(0, 0), this.sideNormal1 = g(0, 0), this.sideNormal2 = g(0, 0);
    }
    return i.prototype.recycle = function() {
      S(this.v1), S(this.v2), S(this.normal), S(this.sideNormal1), S(this.sideNormal2);
    }, i;
  })()
), cr = [new Bt(), new Bt()], ze = [new Bt(), new Bt()], Gt = [new Bt(), new Bt()], se = new Io(), At = new Io(), ht = new Wn(), R = new jn(), _r = g(0, 0), Ci = g(0, 0), _i = g(0, 0), Mi = g(0, 0), Ii = Ke(0, 0, 0), Z = g(0, 0), oe = g(0, 0), q = g(0, 0), ne = g(0, 0), at = g(0, 0), mt = g(0, 0), _o = g(0, 0), Se = g(0, 0), Or = function(i, t, e, r, s) {
  xo(Ii, e, s), N(_r, Ii, r.m_centroid);
  var o = t.m_vertex0, n = t.m_vertex1, m = t.m_vertex2, h = t.m_vertex3, u = t.m_hasVertex0, l = t.m_hasVertex3;
  k(_i, m, n), te(_i), ut(q, _i.y, -_i.x);
  var p = M(q, _r) - M(q, n), c = 0, _ = 0, y = false, v = false;
  S(oe), S(ne), u && (k(Ci, n, o), te(Ci), ut(oe, Ci.y, -Ci.x), y = E(Ci, _i) >= 0, c = a.dot(oe, _r) - a.dot(oe, o)), l && (k(Mi, h, m), te(Mi), ut(ne, Mi.y, -Mi.x), v = a.crossVec2Vec2(_i, Mi) > 0, _ = a.dot(ne, _r) - a.dot(ne, m));
  var f;
  S(Z), S(at), S(mt), u && l ? y && v ? (f = c >= 0 || p >= 0 || _ >= 0, f ? (A(Z, q), A(at, oe), A(mt, ne)) : (L(Z, -1, q), L(at, -1, q), L(mt, -1, q))) : y ? (f = c >= 0 || p >= 0 && _ >= 0, f ? (A(Z, q), A(at, oe), A(mt, q)) : (L(Z, -1, q), L(at, -1, ne), L(mt, -1, q))) : v ? (f = _ >= 0 || c >= 0 && p >= 0, f ? (A(Z, q), A(at, q), A(mt, ne)) : (L(Z, -1, q), L(at, -1, q), L(mt, -1, oe))) : (f = c >= 0 && p >= 0 && _ >= 0, f ? (A(Z, q), A(at, q), A(mt, q)) : (L(Z, -1, q), L(at, -1, ne), L(mt, -1, oe))) : u ? y ? (f = c >= 0 || p >= 0, f ? (A(Z, q), A(at, oe), L(mt, -1, q)) : (L(Z, -1, q), A(at, q), L(mt, -1, q))) : (f = c >= 0 && p >= 0, f ? (A(Z, q), A(at, q), L(mt, -1, q)) : (L(Z, -1, q), A(at, q), L(mt, -1, oe))) : l ? v ? (f = p >= 0 || _ >= 0, f ? (A(Z, q), L(at, -1, q), A(mt, ne)) : (L(Z, -1, q), L(at, -1, q), A(mt, q))) : (f = p >= 0 && _ >= 0, f ? (A(Z, q), L(at, -1, q), A(mt, q)) : (L(Z, -1, q), L(at, -1, ne), A(mt, q))) : (f = p >= 0, f ? (A(Z, q), L(at, -1, q), L(mt, -1, q)) : (L(Z, -1, q), A(at, q), A(mt, q))), ht.count = r.m_count;
  for (var d = 0; d < r.m_count; ++d)
    N(ht.vertices[d], Ii, r.m_vertices[d]), Yt(ht.normals[d], Ii.q, r.m_normals[d]);
  var x = r.m_radius + t.m_radius;
  i.pointCount = 0;
  {
    se.type = Jt.e_edgeA, se.index = f ? 0 : 1, se.separation = 1 / 0;
    for (var d = 0; d < ht.count; ++d) {
      var b = ht.vertices[d], w = M(Z, b) - M(Z, n);
      w < se.separation && (se.separation = w);
    }
  }
  if (se.type != Jt.e_unknown && !(se.separation > x)) {
    {
      At.type = Jt.e_unknown, At.index = -1, At.separation = -1 / 0, ut(_o, -Z.y, Z.x);
      for (var d = 0; d < ht.count; ++d) {
        L(Se, -1, ht.normals[d]);
        var V = M(Se, ht.vertices[d]) - M(Se, n), I = M(Se, ht.vertices[d]) - M(Se, m), w = Jn(V, I);
        if (w > x) {
          At.type = Jt.e_edgeB, At.index = d, At.separation = w;
          break;
        }
        if (M(Se, _o) >= 0) {
          if (M(Se, Z) - M(mt, Z) < -z.angularSlop)
            continue;
        } else if (M(Se, Z) - M(at, Z) < -z.angularSlop)
          continue;
        w > At.separation && (At.type = Jt.e_edgeB, At.index = d, At.separation = w);
      }
    }
    if (!(At.type != Jt.e_unknown && At.separation > x)) {
      var C = 0.98, P = 1e-3, F;
      if (At.type == Jt.e_unknown ? F = se : At.separation > C * se.separation + P ? F = At : F = se, Gt[0].recycle(), Gt[1].recycle(), F.type == Jt.e_edgeA) {
        i.type = Q.e_faceA;
        for (var T = 0, O = M(Z, ht.normals[0]), d = 1; d < ht.count; ++d) {
          var Y = M(Z, ht.normals[d]);
          Y < O && (O = Y, T = d);
        }
        var j2 = T, H = j2 + 1 < ht.count ? j2 + 1 : 0;
        A(Gt[0].v, ht.vertices[j2]), Gt[0].id.setFeatures(0, J.e_face, j2, J.e_vertex), A(Gt[1].v, ht.vertices[H]), Gt[1].id.setFeatures(0, J.e_face, H, J.e_vertex), f ? (R.i1 = 0, R.i2 = 1, A(R.v1, n), A(R.v2, m), A(R.normal, q)) : (R.i1 = 1, R.i2 = 0, A(R.v1, m), A(R.v2, n), L(R.normal, -1, q));
      } else
        i.type = Q.e_faceB, A(Gt[0].v, n), Gt[0].id.setFeatures(0, J.e_vertex, F.index, J.e_face), A(Gt[1].v, m), Gt[1].id.setFeatures(0, J.e_vertex, F.index, J.e_face), R.i1 = F.index, R.i2 = R.i1 + 1 < ht.count ? R.i1 + 1 : 0, A(R.v1, ht.vertices[R.i1]), A(R.v2, ht.vertices[R.i2]), A(R.normal, ht.normals[R.i1]);
      ut(R.sideNormal1, R.normal.y, -R.normal.x), ut(R.sideNormal2, -R.sideNormal1.x, -R.sideNormal1.y), R.sideOffset1 = M(R.sideNormal1, R.v1), R.sideOffset2 = M(R.sideNormal2, R.v2), cr[0].recycle(), cr[1].recycle(), ze[0].recycle(), ze[1].recycle();
      var Pt = Xe(cr, Gt, R.sideNormal1, R.sideOffset1, R.i1);
      if (!(Pt < z.maxManifoldPoints)) {
        var _t = Xe(ze, cr, R.sideNormal2, R.sideOffset2, R.i2);
        if (!(_t < z.maxManifoldPoints)) {
          F.type == Jt.e_edgeA ? (A(i.localNormal, R.normal), A(i.localPoint, R.v1)) : (A(i.localNormal, r.m_normals[R.i1]), A(i.localPoint, r.m_vertices[R.i1]));
          for (var Ht = 0, d = 0; d < z.maxManifoldPoints; ++d) {
            var bt = M(R.normal, ze[d].v) - M(R.normal, R.v1);
            if (bt <= x) {
              var tt = i.points[Ht];
              F.type == Jt.e_edgeA ? (_s(tt.localPoint, Ii, ze[d].v), tt.id.set(ze[d].id)) : (A(tt.localPoint, ze[d].v), tt.id.set(ze[d].id), tt.id.swapFeatures()), ++Ht;
            }
          }
          i.pointCount = Ht;
        }
      }
    }
  }
}, Po = {
  CollidePolygons: Er,
  Settings: D,
  Sweep: ge,
  Manifold: ki,
  Distance: ce,
  TimeOfImpact: yi,
  DynamicTree: Fr,
  stats: K
}, zo = (
  /** @class */
  (function() {
    function i(t, e) {
      this._refMap = {}, this._map = {}, this._xmap = {}, this._data = [], this._entered = [], this._exited = [], this._key = t, this._listener = e;
    }
    return i.prototype.update = function(t) {
      if (!Array.isArray(t))
        throw "Invalid data: " + t;
      this._entered.length = 0, this._exited.length = 0, this._data.length = t.length;
      for (var e = 0; e < t.length; e++)
        if (!(typeof t[e] != "object" || t[e] === null)) {
          var r = t[e], s = this._key(r);
          this._map[s] ? delete this._map[s] : this._entered.push(r), this._data[e] = r, this._xmap[s] = r;
        }
      for (var s in this._map)
        this._exited.push(this._map[s]), delete this._map[s];
      var o = this._map;
      this._map = this._xmap, this._xmap = o;
      for (var e = 0; e < this._exited.length; e++) {
        var r = this._exited[e], n = this._key(r), m = this._refMap[n];
        this._listener.exit(r, m), delete this._refMap[n];
      }
      for (var e = 0; e < this._entered.length; e++) {
        var r = this._entered[e], n = this._key(r), m = this._listener.enter(r);
        m && (this._refMap[n] = m);
      }
      for (var e = 0; e < this._data.length; e++)
        if (!(typeof t[e] != "object" || t[e] === null)) {
          var r = this._data[e], n = this._key(r), m = this._refMap[n];
          this._listener.update(r, m);
        }
      this._entered.length = 0, this._exited.length = 0, this._data.length = 0;
    }, i.prototype.ref = function(t) {
      return this._refMap[this._key(t)];
    }, i;
  })()
);
const Un = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  AABB: ct,
  Body: W,
  Box: Lr,
  BoxShape: Lr,
  BroadPhase: ls,
  Chain: Le,
  ChainShape: Le,
  Circle: ee,
  CircleShape: ee,
  ClipVertex: Bt,
  CollideCircles: ys,
  CollideEdgeCircle: Rr,
  CollideEdgePolygon: Or,
  CollidePolygonCircle: fs,
  CollidePolygons: Er,
  Contact: Wt,
  ContactEdge: dr,
  get ContactFeatureType() {
    return J;
  },
  ContactID: Dr,
  ContactImpulse: us,
  DataDriver: zo,
  Distance: ce,
  DistanceInput: Fi,
  DistanceJoint: Br,
  DistanceOutput: Ti,
  DistanceProxy: Be,
  DynamicTree: Fr,
  Edge: jt,
  EdgeShape: jt,
  Fixture: vi,
  FixtureProxy: vr,
  FrictionJoint: br,
  GearJoint: Vr,
  Joint: vt,
  JointEdge: yr,
  Manifold: ki,
  ManifoldPoint: fr,
  get ManifoldType() {
    return Q;
  },
  Mat22: Tt,
  Mat33: le,
  Math: be,
  MotorJoint: Cr,
  MouseJoint: Mr,
  get PointState() {
    return Ae;
  },
  Polygon: Ut,
  PolygonShape: Ut,
  PrismaticJoint: wr,
  PulleyJoint: Ir,
  RevoluteJoint: he,
  RopeJoint: Pr,
  Rot: B,
  Serializer: Ri,
  Settings: D,
  SettingsInternal: z,
  Shape: we,
  ShapeCast: Vo,
  ShapeCastInput: bo,
  ShapeCastOutput: wo,
  SimplexCache: qi,
  Solver: kr,
  Sweep: ge,
  TOIInput: qr,
  TOIOutput: Nr,
  get TOIOutputState() {
    return It;
  },
  Testbed: vs,
  TimeOfImpact: yi,
  TimeStep: Ni,
  Transform: ft,
  TreeNode: hs,
  Vec2: a,
  Vec3: $,
  VelocityConstraintPoint: gr,
  WeldJoint: zr,
  WheelJoint: Sr,
  World: Ge,
  WorldManifold: Di,
  clipSegmentToLine: Xe,
  getPointStates: ps,
  internal: Po,
  mixFriction: xr,
  mixRestitution: Ar,
  stats: K,
  testOverlap: Tr,
  testbed: Mo
}, Symbol.toStringTag, { value: "Module" })), Hn = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  AABB: ct,
  Body: W,
  Box: Lr,
  BoxShape: Lr,
  BroadPhase: ls,
  Chain: Le,
  ChainShape: Le,
  Circle: ee,
  CircleShape: ee,
  ClipVertex: Bt,
  CollideCircles: ys,
  CollideEdgeCircle: Rr,
  CollideEdgePolygon: Or,
  CollidePolygonCircle: fs,
  CollidePolygons: Er,
  Contact: Wt,
  ContactEdge: dr,
  get ContactFeatureType() {
    return J;
  },
  ContactID: Dr,
  ContactImpulse: us,
  DataDriver: zo,
  Distance: ce,
  DistanceInput: Fi,
  DistanceJoint: Br,
  DistanceOutput: Ti,
  DistanceProxy: Be,
  DynamicTree: Fr,
  Edge: jt,
  EdgeShape: jt,
  Fixture: vi,
  FixtureProxy: vr,
  FrictionJoint: br,
  GearJoint: Vr,
  Joint: vt,
  JointEdge: yr,
  Manifold: ki,
  ManifoldPoint: fr,
  get ManifoldType() {
    return Q;
  },
  Mat22: Tt,
  Mat33: le,
  Math: be,
  MotorJoint: Cr,
  MouseJoint: Mr,
  get PointState() {
    return Ae;
  },
  Polygon: Ut,
  PolygonShape: Ut,
  PrismaticJoint: wr,
  PulleyJoint: Ir,
  RevoluteJoint: he,
  RopeJoint: Pr,
  Rot: B,
  Serializer: Ri,
  Settings: D,
  SettingsInternal: z,
  Shape: we,
  ShapeCast: Vo,
  ShapeCastInput: bo,
  ShapeCastOutput: wo,
  SimplexCache: qi,
  Solver: kr,
  Sweep: ge,
  TOIInput: qr,
  TOIOutput: Nr,
  get TOIOutputState() {
    return It;
  },
  Testbed: vs,
  TimeOfImpact: yi,
  TimeStep: Ni,
  Transform: ft,
  TreeNode: hs,
  Vec2: a,
  Vec3: $,
  VelocityConstraintPoint: gr,
  WeldJoint: zr,
  WheelJoint: Sr,
  World: Ge,
  WorldManifold: Di,
  clipSegmentToLine: Xe,
  default: Un,
  getPointStates: ps,
  internal: Po,
  mixFriction: xr,
  mixRestitution: Ar,
  stats: K,
  testOverlap: Tr,
  testbed: Mo
}, Symbol.toStringTag, { value: "Module" }));
class Xn {
  constructor() {
    this._categoryBitCount = 1, this._categoryMap = {}, this._debugTmp = { x: 0, y: 0 }, this._contacts = [], this._contactsBuf = [], this._worldManifold = new Di(), this._enabled = false, this._pixelRatio = 50, this.debugState = false, this.pl = Hn, this.world = new Ge({ gravity: { x: 0, y: 20 } }), this.boundaryArea = new it$1(-9e4, -9e4, 18e4, 18e4), this.toPh = (t) => t / this._pixelRatio, this.to2D = (t) => t * this._pixelRatio, this.toPhPos = (t, e = { x: 0, y: 0 }) => (e.x = t.x / this._pixelRatio, e.y = t.y / this._pixelRatio, e), this.to2DPos = (t, e = { x: 0, y: 0 }) => (e.x = t.x * this._pixelRatio, e.y = t.y * this._pixelRatio, e), this._jointInfo = {
      type: "",
      anchorA: { x: 0, y: 0 },
      anchorB: { x: 0, y: 0 },
      bodyPositionA: { x: 0, y: 0 },
      bodyPositionB: { x: 0, y: 0 },
      groundAnchorA: { x: 0, y: 0 },
      groundAnchorB: { x: 0, y: 0 }
    }, this._update = (t) => {
      this.world.step(t.deltaMS / 1e3), this._processContacts(), this.debugState && this._debugRender();
    }, this._setupCollision();
  }
  _setupCollision() {
    const t = this.world;
    t.on("pre-solve", (e) => {
      const r = e.getFixtureA().getUserData(), s = e.getFixtureB().getUserData(), o = (r == null ? void 0 : r.crossSide) || (s == null ? void 0 : s.crossSide) || "none";
      if (o === "none") return;
      const n = e.getWorldManifold(this._worldManifold);
      if (!n) return;
      const m = n.normal, h = r != null && r.crossSide ? m.x : -m.x, u = r != null && r.crossSide ? m.y : -m.y;
      let l = false;
      switch (o) {
        case "left":
          l = h < -0.5;
          break;
        case "right":
          l = h > 0.5;
          break;
        case "top":
          l = u < -0.5;
          break;
        case "bottom":
          l = u > 0.5;
          break;
      }
      if (!l && Math.abs(o === "left" || o === "right" ? u : h) > 0.5) {
        const c = (r != null && r.crossSide ? e.getFixtureB().getBody() : e.getFixtureA().getBody()).getLinearVelocity();
        switch (o) {
          case "left":
            l = c.x > 1;
            break;
          case "right":
            l = c.x < -1;
            break;
          case "top":
            l = c.y > 1;
            break;
          case "bottom":
            l = c.y < -1;
            break;
        }
      }
      l && e.setEnabled(false);
    }), t.on("begin-contact", (e) => this._queueContact(e, false)), t.on("end-contact", (e) => this._queueContact(e, true));
  }
  _queueContact(t, e) {
    const r = t.getFixtureA(), s = t.getFixtureB();
    if (!r || !s) return;
    const o = r.getBody(), n = s.getBody();
    if (!o || !n) return;
    const m = o.getUserData(), h = n.getUserData();
    if (!m || !h) return;
    const u = t.getManifold().pointCount, l = u > 0 ? t.getWorldManifold(this._worldManifold) : void 0, p = l == null ? void 0 : l.normal, c = (p == null ? void 0 : p.x) ?? 0, _ = (p == null ? void 0 : p.y) ?? 0, y = l == null ? void 0 : l.points, v = y == null ? void 0 : y[0], f = y == null ? void 0 : y[1];
    let d = 0;
    if (!e && u > 0) {
      const x = o.getLinearVelocity(), b = n.getLinearVelocity(), w = o.getWorldCenter(), V = n.getWorldCenter(), I = o.getAngularVelocity(), C = n.getAngularVelocity();
      if (v) {
        const P = b.x - C * (v.y - V.y) - x.x + I * (v.y - w.y), F = b.y + C * (v.x - V.x) - x.y - I * (v.x - w.x);
        d = Math.max(0, -(P * c + F * _));
      }
      if (u > 1 && f) {
        const P = b.x - C * (f.y - V.y) - x.x + I * (f.y - w.y), F = b.y + C * (f.x - V.x) - x.y - I * (f.x - w.x);
        d = Math.max(d, -(P * c + F * _));
      }
    }
    this._contacts.push({
      isEnd: e,
      rigidBodyA: m,
      rigidBodyB: h,
      isSensor: r.isSensor() || s.isSensor(),
      normalX: c,
      normalY: _,
      pointCount: u,
      p0x: u > 0 && v ? v.x : 0,
      p0y: u > 0 && v ? v.y : 0,
      p1x: u > 1 && f ? f.x : 0,
      p1y: u > 1 && f ? f.y : 0,
      impactSpeed: d
    });
  }
  init(t) {
    if (t) {
      if (t.gravity && this.setGravity(t.gravity.x, t.gravity.y), t.allowSleeping != null && this.allowSleeping(t.allowSleeping), t.boundaryArea) {
        const { x: e, y: r, width: s, height: o } = t.boundaryArea;
        this.boundaryArea = new it$1(e, r, s, o);
      }
      t.enabled && this.enable(true);
    }
    return (rc("physicsDebug") || t != null && t.debug) && this.debug(), this;
  }
  setGravity(t = 0, e = 1e3) {
    return this.world.setGravity(this.toPhPos({ x: t, y: e })), this;
  }
  clearForces() {
    return this.world.clearForces(), this;
  }
  allowSleeping(t) {
    return this.world.setAllowSleeping(t), this;
  }
  shiftOrigin(t = 0, e = 10) {
    return this.world.shiftOrigin(this.toPhPos({ x: t, y: e })), this;
  }
  debug() {
    return this.debugState = true, this;
  }
  enable(t = true) {
    return this._enabled !== t && (this._enabled = t, t ? j.shared.add(this._update, this) : j.shared.remove(this._update, this)), this;
  }
  setBoundaryArea(t) {
    return this.boundaryArea = t, this;
  }
  inBoundaryArea(t) {
    return this.boundaryArea ? this.boundaryArea.contains(t.x, t.y) : true;
  }
  getCategoryBit(t) {
    if (!t) return 1;
    if (!this._categoryMap[t]) {
      if (this._categoryBitCount >= 31) return 1;
      this._categoryMap[t] = 2 ** this._categoryBitCount, this._categoryBitCount++;
    }
    return this._categoryMap[t];
  }
  getCategoryMask(t) {
    if (!t || t.length === 0) return 65535;
    let e = 0;
    for (const r of t)
      e |= this.getCategoryBit(r);
    return e;
  }
  _toJointType(t) {
    const e = t.replace("-joint", "");
    return e === "weld" ? "fixed" : e;
  }
  forEachJoint(t) {
    const e = this._jointInfo;
    let r = this.world.getJointList();
    for (; r; ) {
      if (e.type = this._toJointType(r.getType()), this.to2DPos(r.getAnchorA(), e.anchorA), this.to2DPos(r.getAnchorB(), e.anchorB), this.to2DPos(r.getBodyA().getPosition(), e.bodyPositionA), this.to2DPos(r.getBodyB().getPosition(), e.bodyPositionB), e.type === "pulley") {
        const s = r;
        this.to2DPos(s.getGroundAnchorA(), e.groundAnchorA), this.to2DPos(s.getGroundAnchorB(), e.groundAnchorB);
      } else
        e.groundAnchorA.x = e.groundAnchorA.y = 0, e.groundAnchorB.x = e.groundAnchorB.y = 0;
      t(e), r = r.getNext();
    }
  }
  _debugRender() {
    let t = this._debugGfx;
    if (t != null && t.destroyed && (this._debugGfx = void 0, t = void 0), t || (t = new ks$1(), t.label = "__physicsDebug", t.alpha = 0.5, this._debugGfx = t), !t.parent) {
      for (let s = this.world.getBodyList(); s; s = s.getNext()) {
        const o = s.getUserData();
        if (o != null && o.scene) {
          o.scene.addChild(t);
          break;
        }
      }
      if (!t.parent) return;
    }
    t.clear();
    const e = { dynamic: 16711680, static: 65280, kinematic: 16776960 }, r = this._debugTmp;
    for (let s = this.world.getBodyList(); s; s = s.getNext()) {
      const o = s.getUserData();
      if (!o) continue;
      const n = e[o.rigidType] ?? 16777215;
      for (let m = s.getFixtureList(); m; m = m.getNext()) {
        const h = m.getShape();
        switch (h.getType()) {
          case "circle": {
            const u = s.getWorldPoint(h.getCenter());
            this.to2DPos(u, r), t.circle(r.x, r.y, this.to2D(h.getRadius())), t.stroke({ color: n, width: 2 });
            break;
          }
          case "polygon": {
            const u = [];
            for (let l = 0; l < h.m_count; l++) {
              const p = s.getWorldPoint(h.m_vertices[l]);
              this.to2DPos(p, r), u.push(r.x, r.y);
            }
            t.poly(u, true), t.stroke({ color: n, width: 2 });
            break;
          }
          case "edge": {
            this.to2DPos(s.getWorldPoint(h.m_vertex1), r), t.moveTo(r.x, r.y), this.to2DPos(s.getWorldPoint(h.m_vertex2), r), t.lineTo(r.x, r.y), t.stroke({ color: n, width: 2 });
            break;
          }
          case "chain": {
            if (h.m_count < 2) break;
            this.to2DPos(s.getWorldPoint(h.m_vertices[0]), r), t.moveTo(r.x, r.y);
            for (let u = 1; u < h.m_count; u++)
              this.to2DPos(s.getWorldPoint(h.m_vertices[u]), r), t.lineTo(r.x, r.y);
            t.stroke({ color: n, width: 2 });
            break;
          }
        }
      }
    }
  }
  _processContacts() {
    const t = this._contacts;
    this._contacts = this._contactsBuf, this._contactsBuf = t;
    try {
      for (let e = 0; e < t.length; e++) {
        const r = t[e], { isEnd: s, rigidBodyA: o, rigidBodyB: n, isSensor: m, normalX: h, normalY: u, pointCount: l, impactSpeed: p } = r, c = s ? "collisionEnd" : "collisionStart", _ = !o.destroyed && o.target.listenerCount(c) > 0, y = !n.destroyed && n.target.listenerCount(c) > 0;
        if (!_ && !y) continue;
        const v = l === 0 ? [] : l === 1 ? [{ x: r.p0x, y: r.p0y }] : [
          { x: r.p0x, y: r.p0y },
          { x: r.p1x, y: r.p1y }
        ];
        _ && o.target.emit(c, {
          self: o,
          other: n,
          isSensor: m,
          normal: { x: -h, y: -u },
          points: v,
          impactSpeed: p
        }), !n.destroyed && n.target.listenerCount(c) > 0 && n.target.emit(c, {
          self: n,
          other: o,
          isSensor: m,
          normal: { x: h, y: u },
          points: v,
          impactSpeed: p
        });
      }
    } finally {
      t.length = 0;
    }
  }
}
export {
  Xn as Physics
};
