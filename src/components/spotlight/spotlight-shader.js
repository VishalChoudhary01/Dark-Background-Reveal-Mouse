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
  "void main() {",
  "  vec2 fragmentPosition = gl_FragCoord.xy / uDpr;",
  "  vec2 pointerPosition = vec2(uPointer.x, uResolution.y - uPointer.y) / uDpr;",
  "  float distanceFromPointer = distance(fragmentPosition, pointerPosition);",
  "  float featherEdge = smoothstep(uRadius, uRadius + uFeather, distanceFromPointer);",
  "  float overlayAlpha = uDarkness * mix(1.0, featherEdge, uActive);",
  "  gl_FragColor = vec4(0.0, 0.0, 0.0, overlayAlpha);",
  "}",
];

export const spotlightVertexShader = vertexLines.join("\n");
export const spotlightFragmentShader = fragmentLines.join("\n");
