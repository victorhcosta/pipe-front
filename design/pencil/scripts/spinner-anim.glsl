/**
 * @resolution
 */
uniform vec2 u_resolution;

/**
 * @time
 */
uniform float u_time;

/**
 * @label Color
 * @color
 * @default #FBF8F7
 */
uniform vec3 u_color;

/**
 * @label Speed
 * @default 0.9
 * @range 0.2, 3.0
 */
uniform float u_speed;

void main() {
  vec2 p = (gl_FragCoord.xy - 0.5 * u_resolution) / (0.5 * min(u_resolution.x, u_resolution.y));
  float r = length(p);
  float ring = smoothstep(0.48, 0.44, r) * smoothstep(0.30, 0.34, r);
  float head = -1.5707963 - u_time * u_speed * 6.2831853;
  float d = mod(atan(p.y, p.x) - head, 6.2831853);
  float arc = smoothstep(0.0, 0.35, d) * (1.0 - smoothstep(2.36, 2.90, d));
  float a = ring * mix(0.12, 1.0, arc);
  gl_FragColor = vec4(u_color, a);
}