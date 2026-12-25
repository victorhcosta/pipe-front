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
 * @label Speed
 * @default 1.0
 * @range 0.2, 3.0
 */
uniform float u_speed;

void main() {
  float a = 0.4 + 0.6 * (0.5 + 0.5 * sin(u_time * u_speed * 2.0));
  gl_FragColor = vec4(u_base, a);
}