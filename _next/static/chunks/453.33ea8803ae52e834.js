"use strict";(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[453],{9453:(e,t,a)=>{a.r(t),a.d(t,{mount:()=>u});var n=a(4910),o=a(9381),r=a(9576),i=a(48),l=a(463),c=a(1029),s=a(7914);let m=JSON.parse("[[-13.169,4.716,-16.712,500,0,-1,0,0.15009841],[-13.169,4.716,-16.712,50,-0.835,-0.534,0.132,0.24958217],[-13.169,4.716,-16.712,100,-0.389,-0.104,-0.915,0.24958217],[-13.169,4.716,-16.712,500,0.791,-0.538,0.29,0.24958217],[-13.169,4.716,-16.712,30,0.453,-0.769,-0.451,0.24958217],[-13.169,4.716,-16.712,100,-0.337,-0.88,0.335,0.24958217],[-16.147,4.797,-23.085,500,0,-1,0,0.15009841],[-16.147,4.797,-23.085,50,-0.835,-0.534,0.132,0.24958217],[-16.147,4.797,-23.085,100,-0.351,-0.857,-0.377,0.24958217],[-16.147,4.797,-23.085,500,0.584,-0.79,0.187,0.24958217],[-16.147,4.797,-23.085,30,0.453,-0.769,-0.451,0.24958217],[-16.147,4.797,-23.085,100,-0.337,-0.88,0.335,0.24958217],[-11.809,4.472,-23.206,500,0,-1,0,0.15009841],[-11.809,4.472,-23.206,50,-0.835,-0.534,0.132,0.24958217],[-11.809,4.472,-23.206,100,-0.159,-0.964,-0.214,0.24958217],[-11.809,4.472,-23.206,500,0.136,-0.974,0.183,0.24958217],[-11.809,4.472,-23.206,30,0.453,-0.769,-0.451,0.24958217],[-11.809,4.472,-23.206,100,-0.337,-0.88,0.335,0.24958217]]"),d=[{at:[1.445361,1.71081,-14.978613],x:[-.076005,0,-.997107],z:[.997107,0,-.076005],angle:1.82736,place:[.1,-.61,.79,2.19],video:0,power:507},{at:[-1.483699,2.165355,-20.926607],x:[-.187226,0,-.740039],z:[.969455,0,-.245268],angle:1.914626,place:[.1,-.61,.79,2.19],video:1,power:12680},{at:[.418038,1.98823,-18.791658],x:[-.130327,0,.628734],z:[-.979185,0,-.202969],angle:1.832596,place:[-.5,-.5,2,2],video:2,power:1267.7},{at:[-.974571,1.63026,-23.883684],x:[-.443204,0,.896421],z:[-.896421,0,-.443204],angle:1.82736,place:[.1,-.61,.79,2.19],video:0,power:507}],h={"Material.003":[1,.836],"Material.005":[.65,.836],"Material.017":[.814,1]},v={"White concreate wall texture":[2,.85],blank:[1.2,1],"Material.026":[5,1],"Material.005":[1,.8],"White concreate wall texture.001":[1,.92]},p=n.cj9.degToRad(17),x=[89,188,39],f=[62,81,25];function g(e,t){e.uniforms.fogLight={value:t},e.vertexShader=e.vertexShader.replace("#include <common>","#include <common>\nvarying vec3 vRoom;").replace("#include <project_vertex>","#include <project_vertex>\nvRoom = transpose( mat3( viewMatrix ) ) * mvPosition.xyz + cameraPosition;"),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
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
        float clear = 1.0, part = ( end - start ) * length( ray ) / 16.0;
        for ( int i = 0; i < 16; i ++ ) {
          vec3 at = ( from + ray * mix( start, end, ( float( i ) + jitter ) / 16.0 ) - low ) / size;
          vec4 air = texture( fogLight, at.xzy );
          clear *= exp( - air.a * part );
          light += air.rgb * air.a * 0.125 * part * clear;
        }
        return color * clear + light;
      }`).replace("#include <opaque_fragment>","#include <opaque_fragment>\ngl_FragColor.rgb = throughFog( gl_FragColor.rgb );")}function u(e,t,a){let u=new o.JeP({canvas:e,antialias:!0,stencil:!0});u.toneMapping=n.FV,u.toneMappingExposure=.6;let w=new n.Z58,b=new n.ubm(66,1,.05,90);b.position.set(-6.7,1.6,30);let y=new r.Z(b,e),M=new o.BdL(u),k=M.fromScene(new i.l,.04);M.dispose(),w.environment=k.texture;let F=new n.dYF(null,...f);Object.assign(F,{type:n.ix0,minFilter:n.k6q,magFilter:n.k6q});let z=new n.nWS(960,540,{type:n.ix0,generateMipmaps:!0,minFilter:n.$_I}),R=new n.ubm;R.layers.set(1);let $={mirror:{value:z.texture},mirrorMatrix:{value:new n.kn4}},S=new n.Pq0,_=new n.nWS(4096,4096,{depthTexture:new n.VCu(4096,4096,n.bkx)}),L=new n.nWS(1536,768,{depthTexture:new n.VCu(1536,768,n.bkx)}),C=new n.V9B({side:n.$EB,toneMapped:!1});function j(){b.getWorldDirection(S),R.position.set(b.position.x,-b.position.y,b.position.z),R.up.set(0,-1,0),R.lookAt(R.position.x+S.x,R.position.y-S.y,R.position.z+S.z),R.projectionMatrix.copy(b.projectionMatrix),R.projectionMatrixInverse.copy(b.projectionMatrixInverse),R.updateMatrixWorld(),$.mirrorMatrix.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(R.projectionMatrix).multiply(R.matrixWorldInverse),u.setRenderTarget(z),C.color.set("#ff1004").multiplyScalar(9),u.render(w,R),C.color.set("#ff6a30"),u.setRenderTarget(null),u.render(w,b)}let B=[],q=new Uint8Array,P="loading",E=!1,W=new Set;function T(e){for(let t of("ready"===e&&j(),P=e,W.clear(),B))"walking"===e?t.play().catch(()=>{}):t.pause();t(e)}function D(e,t=0){let a=document.createElement("video");Object.assign(a,{src:"/ta-lam-ta/room/"+e,muted:!0,loop:!0,playsInline:!0}),a.currentTime=t,B.push(a);let o=new n.Nv2(a);return o.colorSpace=n.er$,o}function A(){w.traverse(e=>{if(e instanceof n.eaF){for(let t of(e.geometry.dispose(),Object.values(e.material)))t instanceof n.gPd&&t.dispose();e.material.dispose()}})}Promise.all([new c.B().setMeshoptDecoder(l.f).loadAsync("/ta-lam-ta/room/room.glb",e=>{!E&&e.total&&a(Math.round(e.loaded/e.total*100))}),...["walk.bin","fog.bin"].map(e=>fetch("/ta-lam-ta/room/"+e).then(t=>{if(!t.ok)throw Error(e+" "+t.status);return t.arrayBuffer()}))]).then(([e,t,a])=>{if(w.add(e.scene),E)return A();q=new Uint8Array(t),F.image.data=new Uint16Array(a),F.needsUpdate=!0;let r=x.map(e=>Object.assign(D("chieu.mp4",e/30),{flipY:!0})),i=new Map;for(let t of["Plane035","Plane036"])e.scene.getObjectByName(t).visible=!1;w.add(function(){let e=new n.bdM(13.6-10.5,4.98,480,12),t=e.attributes.position,a=[];for(let e=0;e<t.count;e++){let n=t.getX(e),o=.5-t.getY(e)/4.98,r=27*n+1.3*Math.sin(4.1*n)+.7*Math.sin(9.7*n+1)+.15*o*Math.sin(13*n);t.setZ(e,(.045+.035*o)*Math.sin(r));let i=.004+(.004+.012*o)*(.5+.5*Math.sin(r+.7))**2;a.push(i,i,.95*i)}e.setAttribute("color",new n.qtW(a,3));let o=new n.eaF(e,new n.V9B({vertexColors:!0,side:n.$EB,toneMapped:!1}));return o.position.set(12.05,2.5,-11.15),o.layers.enable(1),o}()),e.scene.traverse(t=>{if(!(t instanceof n.eaF))return;if(t.material instanceof n._4j){let a="_film"in t.geometry.attributes,o=t.material.name.startsWith("White concreate"),i="White concreate wall texture"===t.material.name;a&&(t.material=t.material.clone()),"Material.005"===t.material.name&&(Object.assign(t.material,{alphaToCoverage:!0,blending:n.bCz,blendSrc:n.qad,blendDst:n.ojh,blendSrcAlpha:n.ojh,blendDstAlpha:n.qad}),t.material.defines.NET="",Object.assign(t.material,{stencilWrite:!0,stencilRef:1,stencilZPass:n.kG0}),t.renderOrder=1),o&&t.material.normalMap&&(t.material.normalMap.anisotropy=8);let l=t.material instanceof n.uSd&&t.material.transmission>0;l&&(t.material.envMapIntensity=.15),t.material.onBeforeCompile=c=>{l||(!function(e,t,a,o,r){let i=e=>`vec${e.length}( ${e.map(e=>e.toFixed(6)).join(", ")} )`,l="";if(a){a.maps.forEach((t,a)=>e.uniforms["film"+a]={value:t}),e.uniforms.filmShadow={value:a.shadow};let[o,r]=a.cloth??[0,1];"Material.005"===t&&(e.uniforms.beamShadow={value:a.beams},e.uniforms.beams={value:m.flatMap(e=>[new n.IUQ(...e.slice(0,4)),new n.IUQ(...e.slice(4,7),Math.cos(e[7]/2))])},e.fragmentShader=e.fragmentShader.replace("void main() {",`uniform highp sampler2D beamShadow;
      uniform vec4 beams[ ${2*m.length} ];
      // x: s\xe1ng tới mặt đang nh\xecn, y: mặt kia
      vec2 narrowBeams( vec3 n ) {
        vec2 sum = vec2( 0.0 );
        for ( int i = 0; i < ${m.length}; i ++ ) {
          vec4 at = beams[ i * 2 ], aim = beams[ i * 2 + 1 ];
          vec3 ray = vRoom - at.xyz;
          float far = length( ray ), c = dot( ray, aim.xyz ) / far;
          if ( c <= aim.w || far < 0.5 ) continue; // s\xe1t đ\xe8n th\xec \xe1nh s\xe1ng t\xednh sẵn đ\xe3 đủ
          float edge = smoothstep( aim.w, 1.0, c );
          vec3 x = normalize( cross( vec3( 0.0, 0.0, 1.0 ), - aim.xyz ) ), y = cross( - aim.xyz, x );
          float depth = far * c;
          vec2 cell = ( vec2( dot( ray, x ), dot( ray, y ) ) / depth * ${(.5/Math.tan(p/2)).toFixed(6)} + 0.5 ) * 256.0 - 0.5, part = fract( cell );
          float z01 = ( 12.0 - 0.3600 / ( depth - 0.05 ) ) / 11.9700;
          vec4 open;
          for ( int k = 0; k < 4; k ++ ) open[ k ] = step( z01, texelFetch( beamShadow, ivec2( clamp( floor( cell ) + vec2( k & 1, k >> 1 ), 0.0, 255.0 ) ) + ivec2( i % 6, i / 6 ) * 256, 0 ).r );
          // mỗi lớp lưới ph\xeda trước để lọt 30% \xe1nh s\xe1ng qua lỗ, thường l\xe0 hai lớp (một nếp gấp)
          float seen = mix( 0.1, 1.0, mix( mix( open.x, open.y, part.x ), mix( open.z, open.w, part.x ), part.y ) );
          float nl = - dot( n, ray ) / far, light = 3.79 * at.w * edge * seen * abs( nl ) / ( far * far );
          if ( nl > 0.0 ) sum.x += light; else sum.y += light;
        }
        return sum;
      }
      void main() {`)),e.vertexShader=e.vertexShader.replace("#include <common>","#include <common>\nattribute float _film;\nvarying float vFilm;"+(a.cloth?"\nattribute vec4 _behind;\nvarying vec3 vBehind;":"")).replace("#include <project_vertex>","#include <project_vertex>\nvFilm = _film;"+(a.cloth?"\nvBehind = _behind.rgb;":"")),e.fragmentShader=e.fragmentShader.replace("void main() {",`varying float vFilm;
      ${a.cloth?"varying vec3 vBehind;":""}
      uniform sampler2D film0, film1, film2;
      uniform highp sampler2D filmShadow; // b\xf3ng của 4 m\xe1y chiếu, gh\xe9p 2 x 2
      float glassFresnel( float c, float eta ) {
        c = abs( c );
        float g = eta * eta - 1.0 + c * c;
        if ( g <= 0.0 ) return 1.0;
        g = sqrt( g );
        float a = ( g - c ) / ( g + c ), b = ( c * ( g + c ) - 1.0 ) / ( c * ( g - c ) + 1.0 );
        return 0.5 * a * a * ( 1.0 + b * b );
      }
      vec3 beam( sampler2D film, float power, vec3 at, vec3 x, vec3 z, float zoom, vec4 place, vec2 tile, vec3 n, vec3 v ) {
        vec3 l = at - vRoom;
        float far2 = dot( l, l );
        l /= sqrt( far2 );
        float nl = dot( n, l );
        ${o?"":"if ( nl <= 0.0 ) return vec3( 0.0 );"}
        vec3 ray = vRoom + n * sign( nl ) * 0.02 - at;
        float depth = - dot( ray, z );
        vec2 spot = vec2( dot( ray, x ), ray.y ) * zoom / max( depth, 0.001 );
        vec2 uv = ( spot + 0.5 ) * place.zw + place.xy;
        if ( depth <= 0.05 || length( spot ) > 0.499 || uv.x < 0.0 || uv.y < 0.0 || uv.x > 1.0 || uv.y > 1.0 ) return vec3( 0.0 );
        float z01 = ( 25.0 - 1.2500 / ( depth - 0.01 ) ) / 24.9500;
        vec2 cell = ( spot + 0.5 ) * 2048.0 - 0.5, part = fract( cell );
        vec4 open;
        for ( int i = 0; i < 4; i ++ ) {
          vec2 texel = clamp( floor( cell ) + vec2( i & 1, i >> 1 ), 0.0, 2047.0 ) + tile * 2048.0;
          open[ i ] = step( z01, texelFetch( filmShadow, ivec2( texel ), 0 ).r );
        }
        float seen = mix( mix( open.x, open.y, part.x ), mix( open.z, open.w, part.x ), part.y );
        if ( seen <= 0.0 ) return vec3( 0.0 );
        // hệ số đo từ tấm vải thử trong Blender (\xe1nh dội nhiều lần trong vải), chia sẵn m\xe0u vải 0.8 * 0.88 nh\xe2n ở cuối
        float extra = ( gl_FrontFacing ? 0.95 + 0.2 * ( 1.0 - saturate( dot( n, v ) ) ) : 1.4 ) / 0.704;
        float amount = nl * ${(1-o).toFixed(3)};
        ${o?`if ( nl < 0.0 ) {
          // \xe1nh xuy\xean qua mặt nh\xe1m (Walter 2007), chiết suất 1.5 như Principled trong Blender
          float ol = gl_FrontFacing ? 1.5 : 1.0, ov = 2.5 - ol, nv = max( dot( n, v ), 0.02 );
          vec3 h = - normalize( ol * l + ov * v );
          if ( dot( h, n ) < 0.0 ) h = - h;
          float lh = dot( l, h ), vh = dot( v, h ), a = ${(r*r).toFixed(4)};
          float bend = ol * lh + ov * vh;
          float fresnel = glassFresnel( vh, ol / ov );
          // kh\xf4ng loại g\xf3c qu\xe1 xi\xean: Blender cũng để vậy, sinh ra đường viền tối quanh v\xf9ng s\xe1ng
          amount = extra * ${o.toFixed(3)} * PI * abs( lh * vh ) * ol * ol * ( 1.0 - fresnel ) * D_GGX( a, saturate( dot( n, h ) ) ) * 4.0 * V_GGX_SmithCorrelated( a, - nl, nv ) * - nl / ( bend * bend );
        } else {
          // \xe1nh phản xạ; nh\xecn từ mặt trong th\xec phản xạ to\xe0n phần khi đủ xi\xean
          vec3 h = normalize( l + v );
          float fresnel = glassFresnel( dot( v, h ), gl_FrontFacing ? 1.5 : 1.0 / 1.5 );
          amount += extra * PI * fresnel * D_GGX( ${(r*r).toFixed(4)}, saturate( dot( n, h ) ) ) * V_GGX_SmithCorrelated( ${(r*r).toFixed(4)}, nl, max( dot( n, v ), 0.02 ) ) * nl;
        }`:""}
        vec3 c = sRGBTransferEOTF( texture2D( film, uv ) ).rgb; // three chỉ tự giải m\xe3 video ở map
        float bright = dot( c, vec3( 0.2126, 0.7152, 0.0722 ) );
        return c * bright * power * vFilm * seen * amount / far2;
      }
      void main() {`),l="mat3 filmRoom = transpose( mat3( viewMatrix ) ); vec3 filmN = filmRoom * normal, filmV = normalize( cameraPosition - vRoom );\n"+d.map((e,t)=>`bakedLight += beam( film${e.video}, ${e.power.toFixed(1)}, ${i(e.at)}, ${i(e.x)}, ${i(e.z)}, ${(.5/Math.tan(e.angle/2)).toFixed(6)}, ${i(e.place)}, vec2( ${1&t}, ${t>>1} ), filmN, filmV );`).join("\n")}let c="reflectedLight.indirectSpecular * bakedGloss * ( 1.0 - roughnessFactor * metalnessFactor )";o&&(c="concreteGloss( normal, normalize( vViewPosition ), 0.3, reflectedLight )",e.uniforms.lamps={value:o.flatMap(e=>[new n.IUQ(...e.slice(0,4)),new n.IUQ(...e.slice(4))])},r&&Object.assign(e.uniforms,r),e.fragmentShader=e.fragmentShader.replace("void main() {",`uniform vec4 lamps[ ${2*o.length} ];
      ${r?"uniform sampler2D mirror; uniform mat4 mirrorMatrix;":""}
      vec3 concreteGloss( vec3 n, vec3 v, float rough, ReflectedLight reflectedLight ) {
        mat3 toRoom = transpose( mat3( viewMatrix ) );
        n = toRoom * n;
        v = toRoom * v;
        float nv = max( dot( n, v ), 0.01 );
        vec3 light = vec3( 0.0 );
        for ( int i = 0; i < ${o.length}; i ++ ) {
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
        light *= vec3( 1.0, 0.95, 0.77 ) * vColor.a * ${r?"( vRoom.z < - 11.0 && vRoom.x > - 6.5 ? 0.0 : 1.0 )":"1.5"}; // ph\xf2ng LED kh\xf4ng c\xf3 đ\xe8n trần
        ${r?`vec4 at = mirrorMatrix * vec4( vRoom, 1.0 );
        vec2 uv = at.xy / at.w + n.xz * 0.15;
        vec3 seen = vec3( 0.0 );
        float sum = 0.0;
        // x\xea dịch theo từng điểm ảnh để vết nho\xe8 kh\xf4ng lộ \xf4 vu\xf4ng
        vec2 grain = vec2( fract( 52.9829189 * fract( dot( gl_FragCoord.xy, vec2( 0.06711056, 0.00583715 ) ) ) ), fract( 52.9829189 * fract( dot( gl_FragCoord.yx, vec2( 0.06711056, 0.00583715 ) ) ) ) ) - 0.5;
        for ( int i = -3; i <= 3; i ++ ) for ( int j = -1; j <= 1; j ++ ) {
          vec2 q = vec2( float( j ), float( i ) ) + grain;
          float w = exp( - q.y * q.y * 0.2 - q.x * q.x * 0.7 );
          vec3 c = textureLod( mirror, uv + q * vec2( 0.05, 0.09 ), 5.0 ).rgb;
          // ph\xf2ng vải tối: gh\xecm b\xf3ng của m\xe0n h\xecnh ph\xf2ng b\xean lọt qua khe, vẫn giữ dải đ\xe8n đỏ (gần như kh\xf4ng c\xf3 xanh l\xe1)
          seen += w * ( vRoom.z < - 11.0 && vRoom.x < - 6.5 ? c / max( 1.0, c.g * 2.0 ) : min( c, vec3( vRoom.z < - 11.0 ? 12.0 : 4.0 ) ) );
          sum += w;
        }
        light += 0.6 * seen / sum * EnvironmentBRDF( n, v, vec3( 0.04 ), 1.0, rough );`:`// tường h\xe0nh lang bắt \xe1nh m\xe0n h\xecnh ở cuối lối đi (ảnh chụp quanh từ giữa h\xe0nh lang)
        light += ( vRoom.x < - 6.7 ? 0.15 : 0.95 ) * reflectedLight.indirectSpecular * smoothstep( 4.2, 1.6, vRoom.y ) * smoothstep( 9.0, 12.0, vRoom.z ) * step( - 13.0, vRoom.x );`}
        return light;
      }
      void main() {`)),e.fragmentShader=e.fragmentShader.replace("#include <color_fragment>","").replace("#include <opaque_fragment>",`#if defined( USE_COLOR_ALPHA ) || defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
      vec3 bakedLight = vColor.rgb * vColor.rgb * 64.0;
    #else
      vec3 bakedLight = vec3( 0.3 );
    #endif
    ${a?.cloth?`// vải: phần dội lại từ mặt đang nh\xecn v\xe0 phần xuy\xean từ mặt kia, t\xednh từ c\xf4ng thức vật liệu đ\xe3 khớp với Blender
    float slant = 1.0 - saturate( dot( normal, normalize( vViewPosition ) ) );
    vec3 behind = vBehind * vBehind * 64.0;
    ${"Material.005"===t?"vec2 narrow = narrowBeams( transpose( mat3( viewMatrix ) ) * normal );\n    bakedLight += gl_FrontFacing ? narrow.x : narrow.y;\n    behind += gl_FrontFacing ? narrow.y : narrow.x;":""}
    bakedLight = ( gl_FrontFacing
      ? bakedLight * ${(.02+.8*(1-a.cloth[0])).toFixed(3)} + behind * ${(.15+.76*a.cloth[0]).toFixed(3)} * ( 1.0 + 0.45 * slant )
      : behind * ( ${(.06+1.1*(1-a.cloth[0])).toFixed(3)} + 0.72 * slant ) + bakedLight * ${(.86*a.cloth[0]).toFixed(3)} * ( 1.0 - 0.5 * slant ) ) * ${1===a.cloth[0]?"1.2":"1.42"};`:""}
    ${t in v?`if ( vRoom.z < - 11.0 ) bakedLight *= vRoom.x > - 6.5 ? ${v[t][0].toFixed(2)} : ${v[t][1].toFixed(2)};`:""}
    ${l}
    #ifdef NET
      // vải lưới: sợi k\xedn, lỗ hở như Color Ramp trong Blender; nh\xecn xa th\xec lấy độ k\xedn trung b\xecnh
      vec4 weave = texture2D( map, vMapUv );
      vec2 texel = fwidth( vMapUv ) * vec2( textureSize( map, 0 ) );
      diffuseColor.a = mix( 1.0 - smoothstep( 0.677, 0.741, dot( weave.rgb, vec3( 0.2126, 0.7152, 0.0722 ) ) ), 0.693, smoothstep( 1.0, 4.0, max( texel.x, texel.y ) ) );
    #endif
    ${o&&!r?`// tường: chỉnh theo số đo so với ảnh Blender (h\xe0nh lang b\xean tr\xe1i, cửa h\xe0ng, ph\xf2ng vải)
    bakedLight *= vRoom.z > 10.0 ? ( vRoom.x < - 6.7 ? 0.38 : 1.0 ) : vRoom.z < - 11.0 ? 1.2 : 1.6;`:""}
    ${r?`// \xe1nh s\xe1ng t\xednh sẵn cho s\xe0n phẳng: mặt sần nghi\xeang về ph\xeda n\xe0o th\xec s\xe1ng tối theo ph\xeda đ\xf3
    vec3 bump = transpose( mat3( viewMatrix ) ) * normal;
    bakedLight *= max( 0.4, 1.0 + 2.5 * ( bump.x + bump.z ) );`:""}
    float bakedGloss = dot( bakedLight, vec3( 0.2126, 0.7152, 0.0722 ) );
    outgoingLight = totalEmissiveRadiance
      + 0.88 * diffuseColor.rgb * bakedLight * mix( 1.0, roughnessFactor, metalnessFactor )
      + ${c};
    #include <opaque_fragment>`)}(c,t.material.name,a?{maps:r,shadow:_.depthTexture,beams:L.depthTexture,cloth:h[t.material.name]}:void 0,o?e.scene.userData.lamps:void 0,i?$:void 0),g(c,F))},t.material.customProgramCacheKey=()=>["baked",a,o,i,l,t.material.name in h||t.material.name in v?t.material.name:""].join(),!i&&(a||o||/^(Rock|sasso|Material\.0(07|26|31|35|36|40|44)$|blank$|Concrete Wall$)/.test(t.material.name))&&t.layers.enable(1)}if("Cube054"===t.name&&(t.material=new n.V9B({color:"#0c0c0c",toneMapped:!1})),"Material.035"===t.material.name){let e=(0,s.ec)(new n.LoY().setIndex(t.geometry.index).setAttribute("position",t.geometry.attributes.position));e.computeVertexNormals(),t.geometry=e,t.material=C,C.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <begin_vertex>","vec3 transformed = position + normal * 0.012;")}}let{video:a,shine:o}=t.material.userData;if(a){let e;i.has(a)||i.set(a,((e=D(a)).flipY=!1,e.wrapS=e.wrapT=n.GJx,new n.V9B({map:e,side:n.$EB}))),t.material.dispose(),t.material=i.get(a)}o&&t.layers.enable(1),o&&(t.material.onBeforeCompile=e=>{g(e,F),function(e,[t,a]){e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight = ${t.toFixed(1)} * mix( vec3( ${a.toFixed(4)} ), vec3( 1.0 ), outgoingLight * 0.9667 + 0.005 );
    #include <opaque_fragment>`)}(e,o)}),o&&(t.material.customProgramCacheKey=()=>"shine"+o)}),w.overrideMaterial=new n.V9B({side:n.$EB,colorWrite:!1}),u.autoClear=!1,u.setRenderTarget(_),u.clear(),d.forEach((e,t)=>{let a=new n.ubm(n.cj9.radToDeg(e.angle),1,.05,25),o=new n.Pq0(...e.x);a.matrixWorldAutoUpdate=!1,a.matrixWorld.makeBasis(o.divideScalar(o.lengthSq()),new n.Pq0(0,1,0),new n.Pq0(...e.z)).setPosition(...e.at),a.matrixWorldInverse.copy(a.matrixWorld).invert(),_.viewport.set((1&t)*2048,(t>>1)*2048,2048,2048),u.setRenderTarget(_),u.render(w,a)}),u.setRenderTarget(L),u.clear(),m.forEach(([e,t,a,,o,r,i],l)=>{let c=new n.ubm(n.cj9.radToDeg(p),1,.03,12);c.up.set(0,0,1),c.position.set(e,t,a),c.lookAt(e+o,t+r,a+i),L.viewport.set(l%6*256,256*Math.floor(l/6),256,256),u.setRenderTarget(L),u.render(w,c)}),u.setRenderTarget(null),u.autoClear=!0,w.overrideMaterial.dispose(),w.overrideMaterial=null;let l=new o.o6l(256,{type:n.ix0}),c=new n.F1T(.1,100,l);c.position.set(-6.7,1.6,16),c.update(u,w);let f=new o.BdL(u),b=f.fromCubemap(l.texture).texture;e.scene.traverse(e=>{e instanceof n.eaF&&/^(White concreate wall texture\.001|Material\.013)$/.test(e.material.name)&&(e.material.envMap=b)}),f.dispose(),l.dispose();let y=new n.V9B({toneMapped:!1,depthTest:!1,depthWrite:!1,stencilWrite:!0,stencilRef:1,stencilFunc:n.jsO}),M=[];for(let t of(e.scene.traverse(e=>{if(!(e instanceof n.eaF)||!/^Material\.0(28|30|33|42)$/.test(e.material.name))return;let t=new n.NRn().setFromObject(e).getCenter(new n.Pq0);t.z<-11&&t.x<-6.5&&M.push(e)}),M)){let e=new n.eaF(t.geometry,y);e.renderOrder=2,t.add(e)}T("ready")}).catch(e=>{console.error(e),E||T("preview")});let G=new AbortController,O={signal:G.signal};function I(){b.aspect=innerWidth/innerHeight,b.updateProjectionMatrix(),u.setPixelRatio(Math.min(devicePixelRatio,1.5)),u.setSize(innerWidth,innerHeight,!1),j()}y.addEventListener("lock",()=>T("walking")),y.addEventListener("unlock",()=>{"walking"===P&&T("paused")}),document.addEventListener("pointerlockerror",()=>T("paused"),O),window.addEventListener("blur",()=>{W.clear(),y.isLocked&&y.unlock()},O),window.addEventListener("keydown",e=>{"walking"===P&&(e.preventDefault(),W.add(e.code),"Escape"===e.code&&(T("paused"),y.unlock()))},O),window.addEventListener("keyup",e=>W.delete(e.code),O),I(),window.addEventListener("resize",I,O);let V=(e,t)=>Number(W.has(e)||W.has(t)),N=(e,t)=>{let a=Math.floor((e- -21)/.1),n=Math.floor((t- -28)/.1);return a>=0&&a<400&&n>=0&&t<31.4&&0===q[400*n+a]},U=(e,t)=>{for(let a=0;a<16;a++){let n=a*Math.PI/8;if(!N(e+.25*Math.cos(n),t+.25*Math.sin(n)))return!1}return!0},X=performance.now();return u.setAnimationLoop(e=>{let t=Math.min(.05,(e-X)/1e3);if(X=e,"walking"===P){let e=V("KeyD","ArrowRight")-V("KeyA","ArrowLeft"),a=V("KeyW","ArrowUp")-V("KeyS","ArrowDown"),n=3*t/Math.max(1,Math.hypot(e,a)),o=b.position,r=o.x,i=o.z;y.moveRight(e*n),y.moveForward(a*n),U(o.x,i)||(o.x=r),U(o.x,o.z)||(o.z=i),j()}}),{start:()=>{Promise.resolve(e.requestPointerLock()).catch(()=>T("paused"))},dispose:()=>{for(let t of(E=!0,G.abort(),u.setAnimationLoop(null),y.dispose(),document.pointerLockElement===e&&document.exitPointerLock(),A(),B))t.pause(),t.removeAttribute("src");k.dispose(),F.dispose(),z.dispose(),u.dispose()}}}}}]);