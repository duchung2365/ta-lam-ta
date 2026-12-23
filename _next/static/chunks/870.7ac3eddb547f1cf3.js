"use strict";(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[870],{8870:(e,t,a)=>{a.r(t),a.d(t,{mount:()=>u});var o=a(4910),r=a(9381),n=a(9576),i=a(48),l=a(463),c=a(1029),m=a(7914);let s=[{at:[1.445361,1.71081,-14.978613],x:[-.076005,0,-.997107],z:[.997107,0,-.076005],angle:1.82736,place:[.1,-.61,.79,2.19],video:0},{at:[-1.483699,2.165355,-20.926607],x:[-.187226,0,-.740039],z:[.969455,0,-.245268],angle:1.914626,place:[.1,-.61,.79,2.19],video:1},{at:[.418038,1.98823,-18.791658],x:[-.130327,0,.628734],z:[-.979185,0,-.202969],angle:1.832596,place:[-.5,-.5,2,2],video:2},{at:[-.974571,1.63026,-23.883684],x:[-.443204,0,.896421],z:[-.896421,0,-.443204],angle:1.82736,place:[.1,-.61,.79,2.19],video:0}],d=[89,188,39],v=[62,81,25];function p(e,t){e.uniforms.fogLight={value:t},e.vertexShader=e.vertexShader.replace("#include <common>","#include <common>\nvarying vec3 vRoom;").replace("#include <project_vertex>","#include <project_vertex>\nvRoom = transpose( mat3( viewMatrix ) ) * mvPosition.xyz + cameraPosition;"),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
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
      }`).replace("#include <opaque_fragment>","#include <opaque_fragment>\ngl_FragColor.rgb = throughFog( gl_FragColor.rgb );")}function u(e,t,a){let u=new r.JeP({canvas:e,antialias:!0});u.toneMapping=o.FV,u.toneMappingExposure=.6;let f=new o.Z58,h=new o.ubm(66,1,.05,90);h.position.set(-6.7,1.6,30);let g=new n.Z(h,e),x=new r.BdL(u),w=x.fromScene(new i.l,.04);x.dispose(),f.environment=w.texture;let y=new o.dYF(null,...v);Object.assign(y,{type:o.ix0,minFilter:o.k6q,magFilter:o.k6q});let b=new o.nWS(960,540,{type:o.ix0,generateMipmaps:!0,minFilter:o.$_I}),L=new o.ubm;L.layers.set(1);let k={mirror:{value:b.texture},mirrorMatrix:{value:new o.kn4}},M=new o.Pq0,z=new o.V9B({side:o.$EB,toneMapped:!1});function _(){h.getWorldDirection(M),L.position.set(h.position.x,-h.position.y,h.position.z),L.up.set(0,-1,0),L.lookAt(L.position.x+M.x,L.position.y-M.y,L.position.z+M.z),L.projectionMatrix.copy(h.projectionMatrix),L.projectionMatrixInverse.copy(h.projectionMatrixInverse),L.updateMatrixWorld(),k.mirrorMatrix.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(L.projectionMatrix).multiply(L.matrixWorldInverse),u.setRenderTarget(b),z.color.set("#ff1004").multiplyScalar(7),u.render(f,L),z.color.set("#ff6a30"),u.setRenderTarget(null),u.render(f,h)}let S=[],F=new Uint8Array,R="loading",j=!1,$=new Set;function C(e){for(let t of("ready"===e&&_(),R=e,$.clear(),S))"walking"===e?t.play().catch(()=>{}):t.pause();t(e)}function E(e,t=0){let a=document.createElement("video");Object.assign(a,{src:"/ta-lam-ta/room/"+e,muted:!0,loop:!0,playsInline:!0}),a.currentTime=t,S.push(a);let r=new o.Nv2(a);return r.colorSpace=o.er$,r}function P(){f.traverse(e=>{if(e instanceof o.eaF){for(let t of(e.geometry.dispose(),Object.values(e.material)))t instanceof o.gPd&&t.dispose();e.material.dispose()}})}Promise.all([new c.B().setMeshoptDecoder(l.f).loadAsync("/ta-lam-ta/room/room.glb",e=>{!j&&e.total&&a(Math.round(e.loaded/e.total*100))}),...["walk.bin","fog.bin"].map(e=>fetch("/ta-lam-ta/room/"+e).then(t=>{if(!t.ok)throw Error(e+" "+t.status);return t.arrayBuffer()}))]).then(([e,t,a])=>{if(f.add(e.scene),j)return P();F=new Uint8Array(t),y.image.data=new Uint16Array(a),y.needsUpdate=!0;let n=d.map(e=>Object.assign(E("chieu.mp4",e/30),{flipY:!0})),i=new Map;e.scene.traverse(t=>{if(!(t instanceof o.eaF))return;if(t.material instanceof o._4j){let a="_film"in t.geometry.attributes,r=t.material.name.startsWith("White concreate"),i="White concreate wall texture"===t.material.name;a&&(t.material=t.material.clone()),r&&t.material.normalMap&&(t.material.normalMap.anisotropy=8);let l=t.material instanceof o.uSd&&t.material.transmission>0;l&&(t.material.envMapIntensity=.15),t.material.onBeforeCompile=t=>{if(!l){var c,m,d;let l,v,u;c=a?n:void 0,m=r?e.scene.userData.lamps:void 0,d=i?k:void 0,l=e=>`vec${e.length}( ${e.map(e=>e.toFixed(6)).join(", ")} )`,v="",c&&(c.forEach((e,a)=>t.uniforms["film"+a]={value:e}),t.vertexShader=t.vertexShader.replace("#include <common>","#include <common>\nattribute vec4 _film;\nvarying vec4 vFilm;").replace("#include <project_vertex>","#include <project_vertex>\nvFilm = _film;"),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
      varying vec4 vFilm;
      uniform sampler2D film0, film1, film2;
      vec3 beam( sampler2D film, float power, vec3 at, vec3 x, vec3 z, float zoom, vec4 place ) {
        vec3 ray = vRoom - at;
        float depth = - dot( ray, z );
        vec2 uv = ( vec2( dot( ray, x ), ray.y ) * zoom / max( depth, 0.001 ) + 0.5 ) * place.zw + place.xy;
        if ( depth <= 0.0 || uv.x < 0.0 || uv.y < 0.0 || uv.x > 1.0 || uv.y > 1.0 ) return vec3( 0.0 );
        vec3 c = texture2D( film, uv ).rgb;
        return c * dot( c, vec3( 0.2126, 0.7152, 0.0722 ) ) * power * power * 4096.0;
      }`),v=s.map((e,t)=>`bakedLight += beam( film${e.video}, vFilm.${"xyzw"[t]}, ${l(e.at)}, ${l(e.x)}, ${l(e.z)}, ${(.5/Math.tan(e.angle/2)).toFixed(6)}, ${l(e.place)} );`).join("\n")),u="reflectedLight.indirectSpecular * bakedGloss * ( 1.0 - roughnessFactor * metalnessFactor )",m&&(u="concreteGloss( normal, normalize( vViewPosition ), 0.3, reflectedLight )",t.uniforms.lamps={value:m.flatMap(e=>[new o.IUQ(...e.slice(0,4)),new o.IUQ(...e.slice(4))])},d&&Object.assign(t.uniforms,d),t.fragmentShader=t.fragmentShader.replace("void main() {",`uniform vec4 lamps[ ${2*m.length} ];
      ${d?"uniform sampler2D mirror; uniform mat4 mirrorMatrix;":""}
      vec3 concreteGloss( vec3 n, vec3 v, float rough, ReflectedLight reflectedLight ) {
        mat3 toRoom = transpose( mat3( viewMatrix ) );
        n = toRoom * n;
        v = toRoom * v;
        float nv = max( dot( n, v ), 0.01 );
        vec3 light = vec3( 0.0 );
        for ( int i = 0; i < ${m.length}; i ++ ) {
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
        light *= vec3( 1.0, 0.95, 0.77 ) * vColor.a * ${d?"1.0":"1.5"};
        ${d?`vec4 at = mirrorMatrix * vec4( vRoom, 1.0 );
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
        light += 0.6 * seen / sum * EnvironmentBRDF( n, v, vec3( 0.04 ), 1.0, rough );`:`// tường h\xe0nh lang bắt \xe1nh m\xe0n h\xecnh ở cuối lối đi (ảnh chụp quanh từ giữa h\xe0nh lang)
        light += ( vRoom.x < - 6.7 ? 0.15 : 0.95 ) * reflectedLight.indirectSpecular * smoothstep( 4.2, 1.6, vRoom.y ) * smoothstep( 9.0, 12.0, vRoom.z ) * step( - 13.0, vRoom.x );`}
        return light;
      }
      void main() {`)),t.fragmentShader=t.fragmentShader.replace("#include <color_fragment>","").replace("#include <opaque_fragment>",`#if defined( USE_COLOR_ALPHA ) || defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
      vec3 bakedLight = vColor.rgb * vColor.rgb * 64.0;
    #else
      vec3 bakedLight = vec3( 0.3 );
    #endif
    ${v}
    ${m&&!d?`// tường: chỉnh theo số đo so với ảnh Blender (h\xe0nh lang b\xean tr\xe1i, cửa h\xe0ng, ph\xf2ng vải)
    bakedLight *= vRoom.z > 10.0 ? ( vRoom.x < - 6.7 ? 0.38 : 1.0 ) : 1.6;`:""}
    ${d?`// \xe1nh s\xe1ng t\xednh sẵn cho s\xe0n phẳng: mặt sần nghi\xeang về ph\xeda n\xe0o th\xec s\xe1ng tối theo ph\xeda đ\xf3
    vec3 bump = transpose( mat3( viewMatrix ) ) * normal;
    bakedLight *= max( 0.4, 1.0 + 2.5 * ( bump.x + bump.z ) );`:""}
    float bakedGloss = dot( bakedLight, vec3( 0.2126, 0.7152, 0.0722 ) );
    outgoingLight = totalEmissiveRadiance
      + 0.88 * diffuseColor.rgb * bakedLight * mix( 1.0, roughnessFactor, metalnessFactor )
      + ${u};
    #include <opaque_fragment>`),p(t,y)}},t.material.customProgramCacheKey=()=>["baked",a,r,i,l].join(),!i&&(a||r||/^(Rock|sasso|Material\.0(31|35|40|44)$)/.test(t.material.name))&&t.layers.enable(1)}if("Material.035"===t.material.name){let e=(0,m.ec)(new o.LoY().setIndex(t.geometry.index).setAttribute("position",t.geometry.attributes.position));e.computeVertexNormals(),t.geometry=e,t.material=z,z.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <begin_vertex>","vec3 transformed = position + normal * 0.012;")}}let{video:a,shine:r}=t.material.userData;if(a){let e;i.has(a)||i.set(a,((e=E(a)).flipY=!1,e.wrapS=e.wrapT=o.GJx,new o.V9B({map:e,side:o.$EB}))),t.material.dispose(),t.material=i.get(a)}r&&t.layers.enable(1),r&&(t.material.onBeforeCompile=e=>{p(e,y),function(e,[t,a]){e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight = ${t.toFixed(1)} * mix( vec3( ${a.toFixed(4)} ), vec3( 1.0 ), outgoingLight * 0.9667 + 0.005 );
    #include <opaque_fragment>`)}(e,r)}),r&&(t.material.customProgramCacheKey=()=>"shine"+r)});let l=new r.o6l(256,{type:o.ix0}),c=new o.F1T(.1,100,l);c.position.set(-6.7,1.6,16),c.update(u,f);let v=new r.BdL(u),h=v.fromCubemap(l.texture).texture;e.scene.traverse(e=>{e instanceof o.eaF&&"White concreate wall texture.001"===e.material.name&&(e.material.envMap=h)}),v.dispose(),l.dispose(),C("ready")}).catch(e=>{console.error(e),j||C("preview")});let q=new AbortController,A={signal:q.signal};function D(){h.aspect=innerWidth/innerHeight,h.updateProjectionMatrix(),u.setPixelRatio(Math.min(devicePixelRatio,1.5)),u.setSize(innerWidth,innerHeight,!1),_()}g.addEventListener("lock",()=>C("walking")),g.addEventListener("unlock",()=>{"walking"===R&&C("paused")}),document.addEventListener("pointerlockerror",()=>C("paused"),A),window.addEventListener("blur",()=>{$.clear(),g.isLocked&&g.unlock()},A),window.addEventListener("keydown",e=>{"walking"===R&&(e.preventDefault(),$.add(e.code),"Escape"===e.code&&(C("paused"),g.unlock()))},A),window.addEventListener("keyup",e=>$.delete(e.code),A),D(),window.addEventListener("resize",D,A);let B=(e,t)=>Number($.has(e)||$.has(t)),I=(e,t)=>{let a=Math.floor((e- -21)/.1),o=Math.floor((t- -28)/.1);return a>=0&&a<400&&o>=0&&t<31.4&&0===F[400*o+a]},O=(e,t)=>{for(let a=0;a<16;a++){let o=a*Math.PI/8;if(!I(e+.25*Math.cos(o),t+.25*Math.sin(o)))return!1}return!0},W=performance.now();return u.setAnimationLoop(e=>{let t=Math.min(.05,(e-W)/1e3);if(W=e,"walking"===R){let e=B("KeyD","ArrowRight")-B("KeyA","ArrowLeft"),a=B("KeyW","ArrowUp")-B("KeyS","ArrowDown"),o=3*t/Math.max(1,Math.hypot(e,a)),r=h.position,n=r.x,i=r.z;g.moveRight(e*o),g.moveForward(a*o),O(r.x,i)||(r.x=n),O(r.x,r.z)||(r.z=i),_()}}),{start:()=>{Promise.resolve(e.requestPointerLock()).catch(()=>C("paused"))},dispose:()=>{for(let t of(j=!0,q.abort(),u.setAnimationLoop(null),g.dispose(),document.pointerLockElement===e&&document.exitPointerLock(),P(),S))t.pause(),t.removeAttribute("src");w.dispose(),y.dispose(),b.dispose(),u.dispose()}}}}}]);