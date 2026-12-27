// Shader untuk tepi sobek di bawah hero. Urutan: edge -> extract -> blur (2x) -> composite.
export const vertex = `
attribute vec2 a_position;
varying vec2 v_uv;
void main() {
    v_uv = 0.5 * (a_position + 1.0);
    gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

export const edge = `
precision mediump float;
varying vec2 v_uv;
uniform vec3 u_color;
uniform vec3 u_transition_color;
uniform float u_noise_scale;
uniform float u_noise_intensity;
uniform float u_scroll_offset;
uniform float u_edge_softness;
uniform float u_grain_scale;
uniform float u_movement_horizontal;
uniform float u_movement_vertical;
uniform float u_parallax_offset;
uniform float u_aspect_ratio;
float random(vec2 st) {
    return fract(sin(dot(st.xy, vec2(12.9898, 78.233))) * 43758.5453123);
}
float noise(vec2 st) {
    vec2 i = floor(st);
    vec2 f = fract(st);
    float a = random(i);
    float b = random(i + vec2(1.0, 0.0));
    float c = random(i + vec2(0.0, 1.0));
    float d = random(i + vec2(1.0, 1.0));
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(a, b, u.x) + (c - a) * u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
}
float fbm(vec2 st) {
    float value = 0.0;
    float amplitude = 0.5;
    for (int i = 0; i < 4; i++) {
        value += amplitude * noise(st);
        st *= 2.0;
        amplitude *= 0.5;
    }
    return value;
}
float detailedNoise(vec2 st) {
    float value = 0.0;
    float amplitude = 0.5;
    for (int i = 0; i < 6; i++) {
        value += amplitude * noise(st);
        st *= 2.2;
        amplitude *= 0.45;
    }
    return value;
}
void main() {
    float baseLine = 0.5 + u_parallax_offset;
    float horizontalOffset = u_scroll_offset * u_movement_horizontal;
    float verticalOffset = u_scroll_offset * u_movement_vertical;
    vec2 noiseCoord = vec2(
        v_uv.x * u_aspect_ratio * u_noise_scale + horizontalOffset,
        v_uv.y * 3.0 + verticalOffset * 0.6
    );
    float edgeNoise = fbm(noiseCoord);
    float mainEdge = baseLine + (edgeNoise - 0.5) * u_noise_intensity;
    vec2 thicknessNoiseCoord = vec2(
        v_uv.x * u_aspect_ratio * u_noise_scale * 2.3 + horizontalOffset * 0.7,
        v_uv.y * 2.0 + verticalOffset * 0.4 + 100.0
    );
    float thicknessNoise = fbm(thicknessNoiseCoord);
    float minThickness = u_edge_softness * 0.1;
    float maxThickness = u_edge_softness;
    float localThickness = mix(minThickness, maxThickness, thicknessNoise);
    float lowerBound = mainEdge - localThickness * 0.4;
    float upperBound = mainEdge + localThickness * 0.6;
    vec2 grainCoord = vec2(
        v_uv.x * u_aspect_ratio * u_grain_scale * 3.0 + horizontalOffset * 0.5,
        v_uv.y * u_grain_scale * 3.0 + verticalOffset * 0.3
    );
    float grain = detailedNoise(grainCoord);
    vec2 fiberCoord = vec2(
        v_uv.x * u_aspect_ratio * u_grain_scale * 8.0 + horizontalOffset * 0.3,
        v_uv.y * u_grain_scale * 2.0 + verticalOffset * 0.2
    );
    float fiberNoise = noise(fiberCoord);
    float combinedGrain = grain * 0.6 + fiberNoise * 0.4;
    if (v_uv.y < lowerBound) {
        gl_FragColor = vec4(u_color, 1.0);
    }
    else if (v_uv.y < mainEdge) {
        float t = (v_uv.y - lowerBound) / max(mainEdge - lowerBound, 0.001);
        float grainThreshold = 1.0 - pow(t, 1.5);
        grainThreshold -= thicknessNoise * 0.2;
        if (combinedGrain > grainThreshold) {
            gl_FragColor = vec4(u_transition_color, 1.0);
        } else {
            gl_FragColor = vec4(u_color, 1.0);
        }
    }
    else if (v_uv.y < upperBound) {
        float t = (v_uv.y - mainEdge) / max(upperBound - mainEdge, 0.001);
        float grainThreshold = pow(t, 1.2);
        grainThreshold += thicknessNoise * 0.15;
        if (combinedGrain > grainThreshold) {
            gl_FragColor = vec4(u_transition_color, 1.0);
        } else {
            discard;
        }
    }
    else {
        discard;
    }
}
`;

export const extract = `
precision mediump float;
varying vec2 v_uv;
uniform sampler2D u_texture;
uniform vec3 u_transition_color;
uniform vec3 u_base_color;
void main() {
    vec4 pixel = texture2D(u_texture, v_uv);
    float distToTransition = length(pixel.rgb - u_transition_color);
    float distToBase = length(pixel.rgb - u_base_color);
    float isTransition = 1.0 - smoothstep(0.0, 0.5, distToTransition);
    float notBase = smoothstep(0.0, 0.3, distToBase);
    float mask = isTransition * notBase * pixel.a;
    mask = pow(mask, 0.8);
    gl_FragColor = vec4(1.0, 1.0, 1.0, mask);
}
`;

export const blur = `
precision mediump float;
varying vec2 v_uv;
uniform sampler2D u_texture;
uniform vec2 u_direction;
uniform vec2 u_resolution;
uniform float u_radius;
void main() {
    float blur_size = u_radius * 12.0;
    float alpha = 0.0;
    float totalWeight = 0.0;
    for (int i = -6; i <= 6; i++) {
        float offset = float(i);
        float weight = exp(-0.5 * (offset * offset) / 4.0);
        vec2 sampleOffset = u_direction * (offset * blur_size) / u_resolution;
        float sampleAlpha = texture2D(u_texture, v_uv + sampleOffset).a;
        alpha += sampleAlpha * weight;
        totalWeight += weight;
    }
    alpha = totalWeight > 0.0 ? alpha / totalWeight : 0.0;
    gl_FragColor = vec4(1.0, 1.0, 1.0, alpha);
}
`;

export const composite = `
precision mediump float;
varying vec2 v_uv;
uniform sampler2D u_scene;
uniform sampler2D u_bloom;
uniform float u_bloom_intensity;
uniform vec3 u_transition_color;
void main() {
    vec4 scene = texture2D(u_scene, v_uv);
    vec4 bloom = texture2D(u_bloom, v_uv);
    float bloomStrength = bloom.a * u_bloom_intensity;
    vec3 bloomColor = u_transition_color * bloomStrength * 2.0;
    if (scene.a < 0.001) {
        float glowAlpha = bloomStrength * 1.5;
        gl_FragColor = vec4(u_transition_color, glowAlpha);
    } else {
        vec3 result = scene.rgb + bloomColor;
        result = min(result, vec3(1.0));
        gl_FragColor = vec4(result, scene.a);
    }
}
`;
