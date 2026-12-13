const vertexLines = [
  "void main() {",
  "  gl_Position = vec4(position, 1.0);",
  "}",
];

const fragmentLines = [
  "precision highp float;",
  "uniform vec2 uResolution;",
  "uniform vec2 uPointer;",
  "uniform float uDpr;",
  "uniform float uRadius;",
  "uniform float uFeather;",
  "uniform float uDarkness;",
  "uniform float uActive;",
  "uniform vec3 uGlowColor;",
  "uniform float uGlowStrength;",
  "void main() {",
  "  vec2 fragmentPosition = gl_FragCoord.xy / uDpr;",
  "  vec2 pointerPosition = vec2(uPointer.x, uResolution.y - uPointer.y) / uDpr;",
  "  float distanceFromPointer = distance(fragmentPosition, pointerPosition);",
  "  float featherEdge = smoothstep(uRadius, uRadius + uFeather, distanceFromPointer);",
  "  float darkAlpha = uDarkness * mix(1.0, featherEdge, uActive);",
  "  float glowFalloff = 1.0 - smoothstep(uRadius * 0.48, uRadius + uFeather * 0.22, distanceFromPointer);",
  "  float glowAlpha = uGlowStrength * glowFalloff * uActive;",
  "  float combinedAlpha = glowAlpha + darkAlpha * (1.0 - glowAlpha);",
  "  vec3 premultipliedGlow = uGlowColor * glowAlpha;",
  "  vec3 overlayColor = premultipliedGlow / max(combinedAlpha, 0.0001);",
  "  gl_FragColor = vec4(overlayColor, combinedAlpha);",
  "}",
];

export const spotlightVertexShader = vertexLines.join("\n");
export const spotlightFragmentShader = fragmentLines.join("\n");
