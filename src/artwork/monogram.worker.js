// A slanted, geometric monogram. Separate contours make the two counters in B
// available both for the face mask and for the illuminated sides of the letters.
const contours = [
  "M 202 0 L 178 48 H 79 C 49 48 48 88 78 88 H 128 C 218 88 217 230 124 230 H 0 L 24 182 H 122 C 150 182 151 140 123 140 H 75 C -18 140 -15 0 77 0 Z",
  "M 220 0 H 338 C 407 0 420 78 380 111 C 426 143 408 230 336 230 H 200 L 210 182 V 48 Z",
  "M 264 48 H 327 C 357 48 355 91 327 91 H 264 Z",
  "M 264 137 H 331 C 362 137 360 182 331 182 H 264 Z",
];

function makeParticles(compact) {
  const mask = new OffscreenCanvas(410, 232);
  const ctx = mask.getContext("2d", { willReadFrequently: true });
  ctx.fill(new Path2D(contours.join(" ")), "evenodd");
  const pixels = ctx.getImageData(0, 0, mask.width, mask.height).data;
  const points = [];
  // Coordinates are normalized to the square canvas, with positive y pointing up.
  function letter(x, y, depth, kind) {
    points.push(
      (x - 202 + (115 - y) * 0.17) / 265,
      (115 - y) / 265,
      depth,
      kind,
    );
  }
  const inside = (x, y) =>
    x >= 0 &&
    x < mask.width &&
    y >= 0 &&
    y < mask.height &&
    pixels[(y * mask.width + x) * 4 + 3] > 128;
  const step = compact ? 3 : 2;
  const layers = compact ? 4 : 7;
  for (let y = 1; y < 230; y += step) {
    for (let x = 1; x < 409; x += step) {
      if (!inside(x, y)) continue;
      const border =
        !inside(x - step, y) ||
        !inside(x + step, y) ||
        !inside(x, y - step) ||
        !inside(x, y + step);
      letter(x, y, 0, border ? 1 : 0);
      if (border) {
        for (let layer = 1; layer <= layers; layer++)
          letter(x, y, layer / layers, 2);
      }
    }
  }
  const dustCount = compact ? 500 : 950;
  for (let i = 0; i < dustCount; i++) {
    const angle = i * 2.39996;
    const radius = Math.sqrt((i + 0.5) / dustCount);
    points.push(radius * Math.cos(angle), radius * Math.sin(angle), radius, 3);
  }
  return new Float32Array(points);
}

