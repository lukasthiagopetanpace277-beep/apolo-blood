(() => {
  const menu = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav-links");
  menu?.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menu.setAttribute("aria-expanded", String(open));
  });
  nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("open");
    menu?.setAttribute("aria-expanded", "false");
  }));

  const canvas = document.getElementById("core-canvas");
  if (!canvas) return;
  const gl = canvas.getContext("webgl", { alpha: true, antialias: true, powerPreference: "low-power" });
  if (!gl) {
    canvas.setAttribute("aria-label", "Visualização 3D indisponível neste navegador");
    return;
  }
  const vertex = `
    attribute vec3 aPosition;
    uniform mat4 uMatrix;
    varying vec3 vPosition;
    void main() {
      vPosition = aPosition;
      gl_Position = uMatrix * vec4(aPosition, 1.0);
    }
  `;
  const fragment = `
    precision mediump float;
    varying vec3 vPosition;
    uniform float uTime;
    void main() {
      float glow = 0.5 + 0.5 * sin(uTime + vPosition.y * 3.0);
      gl_FragColor = vec4(0.34 + glow * 0.12, 0.82 + glow * 0.12, 0.78 + glow * 0.12, 0.78);
    }
  `;
  const compile = (type, source) => {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      gl.deleteShader(shader);
      return null;
    }
    return shader;
  };
  const vs = compile(gl.VERTEX_SHADER, vertex);
  const fs = compile(gl.FRAGMENT_SHADER, fragment);
  if (!vs || !fs) return;
  const program = gl.createProgram();
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
  gl.useProgram(program);

  const vertices = new Float32Array([
    -1,-1,-1, 1,-1,-1, 1,1,-1, -1,1,-1,
    -1,-1,1, 1,-1,1, 1,1,1, -1,1,1
  ]);
  const edges = new Uint16Array([
    0,1,1,2,2,3,3,0, 4,5,5,6,6,7,7,4,
    0,4,1,5,2,6,3,7, 0,6,1,7,2,4,3,5
  ]);
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);
  const index = gl.createBuffer();
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, index);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, edges, gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, "aPosition");
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 3, gl.FLOAT, false, 0, 0);
  const matrixLocation = gl.getUniformLocation(program, "uMatrix");
  const timeLocation = gl.getUniformLocation(program, "uTime");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let frame = 0;
  let last = 0;
  let angle = 0;
  const multiply = (a,b) => {
    const out = new Float32Array(16);
    for(let c=0;c<4;c++) for(let r=0;r<4;r++)
      out[c*4+r]=a[r]*b[c*4]+a[4+r]*b[c*4+1]+a[8+r]*b[c*4+2]+a[12+r]*b[c*4+3];
    return out;
  };
  const rotation = (x,y) => {
    const cx=Math.cos(x),sx=Math.sin(x),cy=Math.cos(y),sy=Math.sin(y);
    return new Float32Array([cy,0,-sy,0,sx*sy,cx,sx*cy,0,cx*sy,-sx,cx*cy,0,0,0,0,1]);
  };
  const perspective = (f, aspect, near, far) => {
    const t=1/Math.tan(f/2), nf=1/(near-far);
    return new Float32Array([t/aspect,0,0,0,0,t,0,0,0,0,(far+near)*nf,-1,0,0,2*far*near*nf,0]);
  };
  const draw = (now) => {
    if (!canvas.isConnected) return;
    const width = Math.max(1, canvas.clientWidth * Math.min(devicePixelRatio || 1, 1.5));
    const height = Math.max(1, canvas.clientHeight * Math.min(devicePixelRatio || 1, 1.5));
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width=width; canvas.height=height; gl.viewport(0,0,width,height);
    }
    const delta = last ? Math.min((now-last)/1000, .05) : 0;
    last=now;
    if (!reduced) angle += delta * .22;
    gl.clearColor(0,0,0,0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.DEPTH_TEST);
    const model = rotation(.48 + Math.sin(angle*.55)*.08, angle);
    const view = new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,-3.2,1]);
    const mvp = multiply(perspective(1.0,width/height,.1,30),multiply(view,model));
    gl.uniformMatrix4fv(matrixLocation,false,mvp);
    gl.uniform1f(timeLocation,now*.001);
    gl.drawElements(gl.LINES,edges.length,gl.UNSIGNED_SHORT,0);
    if (!reduced) frame=requestAnimationFrame(draw);
  };
  const start = () => { cancelAnimationFrame(frame); last=0; draw(performance.now()); };
  if (reduced) draw(0); else start();
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) cancelAnimationFrame(frame);
    else if (!reduced) start();
  });
})();