"use strict";(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[870],{8870:(e,t,a)=>{a.r(t),a.d(t,{mount:()=>p});var o=a(4910),r=a(9381),n=a(9576),i=a(48),l=a(463),c=a(3687);let m=[{at:[1.445361,1.71081,-14.978613],x:[-.076005,0,-.997107],z:[.997107,0,-.076005],angle:1.82736,place:[.1,-.61,.79,2.19],video:0},{at:[-1.483699,2.165355,-20.926607],x:[-.187226,0,-.740039],z:[.969455,0,-.245268],angle:1.914626,place:[.1,-.61,.79,2.19],video:1},{at:[.418038,1.98823,-18.791658],x:[-.130327,0,.628734],z:[-.979185,0,-.202969],angle:1.832596,place:[-.5,-.5,2,2],video:2},{at:[-.974571,1.63026,-23.883684],x:[-.443204,0,.896421],z:[-.896421,0,-.443204],angle:1.82736,place:[.1,-.61,.79,2.19],video:0}],s=[89,188,39],d=[62,81,25];function v(e,t){e.uniforms.fogLight={value:t},e.vertexShader=e.vertexShader.replace("#include <common>","#include <common>\nvarying vec3 vRoom;").replace("#include <project_vertex>","#include <project_vertex>\nvRoom = transpose( mat3( viewMatrix ) ) * mvPosition.xyz + cameraPosition;"),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
      varying vec3 vRoom;
      uniform highp sampler3D fogLight;
      vec3 throughFog( vec3 color ) {
        vec3 low = vec3( -19.66, 0.03, 11.43 ), size = vec3( 12.4, 5.0, 16.2 );
        vec3 from = vec3( cameraPosition.x, cameraPosition.y, - cameraPosition.z ), to = vec3( vRoom.x, vRoom.y, - vRoom.z );
        vec3 ray = to - from;
        ray += vec3( lessThan( abs( ray ), vec3( 1e-5 ) ) ) * 1e-5;
        vec3 a = ( low - from ) / ray, b = ( low + size - from ) / ray, near = min( a, b ), far = max( a, b );
        float start = max( 0.0, max( near.x, max( near.y, near.z ) ) ), end = min( 1.0, min( far.x, min( far.y, far.z ) ) );
        if ( end <= start ) return color;
        float jitter = fract( 52.9829189 * fract( dot( gl_FragCoord.xy, vec2( 0.06711056, 0.00583715 ) ) ) );
        vec3 light = vec3( 0.0 );
        for ( int i = 0; i < 16; i ++ ) {
          vec3 at = ( from + ray * mix( start, end, ( float( i ) + jitter ) / 16.0 ) - low ) / size;
          light += texture( fogLight, at.xzy ).rgb;
        }
        float depth = ( end - start ) * length( ray );
        return color * exp( - 0.02 * depth ) + light / 16.0 * depth * 0.018 * 0.0796;
      }`).replace("#include <opaque_fragment>","#include <opaque_fragment>\ngl_FragColor.rgb = throughFog( gl_FragColor.rgb );")}function p(e,t,a){let p=new r.JeP({canvas:e,antialias:!0});p.toneMapping=o.FV,p.toneMappingExposure=.6;let u=new o.Z58,f=new o.ubm(66,1,.05,90);f.position.set(-6.7,1.6,30);let g=new n.Z(f,e),h=new r.BdL(p),x=h.fromScene(new i.l,.04);h.dispose(),u.environment=x.texture;let w=new o.dYF(null,...d);Object.assign(w,{type:o.ix0,minFilter:o.k6q,magFilter:o.k6q});let y=new o.nWS(960,540,{type:o.ix0,generateMipmaps:!0,minFilter:o.$_I}),b=new o.ubm;b.layers.set(1);let k={mirror:{value:y.texture},mirrorMatrix:{value:new o.kn4}},z=new o.Pq0;function M(){f.getWorldDirection(z),b.position.set(f.position.x,-f.position.y,f.position.z),b.up.set(0,-1,0),b.lookAt(b.position.x+z.x,b.position.y-z.y,b.position.z+z.z),b.projectionMatrix.copy(f.projectionMatrix),b.projectionMatrixInverse.copy(f.projectionMatrixInverse),b.updateMatrixWorld(),k.mirrorMatrix.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(b.projectionMatrix).multiply(b.matrixWorldInverse),p.setRenderTarget(y),p.render(u,b),p.setRenderTarget(null),p.render(u,f)}let _=[],L=new Uint8Array,F="loading",S=!1,j=new Set;function R(e){for(let t of("ready"===e&&M(),F=e,j.clear(),_))"walking"===e?t.play().catch(()=>{}):t.pause();t(e)}function $(e,t=0){let a=document.createElement("video");Object.assign(a,{src:"/ta-lam-ta/room/"+e,muted:!0,loop:!0,playsInline:!0}),a.currentTime=t,_.push(a);let r=new o.Nv2(a);return r.colorSpace=o.er$,r}function C(){u.traverse(e=>{if(e instanceof o.eaF){for(let t of(e.geometry.dispose(),Object.values(e.material)))t instanceof o.gPd&&t.dispose();e.material.dispose()}})}Promise.all([new c.B().setMeshoptDecoder(l.f).loadAsync("/ta-lam-ta/room/room.glb",e=>{!S&&e.total&&a(Math.round(e.loaded/e.total*100))}),...["walk.bin","fog.bin"].map(e=>fetch("/ta-lam-ta/room/"+e).then(t=>{if(!t.ok)throw Error(e+" "+t.status);return t.arrayBuffer()}))]).then(([e,t,a])=>{if(u.add(e.scene),S)return C();L=new Uint8Array(t),w.image.data=new Uint16Array(a),w.needsUpdate=!0;let r=s.map(e=>Object.assign($("chieu.mp4",e/30),{flipY:!0})),n=new Map;e.scene.traverse(t=>{if(!(t instanceof o.eaF))return;if(t.material instanceof o._4j){let a="_film"in t.geometry.attributes,n=t.material.name.startsWith("White concreate"),i="White concreate wall texture"===t.material.name;a&&(t.material=t.material.clone()),n&&t.material.normalMap&&(t.material.normalMap.anisotropy=8),t.material.onBeforeCompile=t=>{var l,c,s;let d,p,u;l=a?r:void 0,c=n?e.scene.userData.lamps:void 0,s=i?k:void 0,d=e=>`vec${e.length}( ${e.map(e=>e.toFixed(6)).join(", ")} )`,p="",l&&(l.forEach((e,a)=>t.uniforms["film"+a]={value:e}),t.vertexShader=t.vertexShader.replace("#include <common>","#include <common>\nattribute vec4 _film;\nvarying vec4 vFilm;").replace("#include <project_vertex>","#include <project_vertex>\nvFilm = _film;"),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
      varying vec4 vFilm;
      uniform sampler2D film0, film1, film2;
      vec3 beam( sampler2D film, float power, vec3 at, vec3 x, vec3 z, float zoom, vec4 place ) {
        vec3 ray = vRoom - at;
        float depth = - dot( ray, z );
        vec2 uv = ( vec2( dot( ray, x ), ray.y ) * zoom / max( depth, 0.001 ) + 0.5 ) * place.zw + place.xy;
        if ( depth <= 0.0 || uv.x < 0.0 || uv.y < 0.0 || uv.x > 1.0 || uv.y > 1.0 ) return vec3( 0.0 );
        vec3 c = texture2D( film, uv ).rgb;
        return c * dot( c, vec3( 0.2126, 0.7152, 0.0722 ) ) * power * power * 4096.0;
      }`),p=m.map((e,t)=>`bakedLight += beam( film${e.video}, vFilm.${"xyzw"[t]}, ${d(e.at)}, ${d(e.x)}, ${d(e.z)}, ${(.5/Math.tan(e.angle/2)).toFixed(6)}, ${d(e.place)} );`).join("\n")),u="reflectedLight.indirectSpecular * bakedGloss * ( 1.0 - roughnessFactor * metalnessFactor )",c&&(u="concreteGloss( normal, normalize( vViewPosition ), 0.3 )",t.uniforms.lamps={value:c.flatMap(e=>[new o.IUQ(...e.slice(0,4)),new o.IUQ(...e.slice(4))])},s&&Object.assign(t.uniforms,s),t.fragmentShader=t.fragmentShader.replace("void main() {",`uniform vec4 lamps[ ${2*c.length} ];
      ${s?"uniform sampler2D mirror; uniform mat4 mirrorMatrix;":""}
      vec3 concreteGloss( vec3 n, vec3 v, float rough ) {
        mat3 toRoom = transpose( mat3( viewMatrix ) );
        n = toRoom * n;
        v = toRoom * v;
        float nv = max( dot( n, v ), 0.01 );
        vec3 light = vec3( 0.0 );
        for ( int i = 0; i < ${c.length}; i ++ ) {
          vec4 at = lamps[ i * 2 ], down = lamps[ i * 2 + 1 ];
          vec3 l = at.xyz - vRoom;
          float d = length( l );
          l /= d;
          float nl = dot( n, l ), e = at.w * - dot( l, down.xyz ) * nl / ( d * d );
          if ( nl <= 0.0 || e < 0.002 ) continue;
          vec3 h = normalize( l + v );
          float alpha = min( 1.0, sqrt( pow4( rough ) + pow2( down.w / d * 0.5 ) ) );
          light += e * F_Schlick( vec3( 0.04 ), 1.0, saturate( dot( v, h ) ) ) * V_GGX_SmithCorrelated( alpha, nl, nv ) * D_GGX( alpha, saturate( dot( n, h ) ) );
        }
        light *= vec3( 1.0, 0.95, 0.77 ) * vColor.a;
        ${s?`vec4 at = mirrorMatrix * vec4( vRoom, 1.0 );
        vec2 uv = at.xy / at.w + n.xz * 0.15;
        vec3 seen = vec3( 0.0 );
        float sum = 0.0;
        // x\xea dịch theo từng điểm ảnh để vết nho\xe8 kh\xf4ng lộ \xf4 vu\xf4ng
        vec2 grain = vec2( fract( 52.9829189 * fract( dot( gl_FragCoord.xy, vec2( 0.06711056, 0.00583715 ) ) ) ), fract( 52.9829189 * fract( dot( gl_FragCoord.yx, vec2( 0.06711056, 0.00583715 ) ) ) ) ) - 0.5;
        for ( int i = -3; i <= 3; i ++ ) for ( int j = -1; j <= 1; j ++ ) {
          vec2 q = vec2( float( j ), float( i ) ) + grain;
          float w = exp( - q.y * q.y * 0.2 - q.x * q.x * 0.7 );
          seen += w * min( textureLod( mirror, uv + q * vec2( 0.05, 0.09 ), 5.0 ).rgb, vec3( 4.0 ) );
          sum += w;
        }
        light += 0.7 * seen / sum * EnvironmentBRDF( n, v, vec3( 0.04 ), 1.0, rough );`:""}
        return light;
      }
      void main() {`)),t.fragmentShader=t.fragmentShader.replace("#include <color_fragment>","").replace("#include <opaque_fragment>",`#if defined( USE_COLOR_ALPHA ) || defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
      vec3 bakedLight = vColor.rgb * vColor.rgb * 64.0;
    #else
      vec3 bakedLight = vec3( 0.3 );
    #endif
    ${p}
    ${s?`// \xe1nh s\xe1ng t\xednh sẵn cho s\xe0n phẳng: mặt sần nghi\xeang về ph\xeda n\xe0o th\xec s\xe1ng tối theo ph\xeda đ\xf3
    vec3 bump = transpose( mat3( viewMatrix ) ) * normal;
    bakedLight *= max( 0.4, 1.0 + 2.5 * ( bump.x + bump.z ) );`:""}
    float bakedGloss = dot( bakedLight, vec3( 0.2126, 0.7152, 0.0722 ) );
    outgoingLight = totalEmissiveRadiance
      + diffuseColor.rgb * bakedLight * mix( 1.0, roughnessFactor, metalnessFactor )
      + ${u};
    #include <opaque_fragment>`),v(t,w)},t.material.customProgramCacheKey=()=>["baked",a,n,i].join(),!i&&(a||n||/^(Rock|sasso|Material\.0(31|35|40|44)$)/.test(t.material.name))&&t.layers.enable(1)}let{video:a,shine:i}=t.material.userData;if(a){let e;n.has(a)||n.set(a,((e=$(a)).flipY=!1,e.wrapS=e.wrapT=o.GJx,new o.V9B({map:e,side:o.$EB}))),t.material.dispose(),t.material=n.get(a)}i&&t.layers.enable(1),i&&(t.material.onBeforeCompile=e=>{v(e,w),function(e,[t,a]){e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight = ${t.toFixed(1)} * mix( vec3( ${a.toFixed(4)} ), vec3( 1.0 ), outgoingLight * 0.9667 + 0.005 );
    #include <opaque_fragment>`)}(e,i)}),i&&(t.material.customProgramCacheKey=()=>"shine"+i)}),R("ready")}).catch(e=>{console.error(e),S||R("preview")});let E=new AbortController,P={signal:E.signal};function q(){f.aspect=innerWidth/innerHeight,f.updateProjectionMatrix(),p.setPixelRatio(Math.min(devicePixelRatio,1.5)),p.setSize(innerWidth,innerHeight,!1),M()}g.addEventListener("lock",()=>R("walking")),g.addEventListener("unlock",()=>{"walking"===F&&R("paused")}),document.addEventListener("pointerlockerror",()=>R("paused"),P),window.addEventListener("blur",()=>{j.clear(),g.isLocked&&g.unlock()},P),window.addEventListener("keydown",e=>{"walking"===F&&(e.preventDefault(),j.add(e.code),"Escape"===e.code&&(R("paused"),g.unlock()))},P),window.addEventListener("keyup",e=>j.delete(e.code),P),q(),window.addEventListener("resize",q,P);let A=(e,t)=>Number(j.has(e)||j.has(t)),D=(e,t)=>{let a=Math.floor((e- -21)/.1),o=Math.floor((t- -28)/.1);return a>=0&&a<400&&o>=0&&t<31.4&&0===L[400*o+a]},O=(e,t)=>{for(let a=0;a<16;a++){let o=a*Math.PI/8;if(!D(e+.25*Math.cos(o),t+.25*Math.sin(o)))return!1}return!0},G=performance.now();return p.setAnimationLoop(e=>{let t=Math.min(.05,(e-G)/1e3);if(G=e,"walking"===F){let e=A("KeyD","ArrowRight")-A("KeyA","ArrowLeft"),a=A("KeyW","ArrowUp")-A("KeyS","ArrowDown"),o=3*t/Math.max(1,Math.hypot(e,a)),r=f.position,n=r.x,i=r.z;g.moveRight(e*o),g.moveForward(a*o),O(r.x,i)||(r.x=n),O(r.x,r.z)||(r.z=i),M()}}),{start:()=>{Promise.resolve(e.requestPointerLock()).catch(()=>R("paused"))},dispose:()=>{for(let t of(S=!0,E.abort(),p.setAnimationLoop(null),g.dispose(),document.pointerLockElement===e&&document.exitPointerLock(),C(),_))t.pause(),t.removeAttribute("src");x.dispose(),w.dispose(),y.dispose(),p.dispose()}}}}}]);