function startMonogram(canvas, accentRgb, compact, initialSize) {
  const gl = canvas.getContext("webgl2", { antialias: false, depth: true });
  if (!gl) throw new Error("WebGL 2 unavailable");
  const contextLost = () => postMessage({ type: "unavailable" });
  canvas.addEventListener("webglcontextlost", contextLost);
  const palette = `
  uniform vec3 accentColor;
  const vec3 graphite = vec3(.29,.30,.34);
  const vec3 silver = vec3(.96,.97,1.);
`;
  // One path drives the fabric and the particles departing from its surface.
  const ribbonPath = `
  uniform vec3 pointer;
  uniform float time, formation;
  mat2 turn(float a){ return mat2(cos(a),sin(a),-sin(a),cos(a)); }
  vec3 ribbon(float t,float v){
    float beat=time*.83;
    float a=mix(.735+.025*sin(beat),.885,formation);
    float b=.345+.026*sin(beat*1.3);
    float c=.644+.035*sin(beat);
    float y=mix(b*sin(2.*t),-c*cos(t)+.054*sin(3.*t+beat),formation);
    // At the fold the projected tangent reverses. Blend the endpoint frames
    // instead of normalizing the intermediate tangent at the cusp.
    vec3 tangentA=normalize(vec3(a*cos(t),2.*b*cos(2.*t),-.35*sin(t)));
    vec3 tangentB=normalize(vec3(a*cos(t),c*sin(t)+.162*cos(3.*t+beat),-.35*sin(t)));
    vec3 sideA=normalize(vec3(-tangentA.y,tangentA.x,0.));
    vec3 sideB=normalize(vec3(-tangentB.y,tangentB.x,0.));
    vec3 center=vec3(a*sin(t),y,.35*cos(t));
    vec3 across=mix(sideA,sideB,formation);
    vec3 up=mix(cross(tangentA,sideA),cross(tangentB,sideB),formation);
    float twist=.92*sin(2.*t-beat*.52)+.3*cos(t+beat)+.24;
    float width=mix(.172+.028*sin(t*4.-beat),.079+.03*cos(4.*t-beat),formation);
    vec2 section=turn(twist)*vec2(v*width,(.071*v*v+.014*sin(v*4.+t*3.-beat))*(1.-.57*formation));
    vec3 p=center+section.x*across+section.y*up;
    p.yz=turn((.14*sin(beat*.8)-.28*pointer.y*pointer.z)*(1.-.62*formation))*p.yz;
    p.xz=turn((.095*cos(beat)+.24*pointer.x*pointer.z)*(1.-.48*formation))*p.xz;
    p.xy=turn(.42+.075*sin(beat*.65)-formation*.18)*p.xy;
    p.xy*=.96+.07*p.z;
    float d=distance(pointer.xy,p.xy);
    p.xy+=.12*(p.xy-pointer.xy)*pointer.z*exp(-10.*d*d);
    return p;
  }
`;

  function linkProgram(vertex, fragment) {
    const program = gl.createProgram();
    for (const [type, source] of [
      [gl.VERTEX_SHADER, ribbonPath + vertex],
      [gl.FRAGMENT_SHADER, fragment],
    ]) {
      const stage = gl.createShader(type);
      gl.shaderSource(
        stage,
        "#version 300 es\nprecision highp float;\n" + palette + source,
      );
      gl.compileShader(stage);
      gl.attachShader(program, stage);
      gl.deleteShader(stage);
    }
    gl.linkProgram(program);
    return program;
  }

  // Submit both programs before querying either. Link status also covers
  // shader compilation failures, avoiding four synchronous GPU round trips.
  function createPass(program) {
    if (!gl.getProgramParameter(program, gl.LINK_STATUS))
      throw Error(gl.getProgramInfoLog(program));
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    const uniform = (name) => gl.getUniformLocation(program, name);
    gl.useProgram(program);
    gl.uniform3fv(uniform("accentColor"), accentRgb);
    return {
      program,
      vao,
      pointer: uniform("pointer"),
      time: uniform("time"),
      formation: uniform("formation"),
    };
  }
  function upload(data, width) {
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, width, gl.FLOAT, false, 0, 0);
  }

  function startArtwork() {
    const silkProgram = linkProgram(
      `
    layout(location=0) in vec2 uv;
    out vec3 pos;
    out vec2 st;
    void main(){
      st=vec2(uv.x*6.2831853,uv.y);
      pos=ribbon(st.x,st.y);
      gl_Position=vec4(pos.xy,-pos.z,1.);
    }
  `,
      `
  uniform float time, formation;
  uniform vec3 pointer;
  in vec3 pos;
  in vec2 st;
  out vec4 color;
  void main(){
    float t=st.x, v=st.y, w=abs(v);
    vec3 normal=normalize(cross(dFdx(pos),dFdy(pos)));
    float rim=pow(1.-abs(normal.z),2.);
    float phase=3.*t-time*1.65+v*.85;
    float gleam=pow(.5+.5*cos(phase),7.);
    float shine=pow(.5+.5*cos(10.*v+3.*sin(2.*t+v-time*.8)),4.);
    float tint=smoothstep(-.79,.74,pos.x+.17*sin(phase)+.22*v);
    vec3 crimson=accentColor*vec3(1.,.13,.28);
    float u=v*mix(22.,11.,formation)+.22*sin(t*4.+v*6.-time);
    float aa=max(fwidth(u),.001);
    float line=1.-smoothstep(.01,.02+aa*.65,abs(fract(u+.5)-.5));
    line=mix(line,.21,smoothstep(.42,.93,aa));
    float edge=exp(-40.*abs(w-1.));
    float fall=1.-smoothstep(1.,1.5,w);
    float outer=smoothstep(1.,1.045,w);
    vec3 lightDirection=normalize(vec3(-.5,.75,.68));
    float diffuse=abs(dot(normal,lightDirection));
    vec3 ink=mix(crimson*.44,crimson,tint*.5+.5*diffuse);
    float spec=.42*pow(diffuse,5.)+.24*gleam+.14*shine+.5*edge+.26*rim;
    spec+=.36*pointer.z*exp(-13.*dot(pos.xy-pointer.xy,pos.xy-pointer.xy));
    vec3 tone=ink*(.8+.45*line)+vec3(.5,.04,.015)*spec;
    tone=mix(tone,vec3(1.,.76,.75),min(.96,pow(spec,3.)*.86));
    float depth=smoothstep(-.58,.4,pos.z);
    float fiber=.74+.26*sin(v*61.+.9*sin(phase));
    float alpha=(.79+.13*line*fiber+.08*edge)*fall*(1.-outer)*(.64+.36*depth);
    color=vec4(tone*alpha,alpha);
  }`,
    );
    const dustProgram = linkProgram(
      `
 layout(location=0) in vec4 particle;

 uniform float size;
 out vec3 particleColor;
 out float opacity;
 float hash(float x){return fract(sin(x*12.9898)*43758.5453);}

 void main(){
   float id=float(gl_VertexID)+1.;
   vec3 seed=vec3(hash(id),hash(id+.7),hash(id+3.5));
   vec2 p=particle.xy;
   float depth=particle.z;
   float kind=particle.w;
   float pulse=sin(time*1.4+p.x*4.+p.y*3.);
   float sparkle=pow(.5+.5*sin(seed.y*60.+time*2.),8.);
   float intensity=.38+seed.z*.48+.14*pulse;
   float diameter=3.1+seed.x*1.45;
   if(kind==3.){
     // Dust follows small independent orbits.
     p+=.036*vec2(cos(time*.45+seed.y*20.),sin(time*.54+seed.z*20.));
     intensity=(.065+.55*sparkle)*(1.-smoothstep(.78,1.,depth));
     diameter=1.2+3.4*seed.x;
   }else{
     // Rotate the extruded mark in two axes, keeping the front face legible.
     vec3 v=vec3(p,.12-depth*.24);
     v.xz=turn(-.39+.09*sin(time*.72)-pointer.x*.23*pointer.z)*v.xz;
     v.yz=turn(-.29+.08*cos(time*.56)-pointer.y*.21*pointer.z)*v.yz;
     p=.785*v.xy*(1.+.09*v.z);
     p.y+=.018*sin(time*.94);
     if(kind==1.) intensity=1.08;
     if(kind==0.) intensity*=1.48;
     if(kind==2.) intensity=.22+.26*(1.-depth);
     p+=.004*(seed.xy-.5);
     if(seed.x>.963){
       p+=.15*pow(seed.z,3.)*vec2(cos(seed.y*48.+time*.45),sin(seed.y*48.+time*.45));
       intensity*=.75;
     }
   }


   float settle=smoothstep(seed.x*.38,.59+.41*seed.x,formation);
   if(kind<3. && settle<1.){
     float t=6.2831853*seed.y+time*.38;
     vec2 origin=ribbon(t,seed.z*2.-1.).xy;
     vec2 drift=vec2(cos(t*4.),sin(t*4.))*.16*sin(3.14159*settle);
     p=mix(origin,p,settle)+drift;
     intensity*=.045+.955*settle;
   }
   vec2 delta=p-pointer.xy;
   float dist=length(delta);
   float push=(1.-smoothstep(.0,.24,dist))*pointer.z*settle;
   p+=turn((seed.y-.5)*1.9)*delta/max(.001,dist)*push*(.07+.17*seed.z);
   float tint=smoothstep(-.8,.85,p.x-p.y*.6);
   vec3 tintColor=mix(silver,graphite,tint*.58);
   tintColor=mix(tintColor,silver,.28*sparkle);
   if(kind==2.)tintColor=mix(graphite,accentColor,.28);
   if(kind==1.)tintColor=mix(tintColor,silver,.86);
   particleColor=tintColor;
   opacity=min(.96,intensity*(1.+.55*push));
   gl_Position=vec4(p,0.,1.);
   gl_PointSize=max(1.6,diameter*size/649.);
 }`,

      `
 in vec3 particleColor;
 in float opacity;
 out vec4 color;
 void main(){
   vec2 v=gl_PointCoord*2.-1.;
   float r=dot(v,v);
   float strength=exp(-5.*r)+.12*(1.-smoothstep(.0,1.,r));
   float alpha=opacity*strength;
   color=vec4(particleColor*alpha,alpha);
 }`,
    );

    const particles = makeParticles(compact);
    const rows = compact ? 144 : 216;
    const cols = compact ? 18 : 24;
    const stride = cols + 1;
    const points = new Float32Array((rows + 1) * stride * 2);
    // One strip per row. WebGL 2 reserves 0xffff as the restart index.
    // This visits the same triangles in the same order as the original mesh.
    const indices = new Uint16Array(rows * 2 * stride + rows - 1);
    let index = 0;
    for (let row = 0; row <= rows; row++) {
      if (row > 0 && row < rows) indices[index++] = 0xffff;
      for (let col = 0; col <= cols; col++) {
        const vertex = row * stride + col;
        points[vertex * 2] = row / rows;
        points[vertex * 2 + 1] = (3 * col) / cols - 1.5;
        if (row < rows) {
          indices[index++] = vertex;
          indices[index++] = vertex + stride;
        }
      }
    }
    const silk = createPass(silkProgram);
    upload(points, 2);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW);
    const dust = createPass(dustProgram);
    upload(particles, 4);
    const size = gl.getUniformLocation(dust.program, "size");
    gl.enable(gl.BLEND);
    let x = 0,
      y = 0,
      tx = 0,
      ty = 0,
      strength = 0,
      hover = false;
    let seconds = 4,
      scroll = 0,
      targetScroll = 0,
      last = 0;
    let frame = 0,
      playing = false,
      visible = false,
      ready = false;
    let replay = 4;
    function bind(pass, formation) {
      gl.useProgram(pass.program);
      gl.bindVertexArray(pass.vao);
      gl.uniform3f(pass.pointer, x, y, strength);
      gl.uniform1f(pass.time, seconds);
      gl.uniform1f(pass.formation, formation);
    }
    function smooth(value) {
      const t = Math.max(0, Math.min(1, value));
      return t * t * (3 - 2 * t);
    }
    function draw() {
      const elapsed = seconds - replay;
      const cycle = replay
        ? smooth(elapsed / 1.15) * (1 - smooth((elapsed - 2) / 1.65))
        : 0;
      const formation = (1 - cycle) * (1 - scroll);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      bind(silk, formation);
      gl.enable(gl.DEPTH_TEST);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.drawElements(gl.TRIANGLE_STRIP, indices.length, gl.UNSIGNED_SHORT, 0);
      bind(dust, formation);
      gl.disable(gl.DEPTH_TEST);
      gl.uniform1f(size, canvas.width);
      gl.drawArrays(gl.POINTS, 0, particles.length / 4);
    }
    const interval = compact ? 1000 / 30 : 1000 / 60;
    function tick(now) {
      if (now - last >= interval - 1.5) {
        const dt = Math.min((now - last) / 1000, 0.1);
        last = now;
        seconds += dt;
        const ease = 1 - Math.exp(-dt * 11);
        x += (tx - x) * ease;
        y += (ty - y) * ease;
        strength += (Number(hover) - strength) * ease;
        scroll += (targetScroll - scroll) * ease;
        draw();
      }
      frame = requestAnimationFrame(tick);
    }
    function sync() {
      cancelAnimationFrame(frame);
      if (ready && playing && visible && !gl.isContextLost()) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    }
    function resize(size) {
      if (canvas.width !== size || canvas.height !== size) {
        canvas.width = canvas.height = size;
      }
      gl.viewport(0, 0, size, size);
      draw();
    }

    resize(initialSize);
    // The poster stays visible until the initial frame has finished on the GPU.
    const fence = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
    if (!fence) throw new Error("Unable to confirm the first WebGL frame");
    gl.flush();
    function reveal() {
      if (gl.isContextLost()) return;
      const result = gl.clientWaitSync(fence, 0, 0);
      if (result === gl.TIMEOUT_EXPIRED) {
        frame = requestAnimationFrame(reveal);
        return;
      }
      gl.deleteSync(fence);
      if (result === gl.WAIT_FAILED) {
        postMessage({ type: "unavailable" });
        return;
      }
      ready = true;
      postMessage({ type: "ready" });
      sync();
    }
    frame = requestAnimationFrame(reveal);

    return (message) => {
      switch (message.type) {
        case "visibility":
          visible = message.visible;
          if (ready) sync();
          break;
        case "play":
          playing = true;
          if (ready) sync();
          break;
        case "resize":
          resize(message.size);
          break;
        case "scroll":
          targetScroll = message.amount;
          break;
        case "pointer":
          tx = message.x;
          ty = message.y;
          hover = true;
          break;
        case "leave":
          hover = false;
          break;
        case "replay":
          replay = seconds;
          break;
      }
    };
  }
  return startArtwork();
}

let update;
self.onmessage = ({ data }) => {
  if (data.type === "init") {
    try {
      update = startMonogram(data.canvas, data.accent, data.compact, data.size);
    } catch (error) {
      console.warn("SB animation unavailable", error);
      postMessage({ type: "unavailable" });
    }
  } else {
    update?.(data);
  }
};
