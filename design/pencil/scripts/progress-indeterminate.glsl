/** @resolution */
uniform vec2 u_resolution;

/** @time */
uniform float u_time;

/**
 * @label Color
 * @color
 * @default #087F5B
 */
uniform vec3 u_color;

/**
 * @label Track
 * @color
 * @default #E8E1DE
 */
uniform vec3 u_track;

void main() {
  float x = gl_FragCoord.x / u_resolution.x;
  float w = 0.34;
  float span = 1.0 + w;
  float start = fract(u_time * 0.4) * span - w;
  float end = start + w;
  float e = 0.04;
  float a = smoothstep(start, start + e, x) * (1.0 - smoothstep(end - e, end, x));
  vec3 col = mix(u_track, u_color, a);
  gl_FragColor = vec4(col, 1.0);
}