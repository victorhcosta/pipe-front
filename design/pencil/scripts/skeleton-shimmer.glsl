/** @resolution */
uniform vec2 u_resolution;

/** @time */
uniform float u_time;

/**
 * @label Base
 * @color
 * @default #E8E1DE
 */
uniform vec3 u_base;

/**
 * @label Highlight
 * @color
 * @default #F4EFED
 */
uniform vec3 u_highlight;

/**
 * @label Speed
 * @default 1.0
 * @range 0.2, 3.0
 */
uniform float u_speed;

void main() {
  float x = gl_FragCoord.x / u_resolution.x;
  float t = 0.5 + 0.5 * sin((x - u_time * u_speed * 0.25) * 6.2831853);
  vec3 col = mix(u_base, u_highlight, t * t);
  gl_FragColor = vec4(col, 1.0);
}