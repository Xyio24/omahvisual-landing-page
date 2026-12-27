import { blur, composite, edge, extract, vertex } from './torn-edge.glsl';

// Tepi sobek yang terus bergerak pelan, dan ikut bergeser saat halaman di-scroll.
const BASE_COLOR = [244 / 255, 244 / 255, 244 / 255];
const EDGE_COLOR = [0, 0, 0];
const TIME_SPEED = 0.1;
const SCROLL_SPEED = 0.001;
const BLOOM_SCALE = 2;

type Uniforms = Record<string, number | number[]>;

export function setupTornEdge(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: false });
  if (!gl) return;

  const compile = (type: number, source: string) => {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader) ?? 'shader');
    return shader;
  };
  const vertexShader = compile(gl.VERTEX_SHADER, vertex);
  const program = (source: string) => {
    const p = gl.createProgram()!;
    gl.attachShader(p, vertexShader);
    gl.attachShader(p, compile(gl.FRAGMENT_SHADER, source));
    gl.linkProgram(p);
    return p;
  };
  const target = () => {
    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    for (const filter of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, filter, gl.LINEAR);
    for (const wrap of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, wrap, gl.CLAMP_TO_EDGE);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    const buffer = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, buffer);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);
    return { texture, buffer };
  };

  const programs = { edge: program(edge), extract: program(extract), blur: program(blur), composite: program(composite) };
  const scene = target();
  const mask = target();
  const blurX = target();
  const blurY = target();
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

  let width = 0;
  let height = 0;
  const small = () => [Math.floor(width / BLOOM_SCALE), Math.floor(height / BLOOM_SCALE)];
  const resize = () => {
    const ratio = Math.min(devicePixelRatio || 1, 2);
    const w = Math.floor(canvas.clientWidth * ratio);
    const h = Math.floor(canvas.clientHeight * ratio);
    if (w === width && h === height) return;
    canvas.width = width = w;
    canvas.height = height = h;
    for (const t of [scene, mask, blurX, blurY]) {
      const [tw, th] = t === scene ? [w, h] : small();
      gl.bindTexture(gl.TEXTURE_2D, t.texture);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, tw, th, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    }
  };

  const draw = (p: WebGLProgram, output: WebGLFramebuffer | null, size: number[], uniforms: Uniforms, textures: Record<string, WebGLTexture | null> = {}) => {
    gl.bindFramebuffer(gl.FRAMEBUFFER, output);
    gl.viewport(0, 0, size[0], size[1]);
    gl.useProgram(p);
    const position = gl.getAttribLocation(p, 'a_position');
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
    Object.entries(textures).forEach(([name, texture], unit) => {
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.uniform1i(gl.getUniformLocation(p, name), unit);
    });
    for (const [name, value] of Object.entries(uniforms)) {
      const at = gl.getUniformLocation(p, name);
      if (typeof value === 'number') gl.uniform1f(at, value);
      else if (value.length === 2) gl.uniform2fv(at, value);
      else gl.uniform3fv(at, value);
    }
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };

  const startTime = performance.now();
  let scrollOffset = 0;
  let lastScroll = scrollY;
  addEventListener('scroll', () => {
    scrollOffset += (scrollY - lastScroll) * SCROLL_SPEED;
    lastScroll = scrollY;
  }, { passive: true });

  const parallax = () => {
    const { top, bottom, height: h } = canvas.getBoundingClientRect();
    if (top >= innerHeight) return -0.5;
    if (bottom <= 0) return 0.5;
    return (innerHeight - top) / (innerHeight + h) - 0.5;
  };

  const render = () => {
    if (!width || !height) return;
    const colors = { u_color: BASE_COLOR, u_transition_color: EDGE_COLOR, u_base_color: BASE_COLOR };
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    draw(programs.edge, scene.buffer, [width, height], {
      ...colors,
      u_noise_scale: 2.9,
      u_noise_intensity: 0.5,
      u_scroll_offset: ((performance.now() - startTime) / 1000) * TIME_SPEED + scrollOffset,
      u_edge_softness: 0.105,
      u_grain_scale: 50,
      u_movement_horizontal: 0,
      u_movement_vertical: 0.5,
      u_parallax_offset: parallax(),
      u_aspect_ratio: width / height,
    });
    gl.disable(gl.BLEND);
    const size = small();
    const radius = { u_resolution: size, u_radius: 0.3 };
    draw(programs.extract, mask.buffer, size, colors, { u_texture: scene.texture });
    draw(programs.blur, blurX.buffer, size, { ...radius, u_direction: [1, 0] }, { u_texture: mask.texture });
    draw(programs.blur, blurY.buffer, size, { ...radius, u_direction: [0, 1] }, { u_texture: blurX.texture });
    draw(programs.composite, null, [width, height], { ...colors, u_bloom_intensity: 0.2 }, { u_scene: scene.texture, u_bloom: blurY.texture });
  };

  // Hanya digambar saat terlihat, supaya baterai dan GPU tidak terbuang
  let frame = 0;
  const loop = () => { render(); frame = requestAnimationFrame(loop); };
  new ResizeObserver(() => { resize(); render(); }).observe(canvas);
  new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(frame);
    if (entry.isIntersecting) loop();
  }, { rootMargin: '100px' }).observe(canvas);
}
