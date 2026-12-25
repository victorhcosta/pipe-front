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
 * @default #087F5B
 */
uniform vec3 u_color;

/**
 * @label Thickness
 * @default 3
 * @range 1, 8
 */
uniform float u_thickness;

float sdSegment(vec2 p, vec2 a, vec2 b) {
  vec2 pa = p - a;
  vec2 ba = b - a;
  float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
  return length(pa - ba * h);
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, u_resolution.y - gl_FragCoord.y);
  float size = min(u_resolution.x, u_resolution.y);
  vec2 c = u_resolution * 0.5;
  float inner = size * 0.2;
  float outer = size * 0.44;

  float rot = -u_time * 6.2831853;
  float cr = cos(rot);
  float sr = sin(rot);
  vec2 rel = p - c;
  vec2 rp = vec2(rel.x * cr - rel.y * sr, rel.x * sr + rel.y * cr);

  float alpha = 0.0;
  for (int k = 0; k < 12; k++) {
    float ang = 6.2831853 * float(k) / 12.0 - 1.5707963;
    vec2 dir = vec2(cos(ang), sin(ang));
    float d = sdSegment(rp, dir * inner, dir * outer);
    float op = 0.15 + float(k) / 12.0 * 0.85;
    float cov = smoothstep(u_thickness * 0.5 + 0.5, u_thickness * 0.5 - 0.5, d);
    alpha = max(alpha, cov * op);
  }

  gl_FragColor = vec4(u_color, alpha);
}
