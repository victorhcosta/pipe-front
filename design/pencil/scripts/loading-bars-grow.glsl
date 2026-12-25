/**
 * @resolution
 */
uniform vec2 u_resolution;

/**
 * @time
 */
uniform float u_time;

/**
 * @label Primary
 * @color
 * @default #087F5B
 */
uniform vec3 u_primary;

/**
 * @label Accent
 * @color
 * @default #7654C8
 */
uniform vec3 u_accent;

float sdSegment(vec2 p, vec2 a, vec2 b) {
  vec2 pa = p - a;
  vec2 ba = b - a;
  float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
  return length(pa - ba * h);
}

float sdArc(vec2 p, vec2 c, float r, float a0, float a1) {
  vec2 q = p - c;
  float ang = atan(q.y, q.x);
  float mid = 0.5 * (a0 + a1);
  float halfSpan = 0.5 * abs(a1 - a0);
  float diff = mod(ang - mid + 3.14159265, 6.2831853) - 3.14159265;
  if (abs(diff) <= halfSpan) return abs(length(q) - r);
  vec2 e0 = c + r * vec2(cos(a0), sin(a0));
  vec2 e1 = c + r * vec2(cos(a1), sin(a1));
  return min(length(p - e0), length(p - e1));
}

float primarySDF(vec2 p) {
  float d = sdSegment(p, vec2(16.0, 59.0), vec2(16.0, 20.0));
  d = min(d, sdArc(p, vec2(26.0, 20.0), 10.0, 3.14159265, 4.71238898));
  d = min(d, sdSegment(p, vec2(26.0, 10.0), vec2(36.0, 10.0)));
  d = min(d, sdArc(p, vec2(36.0, 25.0), 15.0, -1.5707963, -1.326));
  d = min(d, sdArc(p, vec2(36.0, 25.0), 15.0, -0.244, 1.5707963));
  d = min(d, sdSegment(p, vec2(36.0, 40.0), vec2(30.0, 40.0)));
  return d;
}

float accentSDF(vec2 p) {
  return sdArc(p, vec2(36.0, 25.0), 15.0, -1.151, -0.419);
}

float easeOutCubic(float x) {
  return 1.0 - pow(1.0 - x, 3.0);
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, u_resolution.y - gl_FragCoord.y);
  float scale = min(u_resolution.x, u_resolution.y) / 64.0 * 0.82;
  vec2 center = u_resolution * 0.5;
  float t = fract(u_time / 2.4);
  float grow = easeOutCubic(clamp(t / 0.55, 0.0, 1.0));
  float s = mix(0.72, 1.0, grow);
  float fade = smoothstep(0.0, 0.12, t) * (1.0 - smoothstep(0.88, 1.0, t));
  vec2 q = (p - center) / (scale * s) + vec2(32.0, 32.0);
  float aa = 1.0 / max(scale * s, 0.001);
  float halfStroke = 5.0;
  float cp = smoothstep(halfStroke + aa, halfStroke - aa, primarySDF(q));
  float accentReveal = smoothstep(0.28, 0.5, t);
  float ca = smoothstep(halfStroke + aa, halfStroke - aa, accentSDF(q)) * accentReveal;
  float alpha = max(cp, ca) * fade;
  vec3 col = (u_primary * cp + u_accent * ca) / max(cp + ca, 0.0001);
  gl_FragColor = vec4(col, alpha);
}
