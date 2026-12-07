import{o as e,r as t,t as n}from"./index-BID7QNlX.js";import{_ as r,a as i,c as a,f as o,g as s,p as c,r as l,s as u,t as d,v as f,x as p,y as m}from"./dist-CWoQoDvq.js";var h=e(t(),1),g=n();function _(e,t,n=1){let r=(90-e)*(Math.PI/180),i=(t+180)*(Math.PI/180);return new p(-n*Math.sin(r)*Math.cos(i),n*Math.cos(r),n*Math.sin(r)*Math.sin(i))}var v=`
  varying vec2 vUv; varying vec3 vN;
  void main() { vUv = uv; vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`,y=`
  uniform sampler2D dayMap; uniform sampler2D nightMap;
  varying vec2 vUv; varying vec3 vN;
  void main() {
    vec3 n = normalize(vN);
    float facing = clamp(n.z, 0.0, 1.0);
    vec3 day = texture2D(dayMap, vUv).rgb;
    float lights = texture2D(nightMap, vUv).r;
    float land = smoothstep(0.02, 0.12, day.r + day.g - day.b * 0.9);
    vec3 base = mix(vec3(0.001, 0.002, 0.008), vec3(0.006, 0.012, 0.034), land) + day * vec3(0.006, 0.010, 0.02);
    vec3 city = vec3(1.0, 0.66, 0.30) * pow(lights, 1.6) * 2.0;
    float rim = pow(1.0 - facing, 4.0);
    vec3 col = base + city * (0.4 + 0.6 * facing) + vec3(0.20, 0.30, 1.0) * rim * 0.55;
    gl_FragColor = vec4(col, 1.0);
  }
`,b=`
  varying vec3 vN;
  void main() {
    float i = pow(max(0.64 - dot(normalize(vN), vec3(0.0, 0.0, 1.0)), 0.0), 2.2);
    gl_FragColor = vec4(0.30, 0.42, 1.0, 1.0) * i * 1.1;
  }
`,x=`
  uniform float uTime; uniform float uOffset; uniform vec3 uColor;
  varying vec2 vUv;
  void main() {
    float t = fract(uTime * 0.22 + uOffset);
    float d = vUv.x - t;
    float head = smoothstep(0.18, 0.0, abs(d)) * step(d, 0.0) + smoothstep(0.02, 0.0, abs(d));
    float base = 0.22;
    gl_FragColor = vec4(uColor * (base + head * 2.2), base + head);
  }
`,S=`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`;function C({a:e,b:t,i:n,mobile:i}){let a=(0,h.useMemo)(()=>{let n=_(e[0],e[1],1.005),r=_(t[0],t[1],1.005),a=n.distanceTo(r),o=n.clone().add(r).multiplyScalar(.5).normalize().multiplyScalar(1+a*.38),s=n.clone().lerp(o,.66).normalize().multiplyScalar(o.length()),l=r.clone().lerp(o,.66).normalize().multiplyScalar(o.length()),u=new c(n,s,l,r);return new m(u,i?48:80,.006,6,!1)},[e,t,i]),s=(0,h.useMemo)(()=>new r({uniforms:{uTime:{value:0},uOffset:{value:n*.137%1},uColor:{value:new o(n%3==0?`#3ee6d0`:n%3==1?`#34d399`:`#8e9bff`)}},vertexShader:S,fragmentShader:x,transparent:!0,depthWrite:!1,blending:2}),[n]);return u(({clock:e})=>{s.uniforms.uTime.value=e.elapsedTime}),(0,g.jsx)(`mesh`,{geometry:a,material:s})}function w({lat:e,lon:t,i:n,c:r=1}){let i=1+Math.min(r,8)*.14,a=(0,h.useRef)(),o=(0,h.useMemo)(()=>_(e,t,1.004),[e,t]),c=(0,h.useMemo)(()=>new s().setFromUnitVectors(new p(0,0,1),o.clone().normalize()),[o]);return u(({clock:e})=>{let t=(e.elapsedTime*.6+n*.29)%1;a.current.scale.setScalar(.4+t*1.6),a.current.material.opacity=(1-t)*.8}),(0,g.jsxs)(`group`,{position:o,quaternion:c,children:[(0,g.jsxs)(`mesh`,{children:[(0,g.jsx)(`circleGeometry`,{args:[.016*i,16]}),(0,g.jsx)(`meshBasicMaterial`,{color:`#d9fff6`,toneMapped:!1})]}),(0,g.jsxs)(`mesh`,{ref:a,children:[(0,g.jsx)(`ringGeometry`,{args:[.022*i,.03*i,24]}),(0,g.jsx)(`meshBasicMaterial`,{color:`#3ee6d0`,transparent:!0,depthWrite:!1,toneMapped:!1})]})]})}function T({mobile:e}){let[t,n]=a(f,[`/passitfoward-preview/landing/textures/earth_atmos_2048.jpg`,`/passitfoward-preview/landing/textures/earth_lights_2048.jpg`]),i=(0,h.useMemo)(()=>new r({uniforms:{dayMap:{value:t},nightMap:{value:n}},vertexShader:v,fragmentShader:y}),[t,n]),o=e?64:112;return(0,g.jsx)(`mesh`,{material:i,children:(0,g.jsx)(`sphereGeometry`,{args:[1,o,o/2]})})}function E({mobile:e,drag:t,places:n}){let i=(0,h.useRef)(),a=(0,h.useMemo)(()=>new r({vertexShader:v,fragmentShader:b,side:1,blending:2,transparent:!0,depthWrite:!1}),[]),o=(0,h.useMemo)(()=>n.slice(1,9).map(e=>[n[0],e]),[n]);return u((e,n)=>{let r=Math.min(n,.05),a=t.current;a.down||(a.vy*=.04**r,a.vx*=.04**r,a.ty+=a.vy*r+(a.idle?.09*r:0),a.tx+=a.vx*r),a.tx=Math.max(-.7,Math.min(.7,a.tx)),a.ry+=(a.ty-a.ry)*(1-Math.exp(-r*10)),a.rx+=(a.tx-a.rx)*(1-Math.exp(-r*10)),i.current.rotation.set(.28+a.rx,a.ry,0),window.__pifGlobe={ry:a.ry,rx:a.rx}}),(0,g.jsxs)(`group`,{ref:i,children:[(0,g.jsx)(h.Suspense,{fallback:(0,g.jsxs)(`mesh`,{children:[(0,g.jsx)(`sphereGeometry`,{args:[1,48,24]}),(0,g.jsx)(`meshBasicMaterial`,{color:`#060b1c`})]}),children:(0,g.jsx)(T,{mobile:e})}),(0,g.jsx)(`mesh`,{material:a,scale:1.06,children:(0,g.jsx)(`sphereGeometry`,{args:[1,64,32]})}),n.map((e,t)=>(0,g.jsx)(w,{lat:e.lat,lon:e.lon,i:t,c:e.c},e.city)),o.map(([t,n],r)=>(0,g.jsx)(C,{a:[t.lat,t.lon],b:[n.lat,n.lon],i:r,mobile:e},t.city+n.city))]})}function D({places:e=[]}){let t=typeof window<`u`&&(window.innerWidth<768||window.matchMedia(`(pointer: coarse)`).matches),n=(0,h.useRef)(),[r,a]=(0,h.useState)(!1),o=(0,h.useRef)({down:!1,x:0,y:0,ry:-1.75,ty:-1.75,rx:0,tx:0,vx:0,vy:0,idle:!0,last:0});return(0,h.useEffect)(()=>{let e=n.current,t=new IntersectionObserver(([e])=>a(e.isIntersecting),{rootMargin:`200px`});t.observe(e);let r=o.current,i,s=t=>{r.down=!0,r.idle=!1,r.x=t.clientX,r.y=t.clientY,r.vx=r.vy=0,r.last=performance.now(),clearTimeout(i),e.classList.add(`grabbing`),t.pointerType===`mouse`&&e.setPointerCapture?.(t.pointerId)},c=t=>{if(!r.down)return;let n=performance.now(),i=Math.max(1,n-r.last)/1e3,a=(t.clientX-r.x)/e.clientWidth*3.4,o=(t.clientY-r.y)/e.clientHeight*2.4;r.ty+=a,r.vy=a/i,t.pointerType===`mouse`&&(r.tx+=o,r.vx=o/i),r.x=t.clientX,r.y=t.clientY,r.last=n},l=()=>{r.down&&(r.down=!1,e.classList.remove(`grabbing`),r.vy=Math.max(-6,Math.min(6,r.vy)),r.vx=Math.max(-4,Math.min(4,r.vx)),i=setTimeout(()=>{r.idle=!0},2500))};return e.addEventListener(`pointerdown`,s),window.addEventListener(`pointermove`,c),window.addEventListener(`pointerup`,l),window.addEventListener(`pointercancel`,l),()=>{t.disconnect(),clearTimeout(i),e.removeEventListener(`pointerdown`,s),window.removeEventListener(`pointermove`,c),window.removeEventListener(`pointerup`,l),window.removeEventListener(`pointercancel`,l)}},[]),(0,g.jsx)(`div`,{ref:n,className:`globe-canvas`,role:`img`,"aria-label":`Interactive globe. Drag to spin.`,children:(0,g.jsxs)(i,{frameloop:r?`always`:`never`,dpr:t?[1,1.5]:[1,2],camera:{position:[0,0,t?3.75:3.45],fov:38},gl:{antialias:!0,alpha:!1,powerPreference:`high-performance`},children:[(0,g.jsx)(`color`,{attach:`background`,args:[`#05060f`]}),(0,g.jsx)(E,{mobile:t,drag:o,places:e}),(0,g.jsx)(l,{multisampling:0,children:(0,g.jsx)(d,{intensity:t?.7:.85,luminanceThreshold:.62,luminanceSmoothing:.3,mipmapBlur:!0})})]})})}export{D as default};