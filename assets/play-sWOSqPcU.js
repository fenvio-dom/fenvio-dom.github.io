import{c as Yt}from"./site-Sqf4d5SV.js";import{c as Kr,N as bt,S as Yr,C as et,R as qr,V as pt,w as Gn,M as kt,F as hr,W as si,a as Ot,b as at,L as Zt,H as En,U as Ft,D as At,B as Et,d as en,e as Be,f as Sn,p as $r,E as Zr,g as ft,P as Jt,A as Qr,h as Rn,i as Rt,j as mn,k as Qn,l as tn,m as nn,n as mr,o as Jr,q as Ht,r as _n,s as jr,t as ea,u as qt,O as ta,v as na,x as ia,y as ra,z as aa,G as oa,I as sa,J as ca,K as la,Q as fa,T as da,X as ua,Y as pa,Z as ha,_ as ma,$ as _a,a0 as ga,a1 as va,a2 as bn,a3 as Vt,a4 as cn,a5 as Ea,a6 as jt,a7 as Sa,a8 as Ma,a9 as Ta,aa as xa,ab as _r,ac as Aa,ad as Ra,ae as ba,af as gr,ag as ze,ah as Ca,ai as Pa,aj as wa,ak as Ct,al as vr,am as un,an as ct,ao as Er,ap as Nt,aq as xt,ar as gn,as as Sr,at as Mr,au as Tr,av as rn,aw as La,ax as Ua,ay as Da,az as ya,aA as xr,aB as It,aC as Ia,aD as Na,aE as Oa,aF as Ar,aG as Fa,aH as Rr,aI as br,aJ as Cn,aK as Pn,aL as wn,aM as Ln,aN as Je,aO as ci,aP as li,aQ as fi,aR as di,aS as ui,aT as pi,aU as hi,aV as mi,aW as _i,aX as gi,aY as vi,aZ as Ei,a_ as Si,a$ as Mi,b0 as Ti,b1 as xi,b2 as Ai,b3 as Ri,b4 as bi,b5 as Ci,b6 as Pi,b7 as wi,b8 as Li,b9 as Ui,ba as Di,bb as yi,bc as Ii,bd as Ni,be as Hn,bf as Vn,bg as zn,bh as kn,bi as Wn,bj as Xn,bk as Kn,bl as Ba,bm as Oi,bn as Ga,bo as pn,bp as Ha,bq as Fi,br as Bi,bs as Gi,bt as Yn,bu as qn,bv as Va,bw as Cr,bx as za,by as Mn,bz as ka,bA as Wa,bB as Pr,bC as Jn,bD as Hi,bE as wr,bF as Vi,bG as Lr,bH as an,bI as Wt,bJ as Xa,bK as Ur,bL as Ka,bM as Ya,bN as qa,bO as zi,bP as ut,bQ as $a,bR as Dr,bS as Za,bT as Qa,bU as Ja,bV as ja,bW as eo,bX as to,bY as no,bZ as io,b_ as ro,b$ as ao,c0 as oo,c1 as so,c2 as co,c3 as lo,c4 as fo,c5 as uo,c6 as po,c7 as vn,c8 as yr,c9 as ho,ca as mo,cb as _o,cc as go,cd as vo,ce as Eo,cf as So,cg as ki,ch as Mo,ci as Un,cj as To,ck as xo,cl as Ao,cm as Ro,cn as bo,co as Dn}from"./three-core-QjAhyrKk.js";function Co(e,n){let t=!0,i=-1,s=Promise.resolve();function a(u){t&&u.revision>i&&(i=u.revision,e({food:u.food,energy:u.energy,joy:u.joy}))}const d=Yt?.channel("shared-puppy").on("postgres_changes",{event:"UPDATE",schema:"public",table:"puppy"},u=>a(u.new)).subscribe();function f(u){s=s.then(async()=>{if(!t||!Yt)return;const A=u?await Yt.rpc("care",{action:u}).single():await Yt.from("puppy").select("food,energy,joy,revision").single();if(t){if(A.error||!A.data)throw new Error("Save unavailable");a(A.data),n(!1)}}).catch(()=>{t&&n(!0)})}f();const g=setInterval(()=>{!document.hidden&&!document.querySelector("dialog[open]")&&f("tick")},15e3);return{push:f,close(){t=!1,clearInterval(g),d&&Yt?.removeChannel(d)}}}function Ir(){let e=null,n=!1,t=null,i=null;function s(a,d){t(a,d),i=e.requestAnimationFrame(s)}return{start:function(){n!==!0&&t!==null&&(i=e.requestAnimationFrame(s),n=!0)},stop:function(){e.cancelAnimationFrame(i),n=!1},setAnimationLoop:function(a){t=a},setContext:function(a){e=a}}}function Po(e){const n=new WeakMap;function t(f,g){const u=f.array,A=f.usage,S=u.byteLength,M=e.createBuffer();e.bindBuffer(g,M),e.bufferData(g,u,A),f.onUploadCallback();let E;if(u instanceof Float32Array)E=e.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)E=e.HALF_FLOAT;else if(u instanceof Uint16Array)f.isFloat16BufferAttribute?E=e.HALF_FLOAT:E=e.UNSIGNED_SHORT;else if(u instanceof Int16Array)E=e.SHORT;else if(u instanceof Uint32Array)E=e.UNSIGNED_INT;else if(u instanceof Int32Array)E=e.INT;else if(u instanceof Int8Array)E=e.BYTE;else if(u instanceof Uint8Array)E=e.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)E=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:M,type:E,bytesPerElement:u.BYTES_PER_ELEMENT,version:f.version,size:S}}function i(f,g,u){const A=g.array,S=g.updateRanges;if(e.bindBuffer(u,f),S.length===0)e.bufferSubData(u,0,A);else{S.sort((E,I)=>E.start-I.start);let M=0;for(let E=1;E<S.length;E++){const I=S[M],T=S[E];T.start<=I.start+I.count+1?I.count=Math.max(I.count,T.start+T.count-I.start):(++M,S[M]=T)}S.length=M+1;for(let E=0,I=S.length;E<I;E++){const T=S[E];e.bufferSubData(u,T.start*A.BYTES_PER_ELEMENT,A,T.start,T.count)}g.clearUpdateRanges()}g.onUploadCallback()}function s(f){return f.isInterleavedBufferAttribute&&(f=f.data),n.get(f)}function a(f){f.isInterleavedBufferAttribute&&(f=f.data);const g=n.get(f);g&&(e.deleteBuffer(g.buffer),n.delete(f))}function d(f,g){if(f.isInterleavedBufferAttribute&&(f=f.data),f.isGLBufferAttribute){const A=n.get(f);(!A||A.version<f.version)&&n.set(f,{buffer:f.buffer,type:f.type,bytesPerElement:f.elementSize,version:f.version});return}const u=n.get(f);if(u===void 0)n.set(f,t(f,g));else if(u.version<f.version){if(u.size!==f.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,f,g),u.version=f.version}}return{get:s,remove:a,update:d}}var wo=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lo=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Uo=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Do=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yo=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Io=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,No=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Oo=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Fo=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Bo=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Go=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ho=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vo=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,zo=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,ko=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Wo=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Xo=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ko=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yo=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qo=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,$o=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Zo=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Qo=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Jo=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,jo=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,es=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,ts=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ns=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,is=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rs=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,as="gl_FragColor = linearToOutputTexel( gl_FragColor );",os=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ss=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,cs=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ls=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,fs=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ds=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,us=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ps=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hs=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ms=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_s=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,gs=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vs=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Es=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ss=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Ms=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Ts=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xs=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,As=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Rs=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bs=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Cs=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Ps=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,ws=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ls=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Us=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ds=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ys=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Is=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ns=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Os=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Fs=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Bs=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gs=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hs=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vs=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zs=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ks=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ws=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Xs=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ks=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Ys=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,qs=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$s=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zs=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Qs=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Js=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,js=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ec=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tc=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,nc=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ic=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,rc=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ac=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,oc=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sc=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cc=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lc=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fc=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,dc=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,uc=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,pc=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,hc=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mc=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,_c=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gc=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,vc=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ec=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Sc=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Mc=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Tc=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,xc=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Ac=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Rc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,bc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Cc=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Pc=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wc=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Uc=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yc=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ic=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Nc=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Oc=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Fc=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Bc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Gc=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hc=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Vc=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,zc=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,kc=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Wc=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Xc=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Kc=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Yc=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,qc=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,$c=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Zc=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Qc=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Jc=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,jc=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,el=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,tl=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,nl=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,il=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,rl=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,al=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ol=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sl=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ne={alphahash_fragment:wo,alphahash_pars_fragment:Lo,alphamap_fragment:Uo,alphamap_pars_fragment:Do,alphatest_fragment:yo,alphatest_pars_fragment:Io,aomap_fragment:No,aomap_pars_fragment:Oo,batching_pars_vertex:Fo,batching_vertex:Bo,begin_vertex:Go,beginnormal_vertex:Ho,bsdfs:Vo,iridescence_fragment:zo,bumpmap_pars_fragment:ko,clipping_planes_fragment:Wo,clipping_planes_pars_fragment:Xo,clipping_planes_pars_vertex:Ko,clipping_planes_vertex:Yo,color_fragment:qo,color_pars_fragment:$o,color_pars_vertex:Zo,color_vertex:Qo,common:Jo,cube_uv_reflection_fragment:jo,defaultnormal_vertex:es,displacementmap_pars_vertex:ts,displacementmap_vertex:ns,emissivemap_fragment:is,emissivemap_pars_fragment:rs,colorspace_fragment:as,colorspace_pars_fragment:os,envmap_fragment:ss,envmap_common_pars_fragment:cs,envmap_pars_fragment:ls,envmap_pars_vertex:fs,envmap_physical_pars_fragment:Ms,envmap_vertex:ds,fog_vertex:us,fog_pars_vertex:ps,fog_fragment:hs,fog_pars_fragment:ms,gradientmap_pars_fragment:_s,lightmap_pars_fragment:gs,lights_lambert_fragment:vs,lights_lambert_pars_fragment:Es,lights_pars_begin:Ss,lights_toon_fragment:Ts,lights_toon_pars_fragment:xs,lights_phong_fragment:As,lights_phong_pars_fragment:Rs,lights_physical_fragment:bs,lights_physical_pars_fragment:Cs,lights_fragment_begin:Ps,lights_fragment_maps:ws,lights_fragment_end:Ls,logdepthbuf_fragment:Us,logdepthbuf_pars_fragment:Ds,logdepthbuf_pars_vertex:ys,logdepthbuf_vertex:Is,map_fragment:Ns,map_pars_fragment:Os,map_particle_fragment:Fs,map_particle_pars_fragment:Bs,metalnessmap_fragment:Gs,metalnessmap_pars_fragment:Hs,morphinstance_vertex:Vs,morphcolor_vertex:zs,morphnormal_vertex:ks,morphtarget_pars_vertex:Ws,morphtarget_vertex:Xs,normal_fragment_begin:Ks,normal_fragment_maps:Ys,normal_pars_fragment:qs,normal_pars_vertex:$s,normal_vertex:Zs,normalmap_pars_fragment:Qs,clearcoat_normal_fragment_begin:Js,clearcoat_normal_fragment_maps:js,clearcoat_pars_fragment:ec,iridescence_pars_fragment:tc,opaque_fragment:nc,packing:ic,premultiplied_alpha_fragment:rc,project_vertex:ac,dithering_fragment:oc,dithering_pars_fragment:sc,roughnessmap_fragment:cc,roughnessmap_pars_fragment:lc,shadowmap_pars_fragment:fc,shadowmap_pars_vertex:dc,shadowmap_vertex:uc,shadowmask_pars_fragment:pc,skinbase_vertex:hc,skinning_pars_vertex:mc,skinning_vertex:_c,skinnormal_vertex:gc,specularmap_fragment:vc,specularmap_pars_fragment:Ec,tonemapping_fragment:Sc,tonemapping_pars_fragment:Mc,transmission_fragment:Tc,transmission_pars_fragment:xc,uv_pars_fragment:Ac,uv_pars_vertex:Rc,uv_vertex:bc,worldpos_vertex:Cc,background_vert:Pc,background_frag:wc,backgroundCube_vert:Lc,backgroundCube_frag:Uc,cube_vert:Dc,cube_frag:yc,depth_vert:Ic,depth_frag:Nc,distanceRGBA_vert:Oc,distanceRGBA_frag:Fc,equirect_vert:Bc,equirect_frag:Gc,linedashed_vert:Hc,linedashed_frag:Vc,meshbasic_vert:zc,meshbasic_frag:kc,meshlambert_vert:Wc,meshlambert_frag:Xc,meshmatcap_vert:Kc,meshmatcap_frag:Yc,meshnormal_vert:qc,meshnormal_frag:$c,meshphong_vert:Zc,meshphong_frag:Qc,meshphysical_vert:Jc,meshphysical_frag:jc,meshtoon_vert:el,meshtoon_frag:tl,points_vert:nl,points_frag:il,shadow_vert:rl,shadow_frag:al,sprite_vert:ol,sprite_frag:sl},le={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},Mt={basic:{uniforms:ut([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.fog]),vertexShader:Ne.meshbasic_vert,fragmentShader:Ne.meshbasic_frag},lambert:{uniforms:ut([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new et(0)}}]),vertexShader:Ne.meshlambert_vert,fragmentShader:Ne.meshlambert_frag},phong:{uniforms:ut([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30}}]),vertexShader:Ne.meshphong_vert,fragmentShader:Ne.meshphong_frag},standard:{uniforms:ut([le.common,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.roughnessmap,le.metalnessmap,le.fog,le.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ne.meshphysical_vert,fragmentShader:Ne.meshphysical_frag},toon:{uniforms:ut([le.common,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.gradientmap,le.fog,le.lights,{emissive:{value:new et(0)}}]),vertexShader:Ne.meshtoon_vert,fragmentShader:Ne.meshtoon_frag},matcap:{uniforms:ut([le.common,le.bumpmap,le.normalmap,le.displacementmap,le.fog,{matcap:{value:null}}]),vertexShader:Ne.meshmatcap_vert,fragmentShader:Ne.meshmatcap_frag},points:{uniforms:ut([le.points,le.fog]),vertexShader:Ne.points_vert,fragmentShader:Ne.points_frag},dashed:{uniforms:ut([le.common,le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ne.linedashed_vert,fragmentShader:Ne.linedashed_frag},depth:{uniforms:ut([le.common,le.displacementmap]),vertexShader:Ne.depth_vert,fragmentShader:Ne.depth_frag},normal:{uniforms:ut([le.common,le.bumpmap,le.normalmap,le.displacementmap,{opacity:{value:1}}]),vertexShader:Ne.meshnormal_vert,fragmentShader:Ne.meshnormal_frag},sprite:{uniforms:ut([le.sprite,le.fog]),vertexShader:Ne.sprite_vert,fragmentShader:Ne.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ne.background_vert,fragmentShader:Ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:Ne.backgroundCube_vert,fragmentShader:Ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ne.cube_vert,fragmentShader:Ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ne.equirect_vert,fragmentShader:Ne.equirect_frag},distanceRGBA:{uniforms:ut([le.common,le.displacementmap,{referencePosition:{value:new Be},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ne.distanceRGBA_vert,fragmentShader:Ne.distanceRGBA_frag},shadow:{uniforms:ut([le.lights,le.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:Ne.shadow_vert,fragmentShader:Ne.shadow_frag}};Mt.physical={uniforms:ut([Mt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:Ne.meshphysical_vert,fragmentShader:Ne.meshphysical_frag};const ln={r:0,b:0,g:0},Lt=new wr,cl=new kt;function ll(e,n,t,i,s,a,d){const f=new et(0);let g=a===!0?0:1,u,A,S=null,M=0,E=null;function I(P){let _=P.isScene===!0?P.background:null;return _&&_.isTexture&&(_=(P.backgroundBlurriness>0?t:n).get(_)),_}function T(P){let _=!1;const C=I(P);C===null?r(f,g):C&&C.isColor&&(r(C,1),_=!0);const x=e.xr.getEnvironmentBlendMode();x==="additive"?i.buffers.color.setClear(0,0,0,1,d):x==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,d),(e.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function l(P,_){const C=I(_);C&&(C.isCubeTexture||C.mapping===Mn)?(A===void 0&&(A=new ct(new Jn(1,1,1),new Ct({name:"BackgroundCubeMaterial",uniforms:Hi(Mt.backgroundCube.uniforms),vertexShader:Mt.backgroundCube.vertexShader,fragmentShader:Mt.backgroundCube.fragmentShader,side:Et,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),A.geometry.deleteAttribute("normal"),A.geometry.deleteAttribute("uv"),A.onBeforeRender=function(x,L,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(A.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(A)),Lt.copy(_.backgroundRotation),Lt.x*=-1,Lt.y*=-1,Lt.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Lt.y*=-1,Lt.z*=-1),A.material.uniforms.envMap.value=C,A.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,A.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,A.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,A.material.uniforms.backgroundRotation.value.setFromMatrix4(cl.makeRotationFromEuler(Lt)),A.material.toneMapped=at.getTransfer(C.colorSpace)!==Je,(S!==C||M!==C.version||E!==e.toneMapping)&&(A.material.needsUpdate=!0,S=C,M=C.version,E=e.toneMapping),A.layers.enableAll(),P.unshift(A,A.geometry,A.material,0,0,null)):C&&C.isTexture&&(u===void 0&&(u=new ct(new rn(2,2),new Ct({name:"BackgroundMaterial",uniforms:Hi(Mt.background.uniforms),vertexShader:Mt.background.vertexShader,fragmentShader:Mt.background.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(u)),u.material.uniforms.t2D.value=C,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.toneMapped=at.getTransfer(C.colorSpace)!==Je,C.matrixAutoUpdate===!0&&C.updateMatrix(),u.material.uniforms.uvTransform.value.copy(C.matrix),(S!==C||M!==C.version||E!==e.toneMapping)&&(u.material.needsUpdate=!0,S=C,M=C.version,E=e.toneMapping),u.layers.enableAll(),P.unshift(u,u.geometry,u.material,0,0,null))}function r(P,_){P.getRGB(ln,Pr(e)),i.buffers.color.setClear(ln.r,ln.g,ln.b,_,d)}function R(){A!==void 0&&(A.geometry.dispose(),A.material.dispose(),A=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0)}return{getClearColor:function(){return f},setClearColor:function(P,_=1){f.set(P),g=_,r(f,g)},getClearAlpha:function(){return g},setClearAlpha:function(P){g=P,r(f,g)},render:T,addToRenderList:l,dispose:R}}function fl(e,n){const t=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=M(null);let a=s,d=!1;function f(p,D,k,$,q){let j=!1;const Y=S($,k,D);a!==Y&&(a=Y,u(a.object)),j=E(p,$,k,q),j&&I(p,$,k,q),q!==null&&n.update(q,e.ELEMENT_ARRAY_BUFFER),(j||d)&&(d=!1,_(p,D,k,$),q!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(q).buffer))}function g(){return e.createVertexArray()}function u(p){return e.bindVertexArray(p)}function A(p){return e.deleteVertexArray(p)}function S(p,D,k){const $=k.wireframe===!0;let q=i[p.id];q===void 0&&(q={},i[p.id]=q);let j=q[D.id];j===void 0&&(j={},q[D.id]=j);let Y=j[$];return Y===void 0&&(Y=M(g()),j[$]=Y),Y}function M(p){const D=[],k=[],$=[];for(let q=0;q<t;q++)D[q]=0,k[q]=0,$[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:k,attributeDivisors:$,object:p,attributes:{},index:null}}function E(p,D,k,$){const q=a.attributes,j=D.attributes;let Y=0;const oe=k.getAttributes();for(const H in oe)if(oe[H].location>=0){const Re=q[H];let pe=j[H];if(pe===void 0&&(H==="instanceMatrix"&&p.instanceMatrix&&(pe=p.instanceMatrix),H==="instanceColor"&&p.instanceColor&&(pe=p.instanceColor)),Re===void 0||Re.attribute!==pe||pe&&Re.data!==pe.data)return!0;Y++}return a.attributesNum!==Y||a.index!==$}function I(p,D,k,$){const q={},j=D.attributes;let Y=0;const oe=k.getAttributes();for(const H in oe)if(oe[H].location>=0){let Re=j[H];Re===void 0&&(H==="instanceMatrix"&&p.instanceMatrix&&(Re=p.instanceMatrix),H==="instanceColor"&&p.instanceColor&&(Re=p.instanceColor));const pe={};pe.attribute=Re,Re&&Re.data&&(pe.data=Re.data),q[H]=pe,Y++}a.attributes=q,a.attributesNum=Y,a.index=$}function T(){const p=a.newAttributes;for(let D=0,k=p.length;D<k;D++)p[D]=0}function l(p){r(p,0)}function r(p,D){const k=a.newAttributes,$=a.enabledAttributes,q=a.attributeDivisors;k[p]=1,$[p]===0&&(e.enableVertexAttribArray(p),$[p]=1),q[p]!==D&&(e.vertexAttribDivisor(p,D),q[p]=D)}function R(){const p=a.newAttributes,D=a.enabledAttributes;for(let k=0,$=D.length;k<$;k++)D[k]!==p[k]&&(e.disableVertexAttribArray(k),D[k]=0)}function P(p,D,k,$,q,j,Y){Y===!0?e.vertexAttribIPointer(p,D,k,q,j):e.vertexAttribPointer(p,D,k,$,q,j)}function _(p,D,k,$){T();const q=$.attributes,j=k.getAttributes(),Y=D.defaultAttributeValues;for(const oe in j){const H=j[oe];if(H.location>=0){let Me=q[oe];if(Me===void 0&&(oe==="instanceMatrix"&&p.instanceMatrix&&(Me=p.instanceMatrix),oe==="instanceColor"&&p.instanceColor&&(Me=p.instanceColor)),Me!==void 0){const Re=Me.normalized,pe=Me.itemSize,Pe=n.get(Me);if(Pe===void 0)continue;const Oe=Pe.buffer,Ye=Pe.type,He=Pe.bytesPerElement,X=Ye===e.INT||Ye===e.UNSIGNED_INT||Me.gpuType===xr;if(Me.isInterleavedBufferAttribute){const Z=Me.data,_e=Z.stride,Le=Me.offset;if(Z.isInstancedInterleavedBuffer){for(let ue=0;ue<H.locationSize;ue++)r(H.location+ue,Z.meshPerAttribute);p.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let ue=0;ue<H.locationSize;ue++)l(H.location+ue);e.bindBuffer(e.ARRAY_BUFFER,Oe);for(let ue=0;ue<H.locationSize;ue++)P(H.location+ue,pe/H.locationSize,Ye,Re,_e*He,(Le+pe/H.locationSize*ue)*He,X)}else{if(Me.isInstancedBufferAttribute){for(let Z=0;Z<H.locationSize;Z++)r(H.location+Z,Me.meshPerAttribute);p.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let Z=0;Z<H.locationSize;Z++)l(H.location+Z);e.bindBuffer(e.ARRAY_BUFFER,Oe);for(let Z=0;Z<H.locationSize;Z++)P(H.location+Z,pe/H.locationSize,Ye,Re,pe*He,pe/H.locationSize*Z*He,X)}}else if(Y!==void 0){const Re=Y[oe];if(Re!==void 0)switch(Re.length){case 2:e.vertexAttrib2fv(H.location,Re);break;case 3:e.vertexAttrib3fv(H.location,Re);break;case 4:e.vertexAttrib4fv(H.location,Re);break;default:e.vertexAttrib1fv(H.location,Re)}}}}R()}function C(){F();for(const p in i){const D=i[p];for(const k in D){const $=D[k];for(const q in $)A($[q].object),delete $[q];delete D[k]}delete i[p]}}function x(p){if(i[p.id]===void 0)return;const D=i[p.id];for(const k in D){const $=D[k];for(const q in $)A($[q].object),delete $[q];delete D[k]}delete i[p.id]}function L(p){for(const D in i){const k=i[D];if(k[p.id]===void 0)continue;const $=k[p.id];for(const q in $)A($[q].object),delete $[q];delete k[p.id]}}function F(){h(),d=!0,a!==s&&(a=s,u(a.object))}function h(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:f,reset:F,resetDefaultState:h,dispose:C,releaseStatesOfGeometry:x,releaseStatesOfProgram:L,initAttributes:T,enableAttribute:l,disableUnusedAttributes:R}}function dl(e,n,t){let i;function s(u){i=u}function a(u,A){e.drawArrays(i,u,A),t.update(A,i,1)}function d(u,A,S){S!==0&&(e.drawArraysInstanced(i,u,A,S),t.update(A,i,S))}function f(u,A,S){if(S===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,u,0,A,0,S);let E=0;for(let I=0;I<S;I++)E+=A[I];t.update(E,i,1)}function g(u,A,S,M){if(S===0)return;const E=n.get("WEBGL_multi_draw");if(E===null)for(let I=0;I<u.length;I++)d(u[I],A[I],M[I]);else{E.multiDrawArraysInstancedWEBGL(i,u,0,A,0,M,0,S);let I=0;for(let T=0;T<S;T++)I+=A[T]*M[T];t.update(I,i,1)}}this.setMode=s,this.render=a,this.renderInstances=d,this.renderMultiDraw=f,this.renderMultiDrawInstances=g}function ul(e,n,t,i){let s;function a(){if(s!==void 0)return s;if(n.has("EXT_texture_filter_anisotropic")===!0){const L=n.get("EXT_texture_filter_anisotropic");s=e.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function d(L){return!(L!==Rt&&i.convert(L)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function f(L){const F=L===En&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(L!==Ft&&i.convert(L)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==It&&!F)}function g(L){if(L==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const A=g(u);A!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",A,"instead."),u=A);const S=t.logarithmicDepthBuffer===!0,M=t.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),E=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),I=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=e.getParameter(e.MAX_TEXTURE_SIZE),l=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),r=e.getParameter(e.MAX_VERTEX_ATTRIBS),R=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),P=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),C=I>0,x=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:g,textureFormatReadable:d,textureTypeReadable:f,precision:u,logarithmicDepthBuffer:S,reversedDepthBuffer:M,maxTextures:E,maxVertexTextures:I,maxTextureSize:T,maxCubemapSize:l,maxAttributes:r,maxVertexUniforms:R,maxVaryings:P,maxFragmentUniforms:_,vertexTextures:C,maxSamples:x}}function pl(e){const n=this;let t=null,i=0,s=!1,a=!1;const d=new gr,f=new ze,g={value:null,needsUpdate:!1};this.uniform=g,this.numPlanes=0,this.numIntersection=0,this.init=function(S,M){const E=S.length!==0||M||i!==0||s;return s=M,i=S.length,E},this.beginShadows=function(){a=!0,A(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(S,M){t=A(S,M,0)},this.setState=function(S,M,E){const I=S.clippingPlanes,T=S.clipIntersection,l=S.clipShadows,r=e.get(S);if(!s||I===null||I.length===0||a&&!l)a?A(null):u();else{const R=a?0:i,P=R*4;let _=r.clippingState||null;g.value=_,_=A(I,M,P,E);for(let C=0;C!==P;++C)_[C]=t[C];r.clippingState=_,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=R}};function u(){g.value!==t&&(g.value=t,g.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function A(S,M,E,I){const T=S!==null?S.length:0;let l=null;if(T!==0){if(l=g.value,I!==!0||l===null){const r=E+T*4,R=M.matrixWorldInverse;f.getNormalMatrix(R),(l===null||l.length<r)&&(l=new Float32Array(r));for(let P=0,_=E;P!==T;++P,_+=4)d.copy(S[P]).applyMatrix4(R,f),d.normal.toArray(l,_),l[_+3]=d.constant}g.value=l,g.needsUpdate=!0}return n.numPlanes=T,n.numIntersection=0,l}}function hl(e){let n=new WeakMap;function t(d,f){return f===Yn?d.mapping=an:f===qn&&(d.mapping=Wt),d}function i(d){if(d&&d.isTexture){const f=d.mapping;if(f===Yn||f===qn)if(n.has(d)){const g=n.get(d).texture;return t(g,d.mapping)}else{const g=d.image;if(g&&g.height>0){const u=new Va(g.height);return u.fromEquirectangularTexture(e,d),n.set(d,u),d.addEventListener("dispose",s),t(u.texture,d.mapping)}else return null}}return d}function s(d){const f=d.target;f.removeEventListener("dispose",s);const g=n.get(f);g!==void 0&&(n.delete(f),g.dispose())}function a(){n=new WeakMap}return{get:i,dispose:a}}const zt=4,Wi=[.125,.215,.35,.446,.526,.582],yt=20,yn=new Xa,Xi=new et;let In=null,Nn=0,On=0,Fn=!1;const Dt=(1+Math.sqrt(5))/2,Gt=1/Dt,Ki=[new Be(-Dt,Gt,0),new Be(Dt,Gt,0),new Be(-Gt,0,Dt),new Be(Gt,0,Dt),new Be(0,Dt,-Gt),new Be(0,Dt,Gt),new Be(-1,1,-1),new Be(1,1,-1),new Be(-1,1,1),new Be(1,1,1)],ml=new Be;class Yi{constructor(n){this._renderer=n,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(n,t=0,i=.1,s=100,a={}){const{size:d=256,position:f=ml}=a;In=this._renderer.getRenderTarget(),Nn=this._renderer.getActiveCubeFace(),On=this._renderer.getActiveMipmapLevel(),Fn=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(d);const g=this._allocateTargets();return g.depthBuffer=!0,this._sceneToCubeUV(n,i,s,g,f),t>0&&this._blur(g,0,0,t),this._applyPMREM(g),this._cleanup(g),g}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zi(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$i(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(n){this._lodMax=Math.floor(Math.log2(n)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let n=0;n<this._lodPlanes.length;n++)this._lodPlanes[n].dispose()}_cleanup(n){this._renderer.setRenderTarget(In,Nn,On),this._renderer.xr.enabled=Fn,n.scissorTest=!1,fn(n,0,0,n.width,n.height)}_fromTexture(n,t){n.mapping===an||n.mapping===Wt?this._setSize(n.image.length===0?16:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4),In=this._renderer.getRenderTarget(),Nn=this._renderer.getActiveCubeFace(),On=this._renderer.getActiveMipmapLevel(),Fn=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(n,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const n=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Vt,minFilter:Vt,generateMipmaps:!1,type:En,format:Rt,colorSpace:Sn,depthBuffer:!1},s=qi(n,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==n||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=qi(n,t,i);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=_l(a)),this._blurMaterial=gl(a,n,t)}return s}_compileMaterial(n){const t=new ct(this._lodPlanes[0],n);this._renderer.compile(t,yn)}_sceneToCubeUV(n,t,i,s,a){const g=new Jt(90,1,t,i),u=[1,-1,1,1,1,1],A=[1,1,1,-1,-1,-1],S=this._renderer,M=S.autoClear,E=S.toneMapping;S.getClearColor(Xi),S.toneMapping=bt,S.autoClear=!1,S.state.buffers.depth.getReversed()&&(S.setRenderTarget(s),S.clearDepth(),S.setRenderTarget(null));const T=new Ur({name:"PMREM.Background",side:Et,depthWrite:!1,depthTest:!1}),l=new ct(new Jn,T);let r=!1;const R=n.background;R?R.isColor&&(T.color.copy(R),n.background=null,r=!0):(T.color.copy(Xi),r=!0);for(let P=0;P<6;P++){const _=P%3;_===0?(g.up.set(0,u[P],0),g.position.set(a.x,a.y,a.z),g.lookAt(a.x+A[P],a.y,a.z)):_===1?(g.up.set(0,0,u[P]),g.position.set(a.x,a.y,a.z),g.lookAt(a.x,a.y+A[P],a.z)):(g.up.set(0,u[P],0),g.position.set(a.x,a.y,a.z),g.lookAt(a.x,a.y,a.z+A[P]));const C=this._cubeSize;fn(s,_*C,P>2?C:0,C,C),S.setRenderTarget(s),r&&S.render(l,g),S.render(n,g)}l.geometry.dispose(),l.material.dispose(),S.toneMapping=E,S.autoClear=M,n.background=R}_textureToCubeUV(n,t){const i=this._renderer,s=n.mapping===an||n.mapping===Wt;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zi()),this._cubemapMaterial.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$i());const a=s?this._cubemapMaterial:this._equirectMaterial,d=new ct(this._lodPlanes[0],a),f=a.uniforms;f.envMap.value=n;const g=this._cubeSize;fn(t,0,0,3*g,2*g),i.setRenderTarget(t),i.render(d,yn)}_applyPMREM(n){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let a=1;a<s;a++){const d=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),f=Ki[(s-a-1)%Ki.length];this._blur(n,a-1,a,d,f)}t.autoClear=i}_blur(n,t,i,s,a){const d=this._pingPongRenderTarget;this._halfBlur(n,d,t,i,s,"latitudinal",a),this._halfBlur(d,n,i,i,s,"longitudinal",a)}_halfBlur(n,t,i,s,a,d,f){const g=this._renderer,u=this._blurMaterial;d!=="latitudinal"&&d!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const A=3,S=new ct(this._lodPlanes[s],u),M=u.uniforms,E=this._sizeLods[i]-1,I=isFinite(a)?Math.PI/(2*E):2*Math.PI/(2*yt-1),T=a/I,l=isFinite(a)?1+Math.floor(A*T):yt;l>yt&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${l} samples when the maximum is set to ${yt}`);const r=[];let R=0;for(let L=0;L<yt;++L){const F=L/T,h=Math.exp(-F*F/2);r.push(h),L===0?R+=h:L<l&&(R+=2*h)}for(let L=0;L<r.length;L++)r[L]=r[L]/R;M.envMap.value=n.texture,M.samples.value=l,M.weights.value=r,M.latitudinal.value=d==="latitudinal",f&&(M.poleAxis.value=f);const{_lodMax:P}=this;M.dTheta.value=I,M.mipInt.value=P-i;const _=this._sizeLods[s],C=3*_*(s>P-zt?s-P+zt:0),x=4*(this._cubeSize-_);fn(t,C,x,3*_,2*_),g.setRenderTarget(t),g.render(S,yn)}}function _l(e){const n=[],t=[],i=[];let s=e;const a=e-zt+1+Wi.length;for(let d=0;d<a;d++){const f=Math.pow(2,s);t.push(f);let g=1/f;d>e-zt?g=Wi[d-e+zt-1]:d===0&&(g=0),i.push(g);const u=1/(f-2),A=-u,S=1+u,M=[A,A,S,A,S,S,A,A,S,S,A,S],E=6,I=6,T=3,l=2,r=1,R=new Float32Array(T*I*E),P=new Float32Array(l*I*E),_=new Float32Array(r*I*E);for(let x=0;x<E;x++){const L=x%3*2/3-1,F=x>2?0:-1,h=[L,F,0,L+2/3,F,0,L+2/3,F+1,0,L,F,0,L+2/3,F+1,0,L,F+1,0];R.set(h,T*I*x),P.set(M,l*I*x);const p=[x,x,x,x,x,x];_.set(p,r*I*x)}const C=new vr;C.setAttribute("position",new un(R,T)),C.setAttribute("uv",new un(P,l)),C.setAttribute("faceIndex",new un(_,r)),n.push(C),s>zt&&s--}return{lodPlanes:n,sizeLods:t,sigmas:i}}function qi(e,n,t){const i=new Ot(e,n,t);return i.texture.mapping=Mn,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function fn(e,n,t,i,s){e.viewport.set(n,t,i,s),e.scissor.set(n,t,i,s)}function gl(e,n,t){const i=new Float32Array(yt),s=new Be(0,1,0);return new Ct({name:"SphericalGaussianBlur",defines:{n:yt,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:jn(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Nt,depthTest:!1,depthWrite:!1})}function $i(){return new Ct({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:jn(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Nt,depthTest:!1,depthWrite:!1})}function Zi(){return new Ct({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:jn(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Nt,depthTest:!1,depthWrite:!1})}function jn(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function vl(e){let n=new WeakMap,t=null;function i(f){if(f&&f.isTexture){const g=f.mapping,u=g===Yn||g===qn,A=g===an||g===Wt;if(u||A){let S=n.get(f);const M=S!==void 0?S.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==M)return t===null&&(t=new Yi(e)),S=u?t.fromEquirectangular(f,S):t.fromCubemap(f,S),S.texture.pmremVersion=f.pmremVersion,n.set(f,S),S.texture;if(S!==void 0)return S.texture;{const E=f.image;return u&&E&&E.height>0||A&&E&&s(E)?(t===null&&(t=new Yi(e)),S=u?t.fromEquirectangular(f):t.fromCubemap(f),S.texture.pmremVersion=f.pmremVersion,n.set(f,S),f.addEventListener("dispose",a),S.texture):null}}}return f}function s(f){let g=0;const u=6;for(let A=0;A<u;A++)f[A]!==void 0&&g++;return g===u}function a(f){const g=f.target;g.removeEventListener("dispose",a);const u=n.get(g);u!==void 0&&(n.delete(g),u.dispose())}function d(){n=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:d}}function El(e){const n={};function t(i){if(n[i]!==void 0)return n[i];let s;switch(i){case"WEBGL_depth_texture":s=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=e.getExtension(i)}return n[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&Gn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Sl(e,n,t,i){const s={},a=new WeakMap;function d(S){const M=S.target;M.index!==null&&n.remove(M.index);for(const I in M.attributes)n.remove(M.attributes[I]);M.removeEventListener("dispose",d),delete s[M.id];const E=a.get(M);E&&(n.remove(E),a.delete(M)),i.releaseStatesOfGeometry(M),M.isInstancedBufferGeometry===!0&&delete M._maxInstanceCount,t.memory.geometries--}function f(S,M){return s[M.id]===!0||(M.addEventListener("dispose",d),s[M.id]=!0,t.memory.geometries++),M}function g(S){const M=S.attributes;for(const E in M)n.update(M[E],e.ARRAY_BUFFER)}function u(S){const M=[],E=S.index,I=S.attributes.position;let T=0;if(E!==null){const R=E.array;T=E.version;for(let P=0,_=R.length;P<_;P+=3){const C=R[P+0],x=R[P+1],L=R[P+2];M.push(C,x,x,L,L,C)}}else if(I!==void 0){const R=I.array;T=I.version;for(let P=0,_=R.length/3-1;P<_;P+=3){const C=P+0,x=P+1,L=P+2;M.push(C,x,x,L,L,C)}}else return;const l=new(qa(M)?Ka:Ya)(M,1);l.version=T;const r=a.get(S);r&&n.remove(r),a.set(S,l)}function A(S){const M=a.get(S);if(M){const E=S.index;E!==null&&M.version<E.version&&u(S)}else u(S);return a.get(S)}return{get:f,update:g,getWireframeAttribute:A}}function Ml(e,n,t){let i;function s(M){i=M}let a,d;function f(M){a=M.type,d=M.bytesPerElement}function g(M,E){e.drawElements(i,E,a,M*d),t.update(E,i,1)}function u(M,E,I){I!==0&&(e.drawElementsInstanced(i,E,a,M*d,I),t.update(E,i,I))}function A(M,E,I){if(I===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,E,0,a,M,0,I);let l=0;for(let r=0;r<I;r++)l+=E[r];t.update(l,i,1)}function S(M,E,I,T){if(I===0)return;const l=n.get("WEBGL_multi_draw");if(l===null)for(let r=0;r<M.length;r++)u(M[r]/d,E[r],T[r]);else{l.multiDrawElementsInstancedWEBGL(i,E,0,a,M,0,T,0,I);let r=0;for(let R=0;R<I;R++)r+=E[R]*T[R];t.update(r,i,1)}}this.setMode=s,this.setIndex=f,this.render=g,this.renderInstances=u,this.renderMultiDraw=A,this.renderMultiDrawInstances=S}function Tl(e){const n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,d,f){switch(t.calls++,d){case e.TRIANGLES:t.triangles+=f*(a/3);break;case e.LINES:t.lines+=f*(a/2);break;case e.LINE_STRIP:t.lines+=f*(a-1);break;case e.LINE_LOOP:t.lines+=f*a;break;case e.POINTS:t.points+=f*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",d);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:s,update:i}}function xl(e,n,t){const i=new WeakMap,s=new pt;function a(d,f,g){const u=d.morphTargetInfluences,A=f.morphAttributes.position||f.morphAttributes.normal||f.morphAttributes.color,S=A!==void 0?A.length:0;let M=i.get(f);if(M===void 0||M.count!==S){let h=function(){L.dispose(),i.delete(f),f.removeEventListener("dispose",h)};M!==void 0&&M.texture.dispose();const E=f.morphAttributes.position!==void 0,I=f.morphAttributes.normal!==void 0,T=f.morphAttributes.color!==void 0,l=f.morphAttributes.position||[],r=f.morphAttributes.normal||[],R=f.morphAttributes.color||[];let P=0;E===!0&&(P=1),I===!0&&(P=2),T===!0&&(P=3);let _=f.attributes.position.count*P,C=1;_>n.maxTextureSize&&(C=Math.ceil(_/n.maxTextureSize),_=n.maxTextureSize);const x=new Float32Array(_*C*4*S),L=new Cr(x,_,C,S);L.type=It,L.needsUpdate=!0;const F=P*4;for(let p=0;p<S;p++){const D=l[p],k=r[p],$=R[p],q=_*C*4*p;for(let j=0;j<D.count;j++){const Y=j*F;E===!0&&(s.fromBufferAttribute(D,j),x[q+Y+0]=s.x,x[q+Y+1]=s.y,x[q+Y+2]=s.z,x[q+Y+3]=0),I===!0&&(s.fromBufferAttribute(k,j),x[q+Y+4]=s.x,x[q+Y+5]=s.y,x[q+Y+6]=s.z,x[q+Y+7]=0),T===!0&&(s.fromBufferAttribute($,j),x[q+Y+8]=s.x,x[q+Y+9]=s.y,x[q+Y+10]=s.z,x[q+Y+11]=$.itemSize===4?s.w:1)}}M={count:S,texture:L,size:new ft(_,C)},i.set(f,M),f.addEventListener("dispose",h)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)g.getUniforms().setValue(e,"morphTexture",d.morphTexture,t);else{let E=0;for(let T=0;T<u.length;T++)E+=u[T];const I=f.morphTargetsRelative?1:1-E;g.getUniforms().setValue(e,"morphTargetBaseInfluence",I),g.getUniforms().setValue(e,"morphTargetInfluences",u)}g.getUniforms().setValue(e,"morphTargetsTexture",M.texture,t),g.getUniforms().setValue(e,"morphTargetsTextureSize",M.size)}return{update:a}}function Al(e,n,t,i){let s=new WeakMap;function a(g){const u=i.render.frame,A=g.geometry,S=n.get(g,A);if(s.get(S)!==u&&(n.update(S),s.set(S,u)),g.isInstancedMesh&&(g.hasEventListener("dispose",f)===!1&&g.addEventListener("dispose",f),s.get(g)!==u&&(t.update(g.instanceMatrix,e.ARRAY_BUFFER),g.instanceColor!==null&&t.update(g.instanceColor,e.ARRAY_BUFFER),s.set(g,u))),g.isSkinnedMesh){const M=g.skeleton;s.get(M)!==u&&(M.update(),s.set(M,u))}return S}function d(){s=new WeakMap}function f(g){const u=g.target;u.removeEventListener("dispose",f),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:d}}const Nr=new ao,Qi=new mr(1,1),Or=new Cr,Fr=new ro,Br=new io,Ji=[],ji=[],er=new Float32Array(16),tr=new Float32Array(9),nr=new Float32Array(4);function Xt(e,n,t){const i=e[0];if(i<=0||i>0)return e;const s=n*t;let a=Ji[s];if(a===void 0&&(a=new Float32Array(s),Ji[s]=a),n!==0){i.toArray(a,0);for(let d=1,f=0;d!==n;++d)f+=t,e[d].toArray(a,f)}return a}function ot(e,n){if(e.length!==n.length)return!1;for(let t=0,i=e.length;t<i;t++)if(e[t]!==n[t])return!1;return!0}function st(e,n){for(let t=0,i=n.length;t<i;t++)e[t]=n[t]}function Tn(e,n){let t=ji[n];t===void 0&&(t=new Int32Array(n),ji[n]=t);for(let i=0;i!==n;++i)t[i]=e.allocateTextureUnit();return t}function Rl(e,n){const t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function bl(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(ot(t,n))return;e.uniform2fv(this.addr,n),st(t,n)}}function Cl(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(ot(t,n))return;e.uniform3fv(this.addr,n),st(t,n)}}function Pl(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(ot(t,n))return;e.uniform4fv(this.addr,n),st(t,n)}}function wl(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(ot(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),st(t,n)}else{if(ot(t,i))return;nr.set(i),e.uniformMatrix2fv(this.addr,!1,nr),st(t,i)}}function Ll(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(ot(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),st(t,n)}else{if(ot(t,i))return;tr.set(i),e.uniformMatrix3fv(this.addr,!1,tr),st(t,i)}}function Ul(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(ot(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),st(t,n)}else{if(ot(t,i))return;er.set(i),e.uniformMatrix4fv(this.addr,!1,er),st(t,i)}}function Dl(e,n){const t=this.cache;t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function yl(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(ot(t,n))return;e.uniform2iv(this.addr,n),st(t,n)}}function Il(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(ot(t,n))return;e.uniform3iv(this.addr,n),st(t,n)}}function Nl(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(ot(t,n))return;e.uniform4iv(this.addr,n),st(t,n)}}function Ol(e,n){const t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function Fl(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(ot(t,n))return;e.uniform2uiv(this.addr,n),st(t,n)}}function Bl(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(ot(t,n))return;e.uniform3uiv(this.addr,n),st(t,n)}}function Gl(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(ot(t,n))return;e.uniform4uiv(this.addr,n),st(t,n)}}function Hl(e,n,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let a;this.type===e.SAMPLER_2D_SHADOW?(Qi.compareFunction=_r,a=Qi):a=Nr,t.setTexture2D(n||a,s)}function Vl(e,n,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(n||Fr,s)}function zl(e,n,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(n||Br,s)}function kl(e,n,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(n||Or,s)}function Wl(e){switch(e){case 5126:return Rl;case 35664:return bl;case 35665:return Cl;case 35666:return Pl;case 35674:return wl;case 35675:return Ll;case 35676:return Ul;case 5124:case 35670:return Dl;case 35667:case 35671:return yl;case 35668:case 35672:return Il;case 35669:case 35673:return Nl;case 5125:return Ol;case 36294:return Fl;case 36295:return Bl;case 36296:return Gl;case 35678:case 36198:case 36298:case 36306:case 35682:return Hl;case 35679:case 36299:case 36307:return Vl;case 35680:case 36300:case 36308:case 36293:return zl;case 36289:case 36303:case 36311:case 36292:return kl}}function Xl(e,n){e.uniform1fv(this.addr,n)}function Kl(e,n){const t=Xt(n,this.size,2);e.uniform2fv(this.addr,t)}function Yl(e,n){const t=Xt(n,this.size,3);e.uniform3fv(this.addr,t)}function ql(e,n){const t=Xt(n,this.size,4);e.uniform4fv(this.addr,t)}function $l(e,n){const t=Xt(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function Zl(e,n){const t=Xt(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function Ql(e,n){const t=Xt(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function Jl(e,n){e.uniform1iv(this.addr,n)}function jl(e,n){e.uniform2iv(this.addr,n)}function ef(e,n){e.uniform3iv(this.addr,n)}function tf(e,n){e.uniform4iv(this.addr,n)}function nf(e,n){e.uniform1uiv(this.addr,n)}function rf(e,n){e.uniform2uiv(this.addr,n)}function af(e,n){e.uniform3uiv(this.addr,n)}function of(e,n){e.uniform4uiv(this.addr,n)}function sf(e,n,t){const i=this.cache,s=n.length,a=Tn(t,s);ot(i,a)||(e.uniform1iv(this.addr,a),st(i,a));for(let d=0;d!==s;++d)t.setTexture2D(n[d]||Nr,a[d])}function cf(e,n,t){const i=this.cache,s=n.length,a=Tn(t,s);ot(i,a)||(e.uniform1iv(this.addr,a),st(i,a));for(let d=0;d!==s;++d)t.setTexture3D(n[d]||Fr,a[d])}function lf(e,n,t){const i=this.cache,s=n.length,a=Tn(t,s);ot(i,a)||(e.uniform1iv(this.addr,a),st(i,a));for(let d=0;d!==s;++d)t.setTextureCube(n[d]||Br,a[d])}function ff(e,n,t){const i=this.cache,s=n.length,a=Tn(t,s);ot(i,a)||(e.uniform1iv(this.addr,a),st(i,a));for(let d=0;d!==s;++d)t.setTexture2DArray(n[d]||Or,a[d])}function df(e){switch(e){case 5126:return Xl;case 35664:return Kl;case 35665:return Yl;case 35666:return ql;case 35674:return $l;case 35675:return Zl;case 35676:return Ql;case 5124:case 35670:return Jl;case 35667:case 35671:return jl;case 35668:case 35672:return ef;case 35669:case 35673:return tf;case 5125:return nf;case 36294:return rf;case 36295:return af;case 36296:return of;case 35678:case 36198:case 36298:case 36306:case 35682:return sf;case 35679:case 36299:case 36307:return cf;case 35680:case 36300:case 36308:case 36293:return lf;case 36289:case 36303:case 36311:case 36292:return ff}}class uf{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Wl(t.type)}}class pf{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=df(t.type)}}class hf{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,i){const s=this.seq;for(let a=0,d=s.length;a!==d;++a){const f=s[a];f.setValue(n,t[f.id],i)}}}const Bn=/(\w+)(\])?(\[|\.)?/g;function ir(e,n){e.seq.push(n),e.map[n.id]=n}function mf(e,n,t){const i=e.name,s=i.length;for(Bn.lastIndex=0;;){const a=Bn.exec(i),d=Bn.lastIndex;let f=a[1];const g=a[2]==="]",u=a[3];if(g&&(f=f|0),u===void 0||u==="["&&d+2===s){ir(t,u===void 0?new uf(f,e,n):new pf(f,e,n));break}else{let S=t.map[f];S===void 0&&(S=new hf(f),ir(t,S)),t=S}}}class hn{constructor(n,t){this.seq=[],this.map={};const i=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const a=n.getActiveUniform(t,s),d=n.getUniformLocation(t,a.name);mf(a,d,this)}}setValue(n,t,i,s){const a=this.map[t];a!==void 0&&a.setValue(n,i,s)}setOptional(n,t,i){const s=t[i];s!==void 0&&this.setValue(n,i,s)}static upload(n,t,i,s){for(let a=0,d=t.length;a!==d;++a){const f=t[a],g=i[f.id];g.needsUpdate!==!1&&f.setValue(n,g.value,s)}}static seqWithValue(n,t){const i=[];for(let s=0,a=n.length;s!==a;++s){const d=n[s];d.id in t&&i.push(d)}return i}}function rr(e,n,t){const i=e.createShader(n);return e.shaderSource(i,t),e.compileShader(i),i}const _f=37297;let gf=0;function vf(e,n){const t=e.split(`
`),i=[],s=Math.max(n-6,0),a=Math.min(n+6,t.length);for(let d=s;d<a;d++){const f=d+1;i.push(`${f===n?">":" "} ${f}: ${t[d]}`)}return i.join(`
`)}const ar=new ze;function Ef(e){at._getMatrix(ar,at.workingColorSpace,e);const n=`mat3( ${ar.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(e)){case Lr:return[n,"LinearTransferOETF"];case Je:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function or(e,n,t){const i=e.getShaderParameter(n,e.COMPILE_STATUS),a=(e.getShaderInfoLog(n)||"").trim();if(i&&a==="")return"";const d=/ERROR: 0:(\d+)/.exec(a);if(d){const f=parseInt(d[1]);return t.toUpperCase()+`

`+a+`

`+vf(e.getShaderSource(n),f)}else return a}function Sf(e,n){const t=Ef(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Mf(e,n){let t;switch(n){case no:t="Linear";break;case to:t="Reinhard";break;case eo:t="Cineon";break;case ja:t="ACESFilmic";break;case Ja:t="AgX";break;case Qa:t="Neutral";break;case Za:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",n),t="Linear"}return"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const dn=new Be;function Tf(){at.getLuminanceCoefficients(dn);const e=dn.x.toFixed(4),n=dn.y.toFixed(4),t=dn.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xf(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qt).join(`
`)}function Af(e){const n=[];for(const t in e){const i=e[t];i!==!1&&n.push("#define "+t+" "+i)}return n.join(`
`)}function Rf(e,n){const t={},i=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const a=e.getActiveAttrib(n,s),d=a.name;let f=1;a.type===e.FLOAT_MAT2&&(f=2),a.type===e.FLOAT_MAT3&&(f=3),a.type===e.FLOAT_MAT4&&(f=4),t[d]={type:a.type,location:e.getAttribLocation(n,d),locationSize:f}}return t}function Qt(e){return e!==""}function sr(e,n){const t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows)}function cr(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const bf=/^[ \t]*#include +<([\w\d./]+)>/gm;function $n(e){return e.replace(bf,Pf)}const Cf=new Map;function Pf(e,n){let t=Ne[n];if(t===void 0){const i=Cf.get(n);if(i!==void 0)t=Ne[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',n,i);else throw new Error("Can not resolve #include <"+n+">")}return $n(t)}const wf=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lr(e){return e.replace(wf,Lf)}function Lf(e,n,t,i){let s="";for(let a=parseInt(n);a<parseInt(t);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function fr(e){let n=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?n+=`
#define HIGH_PRECISION`:e.precision==="mediump"?n+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(n+=`
#define LOW_PRECISION`),n}function Uf(e){let n="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===Er?n="SHADOWMAP_TYPE_PCF":e.shadowMapType===Dr?n="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===xt&&(n="SHADOWMAP_TYPE_VSM"),n}function Df(e){let n="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case an:case Wt:n="ENVMAP_TYPE_CUBE";break;case Mn:n="ENVMAP_TYPE_CUBE_UV";break}return n}function yf(e){let n="ENVMAP_MODE_REFLECTION";return e.envMap&&e.envMapMode===Wt&&(n="ENVMAP_MODE_REFRACTION"),n}function If(e){let n="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case lo:n="ENVMAP_BLENDING_MULTIPLY";break;case co:n="ENVMAP_BLENDING_MIX";break;case so:n="ENVMAP_BLENDING_ADD";break}return n}function Nf(e){const n=e.envMapCubeUVHeight;if(n===null)return null;const t=Math.log2(n)-2,i=1/n;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Of(e,n,t,i){const s=e.getContext(),a=t.defines;let d=t.vertexShader,f=t.fragmentShader;const g=Uf(t),u=Df(t),A=yf(t),S=If(t),M=Nf(t),E=xf(t),I=Af(a),T=s.createProgram();let l,r,R=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(l=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,I].filter(Qt).join(`
`),l.length>0&&(l+=`
`),r=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,I].filter(Qt).join(`
`),r.length>0&&(r+=`
`)):(l=[fr(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,I,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+A:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+g:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qt).join(`
`),r=[fr(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,I,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+A:"",t.envMap?"#define "+S:"",M?"#define CUBEUV_TEXEL_WIDTH "+M.texelWidth:"",M?"#define CUBEUV_TEXEL_HEIGHT "+M.texelHeight:"",M?"#define CUBEUV_MAX_MIP "+M.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+g:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==bt?"#define TONE_MAPPING":"",t.toneMapping!==bt?Ne.tonemapping_pars_fragment:"",t.toneMapping!==bt?Mf("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ne.colorspace_pars_fragment,Sf("linearToOutputTexel",t.outputColorSpace),Tf(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Qt).join(`
`)),d=$n(d),d=sr(d,t),d=cr(d,t),f=$n(f),f=sr(f,t),f=cr(f,t),d=lr(d),f=lr(f),t.isRawShaderMaterial!==!0&&(R=`#version 300 es
`,l=[E,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+l,r=["#define varying in",t.glslVersion===zi?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===zi?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+r);const P=R+l+d,_=R+r+f,C=rr(s,s.VERTEX_SHADER,P),x=rr(s,s.FRAGMENT_SHADER,_);s.attachShader(T,C),s.attachShader(T,x),t.index0AttributeName!==void 0?s.bindAttribLocation(T,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(T,0,"position"),s.linkProgram(T);function L(D){if(e.debug.checkShaderErrors){const k=s.getProgramInfoLog(T)||"",$=s.getShaderInfoLog(C)||"",q=s.getShaderInfoLog(x)||"",j=k.trim(),Y=$.trim(),oe=q.trim();let H=!0,Me=!0;if(s.getProgramParameter(T,s.LINK_STATUS)===!1)if(H=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(s,T,C,x);else{const Re=or(s,C,"vertex"),pe=or(s,x,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(T,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+j+`
`+Re+`
`+pe)}else j!==""?console.warn("THREE.WebGLProgram: Program Info Log:",j):(Y===""||oe==="")&&(Me=!1);Me&&(D.diagnostics={runnable:H,programLog:j,vertexShader:{log:Y,prefix:l},fragmentShader:{log:oe,prefix:r}})}s.deleteShader(C),s.deleteShader(x),F=new hn(s,T),h=Rf(s,T)}let F;this.getUniforms=function(){return F===void 0&&L(this),F};let h;this.getAttributes=function(){return h===void 0&&L(this),h};let p=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return p===!1&&(p=s.getProgramParameter(T,_f)),p},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(T),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=gf++,this.cacheKey=n,this.usedTimes=1,this.program=T,this.vertexShader=C,this.fragmentShader=x,this}let Ff=0;class Bf{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n){const t=n.vertexShader,i=n.fragmentShader,s=this._getShaderStage(t),a=this._getShaderStage(i),d=this._getShaderCacheForMaterial(n);return d.has(s)===!1&&(d.add(s),s.usedTimes++),d.has(a)===!1&&(d.add(a),a.usedTimes++),this}remove(n){const t=this.materialCache.get(n);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(n),this}getVertexShaderID(n){return this._getShaderStage(n.vertexShader).id}getFragmentShaderID(n){return this._getShaderStage(n.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const t=this.materialCache;let i=t.get(n);return i===void 0&&(i=new Set,t.set(n,i)),i}_getShaderStage(n){const t=this.shaderCache;let i=t.get(n);return i===void 0&&(i=new Gf(n),t.set(n,i)),i}}class Gf{constructor(n){this.id=Ff++,this.code=n,this.usedTimes=0}}function Hf(e,n,t,i,s,a,d){const f=new $a,g=new Bf,u=new Set,A=[],S=s.logarithmicDepthBuffer,M=s.vertexTextures;let E=s.precision;const I={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function T(h){return u.add(h),h===0?"uv":`uv${h}`}function l(h,p,D,k,$){const q=k.fog,j=$.geometry,Y=h.isMeshStandardMaterial?k.environment:null,oe=(h.isMeshStandardMaterial?t:n).get(h.envMap||Y),H=oe&&oe.mapping===Mn?oe.image.height:null,Me=I[h.type];h.precision!==null&&(E=s.getMaxPrecision(h.precision),E!==h.precision&&console.warn("THREE.WebGLProgram.getParameters:",h.precision,"not supported, using",E,"instead."));const Re=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,pe=Re!==void 0?Re.length:0;let Pe=0;j.morphAttributes.position!==void 0&&(Pe=1),j.morphAttributes.normal!==void 0&&(Pe=2),j.morphAttributes.color!==void 0&&(Pe=3);let Oe,Ye,He,X;if(Me){const ke=Mt[Me];Oe=ke.vertexShader,Ye=ke.fragmentShader}else Oe=h.vertexShader,Ye=h.fragmentShader,g.update(h),He=g.getVertexShaderID(h),X=g.getFragmentShaderID(h);const Z=e.getRenderTarget(),_e=e.state.buffers.depth.getReversed(),Le=$.isInstancedMesh===!0,ue=$.isBatchedMesh===!0,Ie=!!h.map,Fe=!!h.matcap,v=!!oe,qe=!!h.aoMap,De=!!h.lightMap,xe=!!h.bumpMap,ge=!!h.normalMap,We=!!h.displacementMap,ce=!!h.emissiveMap,Te=!!h.metalnessMap,$e=!!h.roughnessMap,je=h.anisotropy>0,m=h.clearcoat>0,o=h.dispersion>0,y=h.iridescence>0,V=h.sheen>0,Q=h.transmission>0,G=je&&!!h.anisotropyMap,Se=m&&!!h.clearcoatMap,ne=m&&!!h.clearcoatNormalMap,Ee=m&&!!h.clearcoatRoughnessMap,W=y&&!!h.iridescenceMap,z=y&&!!h.iridescenceThicknessMap,J=V&&!!h.sheenColorMap,ae=V&&!!h.sheenRoughnessMap,se=!!h.specularMap,ie=!!h.specularColorMap,Ce=!!h.specularIntensityMap,b=Q&&!!h.transmissionMap,ee=Q&&!!h.thicknessMap,re=!!h.gradientMap,he=!!h.alphaMap,K=h.alphaTest>0,B=!!h.alphaHash,de=!!h.extensions;let ye=bt;h.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(ye=e.toneMapping);const Xe={shaderID:Me,shaderType:h.type,shaderName:h.name,vertexShader:Oe,fragmentShader:Ye,defines:h.defines,customVertexShaderID:He,customFragmentShaderID:X,isRawShaderMaterial:h.isRawShaderMaterial===!0,glslVersion:h.glslVersion,precision:E,batching:ue,batchingColor:ue&&$._colorsTexture!==null,instancing:Le,instancingColor:Le&&$.instanceColor!==null,instancingMorph:Le&&$.morphTexture!==null,supportsVertexTextures:M,outputColorSpace:Z===null?e.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Sn,alphaToCoverage:!!h.alphaToCoverage,map:Ie,matcap:Fe,envMap:v,envMapMode:v&&oe.mapping,envMapCubeUVHeight:H,aoMap:qe,lightMap:De,bumpMap:xe,normalMap:ge,displacementMap:M&&We,emissiveMap:ce,normalMapObjectSpace:ge&&h.normalMapType===Wa,normalMapTangentSpace:ge&&h.normalMapType===ka,metalnessMap:Te,roughnessMap:$e,anisotropy:je,anisotropyMap:G,clearcoat:m,clearcoatMap:Se,clearcoatNormalMap:ne,clearcoatRoughnessMap:Ee,dispersion:o,iridescence:y,iridescenceMap:W,iridescenceThicknessMap:z,sheen:V,sheenColorMap:J,sheenRoughnessMap:ae,specularMap:se,specularColorMap:ie,specularIntensityMap:Ce,transmission:Q,transmissionMap:b,thicknessMap:ee,gradientMap:re,opaque:h.transparent===!1&&h.blending===pn&&h.alphaToCoverage===!1,alphaMap:he,alphaTest:K,alphaHash:B,combine:h.combine,mapUv:Ie&&T(h.map.channel),aoMapUv:qe&&T(h.aoMap.channel),lightMapUv:De&&T(h.lightMap.channel),bumpMapUv:xe&&T(h.bumpMap.channel),normalMapUv:ge&&T(h.normalMap.channel),displacementMapUv:We&&T(h.displacementMap.channel),emissiveMapUv:ce&&T(h.emissiveMap.channel),metalnessMapUv:Te&&T(h.metalnessMap.channel),roughnessMapUv:$e&&T(h.roughnessMap.channel),anisotropyMapUv:G&&T(h.anisotropyMap.channel),clearcoatMapUv:Se&&T(h.clearcoatMap.channel),clearcoatNormalMapUv:ne&&T(h.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&T(h.clearcoatRoughnessMap.channel),iridescenceMapUv:W&&T(h.iridescenceMap.channel),iridescenceThicknessMapUv:z&&T(h.iridescenceThicknessMap.channel),sheenColorMapUv:J&&T(h.sheenColorMap.channel),sheenRoughnessMapUv:ae&&T(h.sheenRoughnessMap.channel),specularMapUv:se&&T(h.specularMap.channel),specularColorMapUv:ie&&T(h.specularColorMap.channel),specularIntensityMapUv:Ce&&T(h.specularIntensityMap.channel),transmissionMapUv:b&&T(h.transmissionMap.channel),thicknessMapUv:ee&&T(h.thicknessMap.channel),alphaMapUv:he&&T(h.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(ge||je),vertexColors:h.vertexColors,vertexAlphas:h.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:$.isPoints===!0&&!!j.attributes.uv&&(Ie||he),fog:!!q,useFog:h.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:h.flatShading===!0&&h.wireframe===!1,sizeAttenuation:h.sizeAttenuation===!0,logarithmicDepthBuffer:S,reversedDepthBuffer:_e,skinning:$.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:Pe,numDirLights:p.directional.length,numPointLights:p.point.length,numSpotLights:p.spot.length,numSpotLightMaps:p.spotLightMap.length,numRectAreaLights:p.rectArea.length,numHemiLights:p.hemi.length,numDirLightShadows:p.directionalShadowMap.length,numPointLightShadows:p.pointShadowMap.length,numSpotLightShadows:p.spotShadowMap.length,numSpotLightShadowsWithMaps:p.numSpotLightShadowsWithMaps,numLightProbes:p.numLightProbes,numClippingPlanes:d.numPlanes,numClipIntersection:d.numIntersection,dithering:h.dithering,shadowMapEnabled:e.shadowMap.enabled&&D.length>0,shadowMapType:e.shadowMap.type,toneMapping:ye,decodeVideoTexture:Ie&&h.map.isVideoTexture===!0&&at.getTransfer(h.map.colorSpace)===Je,decodeVideoTextureEmissive:ce&&h.emissiveMap.isVideoTexture===!0&&at.getTransfer(h.emissiveMap.colorSpace)===Je,premultipliedAlpha:h.premultipliedAlpha,doubleSided:h.side===At,flipSided:h.side===Et,useDepthPacking:h.depthPacking>=0,depthPacking:h.depthPacking||0,index0AttributeName:h.index0AttributeName,extensionClipCullDistance:de&&h.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(de&&h.extensions.multiDraw===!0||ue)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:h.customProgramCacheKey()};return Xe.vertexUv1s=u.has(1),Xe.vertexUv2s=u.has(2),Xe.vertexUv3s=u.has(3),u.clear(),Xe}function r(h){const p=[];if(h.shaderID?p.push(h.shaderID):(p.push(h.customVertexShaderID),p.push(h.customFragmentShaderID)),h.defines!==void 0)for(const D in h.defines)p.push(D),p.push(h.defines[D]);return h.isRawShaderMaterial===!1&&(R(p,h),P(p,h),p.push(e.outputColorSpace)),p.push(h.customProgramCacheKey),p.join()}function R(h,p){h.push(p.precision),h.push(p.outputColorSpace),h.push(p.envMapMode),h.push(p.envMapCubeUVHeight),h.push(p.mapUv),h.push(p.alphaMapUv),h.push(p.lightMapUv),h.push(p.aoMapUv),h.push(p.bumpMapUv),h.push(p.normalMapUv),h.push(p.displacementMapUv),h.push(p.emissiveMapUv),h.push(p.metalnessMapUv),h.push(p.roughnessMapUv),h.push(p.anisotropyMapUv),h.push(p.clearcoatMapUv),h.push(p.clearcoatNormalMapUv),h.push(p.clearcoatRoughnessMapUv),h.push(p.iridescenceMapUv),h.push(p.iridescenceThicknessMapUv),h.push(p.sheenColorMapUv),h.push(p.sheenRoughnessMapUv),h.push(p.specularMapUv),h.push(p.specularColorMapUv),h.push(p.specularIntensityMapUv),h.push(p.transmissionMapUv),h.push(p.thicknessMapUv),h.push(p.combine),h.push(p.fogExp2),h.push(p.sizeAttenuation),h.push(p.morphTargetsCount),h.push(p.morphAttributeCount),h.push(p.numDirLights),h.push(p.numPointLights),h.push(p.numSpotLights),h.push(p.numSpotLightMaps),h.push(p.numHemiLights),h.push(p.numRectAreaLights),h.push(p.numDirLightShadows),h.push(p.numPointLightShadows),h.push(p.numSpotLightShadows),h.push(p.numSpotLightShadowsWithMaps),h.push(p.numLightProbes),h.push(p.shadowMapType),h.push(p.toneMapping),h.push(p.numClippingPlanes),h.push(p.numClipIntersection),h.push(p.depthPacking)}function P(h,p){f.disableAll(),p.supportsVertexTextures&&f.enable(0),p.instancing&&f.enable(1),p.instancingColor&&f.enable(2),p.instancingMorph&&f.enable(3),p.matcap&&f.enable(4),p.envMap&&f.enable(5),p.normalMapObjectSpace&&f.enable(6),p.normalMapTangentSpace&&f.enable(7),p.clearcoat&&f.enable(8),p.iridescence&&f.enable(9),p.alphaTest&&f.enable(10),p.vertexColors&&f.enable(11),p.vertexAlphas&&f.enable(12),p.vertexUv1s&&f.enable(13),p.vertexUv2s&&f.enable(14),p.vertexUv3s&&f.enable(15),p.vertexTangents&&f.enable(16),p.anisotropy&&f.enable(17),p.alphaHash&&f.enable(18),p.batching&&f.enable(19),p.dispersion&&f.enable(20),p.batchingColor&&f.enable(21),p.gradientMap&&f.enable(22),h.push(f.mask),f.disableAll(),p.fog&&f.enable(0),p.useFog&&f.enable(1),p.flatShading&&f.enable(2),p.logarithmicDepthBuffer&&f.enable(3),p.reversedDepthBuffer&&f.enable(4),p.skinning&&f.enable(5),p.morphTargets&&f.enable(6),p.morphNormals&&f.enable(7),p.morphColors&&f.enable(8),p.premultipliedAlpha&&f.enable(9),p.shadowMapEnabled&&f.enable(10),p.doubleSided&&f.enable(11),p.flipSided&&f.enable(12),p.useDepthPacking&&f.enable(13),p.dithering&&f.enable(14),p.transmission&&f.enable(15),p.sheen&&f.enable(16),p.opaque&&f.enable(17),p.pointsUvs&&f.enable(18),p.decodeVideoTexture&&f.enable(19),p.decodeVideoTextureEmissive&&f.enable(20),p.alphaToCoverage&&f.enable(21),h.push(f.mask)}function _(h){const p=I[h.type];let D;if(p){const k=Mt[p];D=za.clone(k.uniforms)}else D=h.uniforms;return D}function C(h,p){let D;for(let k=0,$=A.length;k<$;k++){const q=A[k];if(q.cacheKey===p){D=q,++D.usedTimes;break}}return D===void 0&&(D=new Of(e,p,h,a),A.push(D)),D}function x(h){if(--h.usedTimes===0){const p=A.indexOf(h);A[p]=A[A.length-1],A.pop(),h.destroy()}}function L(h){g.remove(h)}function F(){g.dispose()}return{getParameters:l,getProgramCacheKey:r,getUniforms:_,acquireProgram:C,releaseProgram:x,releaseShaderCache:L,programs:A,dispose:F}}function Vf(){let e=new WeakMap;function n(d){return e.has(d)}function t(d){let f=e.get(d);return f===void 0&&(f={},e.set(d,f)),f}function i(d){e.delete(d)}function s(d,f,g){e.get(d)[f]=g}function a(){e=new WeakMap}return{has:n,get:t,remove:i,update:s,dispose:a}}function zf(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.z!==n.z?e.z-n.z:e.id-n.id}function dr(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function ur(){const e=[];let n=0;const t=[],i=[],s=[];function a(){n=0,t.length=0,i.length=0,s.length=0}function d(S,M,E,I,T,l){let r=e[n];return r===void 0?(r={id:S.id,object:S,geometry:M,material:E,groupOrder:I,renderOrder:S.renderOrder,z:T,group:l},e[n]=r):(r.id=S.id,r.object=S,r.geometry=M,r.material=E,r.groupOrder=I,r.renderOrder=S.renderOrder,r.z=T,r.group=l),n++,r}function f(S,M,E,I,T,l){const r=d(S,M,E,I,T,l);E.transmission>0?i.push(r):E.transparent===!0?s.push(r):t.push(r)}function g(S,M,E,I,T,l){const r=d(S,M,E,I,T,l);E.transmission>0?i.unshift(r):E.transparent===!0?s.unshift(r):t.unshift(r)}function u(S,M){t.length>1&&t.sort(S||zf),i.length>1&&i.sort(M||dr),s.length>1&&s.sort(M||dr)}function A(){for(let S=n,M=e.length;S<M;S++){const E=e[S];if(E.id===null)break;E.id=null,E.object=null,E.geometry=null,E.material=null,E.group=null}}return{opaque:t,transmissive:i,transparent:s,init:a,push:f,unshift:g,finish:A,sort:u}}function kf(){let e=new WeakMap;function n(i,s){const a=e.get(i);let d;return a===void 0?(d=new ur,e.set(i,[d])):s>=a.length?(d=new ur,a.push(d)):d=a[s],d}function t(){e=new WeakMap}return{get:n,dispose:t}}function Wf(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={direction:new Be,color:new et};break;case"SpotLight":t={position:new Be,direction:new Be,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Be,color:new et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Be,skyColor:new et,groundColor:new et};break;case"RectAreaLight":t={color:new et,position:new Be,halfWidth:new Be,halfHeight:new Be};break}return e[n.id]=t,t}}}function Xf(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}let Kf=0;function Yf(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function qf(e){const n=new Wf,t=Xf(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new Be);const s=new Be,a=new kt,d=new kt;function f(u){let A=0,S=0,M=0;for(let h=0;h<9;h++)i.probe[h].set(0,0,0);let E=0,I=0,T=0,l=0,r=0,R=0,P=0,_=0,C=0,x=0,L=0;u.sort(Yf);for(let h=0,p=u.length;h<p;h++){const D=u[h],k=D.color,$=D.intensity,q=D.distance,j=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)A+=k.r*$,S+=k.g*$,M+=k.b*$;else if(D.isLightProbe){for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(D.sh.coefficients[Y],$);L++}else if(D.isDirectionalLight){const Y=n.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const oe=D.shadow,H=t.get(D);H.shadowIntensity=oe.intensity,H.shadowBias=oe.bias,H.shadowNormalBias=oe.normalBias,H.shadowRadius=oe.radius,H.shadowMapSize=oe.mapSize,i.directionalShadow[E]=H,i.directionalShadowMap[E]=j,i.directionalShadowMatrix[E]=D.shadow.matrix,R++}i.directional[E]=Y,E++}else if(D.isSpotLight){const Y=n.get(D);Y.position.setFromMatrixPosition(D.matrixWorld),Y.color.copy(k).multiplyScalar($),Y.distance=q,Y.coneCos=Math.cos(D.angle),Y.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Y.decay=D.decay,i.spot[T]=Y;const oe=D.shadow;if(D.map&&(i.spotLightMap[C]=D.map,C++,oe.updateMatrices(D),D.castShadow&&x++),i.spotLightMatrix[T]=oe.matrix,D.castShadow){const H=t.get(D);H.shadowIntensity=oe.intensity,H.shadowBias=oe.bias,H.shadowNormalBias=oe.normalBias,H.shadowRadius=oe.radius,H.shadowMapSize=oe.mapSize,i.spotShadow[T]=H,i.spotShadowMap[T]=j,_++}T++}else if(D.isRectAreaLight){const Y=n.get(D);Y.color.copy(k).multiplyScalar($),Y.halfWidth.set(D.width*.5,0,0),Y.halfHeight.set(0,D.height*.5,0),i.rectArea[l]=Y,l++}else if(D.isPointLight){const Y=n.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),Y.distance=D.distance,Y.decay=D.decay,D.castShadow){const oe=D.shadow,H=t.get(D);H.shadowIntensity=oe.intensity,H.shadowBias=oe.bias,H.shadowNormalBias=oe.normalBias,H.shadowRadius=oe.radius,H.shadowMapSize=oe.mapSize,H.shadowCameraNear=oe.camera.near,H.shadowCameraFar=oe.camera.far,i.pointShadow[I]=H,i.pointShadowMap[I]=j,i.pointShadowMatrix[I]=D.shadow.matrix,P++}i.point[I]=Y,I++}else if(D.isHemisphereLight){const Y=n.get(D);Y.skyColor.copy(D.color).multiplyScalar($),Y.groundColor.copy(D.groundColor).multiplyScalar($),i.hemi[r]=Y,r++}}l>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=le.LTC_FLOAT_1,i.rectAreaLTC2=le.LTC_FLOAT_2):(i.rectAreaLTC1=le.LTC_HALF_1,i.rectAreaLTC2=le.LTC_HALF_2)),i.ambient[0]=A,i.ambient[1]=S,i.ambient[2]=M;const F=i.hash;(F.directionalLength!==E||F.pointLength!==I||F.spotLength!==T||F.rectAreaLength!==l||F.hemiLength!==r||F.numDirectionalShadows!==R||F.numPointShadows!==P||F.numSpotShadows!==_||F.numSpotMaps!==C||F.numLightProbes!==L)&&(i.directional.length=E,i.spot.length=T,i.rectArea.length=l,i.point.length=I,i.hemi.length=r,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.pointShadow.length=P,i.pointShadowMap.length=P,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=R,i.pointShadowMatrix.length=P,i.spotLightMatrix.length=_+C-x,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=x,i.numLightProbes=L,F.directionalLength=E,F.pointLength=I,F.spotLength=T,F.rectAreaLength=l,F.hemiLength=r,F.numDirectionalShadows=R,F.numPointShadows=P,F.numSpotShadows=_,F.numSpotMaps=C,F.numLightProbes=L,i.version=Kf++)}function g(u,A){let S=0,M=0,E=0,I=0,T=0;const l=A.matrixWorldInverse;for(let r=0,R=u.length;r<R;r++){const P=u[r];if(P.isDirectionalLight){const _=i.directional[S];_.direction.setFromMatrixPosition(P.matrixWorld),s.setFromMatrixPosition(P.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(l),S++}else if(P.isSpotLight){const _=i.spot[E];_.position.setFromMatrixPosition(P.matrixWorld),_.position.applyMatrix4(l),_.direction.setFromMatrixPosition(P.matrixWorld),s.setFromMatrixPosition(P.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(l),E++}else if(P.isRectAreaLight){const _=i.rectArea[I];_.position.setFromMatrixPosition(P.matrixWorld),_.position.applyMatrix4(l),d.identity(),a.copy(P.matrixWorld),a.premultiply(l),d.extractRotation(a),_.halfWidth.set(P.width*.5,0,0),_.halfHeight.set(0,P.height*.5,0),_.halfWidth.applyMatrix4(d),_.halfHeight.applyMatrix4(d),I++}else if(P.isPointLight){const _=i.point[M];_.position.setFromMatrixPosition(P.matrixWorld),_.position.applyMatrix4(l),M++}else if(P.isHemisphereLight){const _=i.hemi[T];_.direction.setFromMatrixPosition(P.matrixWorld),_.direction.transformDirection(l),T++}}}return{setup:f,setupView:g,state:i}}function pr(e){const n=new qf(e),t=[],i=[];function s(A){u.camera=A,t.length=0,i.length=0}function a(A){t.push(A)}function d(A){i.push(A)}function f(){n.setup(t)}function g(A){n.setupView(t,A)}const u={lightsArray:t,shadowsArray:i,camera:null,lights:n,transmissionRenderTarget:{}};return{init:s,state:u,setupLights:f,setupLightsView:g,pushLight:a,pushShadow:d}}function $f(e){let n=new WeakMap;function t(s,a=0){const d=n.get(s);let f;return d===void 0?(f=new pr(e),n.set(s,[f])):a>=d.length?(f=new pr(e),d.push(f)):f=d[a],f}function i(){n=new WeakMap}return{get:t,dispose:i}}const Zf=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qf=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Jf(e,n,t){let i=new hr;const s=new ft,a=new ft,d=new pt,f=new Ca({depthPacking:Pa}),g=new wa,u={},A=t.maxTextureSize,S={[en]:Et,[Et]:en,[At]:At},M=new Ct({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ft},radius:{value:4}},vertexShader:Zf,fragmentShader:Qf}),E=M.clone();E.defines.HORIZONTAL_PASS=1;const I=new vr;I.setAttribute("position",new un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const T=new ct(I,M),l=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Er;let r=this.type;this.render=function(x,L,F){if(l.enabled===!1||l.autoUpdate===!1&&l.needsUpdate===!1||x.length===0)return;const h=e.getRenderTarget(),p=e.getActiveCubeFace(),D=e.getActiveMipmapLevel(),k=e.state;k.setBlending(Nt),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const $=r!==xt&&this.type===xt,q=r===xt&&this.type!==xt;for(let j=0,Y=x.length;j<Y;j++){const oe=x[j],H=oe.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",oe,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);const Me=H.getFrameExtents();if(s.multiply(Me),a.copy(H.mapSize),(s.x>A||s.y>A)&&(s.x>A&&(a.x=Math.floor(A/Me.x),s.x=a.x*Me.x,H.mapSize.x=a.x),s.y>A&&(a.y=Math.floor(A/Me.y),s.y=a.y*Me.y,H.mapSize.y=a.y)),H.map===null||$===!0||q===!0){const pe=this.type!==xt?{minFilter:jt,magFilter:jt}:{};H.map!==null&&H.map.dispose(),H.map=new Ot(s.x,s.y,pe),H.map.texture.name=oe.name+".shadowMap",H.camera.updateProjectionMatrix()}e.setRenderTarget(H.map),e.clear();const Re=H.getViewportCount();for(let pe=0;pe<Re;pe++){const Pe=H.getViewport(pe);d.set(a.x*Pe.x,a.y*Pe.y,a.x*Pe.z,a.y*Pe.w),k.viewport(d),H.updateMatrices(oe,pe),i=H.getFrustum(),_(L,F,H.camera,oe,this.type)}H.isPointLightShadow!==!0&&this.type===xt&&R(H,F),H.needsUpdate=!1}r=this.type,l.needsUpdate=!1,e.setRenderTarget(h,p,D)};function R(x,L){const F=n.update(T);M.defines.VSM_SAMPLES!==x.blurSamples&&(M.defines.VSM_SAMPLES=x.blurSamples,E.defines.VSM_SAMPLES=x.blurSamples,M.needsUpdate=!0,E.needsUpdate=!0),x.mapPass===null&&(x.mapPass=new Ot(s.x,s.y)),M.uniforms.shadow_pass.value=x.map.texture,M.uniforms.resolution.value=x.mapSize,M.uniforms.radius.value=x.radius,e.setRenderTarget(x.mapPass),e.clear(),e.renderBufferDirect(L,null,F,M,T,null),E.uniforms.shadow_pass.value=x.mapPass.texture,E.uniforms.resolution.value=x.mapSize,E.uniforms.radius.value=x.radius,e.setRenderTarget(x.map),e.clear(),e.renderBufferDirect(L,null,F,E,T,null)}function P(x,L,F,h){let p=null;const D=F.isPointLight===!0?x.customDistanceMaterial:x.customDepthMaterial;if(D!==void 0)p=D;else if(p=F.isPointLight===!0?g:f,e.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){const k=p.uuid,$=L.uuid;let q=u[k];q===void 0&&(q={},u[k]=q);let j=q[$];j===void 0&&(j=p.clone(),q[$]=j,L.addEventListener("dispose",C)),p=j}if(p.visible=L.visible,p.wireframe=L.wireframe,h===xt?p.side=L.shadowSide!==null?L.shadowSide:L.side:p.side=L.shadowSide!==null?L.shadowSide:S[L.side],p.alphaMap=L.alphaMap,p.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,p.map=L.map,p.clipShadows=L.clipShadows,p.clippingPlanes=L.clippingPlanes,p.clipIntersection=L.clipIntersection,p.displacementMap=L.displacementMap,p.displacementScale=L.displacementScale,p.displacementBias=L.displacementBias,p.wireframeLinewidth=L.wireframeLinewidth,p.linewidth=L.linewidth,F.isPointLight===!0&&p.isMeshDistanceMaterial===!0){const k=e.properties.get(p);k.light=F}return p}function _(x,L,F,h,p){if(x.visible===!1)return;if(x.layers.test(L.layers)&&(x.isMesh||x.isLine||x.isPoints)&&(x.castShadow||x.receiveShadow&&p===xt)&&(!x.frustumCulled||i.intersectsObject(x))){x.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,x.matrixWorld);const $=n.update(x),q=x.material;if(Array.isArray(q)){const j=$.groups;for(let Y=0,oe=j.length;Y<oe;Y++){const H=j[Y],Me=q[H.materialIndex];if(Me&&Me.visible){const Re=P(x,Me,h,p);x.onBeforeShadow(e,x,L,F,$,Re,H),e.renderBufferDirect(F,null,$,Re,x,H),x.onAfterShadow(e,x,L,F,$,Re,H)}}}else if(q.visible){const j=P(x,q,h,p);x.onBeforeShadow(e,x,L,F,$,j,null),e.renderBufferDirect(F,null,$,j,x,null),x.onAfterShadow(e,x,L,F,$,j,null)}}const k=x.children;for(let $=0,q=k.length;$<q;$++)_(k[$],L,F,h,p)}function C(x){x.target.removeEventListener("dispose",C);for(const F in u){const h=u[F],p=x.target.uuid;p in h&&(h[p].dispose(),delete h[p])}}}const jf={[Kn]:Xn,[Wn]:Vn,[kn]:Hn,[_n]:zn,[Xn]:Kn,[Vn]:Wn,[Hn]:kn,[zn]:_n};function ed(e,n){function t(){let b=!1;const ee=new pt;let re=null;const he=new pt(0,0,0,0);return{setMask:function(K){re!==K&&!b&&(e.colorMask(K,K,K,K),re=K)},setLocked:function(K){b=K},setClear:function(K,B,de,ye,Xe){Xe===!0&&(K*=ye,B*=ye,de*=ye),ee.set(K,B,de,ye),he.equals(ee)===!1&&(e.clearColor(K,B,de,ye),he.copy(ee))},reset:function(){b=!1,re=null,he.set(-1,0,0,0)}}}function i(){let b=!1,ee=!1,re=null,he=null,K=null;return{setReversed:function(B){if(ee!==B){const de=n.get("EXT_clip_control");B?de.clipControlEXT(de.LOWER_LEFT_EXT,de.ZERO_TO_ONE_EXT):de.clipControlEXT(de.LOWER_LEFT_EXT,de.NEGATIVE_ONE_TO_ONE_EXT),ee=B;const ye=K;K=null,this.setClear(ye)}},getReversed:function(){return ee},setTest:function(B){B?Z(e.DEPTH_TEST):_e(e.DEPTH_TEST)},setMask:function(B){re!==B&&!b&&(e.depthMask(B),re=B)},setFunc:function(B){if(ee&&(B=jf[B]),he!==B){switch(B){case Kn:e.depthFunc(e.NEVER);break;case Xn:e.depthFunc(e.ALWAYS);break;case Wn:e.depthFunc(e.LESS);break;case _n:e.depthFunc(e.LEQUAL);break;case kn:e.depthFunc(e.EQUAL);break;case zn:e.depthFunc(e.GEQUAL);break;case Vn:e.depthFunc(e.GREATER);break;case Hn:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}he=B}},setLocked:function(B){b=B},setClear:function(B){K!==B&&(ee&&(B=1-B),e.clearDepth(B),K=B)},reset:function(){b=!1,re=null,he=null,K=null,ee=!1}}}function s(){let b=!1,ee=null,re=null,he=null,K=null,B=null,de=null,ye=null,Xe=null;return{setTest:function(ke){b||(ke?Z(e.STENCIL_TEST):_e(e.STENCIL_TEST))},setMask:function(ke){ee!==ke&&!b&&(e.stencilMask(ke),ee=ke)},setFunc:function(ke,Tt,St){(re!==ke||he!==Tt||K!==St)&&(e.stencilFunc(ke,Tt,St),re=ke,he=Tt,K=St)},setOp:function(ke,Tt,St){(B!==ke||de!==Tt||ye!==St)&&(e.stencilOp(ke,Tt,St),B=ke,de=Tt,ye=St)},setLocked:function(ke){b=ke},setClear:function(ke){Xe!==ke&&(e.clearStencil(ke),Xe=ke)},reset:function(){b=!1,ee=null,re=null,he=null,K=null,B=null,de=null,ye=null,Xe=null}}}const a=new t,d=new i,f=new s,g=new WeakMap,u=new WeakMap;let A={},S={},M=new WeakMap,E=[],I=null,T=!1,l=null,r=null,R=null,P=null,_=null,C=null,x=null,L=new et(0,0,0),F=0,h=!1,p=null,D=null,k=null,$=null,q=null;const j=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Y=!1,oe=0;const H=e.getParameter(e.VERSION);H.indexOf("WebGL")!==-1?(oe=parseFloat(/^WebGL (\d)/.exec(H)[1]),Y=oe>=1):H.indexOf("OpenGL ES")!==-1&&(oe=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),Y=oe>=2);let Me=null,Re={};const pe=e.getParameter(e.SCISSOR_BOX),Pe=e.getParameter(e.VIEWPORT),Oe=new pt().fromArray(pe),Ye=new pt().fromArray(Pe);function He(b,ee,re,he){const K=new Uint8Array(4),B=e.createTexture();e.bindTexture(b,B),e.texParameteri(b,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(b,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let de=0;de<re;de++)b===e.TEXTURE_3D||b===e.TEXTURE_2D_ARRAY?e.texImage3D(ee,0,e.RGBA,1,1,he,0,e.RGBA,e.UNSIGNED_BYTE,K):e.texImage2D(ee+de,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,K);return B}const X={};X[e.TEXTURE_2D]=He(e.TEXTURE_2D,e.TEXTURE_2D,1),X[e.TEXTURE_CUBE_MAP]=He(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[e.TEXTURE_2D_ARRAY]=He(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),X[e.TEXTURE_3D]=He(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),d.setClear(1),f.setClear(0),Z(e.DEPTH_TEST),d.setFunc(_n),xe(!1),ge(Oi),Z(e.CULL_FACE),qe(Nt);function Z(b){A[b]!==!0&&(e.enable(b),A[b]=!0)}function _e(b){A[b]!==!1&&(e.disable(b),A[b]=!1)}function Le(b,ee){return S[b]!==ee?(e.bindFramebuffer(b,ee),S[b]=ee,b===e.DRAW_FRAMEBUFFER&&(S[e.FRAMEBUFFER]=ee),b===e.FRAMEBUFFER&&(S[e.DRAW_FRAMEBUFFER]=ee),!0):!1}function ue(b,ee){let re=E,he=!1;if(b){re=M.get(ee),re===void 0&&(re=[],M.set(ee,re));const K=b.textures;if(re.length!==K.length||re[0]!==e.COLOR_ATTACHMENT0){for(let B=0,de=K.length;B<de;B++)re[B]=e.COLOR_ATTACHMENT0+B;re.length=K.length,he=!0}}else re[0]!==e.BACK&&(re[0]=e.BACK,he=!0);he&&e.drawBuffers(re)}function Ie(b){return I!==b?(e.useProgram(b),I=b,!0):!1}const Fe={[qt]:e.FUNC_ADD,[ea]:e.FUNC_SUBTRACT,[jr]:e.FUNC_REVERSE_SUBTRACT};Fe[fo]=e.MIN,Fe[uo]=e.MAX;const v={[ma]:e.ZERO,[ha]:e.ONE,[pa]:e.SRC_COLOR,[ua]:e.SRC_ALPHA,[da]:e.SRC_ALPHA_SATURATE,[fa]:e.DST_COLOR,[la]:e.DST_ALPHA,[ca]:e.ONE_MINUS_SRC_COLOR,[sa]:e.ONE_MINUS_SRC_ALPHA,[oa]:e.ONE_MINUS_DST_COLOR,[aa]:e.ONE_MINUS_DST_ALPHA,[ra]:e.CONSTANT_COLOR,[ia]:e.ONE_MINUS_CONSTANT_COLOR,[na]:e.CONSTANT_ALPHA,[ta]:e.ONE_MINUS_CONSTANT_ALPHA};function qe(b,ee,re,he,K,B,de,ye,Xe,ke){if(b===Nt){T===!0&&(_e(e.BLEND),T=!1);return}if(T===!1&&(Z(e.BLEND),T=!0),b!==Ha){if(b!==l||ke!==h){if((r!==qt||_!==qt)&&(e.blendEquation(e.FUNC_ADD),r=qt,_=qt),ke)switch(b){case pn:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Gi:e.blendFunc(e.ONE,e.ONE);break;case Bi:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Fi:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",b);break}else switch(b){case pn:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Gi:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Bi:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fi:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",b);break}R=null,P=null,C=null,x=null,L.set(0,0,0),F=0,l=b,h=ke}return}K=K||ee,B=B||re,de=de||he,(ee!==r||K!==_)&&(e.blendEquationSeparate(Fe[ee],Fe[K]),r=ee,_=K),(re!==R||he!==P||B!==C||de!==x)&&(e.blendFuncSeparate(v[re],v[he],v[B],v[de]),R=re,P=he,C=B,x=de),(ye.equals(L)===!1||Xe!==F)&&(e.blendColor(ye.r,ye.g,ye.b,Xe),L.copy(ye),F=Xe),l=b,h=!1}function De(b,ee){b.side===At?_e(e.CULL_FACE):Z(e.CULL_FACE);let re=b.side===Et;ee&&(re=!re),xe(re),b.blending===pn&&b.transparent===!1?qe(Nt):qe(b.blending,b.blendEquation,b.blendSrc,b.blendDst,b.blendEquationAlpha,b.blendSrcAlpha,b.blendDstAlpha,b.blendColor,b.blendAlpha,b.premultipliedAlpha),d.setFunc(b.depthFunc),d.setTest(b.depthTest),d.setMask(b.depthWrite),a.setMask(b.colorWrite);const he=b.stencilWrite;f.setTest(he),he&&(f.setMask(b.stencilWriteMask),f.setFunc(b.stencilFunc,b.stencilRef,b.stencilFuncMask),f.setOp(b.stencilFail,b.stencilZFail,b.stencilZPass)),ce(b.polygonOffset,b.polygonOffsetFactor,b.polygonOffsetUnits),b.alphaToCoverage===!0?Z(e.SAMPLE_ALPHA_TO_COVERAGE):_e(e.SAMPLE_ALPHA_TO_COVERAGE)}function xe(b){p!==b&&(b?e.frontFace(e.CW):e.frontFace(e.CCW),p=b)}function ge(b){b!==Ba?(Z(e.CULL_FACE),b!==D&&(b===Oi?e.cullFace(e.BACK):b===Ga?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):_e(e.CULL_FACE),D=b}function We(b){b!==k&&(Y&&e.lineWidth(b),k=b)}function ce(b,ee,re){b?(Z(e.POLYGON_OFFSET_FILL),($!==ee||q!==re)&&(e.polygonOffset(ee,re),$=ee,q=re)):_e(e.POLYGON_OFFSET_FILL)}function Te(b){b?Z(e.SCISSOR_TEST):_e(e.SCISSOR_TEST)}function $e(b){b===void 0&&(b=e.TEXTURE0+j-1),Me!==b&&(e.activeTexture(b),Me=b)}function je(b,ee,re){re===void 0&&(Me===null?re=e.TEXTURE0+j-1:re=Me);let he=Re[re];he===void 0&&(he={type:void 0,texture:void 0},Re[re]=he),(he.type!==b||he.texture!==ee)&&(Me!==re&&(e.activeTexture(re),Me=re),e.bindTexture(b,ee||X[b]),he.type=b,he.texture=ee)}function m(){const b=Re[Me];b!==void 0&&b.type!==void 0&&(e.bindTexture(b.type,null),b.type=void 0,b.texture=void 0)}function o(){try{e.compressedTexImage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function y(){try{e.compressedTexImage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function V(){try{e.texSubImage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function Q(){try{e.texSubImage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function G(){try{e.compressedTexSubImage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function Se(){try{e.compressedTexSubImage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function ne(){try{e.texStorage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function Ee(){try{e.texStorage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function W(){try{e.texImage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function z(){try{e.texImage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function J(b){Oe.equals(b)===!1&&(e.scissor(b.x,b.y,b.z,b.w),Oe.copy(b))}function ae(b){Ye.equals(b)===!1&&(e.viewport(b.x,b.y,b.z,b.w),Ye.copy(b))}function se(b,ee){let re=u.get(ee);re===void 0&&(re=new WeakMap,u.set(ee,re));let he=re.get(b);he===void 0&&(he=e.getUniformBlockIndex(ee,b.name),re.set(b,he))}function ie(b,ee){const he=u.get(ee).get(b);g.get(ee)!==he&&(e.uniformBlockBinding(ee,he,b.__bindingPointIndex),g.set(ee,he))}function Ce(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),d.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),A={},Me=null,Re={},S={},M=new WeakMap,E=[],I=null,T=!1,l=null,r=null,R=null,P=null,_=null,C=null,x=null,L=new et(0,0,0),F=0,h=!1,p=null,D=null,k=null,$=null,q=null,Oe.set(0,0,e.canvas.width,e.canvas.height),Ye.set(0,0,e.canvas.width,e.canvas.height),a.reset(),d.reset(),f.reset()}return{buffers:{color:a,depth:d,stencil:f},enable:Z,disable:_e,bindFramebuffer:Le,drawBuffers:ue,useProgram:Ie,setBlending:qe,setMaterial:De,setFlipSided:xe,setCullFace:ge,setLineWidth:We,setPolygonOffset:ce,setScissorTest:Te,activeTexture:$e,bindTexture:je,unbindTexture:m,compressedTexImage2D:o,compressedTexImage3D:y,texImage2D:W,texImage3D:z,updateUBOMapping:se,uniformBlockBinding:ie,texStorage2D:ne,texStorage3D:Ee,texSubImage2D:V,texSubImage3D:Q,compressedTexSubImage2D:G,compressedTexSubImage3D:Se,scissor:J,viewport:ae,reset:Ce}}function td(e,n,t,i,s,a,d){const f=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,g=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new ft,A=new WeakMap;let S;const M=new WeakMap;let E=!1;try{E=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function I(m,o){return E?new OffscreenCanvas(m,o):oo("canvas")}function T(m,o,y){let V=1;const Q=je(m);if((Q.width>y||Q.height>y)&&(V=y/Math.max(Q.width,Q.height)),V<1)if(typeof HTMLImageElement<"u"&&m instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&m instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&m instanceof ImageBitmap||typeof VideoFrame<"u"&&m instanceof VideoFrame){const G=Math.floor(V*Q.width),Se=Math.floor(V*Q.height);S===void 0&&(S=I(G,Se));const ne=o?I(G,Se):S;return ne.width=G,ne.height=Se,ne.getContext("2d").drawImage(m,0,0,G,Se),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+G+"x"+Se+")."),ne}else return"data"in m&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),m;return m}function l(m){return m.generateMipmaps}function r(m){e.generateMipmap(m)}function R(m){return m.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:m.isWebGL3DRenderTarget?e.TEXTURE_3D:m.isWebGLArrayRenderTarget||m.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function P(m,o,y,V,Q=!1){if(m!==null){if(e[m]!==void 0)return e[m];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+m+"'")}let G=o;if(o===e.RED&&(y===e.FLOAT&&(G=e.R32F),y===e.HALF_FLOAT&&(G=e.R16F),y===e.UNSIGNED_BYTE&&(G=e.R8)),o===e.RED_INTEGER&&(y===e.UNSIGNED_BYTE&&(G=e.R8UI),y===e.UNSIGNED_SHORT&&(G=e.R16UI),y===e.UNSIGNED_INT&&(G=e.R32UI),y===e.BYTE&&(G=e.R8I),y===e.SHORT&&(G=e.R16I),y===e.INT&&(G=e.R32I)),o===e.RG&&(y===e.FLOAT&&(G=e.RG32F),y===e.HALF_FLOAT&&(G=e.RG16F),y===e.UNSIGNED_BYTE&&(G=e.RG8)),o===e.RG_INTEGER&&(y===e.UNSIGNED_BYTE&&(G=e.RG8UI),y===e.UNSIGNED_SHORT&&(G=e.RG16UI),y===e.UNSIGNED_INT&&(G=e.RG32UI),y===e.BYTE&&(G=e.RG8I),y===e.SHORT&&(G=e.RG16I),y===e.INT&&(G=e.RG32I)),o===e.RGB_INTEGER&&(y===e.UNSIGNED_BYTE&&(G=e.RGB8UI),y===e.UNSIGNED_SHORT&&(G=e.RGB16UI),y===e.UNSIGNED_INT&&(G=e.RGB32UI),y===e.BYTE&&(G=e.RGB8I),y===e.SHORT&&(G=e.RGB16I),y===e.INT&&(G=e.RGB32I)),o===e.RGBA_INTEGER&&(y===e.UNSIGNED_BYTE&&(G=e.RGBA8UI),y===e.UNSIGNED_SHORT&&(G=e.RGBA16UI),y===e.UNSIGNED_INT&&(G=e.RGBA32UI),y===e.BYTE&&(G=e.RGBA8I),y===e.SHORT&&(G=e.RGBA16I),y===e.INT&&(G=e.RGBA32I)),o===e.RGB&&(y===e.UNSIGNED_INT_5_9_9_9_REV&&(G=e.RGB9_E5),y===e.UNSIGNED_INT_10F_11F_11F_REV&&(G=e.R11F_G11F_B10F)),o===e.RGBA){const Se=Q?Lr:at.getTransfer(V);y===e.FLOAT&&(G=e.RGBA32F),y===e.HALF_FLOAT&&(G=e.RGBA16F),y===e.UNSIGNED_BYTE&&(G=Se===Je?e.SRGB8_ALPHA8:e.RGBA8),y===e.UNSIGNED_SHORT_4_4_4_4&&(G=e.RGBA4),y===e.UNSIGNED_SHORT_5_5_5_1&&(G=e.RGB5_A1)}return(G===e.R16F||G===e.R32F||G===e.RG16F||G===e.RG32F||G===e.RGBA16F||G===e.RGBA32F)&&n.get("EXT_color_buffer_float"),G}function _(m,o){let y;return m?o===null||o===nn||o===tn?y=e.DEPTH24_STENCIL8:o===It?y=e.DEPTH32F_STENCIL8:o===gn&&(y=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):o===null||o===nn||o===tn?y=e.DEPTH_COMPONENT24:o===It?y=e.DEPTH_COMPONENT32F:o===gn&&(y=e.DEPTH_COMPONENT16),y}function C(m,o){return l(m)===!0||m.isFramebufferTexture&&m.minFilter!==jt&&m.minFilter!==Vt?Math.log2(Math.max(o.width,o.height))+1:m.mipmaps!==void 0&&m.mipmaps.length>0?m.mipmaps.length:m.isCompressedTexture&&Array.isArray(m.image)?o.mipmaps.length:1}function x(m){const o=m.target;o.removeEventListener("dispose",x),F(o),o.isVideoTexture&&A.delete(o)}function L(m){const o=m.target;o.removeEventListener("dispose",L),p(o)}function F(m){const o=i.get(m);if(o.__webglInit===void 0)return;const y=m.source,V=M.get(y);if(V){const Q=V[o.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&h(m),Object.keys(V).length===0&&M.delete(y)}i.remove(m)}function h(m){const o=i.get(m);e.deleteTexture(o.__webglTexture);const y=m.source,V=M.get(y);delete V[o.__cacheKey],d.memory.textures--}function p(m){const o=i.get(m);if(m.depthTexture&&(m.depthTexture.dispose(),i.remove(m.depthTexture)),m.isWebGLCubeRenderTarget)for(let V=0;V<6;V++){if(Array.isArray(o.__webglFramebuffer[V]))for(let Q=0;Q<o.__webglFramebuffer[V].length;Q++)e.deleteFramebuffer(o.__webglFramebuffer[V][Q]);else e.deleteFramebuffer(o.__webglFramebuffer[V]);o.__webglDepthbuffer&&e.deleteRenderbuffer(o.__webglDepthbuffer[V])}else{if(Array.isArray(o.__webglFramebuffer))for(let V=0;V<o.__webglFramebuffer.length;V++)e.deleteFramebuffer(o.__webglFramebuffer[V]);else e.deleteFramebuffer(o.__webglFramebuffer);if(o.__webglDepthbuffer&&e.deleteRenderbuffer(o.__webglDepthbuffer),o.__webglMultisampledFramebuffer&&e.deleteFramebuffer(o.__webglMultisampledFramebuffer),o.__webglColorRenderbuffer)for(let V=0;V<o.__webglColorRenderbuffer.length;V++)o.__webglColorRenderbuffer[V]&&e.deleteRenderbuffer(o.__webglColorRenderbuffer[V]);o.__webglDepthRenderbuffer&&e.deleteRenderbuffer(o.__webglDepthRenderbuffer)}const y=m.textures;for(let V=0,Q=y.length;V<Q;V++){const G=i.get(y[V]);G.__webglTexture&&(e.deleteTexture(G.__webglTexture),d.memory.textures--),i.remove(y[V])}i.remove(m)}let D=0;function k(){D=0}function $(){const m=D;return m>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+m+" texture units while this GPU supports only "+s.maxTextures),D+=1,m}function q(m){const o=[];return o.push(m.wrapS),o.push(m.wrapT),o.push(m.wrapR||0),o.push(m.magFilter),o.push(m.minFilter),o.push(m.anisotropy),o.push(m.internalFormat),o.push(m.format),o.push(m.type),o.push(m.generateMipmaps),o.push(m.premultiplyAlpha),o.push(m.flipY),o.push(m.unpackAlignment),o.push(m.colorSpace),o.join()}function j(m,o){const y=i.get(m);if(m.isVideoTexture&&Te(m),m.isRenderTargetTexture===!1&&m.isExternalTexture!==!0&&m.version>0&&y.__version!==m.version){const V=m.image;if(V===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(V.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(y,m,o);return}}else m.isExternalTexture&&(y.__webglTexture=m.sourceTexture?m.sourceTexture:null);t.bindTexture(e.TEXTURE_2D,y.__webglTexture,e.TEXTURE0+o)}function Y(m,o){const y=i.get(m);if(m.isRenderTargetTexture===!1&&m.version>0&&y.__version!==m.version){X(y,m,o);return}t.bindTexture(e.TEXTURE_2D_ARRAY,y.__webglTexture,e.TEXTURE0+o)}function oe(m,o){const y=i.get(m);if(m.isRenderTargetTexture===!1&&m.version>0&&y.__version!==m.version){X(y,m,o);return}t.bindTexture(e.TEXTURE_3D,y.__webglTexture,e.TEXTURE0+o)}function H(m,o){const y=i.get(m);if(m.version>0&&y.__version!==m.version){Z(y,m,o);return}t.bindTexture(e.TEXTURE_CUBE_MAP,y.__webglTexture,e.TEXTURE0+o)}const Me={[va]:e.REPEAT,[ga]:e.CLAMP_TO_EDGE,[_a]:e.MIRRORED_REPEAT},Re={[jt]:e.NEAREST,[Ea]:e.NEAREST_MIPMAP_NEAREST,[cn]:e.NEAREST_MIPMAP_LINEAR,[Vt]:e.LINEAR,[bn]:e.LINEAR_MIPMAP_NEAREST,[Zt]:e.LINEAR_MIPMAP_LINEAR},pe={[ba]:e.NEVER,[Ra]:e.ALWAYS,[Aa]:e.LESS,[_r]:e.LEQUAL,[xa]:e.EQUAL,[Ta]:e.GEQUAL,[Ma]:e.GREATER,[Sa]:e.NOTEQUAL};function Pe(m,o){if(o.type===It&&n.has("OES_texture_float_linear")===!1&&(o.magFilter===Vt||o.magFilter===bn||o.magFilter===cn||o.magFilter===Zt||o.minFilter===Vt||o.minFilter===bn||o.minFilter===cn||o.minFilter===Zt)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(m,e.TEXTURE_WRAP_S,Me[o.wrapS]),e.texParameteri(m,e.TEXTURE_WRAP_T,Me[o.wrapT]),(m===e.TEXTURE_3D||m===e.TEXTURE_2D_ARRAY)&&e.texParameteri(m,e.TEXTURE_WRAP_R,Me[o.wrapR]),e.texParameteri(m,e.TEXTURE_MAG_FILTER,Re[o.magFilter]),e.texParameteri(m,e.TEXTURE_MIN_FILTER,Re[o.minFilter]),o.compareFunction&&(e.texParameteri(m,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(m,e.TEXTURE_COMPARE_FUNC,pe[o.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(o.magFilter===jt||o.minFilter!==cn&&o.minFilter!==Zt||o.type===It&&n.has("OES_texture_float_linear")===!1)return;if(o.anisotropy>1||i.get(o).__currentAnisotropy){const y=n.get("EXT_texture_filter_anisotropic");e.texParameterf(m,y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(o.anisotropy,s.getMaxAnisotropy())),i.get(o).__currentAnisotropy=o.anisotropy}}}function Oe(m,o){let y=!1;m.__webglInit===void 0&&(m.__webglInit=!0,o.addEventListener("dispose",x));const V=o.source;let Q=M.get(V);Q===void 0&&(Q={},M.set(V,Q));const G=q(o);if(G!==m.__cacheKey){Q[G]===void 0&&(Q[G]={texture:e.createTexture(),usedTimes:0},d.memory.textures++,y=!0),Q[G].usedTimes++;const Se=Q[m.__cacheKey];Se!==void 0&&(Q[m.__cacheKey].usedTimes--,Se.usedTimes===0&&h(o)),m.__cacheKey=G,m.__webglTexture=Q[G].texture}return y}function Ye(m,o,y){return Math.floor(Math.floor(m/y)/o)}function He(m,o,y,V){const G=m.updateRanges;if(G.length===0)t.texSubImage2D(e.TEXTURE_2D,0,0,0,o.width,o.height,y,V,o.data);else{G.sort((z,J)=>z.start-J.start);let Se=0;for(let z=1;z<G.length;z++){const J=G[Se],ae=G[z],se=J.start+J.count,ie=Ye(ae.start,o.width,4),Ce=Ye(J.start,o.width,4);ae.start<=se+1&&ie===Ce&&Ye(ae.start+ae.count-1,o.width,4)===ie?J.count=Math.max(J.count,ae.start+ae.count-J.start):(++Se,G[Se]=ae)}G.length=Se+1;const ne=e.getParameter(e.UNPACK_ROW_LENGTH),Ee=e.getParameter(e.UNPACK_SKIP_PIXELS),W=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,o.width);for(let z=0,J=G.length;z<J;z++){const ae=G[z],se=Math.floor(ae.start/4),ie=Math.ceil(ae.count/4),Ce=se%o.width,b=Math.floor(se/o.width),ee=ie,re=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,Ce),e.pixelStorei(e.UNPACK_SKIP_ROWS,b),t.texSubImage2D(e.TEXTURE_2D,0,Ce,b,ee,re,y,V,o.data)}m.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,ne),e.pixelStorei(e.UNPACK_SKIP_PIXELS,Ee),e.pixelStorei(e.UNPACK_SKIP_ROWS,W)}}function X(m,o,y){let V=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(V=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(V=e.TEXTURE_3D);const Q=Oe(m,o),G=o.source;t.bindTexture(V,m.__webglTexture,e.TEXTURE0+y);const Se=i.get(G);if(G.version!==Se.__version||Q===!0){t.activeTexture(e.TEXTURE0+y);const ne=at.getPrimaries(at.workingColorSpace),Ee=o.colorSpace===Ht?null:at.getPrimaries(o.colorSpace),W=o.colorSpace===Ht||ne===Ee?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,W);let z=T(o.image,!1,s.maxTextureSize);z=$e(o,z);const J=a.convert(o.format,o.colorSpace),ae=a.convert(o.type);let se=P(o.internalFormat,J,ae,o.colorSpace,o.isVideoTexture);Pe(V,o);let ie;const Ce=o.mipmaps,b=o.isVideoTexture!==!0,ee=Se.__version===void 0||Q===!0,re=G.dataReady,he=C(o,z);if(o.isDepthTexture)se=_(o.format===mn,o.type),ee&&(b?t.texStorage2D(e.TEXTURE_2D,1,se,z.width,z.height):t.texImage2D(e.TEXTURE_2D,0,se,z.width,z.height,0,J,ae,null));else if(o.isDataTexture)if(Ce.length>0){b&&ee&&t.texStorage2D(e.TEXTURE_2D,he,se,Ce[0].width,Ce[0].height);for(let K=0,B=Ce.length;K<B;K++)ie=Ce[K],b?re&&t.texSubImage2D(e.TEXTURE_2D,K,0,0,ie.width,ie.height,J,ae,ie.data):t.texImage2D(e.TEXTURE_2D,K,se,ie.width,ie.height,0,J,ae,ie.data);o.generateMipmaps=!1}else b?(ee&&t.texStorage2D(e.TEXTURE_2D,he,se,z.width,z.height),re&&He(o,z,J,ae)):t.texImage2D(e.TEXTURE_2D,0,se,z.width,z.height,0,J,ae,z.data);else if(o.isCompressedTexture)if(o.isCompressedArrayTexture){b&&ee&&t.texStorage3D(e.TEXTURE_2D_ARRAY,he,se,Ce[0].width,Ce[0].height,z.depth);for(let K=0,B=Ce.length;K<B;K++)if(ie=Ce[K],o.format!==Rt)if(J!==null)if(b){if(re)if(o.layerUpdates.size>0){const de=Vi(ie.width,ie.height,o.format,o.type);for(const ye of o.layerUpdates){const Xe=ie.data.subarray(ye*de/ie.data.BYTES_PER_ELEMENT,(ye+1)*de/ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,K,0,0,ye,ie.width,ie.height,1,J,Xe)}o.clearLayerUpdates()}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,K,0,0,0,ie.width,ie.height,z.depth,J,ie.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,K,se,ie.width,ie.height,z.depth,0,ie.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else b?re&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,K,0,0,0,ie.width,ie.height,z.depth,J,ae,ie.data):t.texImage3D(e.TEXTURE_2D_ARRAY,K,se,ie.width,ie.height,z.depth,0,J,ae,ie.data)}else{b&&ee&&t.texStorage2D(e.TEXTURE_2D,he,se,Ce[0].width,Ce[0].height);for(let K=0,B=Ce.length;K<B;K++)ie=Ce[K],o.format!==Rt?J!==null?b?re&&t.compressedTexSubImage2D(e.TEXTURE_2D,K,0,0,ie.width,ie.height,J,ie.data):t.compressedTexImage2D(e.TEXTURE_2D,K,se,ie.width,ie.height,0,ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):b?re&&t.texSubImage2D(e.TEXTURE_2D,K,0,0,ie.width,ie.height,J,ae,ie.data):t.texImage2D(e.TEXTURE_2D,K,se,ie.width,ie.height,0,J,ae,ie.data)}else if(o.isDataArrayTexture)if(b){if(ee&&t.texStorage3D(e.TEXTURE_2D_ARRAY,he,se,z.width,z.height,z.depth),re)if(o.layerUpdates.size>0){const K=Vi(z.width,z.height,o.format,o.type);for(const B of o.layerUpdates){const de=z.data.subarray(B*K/z.data.BYTES_PER_ELEMENT,(B+1)*K/z.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,B,z.width,z.height,1,J,ae,de)}o.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,z.width,z.height,z.depth,J,ae,z.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,se,z.width,z.height,z.depth,0,J,ae,z.data);else if(o.isData3DTexture)b?(ee&&t.texStorage3D(e.TEXTURE_3D,he,se,z.width,z.height,z.depth),re&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,z.width,z.height,z.depth,J,ae,z.data)):t.texImage3D(e.TEXTURE_3D,0,se,z.width,z.height,z.depth,0,J,ae,z.data);else if(o.isFramebufferTexture){if(ee)if(b)t.texStorage2D(e.TEXTURE_2D,he,se,z.width,z.height);else{let K=z.width,B=z.height;for(let de=0;de<he;de++)t.texImage2D(e.TEXTURE_2D,de,se,K,B,0,J,ae,null),K>>=1,B>>=1}}else if(Ce.length>0){if(b&&ee){const K=je(Ce[0]);t.texStorage2D(e.TEXTURE_2D,he,se,K.width,K.height)}for(let K=0,B=Ce.length;K<B;K++)ie=Ce[K],b?re&&t.texSubImage2D(e.TEXTURE_2D,K,0,0,J,ae,ie):t.texImage2D(e.TEXTURE_2D,K,se,J,ae,ie);o.generateMipmaps=!1}else if(b){if(ee){const K=je(z);t.texStorage2D(e.TEXTURE_2D,he,se,K.width,K.height)}re&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,J,ae,z)}else t.texImage2D(e.TEXTURE_2D,0,se,J,ae,z);l(o)&&r(V),Se.__version=G.version,o.onUpdate&&o.onUpdate(o)}m.__version=o.version}function Z(m,o,y){if(o.image.length!==6)return;const V=Oe(m,o),Q=o.source;t.bindTexture(e.TEXTURE_CUBE_MAP,m.__webglTexture,e.TEXTURE0+y);const G=i.get(Q);if(Q.version!==G.__version||V===!0){t.activeTexture(e.TEXTURE0+y);const Se=at.getPrimaries(at.workingColorSpace),ne=o.colorSpace===Ht?null:at.getPrimaries(o.colorSpace),Ee=o.colorSpace===Ht||Se===ne?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);const W=o.isCompressedTexture||o.image[0].isCompressedTexture,z=o.image[0]&&o.image[0].isDataTexture,J=[];for(let B=0;B<6;B++)!W&&!z?J[B]=T(o.image[B],!0,s.maxCubemapSize):J[B]=z?o.image[B].image:o.image[B],J[B]=$e(o,J[B]);const ae=J[0],se=a.convert(o.format,o.colorSpace),ie=a.convert(o.type),Ce=P(o.internalFormat,se,ie,o.colorSpace),b=o.isVideoTexture!==!0,ee=G.__version===void 0||V===!0,re=Q.dataReady;let he=C(o,ae);Pe(e.TEXTURE_CUBE_MAP,o);let K;if(W){b&&ee&&t.texStorage2D(e.TEXTURE_CUBE_MAP,he,Ce,ae.width,ae.height);for(let B=0;B<6;B++){K=J[B].mipmaps;for(let de=0;de<K.length;de++){const ye=K[de];o.format!==Rt?se!==null?b?re&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+B,de,0,0,ye.width,ye.height,se,ye.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+B,de,Ce,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):b?re&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+B,de,0,0,ye.width,ye.height,se,ie,ye.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+B,de,Ce,ye.width,ye.height,0,se,ie,ye.data)}}}else{if(K=o.mipmaps,b&&ee){K.length>0&&he++;const B=je(J[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,he,Ce,B.width,B.height)}for(let B=0;B<6;B++)if(z){b?re&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+B,0,0,0,J[B].width,J[B].height,se,ie,J[B].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+B,0,Ce,J[B].width,J[B].height,0,se,ie,J[B].data);for(let de=0;de<K.length;de++){const Xe=K[de].image[B].image;b?re&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+B,de+1,0,0,Xe.width,Xe.height,se,ie,Xe.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+B,de+1,Ce,Xe.width,Xe.height,0,se,ie,Xe.data)}}else{b?re&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+B,0,0,0,se,ie,J[B]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+B,0,Ce,se,ie,J[B]);for(let de=0;de<K.length;de++){const ye=K[de];b?re&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+B,de+1,0,0,se,ie,ye.image[B]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+B,de+1,Ce,se,ie,ye.image[B])}}}l(o)&&r(e.TEXTURE_CUBE_MAP),G.__version=Q.version,o.onUpdate&&o.onUpdate(o)}m.__version=o.version}function _e(m,o,y,V,Q,G){const Se=a.convert(y.format,y.colorSpace),ne=a.convert(y.type),Ee=P(y.internalFormat,Se,ne,y.colorSpace),W=i.get(o),z=i.get(y);if(z.__renderTarget=o,!W.__hasExternalTextures){const J=Math.max(1,o.width>>G),ae=Math.max(1,o.height>>G);Q===e.TEXTURE_3D||Q===e.TEXTURE_2D_ARRAY?t.texImage3D(Q,G,Ee,J,ae,o.depth,0,Se,ne,null):t.texImage2D(Q,G,Ee,J,ae,0,Se,ne,null)}t.bindFramebuffer(e.FRAMEBUFFER,m),ce(o)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,V,Q,z.__webglTexture,0,We(o)):(Q===e.TEXTURE_2D||Q>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,V,Q,z.__webglTexture,G),t.bindFramebuffer(e.FRAMEBUFFER,null)}function Le(m,o,y){if(e.bindRenderbuffer(e.RENDERBUFFER,m),o.depthBuffer){const V=o.depthTexture,Q=V&&V.isDepthTexture?V.type:null,G=_(o.stencilBuffer,Q),Se=o.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ne=We(o);ce(o)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ne,G,o.width,o.height):y?e.renderbufferStorageMultisample(e.RENDERBUFFER,ne,G,o.width,o.height):e.renderbufferStorage(e.RENDERBUFFER,G,o.width,o.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Se,e.RENDERBUFFER,m)}else{const V=o.textures;for(let Q=0;Q<V.length;Q++){const G=V[Q],Se=a.convert(G.format,G.colorSpace),ne=a.convert(G.type),Ee=P(G.internalFormat,Se,ne,G.colorSpace),W=We(o);y&&ce(o)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,W,Ee,o.width,o.height):ce(o)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,W,Ee,o.width,o.height):e.renderbufferStorage(e.RENDERBUFFER,Ee,o.width,o.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ue(m,o){if(o&&o.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(e.FRAMEBUFFER,m),!(o.depthTexture&&o.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const V=i.get(o.depthTexture);V.__renderTarget=o,(!V.__webglTexture||o.depthTexture.image.width!==o.width||o.depthTexture.image.height!==o.height)&&(o.depthTexture.image.width=o.width,o.depthTexture.image.height=o.height,o.depthTexture.needsUpdate=!0),j(o.depthTexture,0);const Q=V.__webglTexture,G=We(o);if(o.depthTexture.format===Qn)ce(o)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,Q,0,G):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,Q,0);else if(o.depthTexture.format===mn)ce(o)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,Q,0,G):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Ie(m){const o=i.get(m),y=m.isWebGLCubeRenderTarget===!0;if(o.__boundDepthTexture!==m.depthTexture){const V=m.depthTexture;if(o.__depthDisposeCallback&&o.__depthDisposeCallback(),V){const Q=()=>{delete o.__boundDepthTexture,delete o.__depthDisposeCallback,V.removeEventListener("dispose",Q)};V.addEventListener("dispose",Q),o.__depthDisposeCallback=Q}o.__boundDepthTexture=V}if(m.depthTexture&&!o.__autoAllocateDepthBuffer){if(y)throw new Error("target.depthTexture not supported in Cube render targets");const V=m.texture.mipmaps;V&&V.length>0?ue(o.__webglFramebuffer[0],m):ue(o.__webglFramebuffer,m)}else if(y){o.__webglDepthbuffer=[];for(let V=0;V<6;V++)if(t.bindFramebuffer(e.FRAMEBUFFER,o.__webglFramebuffer[V]),o.__webglDepthbuffer[V]===void 0)o.__webglDepthbuffer[V]=e.createRenderbuffer(),Le(o.__webglDepthbuffer[V],m,!1);else{const Q=m.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,G=o.__webglDepthbuffer[V];e.bindRenderbuffer(e.RENDERBUFFER,G),e.framebufferRenderbuffer(e.FRAMEBUFFER,Q,e.RENDERBUFFER,G)}}else{const V=m.texture.mipmaps;if(V&&V.length>0?t.bindFramebuffer(e.FRAMEBUFFER,o.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,o.__webglFramebuffer),o.__webglDepthbuffer===void 0)o.__webglDepthbuffer=e.createRenderbuffer(),Le(o.__webglDepthbuffer,m,!1);else{const Q=m.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,G=o.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,G),e.framebufferRenderbuffer(e.FRAMEBUFFER,Q,e.RENDERBUFFER,G)}}t.bindFramebuffer(e.FRAMEBUFFER,null)}function Fe(m,o,y){const V=i.get(m);o!==void 0&&_e(V.__webglFramebuffer,m,m.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),y!==void 0&&Ie(m)}function v(m){const o=m.texture,y=i.get(m),V=i.get(o);m.addEventListener("dispose",L);const Q=m.textures,G=m.isWebGLCubeRenderTarget===!0,Se=Q.length>1;if(Se||(V.__webglTexture===void 0&&(V.__webglTexture=e.createTexture()),V.__version=o.version,d.memory.textures++),G){y.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(o.mipmaps&&o.mipmaps.length>0){y.__webglFramebuffer[ne]=[];for(let Ee=0;Ee<o.mipmaps.length;Ee++)y.__webglFramebuffer[ne][Ee]=e.createFramebuffer()}else y.__webglFramebuffer[ne]=e.createFramebuffer()}else{if(o.mipmaps&&o.mipmaps.length>0){y.__webglFramebuffer=[];for(let ne=0;ne<o.mipmaps.length;ne++)y.__webglFramebuffer[ne]=e.createFramebuffer()}else y.__webglFramebuffer=e.createFramebuffer();if(Se)for(let ne=0,Ee=Q.length;ne<Ee;ne++){const W=i.get(Q[ne]);W.__webglTexture===void 0&&(W.__webglTexture=e.createTexture(),d.memory.textures++)}if(m.samples>0&&ce(m)===!1){y.__webglMultisampledFramebuffer=e.createFramebuffer(),y.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,y.__webglMultisampledFramebuffer);for(let ne=0;ne<Q.length;ne++){const Ee=Q[ne];y.__webglColorRenderbuffer[ne]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,y.__webglColorRenderbuffer[ne]);const W=a.convert(Ee.format,Ee.colorSpace),z=a.convert(Ee.type),J=P(Ee.internalFormat,W,z,Ee.colorSpace,m.isXRRenderTarget===!0),ae=We(m);e.renderbufferStorageMultisample(e.RENDERBUFFER,ae,J,m.width,m.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ne,e.RENDERBUFFER,y.__webglColorRenderbuffer[ne])}e.bindRenderbuffer(e.RENDERBUFFER,null),m.depthBuffer&&(y.__webglDepthRenderbuffer=e.createRenderbuffer(),Le(y.__webglDepthRenderbuffer,m,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(G){t.bindTexture(e.TEXTURE_CUBE_MAP,V.__webglTexture),Pe(e.TEXTURE_CUBE_MAP,o);for(let ne=0;ne<6;ne++)if(o.mipmaps&&o.mipmaps.length>0)for(let Ee=0;Ee<o.mipmaps.length;Ee++)_e(y.__webglFramebuffer[ne][Ee],m,o,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ee);else _e(y.__webglFramebuffer[ne],m,o,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);l(o)&&r(e.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Se){for(let ne=0,Ee=Q.length;ne<Ee;ne++){const W=Q[ne],z=i.get(W);let J=e.TEXTURE_2D;(m.isWebGL3DRenderTarget||m.isWebGLArrayRenderTarget)&&(J=m.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(J,z.__webglTexture),Pe(J,W),_e(y.__webglFramebuffer,m,W,e.COLOR_ATTACHMENT0+ne,J,0),l(W)&&r(J)}t.unbindTexture()}else{let ne=e.TEXTURE_2D;if((m.isWebGL3DRenderTarget||m.isWebGLArrayRenderTarget)&&(ne=m.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(ne,V.__webglTexture),Pe(ne,o),o.mipmaps&&o.mipmaps.length>0)for(let Ee=0;Ee<o.mipmaps.length;Ee++)_e(y.__webglFramebuffer[Ee],m,o,e.COLOR_ATTACHMENT0,ne,Ee);else _e(y.__webglFramebuffer,m,o,e.COLOR_ATTACHMENT0,ne,0);l(o)&&r(ne),t.unbindTexture()}m.depthBuffer&&Ie(m)}function qe(m){const o=m.textures;for(let y=0,V=o.length;y<V;y++){const Q=o[y];if(l(Q)){const G=R(m),Se=i.get(Q).__webglTexture;t.bindTexture(G,Se),r(G),t.unbindTexture()}}}const De=[],xe=[];function ge(m){if(m.samples>0){if(ce(m)===!1){const o=m.textures,y=m.width,V=m.height;let Q=e.COLOR_BUFFER_BIT;const G=m.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Se=i.get(m),ne=o.length>1;if(ne)for(let W=0;W<o.length;W++)t.bindFramebuffer(e.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+W,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,Se.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+W,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer);const Ee=m.texture.mipmaps;Ee&&Ee.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,Se.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let W=0;W<o.length;W++){if(m.resolveDepthBuffer&&(m.depthBuffer&&(Q|=e.DEPTH_BUFFER_BIT),m.stencilBuffer&&m.resolveStencilBuffer&&(Q|=e.STENCIL_BUFFER_BIT)),ne){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Se.__webglColorRenderbuffer[W]);const z=i.get(o[W]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,z,0)}e.blitFramebuffer(0,0,y,V,0,0,y,V,Q,e.NEAREST),g===!0&&(De.length=0,xe.length=0,De.push(e.COLOR_ATTACHMENT0+W),m.depthBuffer&&m.resolveDepthBuffer===!1&&(De.push(G),xe.push(G),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,xe)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,De))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),ne)for(let W=0;W<o.length;W++){t.bindFramebuffer(e.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+W,e.RENDERBUFFER,Se.__webglColorRenderbuffer[W]);const z=i.get(o[W]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,Se.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+W,e.TEXTURE_2D,z,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(m.depthBuffer&&m.resolveDepthBuffer===!1&&g){const o=m.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[o])}}}function We(m){return Math.min(s.maxSamples,m.samples)}function ce(m){const o=i.get(m);return m.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&o.__useRenderToTexture!==!1}function Te(m){const o=d.render.frame;A.get(m)!==o&&(A.set(m,o),m.update())}function $e(m,o){const y=m.colorSpace,V=m.format,Q=m.type;return m.isCompressedTexture===!0||m.isVideoTexture===!0||y!==Sn&&y!==Ht&&(at.getTransfer(y)===Je?(V!==Rt||Q!==Ft)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",y)),o}function je(m){return typeof HTMLImageElement<"u"&&m instanceof HTMLImageElement?(u.width=m.naturalWidth||m.width,u.height=m.naturalHeight||m.height):typeof VideoFrame<"u"&&m instanceof VideoFrame?(u.width=m.displayWidth,u.height=m.displayHeight):(u.width=m.width,u.height=m.height),u}this.allocateTextureUnit=$,this.resetTextureUnits=k,this.setTexture2D=j,this.setTexture2DArray=Y,this.setTexture3D=oe,this.setTextureCube=H,this.rebindTextures=Fe,this.setupRenderTarget=v,this.updateRenderTargetMipmap=qe,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=ce}function nd(e,n){function t(i,s=Ht){let a;const d=at.getTransfer(s);if(i===Ft)return e.UNSIGNED_BYTE;if(i===Sr)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Mr)return e.UNSIGNED_SHORT_5_5_5_1;if(i===La)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Ua)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===Da)return e.BYTE;if(i===ya)return e.SHORT;if(i===gn)return e.UNSIGNED_SHORT;if(i===xr)return e.INT;if(i===nn)return e.UNSIGNED_INT;if(i===It)return e.FLOAT;if(i===En)return e.HALF_FLOAT;if(i===Ia)return e.ALPHA;if(i===Na)return e.RGB;if(i===Rt)return e.RGBA;if(i===Qn)return e.DEPTH_COMPONENT;if(i===mn)return e.DEPTH_STENCIL;if(i===Oa)return e.RED;if(i===Ar)return e.RED_INTEGER;if(i===Fa)return e.RG;if(i===Rr)return e.RG_INTEGER;if(i===br)return e.RGBA_INTEGER;if(i===Cn||i===Pn||i===wn||i===Ln)if(d===Je)if(a=n.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===Cn)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Pn)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===wn)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ln)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=n.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===Cn)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Pn)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===wn)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ln)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ci||i===li||i===fi||i===di)if(a=n.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===ci)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===li)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===fi)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===di)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ui||i===pi||i===hi)if(a=n.get("WEBGL_compressed_texture_etc"),a!==null){if(i===ui||i===pi)return d===Je?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===hi)return d===Je?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===mi||i===_i||i===gi||i===vi||i===Ei||i===Si||i===Mi||i===Ti||i===xi||i===Ai||i===Ri||i===bi||i===Ci||i===Pi)if(a=n.get("WEBGL_compressed_texture_astc"),a!==null){if(i===mi)return d===Je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===_i)return d===Je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===gi)return d===Je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===vi)return d===Je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ei)return d===Je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Si)return d===Je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Mi)return d===Je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ti)return d===Je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===xi)return d===Je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ai)return d===Je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ri)return d===Je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===bi)return d===Je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ci)return d===Je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Pi)return d===Je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===wi||i===Li||i===Ui)if(a=n.get("EXT_texture_compression_bptc"),a!==null){if(i===wi)return d===Je?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Li)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ui)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Di||i===yi||i===Ii||i===Ni)if(a=n.get("EXT_texture_compression_rgtc"),a!==null){if(i===Di)return a.COMPRESSED_RED_RGTC1_EXT;if(i===yi)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ii)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ni)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===tn?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:t}}const id=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,rd=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class ad{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t){if(this.texture===null){const i=new Tr(n.texture);(n.depthNear!==t.depthNear||n.depthFar!==t.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=i}}getMesh(n){if(this.texture!==null&&this.mesh===null){const t=n.cameras[0].viewport,i=new Ct({vertexShader:id,fragmentShader:rd,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ct(new rn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class od extends Zr{constructor(n,t){super();const i=this;let s=null,a=1,d=null,f="local-floor",g=1,u=null,A=null,S=null,M=null,E=null,I=null;const T=typeof XRWebGLBinding<"u",l=new ad,r={},R=t.getContextAttributes();let P=null,_=null;const C=[],x=[],L=new ft;let F=null;const h=new Jt;h.viewport=new pt;const p=new Jt;p.viewport=new pt;const D=[h,p],k=new Qr;let $=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let Z=C[X];return Z===void 0&&(Z=new Rn,C[X]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(X){let Z=C[X];return Z===void 0&&(Z=new Rn,C[X]=Z),Z.getGripSpace()},this.getHand=function(X){let Z=C[X];return Z===void 0&&(Z=new Rn,C[X]=Z),Z.getHandSpace()};function j(X){const Z=x.indexOf(X.inputSource);if(Z===-1)return;const _e=C[Z];_e!==void 0&&(_e.update(X.inputSource,X.frame,u||d),_e.dispatchEvent({type:X.type,data:X.inputSource}))}function Y(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",oe);for(let X=0;X<C.length;X++){const Z=x[X];Z!==null&&(x[X]=null,C[X].disconnect(Z))}$=null,q=null,l.reset();for(const X in r)delete r[X];n.setRenderTarget(P),E=null,M=null,S=null,s=null,_=null,He.stop(),i.isPresenting=!1,n.setPixelRatio(F),n.setSize(L.width,L.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){a=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){f=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||d},this.setReferenceSpace=function(X){u=X},this.getBaseLayer=function(){return M!==null?M:E},this.getBinding=function(){return S===null&&T&&(S=new XRWebGLBinding(s,t)),S},this.getFrame=function(){return I},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(P=n.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",oe),R.xrCompatible!==!0&&await t.makeXRCompatible(),F=n.getPixelRatio(),n.getSize(L),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let _e=null,Le=null,ue=null;R.depth&&(ue=R.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,_e=R.stencil?mn:Qn,Le=R.stencil?tn:nn);const Ie={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:a};S=this.getBinding(),M=S.createProjectionLayer(Ie),s.updateRenderState({layers:[M]}),n.setPixelRatio(1),n.setSize(M.textureWidth,M.textureHeight,!1),_=new Ot(M.textureWidth,M.textureHeight,{format:Rt,type:Ft,depthTexture:new mr(M.textureWidth,M.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,_e),stencilBuffer:R.stencil,colorSpace:n.outputColorSpace,samples:R.antialias?4:0,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1})}else{const _e={antialias:R.antialias,alpha:!0,depth:R.depth,stencil:R.stencil,framebufferScaleFactor:a};E=new XRWebGLLayer(s,t,_e),s.updateRenderState({baseLayer:E}),n.setPixelRatio(1),n.setSize(E.framebufferWidth,E.framebufferHeight,!1),_=new Ot(E.framebufferWidth,E.framebufferHeight,{format:Rt,type:Ft,colorSpace:n.outputColorSpace,stencilBuffer:R.stencil,resolveDepthBuffer:E.ignoreDepthValues===!1,resolveStencilBuffer:E.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(g),u=null,d=await s.requestReferenceSpace(f),He.setContext(s),He.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return l.getDepthTexture()};function oe(X){for(let Z=0;Z<X.removed.length;Z++){const _e=X.removed[Z],Le=x.indexOf(_e);Le>=0&&(x[Le]=null,C[Le].disconnect(_e))}for(let Z=0;Z<X.added.length;Z++){const _e=X.added[Z];let Le=x.indexOf(_e);if(Le===-1){for(let Ie=0;Ie<C.length;Ie++)if(Ie>=x.length){x.push(_e),Le=Ie;break}else if(x[Ie]===null){x[Ie]=_e,Le=Ie;break}if(Le===-1)break}const ue=C[Le];ue&&ue.connect(_e)}}const H=new Be,Me=new Be;function Re(X,Z,_e){H.setFromMatrixPosition(Z.matrixWorld),Me.setFromMatrixPosition(_e.matrixWorld);const Le=H.distanceTo(Me),ue=Z.projectionMatrix.elements,Ie=_e.projectionMatrix.elements,Fe=ue[14]/(ue[10]-1),v=ue[14]/(ue[10]+1),qe=(ue[9]+1)/ue[5],De=(ue[9]-1)/ue[5],xe=(ue[8]-1)/ue[0],ge=(Ie[8]+1)/Ie[0],We=Fe*xe,ce=Fe*ge,Te=Le/(-xe+ge),$e=Te*-xe;if(Z.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX($e),X.translateZ(Te),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),ue[10]===-1)X.projectionMatrix.copy(Z.projectionMatrix),X.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{const je=Fe+Te,m=v+Te,o=We-$e,y=ce+(Le-$e),V=qe*v/m*je,Q=De*v/m*je;X.projectionMatrix.makePerspective(o,y,V,Q,je,m),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function pe(X,Z){Z===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(Z.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let Z=X.near,_e=X.far;l.texture!==null&&(l.depthNear>0&&(Z=l.depthNear),l.depthFar>0&&(_e=l.depthFar)),k.near=p.near=h.near=Z,k.far=p.far=h.far=_e,($!==k.near||q!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),$=k.near,q=k.far),k.layers.mask=X.layers.mask|6,h.layers.mask=k.layers.mask&3,p.layers.mask=k.layers.mask&5;const Le=X.parent,ue=k.cameras;pe(k,Le);for(let Ie=0;Ie<ue.length;Ie++)pe(ue[Ie],Le);ue.length===2?Re(k,h,p):k.projectionMatrix.copy(h.projectionMatrix),Pe(X,k,Le)};function Pe(X,Z,_e){_e===null?X.matrix.copy(Z.matrixWorld):(X.matrix.copy(_e.matrixWorld),X.matrix.invert(),X.matrix.multiply(Z.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(Z.projectionMatrix),X.projectionMatrixInverse.copy(Z.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Jr*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(M===null&&E===null))return g},this.setFoveation=function(X){g=X,M!==null&&(M.fixedFoveation=X),E!==null&&E.fixedFoveation!==void 0&&(E.fixedFoveation=X)},this.hasDepthSensing=function(){return l.texture!==null},this.getDepthSensingMesh=function(){return l.getMesh(k)},this.getCameraTexture=function(X){return r[X]};let Oe=null;function Ye(X,Z){if(A=Z.getViewerPose(u||d),I=Z,A!==null){const _e=A.views;E!==null&&(n.setRenderTargetFramebuffer(_,E.framebuffer),n.setRenderTarget(_));let Le=!1;_e.length!==k.cameras.length&&(k.cameras.length=0,Le=!0);for(let v=0;v<_e.length;v++){const qe=_e[v];let De=null;if(E!==null)De=E.getViewport(qe);else{const ge=S.getViewSubImage(M,qe);De=ge.viewport,v===0&&(n.setRenderTargetTextures(_,ge.colorTexture,ge.depthStencilTexture),n.setRenderTarget(_))}let xe=D[v];xe===void 0&&(xe=new Jt,xe.layers.enable(v),xe.viewport=new pt,D[v]=xe),xe.matrix.fromArray(qe.transform.matrix),xe.matrix.decompose(xe.position,xe.quaternion,xe.scale),xe.projectionMatrix.fromArray(qe.projectionMatrix),xe.projectionMatrixInverse.copy(xe.projectionMatrix).invert(),xe.viewport.set(De.x,De.y,De.width,De.height),v===0&&(k.matrix.copy(xe.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Le===!0&&k.cameras.push(xe)}const ue=s.enabledFeatures;if(ue&&ue.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&T){S=i.getBinding();const v=S.getDepthInformation(_e[0]);v&&v.isValid&&v.texture&&l.init(v,s.renderState)}if(ue&&ue.includes("camera-access")&&T){n.state.unbindTexture(),S=i.getBinding();for(let v=0;v<_e.length;v++){const qe=_e[v].camera;if(qe){let De=r[qe];De||(De=new Tr,r[qe]=De);const xe=S.getCameraImage(qe);De.sourceTexture=xe}}}}for(let _e=0;_e<C.length;_e++){const Le=x[_e],ue=C[_e];Le!==null&&ue!==void 0&&ue.update(Le,Z,u||d)}Oe&&Oe(X,Z),Z.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Z}),I=null}const He=new Ir;He.setAnimationLoop(Ye),this.setAnimationLoop=function(X){Oe=X},this.dispose=function(){}}}const Ut=new wr,sd=new kt;function cd(e,n){function t(l,r){l.matrixAutoUpdate===!0&&l.updateMatrix(),r.value.copy(l.matrix)}function i(l,r){r.color.getRGB(l.fogColor.value,Pr(e)),r.isFog?(l.fogNear.value=r.near,l.fogFar.value=r.far):r.isFogExp2&&(l.fogDensity.value=r.density)}function s(l,r,R,P,_){r.isMeshBasicMaterial||r.isMeshLambertMaterial?a(l,r):r.isMeshToonMaterial?(a(l,r),S(l,r)):r.isMeshPhongMaterial?(a(l,r),A(l,r)):r.isMeshStandardMaterial?(a(l,r),M(l,r),r.isMeshPhysicalMaterial&&E(l,r,_)):r.isMeshMatcapMaterial?(a(l,r),I(l,r)):r.isMeshDepthMaterial?a(l,r):r.isMeshDistanceMaterial?(a(l,r),T(l,r)):r.isMeshNormalMaterial?a(l,r):r.isLineBasicMaterial?(d(l,r),r.isLineDashedMaterial&&f(l,r)):r.isPointsMaterial?g(l,r,R,P):r.isSpriteMaterial?u(l,r):r.isShadowMaterial?(l.color.value.copy(r.color),l.opacity.value=r.opacity):r.isShaderMaterial&&(r.uniformsNeedUpdate=!1)}function a(l,r){l.opacity.value=r.opacity,r.color&&l.diffuse.value.copy(r.color),r.emissive&&l.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(l.map.value=r.map,t(r.map,l.mapTransform)),r.alphaMap&&(l.alphaMap.value=r.alphaMap,t(r.alphaMap,l.alphaMapTransform)),r.bumpMap&&(l.bumpMap.value=r.bumpMap,t(r.bumpMap,l.bumpMapTransform),l.bumpScale.value=r.bumpScale,r.side===Et&&(l.bumpScale.value*=-1)),r.normalMap&&(l.normalMap.value=r.normalMap,t(r.normalMap,l.normalMapTransform),l.normalScale.value.copy(r.normalScale),r.side===Et&&l.normalScale.value.negate()),r.displacementMap&&(l.displacementMap.value=r.displacementMap,t(r.displacementMap,l.displacementMapTransform),l.displacementScale.value=r.displacementScale,l.displacementBias.value=r.displacementBias),r.emissiveMap&&(l.emissiveMap.value=r.emissiveMap,t(r.emissiveMap,l.emissiveMapTransform)),r.specularMap&&(l.specularMap.value=r.specularMap,t(r.specularMap,l.specularMapTransform)),r.alphaTest>0&&(l.alphaTest.value=r.alphaTest);const R=n.get(r),P=R.envMap,_=R.envMapRotation;P&&(l.envMap.value=P,Ut.copy(_),Ut.x*=-1,Ut.y*=-1,Ut.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(Ut.y*=-1,Ut.z*=-1),l.envMapRotation.value.setFromMatrix4(sd.makeRotationFromEuler(Ut)),l.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,l.reflectivity.value=r.reflectivity,l.ior.value=r.ior,l.refractionRatio.value=r.refractionRatio),r.lightMap&&(l.lightMap.value=r.lightMap,l.lightMapIntensity.value=r.lightMapIntensity,t(r.lightMap,l.lightMapTransform)),r.aoMap&&(l.aoMap.value=r.aoMap,l.aoMapIntensity.value=r.aoMapIntensity,t(r.aoMap,l.aoMapTransform))}function d(l,r){l.diffuse.value.copy(r.color),l.opacity.value=r.opacity,r.map&&(l.map.value=r.map,t(r.map,l.mapTransform))}function f(l,r){l.dashSize.value=r.dashSize,l.totalSize.value=r.dashSize+r.gapSize,l.scale.value=r.scale}function g(l,r,R,P){l.diffuse.value.copy(r.color),l.opacity.value=r.opacity,l.size.value=r.size*R,l.scale.value=P*.5,r.map&&(l.map.value=r.map,t(r.map,l.uvTransform)),r.alphaMap&&(l.alphaMap.value=r.alphaMap,t(r.alphaMap,l.alphaMapTransform)),r.alphaTest>0&&(l.alphaTest.value=r.alphaTest)}function u(l,r){l.diffuse.value.copy(r.color),l.opacity.value=r.opacity,l.rotation.value=r.rotation,r.map&&(l.map.value=r.map,t(r.map,l.mapTransform)),r.alphaMap&&(l.alphaMap.value=r.alphaMap,t(r.alphaMap,l.alphaMapTransform)),r.alphaTest>0&&(l.alphaTest.value=r.alphaTest)}function A(l,r){l.specular.value.copy(r.specular),l.shininess.value=Math.max(r.shininess,1e-4)}function S(l,r){r.gradientMap&&(l.gradientMap.value=r.gradientMap)}function M(l,r){l.metalness.value=r.metalness,r.metalnessMap&&(l.metalnessMap.value=r.metalnessMap,t(r.metalnessMap,l.metalnessMapTransform)),l.roughness.value=r.roughness,r.roughnessMap&&(l.roughnessMap.value=r.roughnessMap,t(r.roughnessMap,l.roughnessMapTransform)),r.envMap&&(l.envMapIntensity.value=r.envMapIntensity)}function E(l,r,R){l.ior.value=r.ior,r.sheen>0&&(l.sheenColor.value.copy(r.sheenColor).multiplyScalar(r.sheen),l.sheenRoughness.value=r.sheenRoughness,r.sheenColorMap&&(l.sheenColorMap.value=r.sheenColorMap,t(r.sheenColorMap,l.sheenColorMapTransform)),r.sheenRoughnessMap&&(l.sheenRoughnessMap.value=r.sheenRoughnessMap,t(r.sheenRoughnessMap,l.sheenRoughnessMapTransform))),r.clearcoat>0&&(l.clearcoat.value=r.clearcoat,l.clearcoatRoughness.value=r.clearcoatRoughness,r.clearcoatMap&&(l.clearcoatMap.value=r.clearcoatMap,t(r.clearcoatMap,l.clearcoatMapTransform)),r.clearcoatRoughnessMap&&(l.clearcoatRoughnessMap.value=r.clearcoatRoughnessMap,t(r.clearcoatRoughnessMap,l.clearcoatRoughnessMapTransform)),r.clearcoatNormalMap&&(l.clearcoatNormalMap.value=r.clearcoatNormalMap,t(r.clearcoatNormalMap,l.clearcoatNormalMapTransform),l.clearcoatNormalScale.value.copy(r.clearcoatNormalScale),r.side===Et&&l.clearcoatNormalScale.value.negate())),r.dispersion>0&&(l.dispersion.value=r.dispersion),r.iridescence>0&&(l.iridescence.value=r.iridescence,l.iridescenceIOR.value=r.iridescenceIOR,l.iridescenceThicknessMinimum.value=r.iridescenceThicknessRange[0],l.iridescenceThicknessMaximum.value=r.iridescenceThicknessRange[1],r.iridescenceMap&&(l.iridescenceMap.value=r.iridescenceMap,t(r.iridescenceMap,l.iridescenceMapTransform)),r.iridescenceThicknessMap&&(l.iridescenceThicknessMap.value=r.iridescenceThicknessMap,t(r.iridescenceThicknessMap,l.iridescenceThicknessMapTransform))),r.transmission>0&&(l.transmission.value=r.transmission,l.transmissionSamplerMap.value=R.texture,l.transmissionSamplerSize.value.set(R.width,R.height),r.transmissionMap&&(l.transmissionMap.value=r.transmissionMap,t(r.transmissionMap,l.transmissionMapTransform)),l.thickness.value=r.thickness,r.thicknessMap&&(l.thicknessMap.value=r.thicknessMap,t(r.thicknessMap,l.thicknessMapTransform)),l.attenuationDistance.value=r.attenuationDistance,l.attenuationColor.value.copy(r.attenuationColor)),r.anisotropy>0&&(l.anisotropyVector.value.set(r.anisotropy*Math.cos(r.anisotropyRotation),r.anisotropy*Math.sin(r.anisotropyRotation)),r.anisotropyMap&&(l.anisotropyMap.value=r.anisotropyMap,t(r.anisotropyMap,l.anisotropyMapTransform))),l.specularIntensity.value=r.specularIntensity,l.specularColor.value.copy(r.specularColor),r.specularColorMap&&(l.specularColorMap.value=r.specularColorMap,t(r.specularColorMap,l.specularColorMapTransform)),r.specularIntensityMap&&(l.specularIntensityMap.value=r.specularIntensityMap,t(r.specularIntensityMap,l.specularIntensityMapTransform))}function I(l,r){r.matcap&&(l.matcap.value=r.matcap)}function T(l,r){const R=n.get(r).light;l.referencePosition.value.setFromMatrixPosition(R.matrixWorld),l.nearDistance.value=R.shadow.camera.near,l.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ld(e,n,t,i){let s={},a={},d=[];const f=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function g(R,P){const _=P.program;i.uniformBlockBinding(R,_)}function u(R,P){let _=s[R.id];_===void 0&&(I(R),_=A(R),s[R.id]=_,R.addEventListener("dispose",l));const C=P.program;i.updateUBOMapping(R,C);const x=n.render.frame;a[R.id]!==x&&(M(R),a[R.id]=x)}function A(R){const P=S();R.__bindingPointIndex=P;const _=e.createBuffer(),C=R.__size,x=R.usage;return e.bindBuffer(e.UNIFORM_BUFFER,_),e.bufferData(e.UNIFORM_BUFFER,C,x),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,P,_),_}function S(){for(let R=0;R<f;R++)if(d.indexOf(R)===-1)return d.push(R),R;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function M(R){const P=s[R.id],_=R.uniforms,C=R.__cache;e.bindBuffer(e.UNIFORM_BUFFER,P);for(let x=0,L=_.length;x<L;x++){const F=Array.isArray(_[x])?_[x]:[_[x]];for(let h=0,p=F.length;h<p;h++){const D=F[h];if(E(D,x,h,C)===!0){const k=D.__offset,$=Array.isArray(D.value)?D.value:[D.value];let q=0;for(let j=0;j<$.length;j++){const Y=$[j],oe=T(Y);typeof Y=="number"||typeof Y=="boolean"?(D.__data[0]=Y,e.bufferSubData(e.UNIFORM_BUFFER,k+q,D.__data)):Y.isMatrix3?(D.__data[0]=Y.elements[0],D.__data[1]=Y.elements[1],D.__data[2]=Y.elements[2],D.__data[3]=0,D.__data[4]=Y.elements[3],D.__data[5]=Y.elements[4],D.__data[6]=Y.elements[5],D.__data[7]=0,D.__data[8]=Y.elements[6],D.__data[9]=Y.elements[7],D.__data[10]=Y.elements[8],D.__data[11]=0):(Y.toArray(D.__data,q),q+=oe.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,k,D.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function E(R,P,_,C){const x=R.value,L=P+"_"+_;if(C[L]===void 0)return typeof x=="number"||typeof x=="boolean"?C[L]=x:C[L]=x.clone(),!0;{const F=C[L];if(typeof x=="number"||typeof x=="boolean"){if(F!==x)return C[L]=x,!0}else if(F.equals(x)===!1)return F.copy(x),!0}return!1}function I(R){const P=R.uniforms;let _=0;const C=16;for(let L=0,F=P.length;L<F;L++){const h=Array.isArray(P[L])?P[L]:[P[L]];for(let p=0,D=h.length;p<D;p++){const k=h[p],$=Array.isArray(k.value)?k.value:[k.value];for(let q=0,j=$.length;q<j;q++){const Y=$[q],oe=T(Y),H=_%C,Me=H%oe.boundary,Re=H+Me;_+=Me,Re!==0&&C-Re<oe.storage&&(_+=C-Re),k.__data=new Float32Array(oe.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=_,_+=oe.storage}}}const x=_%C;return x>0&&(_+=C-x),R.__size=_,R.__cache={},this}function T(R){const P={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(P.boundary=4,P.storage=4):R.isVector2?(P.boundary=8,P.storage=8):R.isVector3||R.isColor?(P.boundary=16,P.storage=12):R.isVector4?(P.boundary=16,P.storage=16):R.isMatrix3?(P.boundary=48,P.storage=48):R.isMatrix4?(P.boundary=64,P.storage=64):R.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",R),P}function l(R){const P=R.target;P.removeEventListener("dispose",l);const _=d.indexOf(P.__bindingPointIndex);d.splice(_,1),e.deleteBuffer(s[P.id]),delete s[P.id],delete a[P.id]}function r(){for(const R in s)e.deleteBuffer(s[R]);d=[],s={},a={}}return{bind:g,update:u,dispose:r}}class fd{constructor(n={}){const{canvas:t=Kr(),context:i=null,depth:s=!0,stencil:a=!1,alpha:d=!1,antialias:f=!1,premultipliedAlpha:g=!0,preserveDrawingBuffer:u=!1,powerPreference:A="default",failIfMajorPerformanceCaveat:S=!1,reversedDepthBuffer:M=!1}=n;this.isWebGLRenderer=!0;let E;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");E=i.getContextAttributes().alpha}else E=d;const I=new Uint32Array(4),T=new Int32Array(4);let l=null,r=null;const R=[],P=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bt,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let C=!1;this._outputColorSpace=Yr;let x=0,L=0,F=null,h=-1,p=null;const D=new pt,k=new pt;let $=null;const q=new et(0);let j=0,Y=t.width,oe=t.height,H=1,Me=null,Re=null;const pe=new pt(0,0,Y,oe),Pe=new pt(0,0,Y,oe);let Oe=!1;const Ye=new hr;let He=!1,X=!1;const Z=new kt,_e=new Be,Le=new pt,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ie=!1;function Fe(){return F===null?H:1}let v=i;function qe(c,w){return t.getContext(c,w)}try{const c={alpha:!0,depth:s,stencil:a,antialias:f,premultipliedAlpha:g,preserveDrawingBuffer:u,powerPreference:A,failIfMajorPerformanceCaveat:S};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${qr}`),t.addEventListener("webglcontextlost",re,!1),t.addEventListener("webglcontextrestored",he,!1),t.addEventListener("webglcontextcreationerror",K,!1),v===null){const w="webgl2";if(v=qe(w,c),v===null)throw qe(w)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(c){throw console.error("THREE.WebGLRenderer: "+c.message),c}let De,xe,ge,We,ce,Te,$e,je,m,o,y,V,Q,G,Se,ne,Ee,W,z,J,ae,se,ie,Ce;function b(){De=new El(v),De.init(),se=new nd(v,De),xe=new ul(v,De,n,se),ge=new ed(v,De),xe.reversedDepthBuffer&&M&&ge.buffers.depth.setReversed(!0),We=new Tl(v),ce=new Vf,Te=new td(v,De,ge,ce,xe,se,We),$e=new hl(_),je=new vl(_),m=new Po(v),ie=new fl(v,m),o=new Sl(v,m,We,ie),y=new Al(v,o,m,We),z=new xl(v,xe,Te),ne=new pl(ce),V=new Hf(_,$e,je,De,xe,ie,ne),Q=new cd(_,ce),G=new kf,Se=new $f(De),W=new ll(_,$e,je,ge,y,E,g),Ee=new Jf(_,y,xe),Ce=new ld(v,We,xe,ge),J=new dl(v,De,We),ae=new Ml(v,De,We),We.programs=V.programs,_.capabilities=xe,_.extensions=De,_.properties=ce,_.renderLists=G,_.shadowMap=Ee,_.state=ge,_.info=We}b();const ee=new od(_,v);this.xr=ee,this.getContext=function(){return v},this.getContextAttributes=function(){return v.getContextAttributes()},this.forceContextLoss=function(){const c=De.get("WEBGL_lose_context");c&&c.loseContext()},this.forceContextRestore=function(){const c=De.get("WEBGL_lose_context");c&&c.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(c){c!==void 0&&(H=c,this.setSize(Y,oe,!1))},this.getSize=function(c){return c.set(Y,oe)},this.setSize=function(c,w,N=!0){if(ee.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=c,oe=w,t.width=Math.floor(c*H),t.height=Math.floor(w*H),N===!0&&(t.style.width=c+"px",t.style.height=w+"px"),this.setViewport(0,0,c,w)},this.getDrawingBufferSize=function(c){return c.set(Y*H,oe*H).floor()},this.setDrawingBufferSize=function(c,w,N){Y=c,oe=w,H=N,t.width=Math.floor(c*N),t.height=Math.floor(w*N),this.setViewport(0,0,c,w)},this.getCurrentViewport=function(c){return c.copy(D)},this.getViewport=function(c){return c.copy(pe)},this.setViewport=function(c,w,N,O){c.isVector4?pe.set(c.x,c.y,c.z,c.w):pe.set(c,w,N,O),ge.viewport(D.copy(pe).multiplyScalar(H).round())},this.getScissor=function(c){return c.copy(Pe)},this.setScissor=function(c,w,N,O){c.isVector4?Pe.set(c.x,c.y,c.z,c.w):Pe.set(c,w,N,O),ge.scissor(k.copy(Pe).multiplyScalar(H).round())},this.getScissorTest=function(){return Oe},this.setScissorTest=function(c){ge.setScissorTest(Oe=c)},this.setOpaqueSort=function(c){Me=c},this.setTransparentSort=function(c){Re=c},this.getClearColor=function(c){return c.copy(W.getClearColor())},this.setClearColor=function(){W.setClearColor(...arguments)},this.getClearAlpha=function(){return W.getClearAlpha()},this.setClearAlpha=function(){W.setClearAlpha(...arguments)},this.clear=function(c=!0,w=!0,N=!0){let O=0;if(c){let U=!1;if(F!==null){const te=F.texture.format;U=te===br||te===Rr||te===Ar}if(U){const te=F.texture.type,fe=te===Ft||te===nn||te===gn||te===tn||te===Sr||te===Mr,ve=W.getClearColor(),me=W.getClearAlpha(),we=ve.r,Ue=ve.g,Ae=ve.b;fe?(I[0]=we,I[1]=Ue,I[2]=Ae,I[3]=me,v.clearBufferuiv(v.COLOR,0,I)):(T[0]=we,T[1]=Ue,T[2]=Ae,T[3]=me,v.clearBufferiv(v.COLOR,0,T))}else O|=v.COLOR_BUFFER_BIT}w&&(O|=v.DEPTH_BUFFER_BIT),N&&(O|=v.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),v.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",re,!1),t.removeEventListener("webglcontextrestored",he,!1),t.removeEventListener("webglcontextcreationerror",K,!1),W.dispose(),G.dispose(),Se.dispose(),ce.dispose(),$e.dispose(),je.dispose(),y.dispose(),ie.dispose(),Ce.dispose(),V.dispose(),ee.dispose(),ee.removeEventListener("sessionstart",St),ee.removeEventListener("sessionend",ti),Pt.stop()};function re(c){c.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function he(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const c=We.autoReset,w=Ee.enabled,N=Ee.autoUpdate,O=Ee.needsUpdate,U=Ee.type;b(),We.autoReset=c,Ee.enabled=w,Ee.autoUpdate=N,Ee.needsUpdate=O,Ee.type=U}function K(c){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",c.statusMessage)}function B(c){const w=c.target;w.removeEventListener("dispose",B),de(w)}function de(c){ye(c),ce.remove(c)}function ye(c){const w=ce.get(c).programs;w!==void 0&&(w.forEach(function(N){V.releaseProgram(N)}),c.isShaderMaterial&&V.releaseShaderCache(c))}this.renderBufferDirect=function(c,w,N,O,U,te){w===null&&(w=ue);const fe=U.isMesh&&U.matrixWorld.determinant()<0,ve=Hr(c,w,N,O,U);ge.setMaterial(O,fe);let me=N.index,we=1;if(O.wireframe===!0){if(me=o.getWireframeAttribute(N),me===void 0)return;we=2}const Ue=N.drawRange,Ae=N.attributes.position;let Ge=Ue.start*we,Ke=(Ue.start+Ue.count)*we;te!==null&&(Ge=Math.max(Ge,te.start*we),Ke=Math.min(Ke,(te.start+te.count)*we)),me!==null?(Ge=Math.max(Ge,0),Ke=Math.min(Ke,me.count)):Ae!=null&&(Ge=Math.max(Ge,0),Ke=Math.min(Ke,Ae.count));const rt=Ke-Ge;if(rt<0||rt===1/0)return;ie.setup(U,O,ve,N,me);let Qe,Ze=J;if(me!==null&&(Qe=m.get(me),Ze=ae,Ze.setIndex(Qe)),U.isMesh)O.wireframe===!0?(ge.setLineWidth(O.wireframeLinewidth*Fe()),Ze.setMode(v.LINES)):Ze.setMode(v.TRIANGLES);else if(U.isLine){let be=O.linewidth;be===void 0&&(be=1),ge.setLineWidth(be*Fe()),U.isLineSegments?Ze.setMode(v.LINES):U.isLineLoop?Ze.setMode(v.LINE_LOOP):Ze.setMode(v.LINE_STRIP)}else U.isPoints?Ze.setMode(v.POINTS):U.isSprite&&Ze.setMode(v.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)Gn("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ze.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(De.get("WEBGL_multi_draw"))Ze.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{const be=U._multiDrawStarts,tt=U._multiDrawCounts,Ve=U._multiDrawCount,ht=me?m.get(me).bytesPerElement:1,Bt=ce.get(O).currentProgram.getUniforms();for(let mt=0;mt<Ve;mt++)Bt.setValue(v,"_gl_DrawID",mt),Ze.render(be[mt]/ht,tt[mt])}else if(U.isInstancedMesh)Ze.renderInstances(Ge,rt,U.count);else if(N.isInstancedBufferGeometry){const be=N._maxInstanceCount!==void 0?N._maxInstanceCount:1/0,tt=Math.min(N.instanceCount,be);Ze.renderInstances(Ge,rt,tt)}else Ze.render(Ge,rt)};function Xe(c,w,N){c.transparent===!0&&c.side===At&&c.forceSinglePass===!1?(c.side=Et,c.needsUpdate=!0,sn(c,w,N),c.side=en,c.needsUpdate=!0,sn(c,w,N),c.side=At):sn(c,w,N)}this.compile=function(c,w,N=null){N===null&&(N=c),r=Se.get(N),r.init(w),P.push(r),N.traverseVisible(function(U){U.isLight&&U.layers.test(w.layers)&&(r.pushLight(U),U.castShadow&&r.pushShadow(U))}),c!==N&&c.traverseVisible(function(U){U.isLight&&U.layers.test(w.layers)&&(r.pushLight(U),U.castShadow&&r.pushShadow(U))}),r.setupLights();const O=new Set;return c.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;const te=U.material;if(te)if(Array.isArray(te))for(let fe=0;fe<te.length;fe++){const ve=te[fe];Xe(ve,N,U),O.add(ve)}else Xe(te,N,U),O.add(te)}),r=P.pop(),O},this.compileAsync=function(c,w,N=null){const O=this.compile(c,w,N);return new Promise(U=>{function te(){if(O.forEach(function(fe){ce.get(fe).currentProgram.isReady()&&O.delete(fe)}),O.size===0){U(c);return}setTimeout(te,10)}De.get("KHR_parallel_shader_compile")!==null?te():setTimeout(te,10)})};let ke=null;function Tt(c){ke&&ke(c)}function St(){Pt.stop()}function ti(){Pt.start()}const Pt=new Ir;Pt.setAnimationLoop(Tt),typeof self<"u"&&Pt.setContext(self),this.setAnimationLoop=function(c){ke=c,ee.setAnimationLoop(c),c===null?Pt.stop():Pt.start()},ee.addEventListener("sessionstart",St),ee.addEventListener("sessionend",ti),this.render=function(c,w){if(w!==void 0&&w.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(c.matrixWorldAutoUpdate===!0&&c.updateMatrixWorld(),w.parent===null&&w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),ee.enabled===!0&&ee.isPresenting===!0&&(ee.cameraAutoUpdate===!0&&ee.updateCamera(w),w=ee.getCamera()),c.isScene===!0&&c.onBeforeRender(_,c,w,F),r=Se.get(c,P.length),r.init(w),P.push(r),Z.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse),Ye.setFromProjectionMatrix(Z,si,w.reversedDepth),X=this.localClippingEnabled,He=ne.init(this.clippingPlanes,X),l=G.get(c,R.length),l.init(),R.push(l),ee.enabled===!0&&ee.isPresenting===!0){const te=_.xr.getDepthSensingMesh();te!==null&&xn(te,w,-1/0,_.sortObjects)}xn(c,w,0,_.sortObjects),l.finish(),_.sortObjects===!0&&l.sort(Me,Re),Ie=ee.enabled===!1||ee.isPresenting===!1||ee.hasDepthSensing()===!1,Ie&&W.addToRenderList(l,c),this.info.render.frame++,He===!0&&ne.beginShadows();const N=r.state.shadowsArray;Ee.render(N,c,w),He===!0&&ne.endShadows(),this.info.autoReset===!0&&this.info.reset();const O=l.opaque,U=l.transmissive;if(r.setupLights(),w.isArrayCamera){const te=w.cameras;if(U.length>0)for(let fe=0,ve=te.length;fe<ve;fe++){const me=te[fe];ii(O,U,c,me)}Ie&&W.render(c);for(let fe=0,ve=te.length;fe<ve;fe++){const me=te[fe];ni(l,c,me,me.viewport)}}else U.length>0&&ii(O,U,c,w),Ie&&W.render(c),ni(l,c,w);F!==null&&L===0&&(Te.updateMultisampleRenderTarget(F),Te.updateRenderTargetMipmap(F)),c.isScene===!0&&c.onAfterRender(_,c,w),ie.resetDefaultState(),h=-1,p=null,P.pop(),P.length>0?(r=P[P.length-1],He===!0&&ne.setGlobalState(_.clippingPlanes,r.state.camera)):r=null,R.pop(),R.length>0?l=R[R.length-1]:l=null};function xn(c,w,N,O){if(c.visible===!1)return;if(c.layers.test(w.layers)){if(c.isGroup)N=c.renderOrder;else if(c.isLOD)c.autoUpdate===!0&&c.update(w);else if(c.isLight)r.pushLight(c),c.castShadow&&r.pushShadow(c);else if(c.isSprite){if(!c.frustumCulled||Ye.intersectsSprite(c)){O&&Le.setFromMatrixPosition(c.matrixWorld).applyMatrix4(Z);const fe=y.update(c),ve=c.material;ve.visible&&l.push(c,fe,ve,N,Le.z,null)}}else if((c.isMesh||c.isLine||c.isPoints)&&(!c.frustumCulled||Ye.intersectsObject(c))){const fe=y.update(c),ve=c.material;if(O&&(c.boundingSphere!==void 0?(c.boundingSphere===null&&c.computeBoundingSphere(),Le.copy(c.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),Le.copy(fe.boundingSphere.center)),Le.applyMatrix4(c.matrixWorld).applyMatrix4(Z)),Array.isArray(ve)){const me=fe.groups;for(let we=0,Ue=me.length;we<Ue;we++){const Ae=me[we],Ge=ve[Ae.materialIndex];Ge&&Ge.visible&&l.push(c,fe,Ge,N,Le.z,Ae)}}else ve.visible&&l.push(c,fe,ve,N,Le.z,null)}}const te=c.children;for(let fe=0,ve=te.length;fe<ve;fe++)xn(te[fe],w,N,O)}function ni(c,w,N,O){const U=c.opaque,te=c.transmissive,fe=c.transparent;r.setupLightsView(N),He===!0&&ne.setGlobalState(_.clippingPlanes,N),O&&ge.viewport(D.copy(O)),U.length>0&&on(U,w,N),te.length>0&&on(te,w,N),fe.length>0&&on(fe,w,N),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function ii(c,w,N,O){if((N.isScene===!0?N.overrideMaterial:null)!==null)return;r.state.transmissionRenderTarget[O.id]===void 0&&(r.state.transmissionRenderTarget[O.id]=new Ot(1,1,{generateMipmaps:!0,type:De.has("EXT_color_buffer_half_float")||De.has("EXT_color_buffer_float")?En:Ft,minFilter:Zt,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:at.workingColorSpace}));const te=r.state.transmissionRenderTarget[O.id],fe=O.viewport||D;te.setSize(fe.z*_.transmissionResolutionScale,fe.w*_.transmissionResolutionScale);const ve=_.getRenderTarget(),me=_.getActiveCubeFace(),we=_.getActiveMipmapLevel();_.setRenderTarget(te),_.getClearColor(q),j=_.getClearAlpha(),j<1&&_.setClearColor(16777215,.5),_.clear(),Ie&&W.render(N);const Ue=_.toneMapping;_.toneMapping=bt;const Ae=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),r.setupLightsView(O),He===!0&&ne.setGlobalState(_.clippingPlanes,O),on(c,N,O),Te.updateMultisampleRenderTarget(te),Te.updateRenderTargetMipmap(te),De.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let Ke=0,rt=w.length;Ke<rt;Ke++){const Qe=w[Ke],Ze=Qe.object,be=Qe.geometry,tt=Qe.material,Ve=Qe.group;if(tt.side===At&&Ze.layers.test(O.layers)){const ht=tt.side;tt.side=Et,tt.needsUpdate=!0,ri(Ze,N,O,be,tt,Ve),tt.side=ht,tt.needsUpdate=!0,Ge=!0}}Ge===!0&&(Te.updateMultisampleRenderTarget(te),Te.updateRenderTargetMipmap(te))}_.setRenderTarget(ve,me,we),_.setClearColor(q,j),Ae!==void 0&&(O.viewport=Ae),_.toneMapping=Ue}function on(c,w,N){const O=w.isScene===!0?w.overrideMaterial:null;for(let U=0,te=c.length;U<te;U++){const fe=c[U],ve=fe.object,me=fe.geometry,we=fe.group;let Ue=fe.material;Ue.allowOverride===!0&&O!==null&&(Ue=O),ve.layers.test(N.layers)&&ri(ve,w,N,me,Ue,we)}}function ri(c,w,N,O,U,te){c.onBeforeRender(_,w,N,O,U,te),c.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,c.matrixWorld),c.normalMatrix.getNormalMatrix(c.modelViewMatrix),U.onBeforeRender(_,w,N,O,c,te),U.transparent===!0&&U.side===At&&U.forceSinglePass===!1?(U.side=Et,U.needsUpdate=!0,_.renderBufferDirect(N,w,O,U,c,te),U.side=en,U.needsUpdate=!0,_.renderBufferDirect(N,w,O,U,c,te),U.side=At):_.renderBufferDirect(N,w,O,U,c,te),c.onAfterRender(_,w,N,O,U,te)}function sn(c,w,N){w.isScene!==!0&&(w=ue);const O=ce.get(c),U=r.state.lights,te=r.state.shadowsArray,fe=U.state.version,ve=V.getParameters(c,U.state,te,w,N),me=V.getProgramCacheKey(ve);let we=O.programs;O.environment=c.isMeshStandardMaterial?w.environment:null,O.fog=w.fog,O.envMap=(c.isMeshStandardMaterial?je:$e).get(c.envMap||O.environment),O.envMapRotation=O.environment!==null&&c.envMap===null?w.environmentRotation:c.envMapRotation,we===void 0&&(c.addEventListener("dispose",B),we=new Map,O.programs=we);let Ue=we.get(me);if(Ue!==void 0){if(O.currentProgram===Ue&&O.lightsStateVersion===fe)return oi(c,ve),Ue}else ve.uniforms=V.getUniforms(c),c.onBeforeCompile(ve,_),Ue=V.acquireProgram(ve,me),we.set(me,Ue),O.uniforms=ve.uniforms;const Ae=O.uniforms;return(!c.isShaderMaterial&&!c.isRawShaderMaterial||c.clipping===!0)&&(Ae.clippingPlanes=ne.uniform),oi(c,ve),O.needsLights=zr(c),O.lightsStateVersion=fe,O.needsLights&&(Ae.ambientLightColor.value=U.state.ambient,Ae.lightProbe.value=U.state.probe,Ae.directionalLights.value=U.state.directional,Ae.directionalLightShadows.value=U.state.directionalShadow,Ae.spotLights.value=U.state.spot,Ae.spotLightShadows.value=U.state.spotShadow,Ae.rectAreaLights.value=U.state.rectArea,Ae.ltc_1.value=U.state.rectAreaLTC1,Ae.ltc_2.value=U.state.rectAreaLTC2,Ae.pointLights.value=U.state.point,Ae.pointLightShadows.value=U.state.pointShadow,Ae.hemisphereLights.value=U.state.hemi,Ae.directionalShadowMap.value=U.state.directionalShadowMap,Ae.directionalShadowMatrix.value=U.state.directionalShadowMatrix,Ae.spotShadowMap.value=U.state.spotShadowMap,Ae.spotLightMatrix.value=U.state.spotLightMatrix,Ae.spotLightMap.value=U.state.spotLightMap,Ae.pointShadowMap.value=U.state.pointShadowMap,Ae.pointShadowMatrix.value=U.state.pointShadowMatrix),O.currentProgram=Ue,O.uniformsList=null,Ue}function ai(c){if(c.uniformsList===null){const w=c.currentProgram.getUniforms();c.uniformsList=hn.seqWithValue(w.seq,c.uniforms)}return c.uniformsList}function oi(c,w){const N=ce.get(c);N.outputColorSpace=w.outputColorSpace,N.batching=w.batching,N.batchingColor=w.batchingColor,N.instancing=w.instancing,N.instancingColor=w.instancingColor,N.instancingMorph=w.instancingMorph,N.skinning=w.skinning,N.morphTargets=w.morphTargets,N.morphNormals=w.morphNormals,N.morphColors=w.morphColors,N.morphTargetsCount=w.morphTargetsCount,N.numClippingPlanes=w.numClippingPlanes,N.numIntersection=w.numClipIntersection,N.vertexAlphas=w.vertexAlphas,N.vertexTangents=w.vertexTangents,N.toneMapping=w.toneMapping}function Hr(c,w,N,O,U){w.isScene!==!0&&(w=ue),Te.resetTextureUnits();const te=w.fog,fe=O.isMeshStandardMaterial?w.environment:null,ve=F===null?_.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Sn,me=(O.isMeshStandardMaterial?je:$e).get(O.envMap||fe),we=O.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,Ue=!!N.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),Ae=!!N.morphAttributes.position,Ge=!!N.morphAttributes.normal,Ke=!!N.morphAttributes.color;let rt=bt;O.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(rt=_.toneMapping);const Qe=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,Ze=Qe!==void 0?Qe.length:0,be=ce.get(O),tt=r.state.lights;if(He===!0&&(X===!0||c!==p)){const lt=c===p&&O.id===h;ne.setState(O,c,lt)}let Ve=!1;O.version===be.__version?(be.needsLights&&be.lightsStateVersion!==tt.state.version||be.outputColorSpace!==ve||U.isBatchedMesh&&be.batching===!1||!U.isBatchedMesh&&be.batching===!0||U.isBatchedMesh&&be.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&be.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&be.instancing===!1||!U.isInstancedMesh&&be.instancing===!0||U.isSkinnedMesh&&be.skinning===!1||!U.isSkinnedMesh&&be.skinning===!0||U.isInstancedMesh&&be.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&be.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&be.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&be.instancingMorph===!1&&U.morphTexture!==null||be.envMap!==me||O.fog===!0&&be.fog!==te||be.numClippingPlanes!==void 0&&(be.numClippingPlanes!==ne.numPlanes||be.numIntersection!==ne.numIntersection)||be.vertexAlphas!==we||be.vertexTangents!==Ue||be.morphTargets!==Ae||be.morphNormals!==Ge||be.morphColors!==Ke||be.toneMapping!==rt||be.morphTargetsCount!==Ze)&&(Ve=!0):(Ve=!0,be.__version=O.version);let ht=be.currentProgram;Ve===!0&&(ht=sn(O,w,U));let Bt=!1,mt=!1,Kt=!1;const nt=ht.getUniforms(),_t=be.uniforms;if(ge.useProgram(ht.program)&&(Bt=!0,mt=!0,Kt=!0),O.id!==h&&(h=O.id,mt=!0),Bt||p!==c){ge.buffers.depth.getReversed()&&c.reversedDepth!==!0&&(c._reversedDepth=!0,c.updateProjectionMatrix()),nt.setValue(v,"projectionMatrix",c.projectionMatrix),nt.setValue(v,"viewMatrix",c.matrixWorldInverse);const dt=nt.map.cameraPosition;dt!==void 0&&dt.setValue(v,_e.setFromMatrixPosition(c.matrixWorld)),xe.logarithmicDepthBuffer&&nt.setValue(v,"logDepthBufFC",2/(Math.log(c.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&nt.setValue(v,"isOrthographic",c.isOrthographicCamera===!0),p!==c&&(p=c,mt=!0,Kt=!0)}if(U.isSkinnedMesh){nt.setOptional(v,U,"bindMatrix"),nt.setOptional(v,U,"bindMatrixInverse");const lt=U.skeleton;lt&&(lt.boneTexture===null&&lt.computeBoneTexture(),nt.setValue(v,"boneTexture",lt.boneTexture,Te))}U.isBatchedMesh&&(nt.setOptional(v,U,"batchingTexture"),nt.setValue(v,"batchingTexture",U._matricesTexture,Te),nt.setOptional(v,U,"batchingIdTexture"),nt.setValue(v,"batchingIdTexture",U._indirectTexture,Te),nt.setOptional(v,U,"batchingColorTexture"),U._colorsTexture!==null&&nt.setValue(v,"batchingColorTexture",U._colorsTexture,Te));const gt=N.morphAttributes;if((gt.position!==void 0||gt.normal!==void 0||gt.color!==void 0)&&z.update(U,N,ht),(mt||be.receiveShadow!==U.receiveShadow)&&(be.receiveShadow=U.receiveShadow,nt.setValue(v,"receiveShadow",U.receiveShadow)),O.isMeshGouraudMaterial&&O.envMap!==null&&(_t.envMap.value=me,_t.flipEnvMap.value=me.isCubeTexture&&me.isRenderTargetTexture===!1?-1:1),O.isMeshStandardMaterial&&O.envMap===null&&w.environment!==null&&(_t.envMapIntensity.value=w.environmentIntensity),mt&&(nt.setValue(v,"toneMappingExposure",_.toneMappingExposure),be.needsLights&&Vr(_t,Kt),te&&O.fog===!0&&Q.refreshFogUniforms(_t,te),Q.refreshMaterialUniforms(_t,O,H,oe,r.state.transmissionRenderTarget[c.id]),hn.upload(v,ai(be),_t,Te)),O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(hn.upload(v,ai(be),_t,Te),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&nt.setValue(v,"center",U.center),nt.setValue(v,"modelViewMatrix",U.modelViewMatrix),nt.setValue(v,"normalMatrix",U.normalMatrix),nt.setValue(v,"modelMatrix",U.matrixWorld),O.isShaderMaterial||O.isRawShaderMaterial){const lt=O.uniformsGroups;for(let dt=0,An=lt.length;dt<An;dt++){const wt=lt[dt];Ce.update(wt,ht),Ce.bind(wt,ht)}}return ht}function Vr(c,w){c.ambientLightColor.needsUpdate=w,c.lightProbe.needsUpdate=w,c.directionalLights.needsUpdate=w,c.directionalLightShadows.needsUpdate=w,c.pointLights.needsUpdate=w,c.pointLightShadows.needsUpdate=w,c.spotLights.needsUpdate=w,c.spotLightShadows.needsUpdate=w,c.rectAreaLights.needsUpdate=w,c.hemisphereLights.needsUpdate=w}function zr(c){return c.isMeshLambertMaterial||c.isMeshToonMaterial||c.isMeshPhongMaterial||c.isMeshStandardMaterial||c.isShadowMaterial||c.isShaderMaterial&&c.lights===!0}this.getActiveCubeFace=function(){return x},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(c,w,N){const O=ce.get(c);O.__autoAllocateDepthBuffer=c.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),ce.get(c.texture).__webglTexture=w,ce.get(c.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:N,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(c,w){const N=ce.get(c);N.__webglFramebuffer=w,N.__useDefaultFramebuffer=w===void 0};const kr=v.createFramebuffer();this.setRenderTarget=function(c,w=0,N=0){F=c,x=w,L=N;let O=!0,U=null,te=!1,fe=!1;if(c){const me=ce.get(c);if(me.__useDefaultFramebuffer!==void 0)ge.bindFramebuffer(v.FRAMEBUFFER,null),O=!1;else if(me.__webglFramebuffer===void 0)Te.setupRenderTarget(c);else if(me.__hasExternalTextures)Te.rebindTextures(c,ce.get(c.texture).__webglTexture,ce.get(c.depthTexture).__webglTexture);else if(c.depthBuffer){const Ae=c.depthTexture;if(me.__boundDepthTexture!==Ae){if(Ae!==null&&ce.has(Ae)&&(c.width!==Ae.image.width||c.height!==Ae.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Te.setupDepthRenderbuffer(c)}}const we=c.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(fe=!0);const Ue=ce.get(c).__webglFramebuffer;c.isWebGLCubeRenderTarget?(Array.isArray(Ue[w])?U=Ue[w][N]:U=Ue[w],te=!0):c.samples>0&&Te.useMultisampledRTT(c)===!1?U=ce.get(c).__webglMultisampledFramebuffer:Array.isArray(Ue)?U=Ue[N]:U=Ue,D.copy(c.viewport),k.copy(c.scissor),$=c.scissorTest}else D.copy(pe).multiplyScalar(H).floor(),k.copy(Pe).multiplyScalar(H).floor(),$=Oe;if(N!==0&&(U=kr),ge.bindFramebuffer(v.FRAMEBUFFER,U)&&O&&ge.drawBuffers(c,U),ge.viewport(D),ge.scissor(k),ge.setScissorTest($),te){const me=ce.get(c.texture);v.framebufferTexture2D(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_CUBE_MAP_POSITIVE_X+w,me.__webglTexture,N)}else if(fe){const me=w;for(let we=0;we<c.textures.length;we++){const Ue=ce.get(c.textures[we]);v.framebufferTextureLayer(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0+we,Ue.__webglTexture,N,me)}}else if(c!==null&&N!==0){const me=ce.get(c.texture);v.framebufferTexture2D(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_2D,me.__webglTexture,N)}h=-1},this.readRenderTargetPixels=function(c,w,N,O,U,te,fe,ve=0){if(!(c&&c.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let me=ce.get(c).__webglFramebuffer;if(c.isWebGLCubeRenderTarget&&fe!==void 0&&(me=me[fe]),me){ge.bindFramebuffer(v.FRAMEBUFFER,me);try{const we=c.textures[ve],Ue=we.format,Ae=we.type;if(!xe.textureFormatReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!xe.textureTypeReadable(Ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}w>=0&&w<=c.width-O&&N>=0&&N<=c.height-U&&(c.textures.length>1&&v.readBuffer(v.COLOR_ATTACHMENT0+ve),v.readPixels(w,N,O,U,se.convert(Ue),se.convert(Ae),te))}finally{const we=F!==null?ce.get(F).__webglFramebuffer:null;ge.bindFramebuffer(v.FRAMEBUFFER,we)}}},this.readRenderTargetPixelsAsync=async function(c,w,N,O,U,te,fe,ve=0){if(!(c&&c.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let me=ce.get(c).__webglFramebuffer;if(c.isWebGLCubeRenderTarget&&fe!==void 0&&(me=me[fe]),me)if(w>=0&&w<=c.width-O&&N>=0&&N<=c.height-U){ge.bindFramebuffer(v.FRAMEBUFFER,me);const we=c.textures[ve],Ue=we.format,Ae=we.type;if(!xe.textureFormatReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!xe.textureTypeReadable(Ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ge=v.createBuffer();v.bindBuffer(v.PIXEL_PACK_BUFFER,Ge),v.bufferData(v.PIXEL_PACK_BUFFER,te.byteLength,v.STREAM_READ),c.textures.length>1&&v.readBuffer(v.COLOR_ATTACHMENT0+ve),v.readPixels(w,N,O,U,se.convert(Ue),se.convert(Ae),0);const Ke=F!==null?ce.get(F).__webglFramebuffer:null;ge.bindFramebuffer(v.FRAMEBUFFER,Ke);const rt=v.fenceSync(v.SYNC_GPU_COMMANDS_COMPLETE,0);return v.flush(),await $r(v,rt,4),v.bindBuffer(v.PIXEL_PACK_BUFFER,Ge),v.getBufferSubData(v.PIXEL_PACK_BUFFER,0,te),v.deleteBuffer(Ge),v.deleteSync(rt),te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(c,w=null,N=0){const O=Math.pow(2,-N),U=Math.floor(c.image.width*O),te=Math.floor(c.image.height*O),fe=w!==null?w.x:0,ve=w!==null?w.y:0;Te.setTexture2D(c,0),v.copyTexSubImage2D(v.TEXTURE_2D,N,0,0,fe,ve,U,te),ge.unbindTexture()};const Wr=v.createFramebuffer(),Xr=v.createFramebuffer();this.copyTextureToTexture=function(c,w,N=null,O=null,U=0,te=null){te===null&&(U!==0?(Gn("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),te=U,U=0):te=0);let fe,ve,me,we,Ue,Ae,Ge,Ke,rt;const Qe=c.isCompressedTexture?c.mipmaps[te]:c.image;if(N!==null)fe=N.max.x-N.min.x,ve=N.max.y-N.min.y,me=N.isBox3?N.max.z-N.min.z:1,we=N.min.x,Ue=N.min.y,Ae=N.isBox3?N.min.z:0;else{const gt=Math.pow(2,-U);fe=Math.floor(Qe.width*gt),ve=Math.floor(Qe.height*gt),c.isDataArrayTexture?me=Qe.depth:c.isData3DTexture?me=Math.floor(Qe.depth*gt):me=1,we=0,Ue=0,Ae=0}O!==null?(Ge=O.x,Ke=O.y,rt=O.z):(Ge=0,Ke=0,rt=0);const Ze=se.convert(w.format),be=se.convert(w.type);let tt;w.isData3DTexture?(Te.setTexture3D(w,0),tt=v.TEXTURE_3D):w.isDataArrayTexture||w.isCompressedArrayTexture?(Te.setTexture2DArray(w,0),tt=v.TEXTURE_2D_ARRAY):(Te.setTexture2D(w,0),tt=v.TEXTURE_2D),v.pixelStorei(v.UNPACK_FLIP_Y_WEBGL,w.flipY),v.pixelStorei(v.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),v.pixelStorei(v.UNPACK_ALIGNMENT,w.unpackAlignment);const Ve=v.getParameter(v.UNPACK_ROW_LENGTH),ht=v.getParameter(v.UNPACK_IMAGE_HEIGHT),Bt=v.getParameter(v.UNPACK_SKIP_PIXELS),mt=v.getParameter(v.UNPACK_SKIP_ROWS),Kt=v.getParameter(v.UNPACK_SKIP_IMAGES);v.pixelStorei(v.UNPACK_ROW_LENGTH,Qe.width),v.pixelStorei(v.UNPACK_IMAGE_HEIGHT,Qe.height),v.pixelStorei(v.UNPACK_SKIP_PIXELS,we),v.pixelStorei(v.UNPACK_SKIP_ROWS,Ue),v.pixelStorei(v.UNPACK_SKIP_IMAGES,Ae);const nt=c.isDataArrayTexture||c.isData3DTexture,_t=w.isDataArrayTexture||w.isData3DTexture;if(c.isDepthTexture){const gt=ce.get(c),lt=ce.get(w),dt=ce.get(gt.__renderTarget),An=ce.get(lt.__renderTarget);ge.bindFramebuffer(v.READ_FRAMEBUFFER,dt.__webglFramebuffer),ge.bindFramebuffer(v.DRAW_FRAMEBUFFER,An.__webglFramebuffer);for(let wt=0;wt<me;wt++)nt&&(v.framebufferTextureLayer(v.READ_FRAMEBUFFER,v.COLOR_ATTACHMENT0,ce.get(c).__webglTexture,U,Ae+wt),v.framebufferTextureLayer(v.DRAW_FRAMEBUFFER,v.COLOR_ATTACHMENT0,ce.get(w).__webglTexture,te,rt+wt)),v.blitFramebuffer(we,Ue,fe,ve,Ge,Ke,fe,ve,v.DEPTH_BUFFER_BIT,v.NEAREST);ge.bindFramebuffer(v.READ_FRAMEBUFFER,null),ge.bindFramebuffer(v.DRAW_FRAMEBUFFER,null)}else if(U!==0||c.isRenderTargetTexture||ce.has(c)){const gt=ce.get(c),lt=ce.get(w);ge.bindFramebuffer(v.READ_FRAMEBUFFER,Wr),ge.bindFramebuffer(v.DRAW_FRAMEBUFFER,Xr);for(let dt=0;dt<me;dt++)nt?v.framebufferTextureLayer(v.READ_FRAMEBUFFER,v.COLOR_ATTACHMENT0,gt.__webglTexture,U,Ae+dt):v.framebufferTexture2D(v.READ_FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_2D,gt.__webglTexture,U),_t?v.framebufferTextureLayer(v.DRAW_FRAMEBUFFER,v.COLOR_ATTACHMENT0,lt.__webglTexture,te,rt+dt):v.framebufferTexture2D(v.DRAW_FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_2D,lt.__webglTexture,te),U!==0?v.blitFramebuffer(we,Ue,fe,ve,Ge,Ke,fe,ve,v.COLOR_BUFFER_BIT,v.NEAREST):_t?v.copyTexSubImage3D(tt,te,Ge,Ke,rt+dt,we,Ue,fe,ve):v.copyTexSubImage2D(tt,te,Ge,Ke,we,Ue,fe,ve);ge.bindFramebuffer(v.READ_FRAMEBUFFER,null),ge.bindFramebuffer(v.DRAW_FRAMEBUFFER,null)}else _t?c.isDataTexture||c.isData3DTexture?v.texSubImage3D(tt,te,Ge,Ke,rt,fe,ve,me,Ze,be,Qe.data):w.isCompressedArrayTexture?v.compressedTexSubImage3D(tt,te,Ge,Ke,rt,fe,ve,me,Ze,Qe.data):v.texSubImage3D(tt,te,Ge,Ke,rt,fe,ve,me,Ze,be,Qe):c.isDataTexture?v.texSubImage2D(v.TEXTURE_2D,te,Ge,Ke,fe,ve,Ze,be,Qe.data):c.isCompressedTexture?v.compressedTexSubImage2D(v.TEXTURE_2D,te,Ge,Ke,Qe.width,Qe.height,Ze,Qe.data):v.texSubImage2D(v.TEXTURE_2D,te,Ge,Ke,fe,ve,Ze,be,Qe);v.pixelStorei(v.UNPACK_ROW_LENGTH,Ve),v.pixelStorei(v.UNPACK_IMAGE_HEIGHT,ht),v.pixelStorei(v.UNPACK_SKIP_PIXELS,Bt),v.pixelStorei(v.UNPACK_SKIP_ROWS,mt),v.pixelStorei(v.UNPACK_SKIP_IMAGES,Kt),te===0&&w.generateMipmaps&&v.generateMipmap(tt),ge.unbindTexture()},this.initRenderTarget=function(c){ce.get(c).__webglFramebuffer===void 0&&Te.setupRenderTarget(c)},this.initTexture=function(c){c.isCubeTexture?Te.setTextureCube(c,0):c.isData3DTexture?Te.setTexture3D(c,0):c.isDataArrayTexture||c.isCompressedArrayTexture?Te.setTexture2DArray(c,0):Te.setTexture2D(c,0),ge.unbindTexture()},this.resetState=function(){x=0,L=0,F=null,ge.reset(),ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const t=this.getContext();t.drawingBufferColorSpace=at._getDrawingBufferColorSpace(n),t.unpackColorSpace=at._getUnpackColorSpace()}}const $t=new Be;function vt(e,n,t,i,s,a){const d=2*Math.PI*s/4,f=Math.max(a-2*s,0),g=Math.PI/4;$t.copy(n),$t[i]=0,$t.normalize();const u=.5*d/(d+f),A=1-$t.angleTo(e)/g;return Math.sign($t[t])===1?A*u:f/(d+f)+u+u*(1-A)}class ei extends Jn{constructor(n=1,t=1,i=1,s=2,a=.1){const d=s*2+1;if(a=Math.min(n/2,t/2,i/2,a),super(1,1,1,d,d,d),this.type="RoundedBoxGeometry",this.parameters={width:n,height:t,depth:i,segments:s,radius:a},d===1)return;const f=this.toNonIndexed();this.index=null,this.attributes.position=f.attributes.position,this.attributes.normal=f.attributes.normal,this.attributes.uv=f.attributes.uv;const g=new Be,u=new Be,A=new Be(n,t,i).divideScalar(2).subScalar(a),S=this.attributes.position.array,M=this.attributes.normal.array,E=this.attributes.uv.array,I=S.length/6,T=new Be,l=.5/d;for(let r=0,R=0;r<S.length;r+=3,R+=2)switch(g.fromArray(S,r),u.copy(g),u.x-=Math.sign(u.x)*l,u.y-=Math.sign(u.y)*l,u.z-=Math.sign(u.z)*l,u.normalize(),S[r+0]=A.x*Math.sign(g.x)+u.x*a,S[r+1]=A.y*Math.sign(g.y)+u.y*a,S[r+2]=A.z*Math.sign(g.z)+u.z*a,M[r+0]=u.x,M[r+1]=u.y,M[r+2]=u.z,Math.floor(r/I)){case 0:T.set(1,0,0),E[R+0]=vt(T,u,"z","y",a,i),E[R+1]=1-vt(T,u,"y","z",a,t);break;case 1:T.set(-1,0,0),E[R+0]=1-vt(T,u,"z","y",a,i),E[R+1]=1-vt(T,u,"y","z",a,t);break;case 2:T.set(0,1,0),E[R+0]=1-vt(T,u,"x","z",a,n),E[R+1]=vt(T,u,"z","x",a,i);break;case 3:T.set(0,-1,0),E[R+0]=1-vt(T,u,"x","z",a,n),E[R+1]=1-vt(T,u,"z","x",a,i);break;case 4:T.set(0,0,1),E[R+0]=1-vt(T,u,"x","y",a,n),E[R+1]=1-vt(T,u,"y","x",a,t);break;case 5:T.set(0,0,-1),E[R+0]=vt(T,u,"x","y",a,n),E[R+1]=1-vt(T,u,"y","x",a,t);break}}static fromJSON(n){return new ei(n.width,n.height,n.depth,n.segments,n.radius)}}function it(e,n=0,t=0,i=0){const s=new po;return e.add(s),s.position.set(n,t,i),s}function dd(){const e=new Map,n=new Map;function t(u,A){return e.has(u)||e.set(u,A()),e.get(u)}function i(u,A,S,M,E,I){n.has(S)||n.set(S,new vn({color:S,roughness:.85}));const T=new ct(A,n.get(S));return T.position.set(M,E,I),T.castShadow=T.receiveShadow=!0,u.add(T),T}function s(u,A,S,M,E,I,T=I,l=I,r=16){const R=i(u,t("sphere"+r,()=>new _o(1,r,Math.round(r*.7))),A,S,M,E);return R.scale.set(I,T,l),R}function a(u,A,S,M,E,I,T,l,r=.05){const R=t([I,T,l,r].join(","),()=>new ei(I,T,l,2,r));return i(u,R,A,S,M,E)}function d(u,A,S,M,E,I,T,l,r=20){return i(u,t("c"+[I,T,l,r].join(","),()=>new go(I,T,l,r)),A,S,M,E)}function f(u,A,S,M){const E=new ho(S.map(([I,T,l])=>new Be(I,T,l)));return i(u,new mo(E,16,M,7,!1),A,0,0,0)}function g(u){u.updateWorldMatrix(!0,!0);const A=u.matrixWorld.clone().invert(),S=new Map;u.traverse(E=>{E instanceof ct&&(S.has(E.geometry)||S.set(E.geometry,[]),S.get(E.geometry).push(E))}),u.clear();const M=new vn({roughness:1});for(const[E,I]of S){const T=new yr(E,M,I.length);I.forEach((l,r)=>{T.setMatrixAt(r,new kt().multiplyMatrices(A,l.matrixWorld)),T.setColorAt(r,l.material.color)}),T.receiveShadow=T.castShadow=!0,u.add(T)}}return{oval:s,box:a,cylinder:d,line:f,batch:g,put:i}}function ud(e,{oval:n,cylinder:t,line:i}){const s=it(e),a=it(s),d=it(a,0,1.37,.31),f="#31303b",g="#201f29",u="#ffebca",A="#e99c58",S="#17131c";n(a,f,0,.73,-.1,.54,.54,.81,28),n(a,u,0,.7,.41,.37,.404,.24,24);const M=[],E=[],I=[];for(const R of[-1,1]){for(const C of[-1,1]){const x=it(a,R*.322,.63,C*.408-.08);M.push(x),n(x,f,0,-.17,0,.165,.32,.18),n(x,u,0,-.465,.05,.17,.148,.21)}const P=it(d,R*.52,.3,-.03);E.push(P),n(P,g,R*.133,-.266,.01,.253,.46,.246,24).rotation.z=R*.31,n(d,A,R*.308,.223,.545,.111,.059,.055,20).rotation.z=-R*.19;const _=it(d,R*.303,.012,.56);I.push(_),n(_,S,0,0,0,.101,.132,.078,24),n(_,"#fffdf2",-.022,.052,.072,.031),n(_,"#785749",.025,-.064,.055,.022),n(d,"#e68b77",R*.45,-.14,.472,.076,.04,.04).rotation.y=R*.6}n(d,f,0,0,0,.714,.637,.618,36),n(d,u,0,-.25,.477,.422,.275,.216,30),n(d,S,0,-.308,.682,.151,.123,.046,24);const T=n(d,"#ff777c",0,-.395,.719,.094,.114,.051,20);for(const R of[-1,1])n(d,u,R*.128,-.223,.622,.185,.129,.134,24),n(d,f,R*.081,.586,-.04,.066,.144,.095).rotation.z=R*-.74;n(d,S,0,-.153,.731,.14,.095,.081,24),n(d,"#756875",-.04,-.117,.795,.035,.014,.012),i(d,"#bf4352",[[0,-.371,.768],[0,-.415,.769]],.007),t(a,"#e64a39",0,.933,.225,.524,.454,.242).rotation.x=.17;const l=it(a,0,.929,.23);for(const R of[-1,1])n(l,"#ff553b",R*.22,-.085,.387,.31,.103,.117).rotation.z=R*.39;t(a,"#ffbf3d",0,.664,.708,.113,.113,.058).rotation.x=Math.PI/2,n(a,"#fff399",-.03,.702,.738,.035,.03,.01);const r=it(a,0,.78,-.705);return i(r,f,[[0,0,0],[0,.13,-.35],[0,.42,-.6],[0,.64,-.57]],.105),n(r,u,0,.667,-.563,.106,.15,.106).rotation.x=.23,{root:s,body:a,head:d,tail:r,legs:M,ears:E,eyes:I,tongue:T}}function pd(e,{box:n,oval:t,cylinder:i,put:s}){const a="#ffba65",d="#ffe7ad",f="#e84931";n(e,a,0,.96,0,2.72,1.88,2.48,.09),n(e,"#b76637",0,.14,0,2.92,.26,2.65);const g=new Eo;g.moveTo(-1.36,1.8),g.lineTo(0,2.92),g.lineTo(1.36,1.8),s(e,new So(g,{depth:2.48,bevelEnabled:!1}),a,0,0,-1.24);for(const u of[-1,1]){n(e,"#a23124",u*.82,2.31,0,2.16,.22,3.14,.086).rotation.z=-u*.64;for(let A=0;A<9;A++)n(e,A%2?"#ef5635":f,u*.83,2.425,1.46-A*.36,2.19,.227,.425,.103).rotation.z=-u*.64;n(e,"#ff7950",u*.844,2.4,1.622,2.25,.24,.165,.07).rotation.z=-u*.64;for(let A=0;A<5;A++)n(e,"#e29549",u*1.07,.4+A*.338,1.241,.55,.02,.012);n(e,d,u*1.29,.92,1.25,.166,1.59,.14)}i(e,"#ea472c",0,3.028,0,.137,.137,3.36).rotation.x=Math.PI/2;for(const[u,A,S]of[[.835,d,1.3],[.67,"#502c2b",1.394]])n(e,A,0,.484,S,2*u,.965,.13,.036),i(e,A,0,.924,S,u,u,.127,40).rotation.x=Math.PI/2;n(e,"#cc7442",0,.12,1.57,1.87,.16,.68),n(e,"#ff8268",0,.22,1.55,1.32,.146,.56),n(e,d,0,2.04,1.34,.89,.2,.13);for(const u of[-1,1])for(const A of[1.96,2.12])t(e,d,u*.42,A,1.34,.122,.13,.088)}function hd(e,{box:n,cylinder:t,oval:i}){n(e,"#ae6639",0,.81,0,.232,1.62,.24),n(e,"#e39650",0,1.39,0,1.35,.13,1.24),n(e,"#f14937",0,1.785,0,1.12,.72,1.14,.11),t(e,"#f14937",0,2,0,.56,.56,1.135,40).rotation.x=Math.PI/2,n(e,"#692e2c",0,2.222,.565,.69,.081,.06),n(e,"#fff0cd",0,1.849,.59,.74,.441,.08);for(const s of[-1,1])n(e,"#ebab6b",s*.171,1.93,.642,.42,.03,.02).rotation.z=s*.57,i(e,"#f04930",s*.039,1.838,.664,.066,.103,.031).rotation.z=-s*.57;n(e,"#ffcf40",.592,2.375,0,.066,.846,.076),n(e,"#ffbe26",.592,2.705,-.179,.083,.247,.395),i(e,"#ffcd57",.605,1.971,0,.068,.105,.1)}function md(e,n){const{box:t,oval:i,cylinder:s,batch:a}=n,d=it(e);let f=37;const g=()=>(f=f*16807%2147483647)/2147483647,u=_=>_[Math.floor(g()*_.length)],A=["#6cb952","#83c951","#4faf65","#a1d65a"],S=new ct(new rn(95,95),new vn({color:"#a7d962"}));S.rotation.x=-Math.PI/2,S.receiveShadow=!0,e.add(S);const M=it(e),E=it(e);pd(M,n),hd(E,n),M.rotation.y=.32,E.rotation.y=-.32,a(M),a(E);const I=it(e);for(let _=-4;_<=4;_++){i(I,u(["#60c29a","#73c498","#75cda8"]),_*6,-.8,-19-g()*5,5+g()*4,2.2+g()*2.3,6,20);const C=it(I,_*9+2,4.8+g()*1.67,-28-g()*7);for(let x=-2;x<=2;x++)i(C,"#fffdf3",x*1.18,0,0,1.83,1.98-Math.abs(x)*.6,1.74)}a(I),I.children.forEach(_=>_.castShadow=_.receiveShadow=!1);function T(_,C,x){const L=it(d,_,0,C);L.scale.setScalar(x),s(L,"#9f6036",0,1.42,0,.196,.41,3.18,10);for(const F of[-1,1])s(L,"#9f6036",.425*F,1.98,0,.106,.166,1.55,9).rotation.z=-F*.68,i(L,u(A),F*.83,3.08,.13,1.28,1.25,1.32,13);i(L,u(["#95ce42","#68bd48","#ffb244"]),0,3.99,-.31,1.69,1.64,1.52,14);for(let F=0;F<10;F++){const h=g()*6.28;i(L,u(["#ffc330","#ff8146","#ffd74b"]),1.45*Math.cos(h),2.91+g()*.95,1.3*Math.sin(h),.151)}}for(let _=-6;_<=6;_++)_!==0&&T(_*4.47,-9-g()*4,.58+g()*.46),Math.abs(_)>1&&T(_*3.54,-4-g()*2,.89+g()*.38);T(-7.63,.5,1.38),T(7.85,.25,1.31);for(let _=0;_<74;_++)i(d,u(A),g()*31-15.5,.22,-5.95-g()*1.1,.7+g(),.6+g(),1,10);for(let _=-19;_<=19;_++){const C=_*.646;t(d,"#fff2ca",C,.655,-5.06,.473,1.3,.158,.062),t(d,"#fff2ca",C,1.254,-5.06,.363,.36,.151,.057).rotation.z=.7854}for(const _ of[.371,.975])t(d,"#e2b67e",0,_,-5.185,26,.188,.11);function l(_,C,x){const L=u(["#fffbea","#fffbea","#ff7886","#ffc339","#ff9261","#fffbea"]),F=it(d,_,0,C);F.scale.setScalar(x),s(F,"#519838",0,.13,0,.014,.014,.26,5);const h=it(F,0,.26,0);h.rotation.set(-g()*.91,g()*1.5-.75,g());for(let p=0;p<5;p++)i(h,L,.091*Math.cos(p*1.257),.091*Math.sin(p*1.257),0,.078,.076,.047,7);i(h,"#ffb32a",0,0,.039,.076,.076,.05,8),i(F,"#509839",.062,.116,0,.088,.031,.036,6).rotation.z=.52}for(let _=0;_<1400;_++){const C=g()*21-10.5,x=g()*11-5,L=Math.abs(C)>5.55||x>3.97||x<-3.44;if(L&&g()<.215)l(C,x,.44+g()*.93);else if(g()<.4){const F=.041+g()*(L?.197:.085);for(let h=-1;h<=1;h++)i(d,u(["#73ba43","#86c748","#cae96a"]),C+h*F*.51,F*.4,x,F*.227,F,.028,5).rotation.z=-h*.52}else i(d,u(["#b5e26b","#99d054","#bce070"]),C,-.008,x,.034+g()*.11,.016,.021+g()*.073,6)}for(const _ of[-1,1]){for(let C=0;C<19;C++){const x=_*(6.05+g()*1.35),L=g()*6-3;i(d,u(A),x,.135,L,.67,.4+g()*.51,.77,10),l(x-_*1.05,L,1.27)}for(let C=0;C<4;C++){const x=_*(3.83+g()*1.55),L=g()*2.05+1.23;for(let F=0;F<4;F++)l(x+g()*.6,L+g()*.37,.56+g()*.63)}for(let C=0;C<3;C++){const x=_*(4.5+C*.39),L=1.16+g()*.6,F=g()*.55+.62,h=it(d,x,0,L);h.scale.setScalar(F),s(h,"#ffe2b3",0,.157,0,.09,.12,.31),i(h,"#fa5d34",0,.317,0,.226,.169,.226);for(let p=0;p<6;p++)i(h,"#ffeac4",Math.sin(p*1.1)*.169,.402,Math.cos(p*1.1)*.169,.045)}}a(d);const r=it(e);for(let _=0;_<5;_++)i(r,_%2?"#ffdb93":"#f2cc85",_*.51,.016,_*.458,.467,.049,.354,10);a(r);const R=it(e);s(R,"#ea4f3a",0,.136,0,.406,.515,.272,32),s(R,"#ff8055",0,.268,0,.436,.436,.088,32),s(R,"#6c3020",0,.316,0,.39,.39,.01,32),t(R,"#fff3cb",0,.16,.471,.221,.05,.048);for(const _ of[-1,1])for(const C of[.135,.179])i(R,"#fff3cb",_*.112,C,.468,.037);for(let _=0;_<36;_++){const C=g()*6.28,x=Math.sqrt(g())*.31;i(R,u(["#b76022","#c87e39","#873915"]),Math.cos(C)*x,.37-x*.109,Math.sin(C)*x,.068,.063,.07,8)}a(R);const P=it(e);i(P,"#18a8cc",0,0,0,.32,.32,.32,32);for(const _ of[-1,1]){const C=new ct(new vo(.286,.037,8,40),new vn({color:"#fff2bc"}));C.position.y=_*.135,C.rotation.x=Math.PI/2,P.add(C)}return a(P),P.rotation.z=.52,{house:M,mail:E,bowl:R,ball:P,steps:r}}const Zn={food:78,joy:90,energy:84},Gr="puppy-yard-v1";function _d(){try{const e=JSON.parse(localStorage.getItem(Gr)||"null");if(e&&Object.keys(Zn).every(n=>Number.isFinite(e[n])&&e[n]>=0&&e[n]<=100))return e}catch{}return{...Zn}}function Ed(e,n,t,i,s,a,d){const f=new fd({canvas:e,antialias:!0,alpha:!0,powerPreference:"high-performance"});f.shadowMap.enabled=!0,f.shadowMap.type=Dr;const g=new ki;g.fog=new Mo(14809343,.023);const u=new Jt(36,1,.1,80),A=new Un(16772819,2.05);A.position.set(-5,9,5),A.castShadow=!0,A.shadow.mapSize.set(1536,1536),Object.assign(A.shadow.camera,{left:-9,right:9,bottom:-8,top:8,near:.1,far:27}),A.shadow.normalBias=.025,A.shadow.bias=-28e-5,A.shadow.radius=3,g.add(A,new To(16775935,16772574,1.55));const S=new Un(16772034,1.15);S.position.set(4,5,-6),g.add(S);const M=dd(),{house:E,mail:I,ball:T,bowl:l,steps:r}=md(g,M),R=new ki;R.fog=g.fog;for(const W of[...g.children])W instanceof xo?R.add(W.clone()):W!==T&&W!==l&&R.add(W);const P=new Ot(1,1,{samples:4});g.background=P.texture,A.shadow.mapSize.set(768,768),Object.assign(A.shadow.camera,{left:-6,right:6,bottom:-5,top:5});const _=new ct(new rn(13,9),new Ao({opacity:.23,color:4336916}));_.receiveShadow=!0,_.rotation.x=-Math.PI/2,g.add(_);const C=ud(g,M),x=C.root.position;x.set(0,0,1.22);const L=x.clone(),F=new bo,h=new gr(new Be(0,1,0),0),p=new Be,D=new Be,k=new rn(2,2),$=new Ct({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;void main(){gl_FragColor=vec4(.16,.22,.04,.4*(1.-smoothstep(.0,.5,length(v-.5))));}"});function q(W,z){const J=new ct(k,$);return J.rotation.x=-Math.PI/2,J.scale.set(W,z,1),g.add(J),J}const j=q(.96,1.07),Y=q(.48,.48),oe=q(.69,.68),H=new ct(new Ro(.28,.33,36),new Ur({color:16775391,transparent:!0}));H.rotation.x=-Math.PI/2,H.visible=!1,g.add(H);const Me=Array.from({length:5},(W,z)=>{const J=it(g);for(const ae of[-1,1])M.oval(J,z%2?"#ff4161":"#ff7e85",ae*.038,0,0,.07,.117,.05).rotation.z=-ae*.63;return J.visible=!1,J}),Re=Array.from({length:5},(W,z)=>{const J=it(g),ae=[-1,1].map(se=>{const ie=it(J);return M.oval(ie,z%2?"#ffd531":"#fff8ea",se*.09,0,0,.1,.068,.024,8).rotation.z=se*.45,M.oval(ie,"#ffbe48",se*.05,-.068,0,.06,.044,.017,8),ie});return{root:J,wings:ae}});let pe="idle",Pe=0,Oe=0,Ye=0,He=-.24,X=0,Z=5.5,_e=-2.75,Le=2.4,ue=!1;const Ie=new Set,Fe=a?{...Zn}:_d(),v=a?Co(W=>{Object.assign(Fe,W),t({...Fe})},d):null;let qe=0,De=0,xe=!1;ge();function ge(){if(t({...Fe}),!v)try{localStorage.setItem(Gr,JSON.stringify(Fe))}catch{}}function We(W,z,J){const ae=se=>Dn.clamp(se,0,100);Fe.food=ae(Fe.food+W),Fe.joy=ae(Fe.joy+z),Fe.energy=ae(Fe.energy+J),ge()}function ce(W,z=2.6){X=Pe+z,i(W)}function Te(W){pe=W,Oe=0,H.visible=W==="walk"}function $e(W){W.x=Dn.clamp(W.x,-Z,Z),W.z=Dn.clamp(W.z,_e,Le),W.x<E.position.x+1.63*E.scale.x&&(W.z=Math.max(W.z,E.position.z+E.scale.x*1.74)),W.x>I.position.x-.95*I.scale.x&&(W.z=Math.max(W.z,I.position.z+I.scale.x*1.1))}function je(){const W=e.clientWidth,z=e.clientHeight;if(!W||!z)return;f.setPixelRatio(Math.min(1.8,devicePixelRatio,Math.sqrt(32e5/(W*z)))),f.setSize(W,z,!1);const J=W/z;ue=J<.95;const ae=Math.min(5.6,Math.max(2.05,J*3.52)),se=Math.min(1,ae/4.9);u.aspect=J,u.fov=ue?40:37.5,u.position.set(0,ue?4.3:3.23,ue?12.3:10.1),u.lookAt(0,ue?1.38:1.105,0),u.updateProjectionMatrix(),u.updateMatrixWorld(),E.scale.setScalar(.39+.555*se),I.scale.setScalar(.45+.55*se),E.position.set(-ae*.709,0,ue?-2.89:-2.12),I.position.set(ae*.772,0,ue?-2.1:-1.34),r.scale.setScalar(se),r.position.set(E.position.x+.55*se,0,E.position.z+1.65*E.scale.x),l.position.set(-ae*(ue?.575:.416),0,1.07),T.position.set(ae*(ue?.592:.455),.33,1.54),l.scale.setScalar(.65+.35*se),T.scale.setScalar(.68+.32*se),C.root.scale.setScalar(ue?.82:1),Z=ue?Math.min(ae*.76,Math.max(1.04,J*3.18)):ae*.76,Le=ue?2.85:2.28,_e=ue?-2.6:-2.9,$e(x),$e(L),(pe==="chase"||pe==="home"||pe==="feed")&&Te("idle"),P.setSize(e.width,e.height),f.setRenderTarget(P),f.render(R,u),f.setRenderTarget(null)}const m=new ResizeObserver(()=>{(e.width!==Math.floor(e.clientWidth*f.getPixelRatio())||e.height!==Math.floor(e.clientHeight*f.getPixelRatio()))&&je()});m.observe(e),je();const o=new Be,y=new Be;function V(W){if(xe=!1,pe==="sleep"&&W==="sleep"){Te("idle"),ce("睡醒啦，出门玩！");return}if(W==="play"){if(Fe.energy<8)return ce("有点困了，先睡一会儿吧");if(Fe.food<8)return ce("肚子咕咕叫了，先吃饭吧");Te("chase"),o.copy(T.position),y.set((x.x>0?-1:1)*Z*.76,.32*T.scale.x,.41+Math.random()*.52),Math.abs(y.x-o.x)<.6&&(y.x*=-1),y.x<0&&(y.z=-.05),L.copy(y),L.x-=Math.sign(y.x)*.57*C.root.scale.x,L.z-=.4,L.y=0,$e(L),ce("我去捡！")}else W==="sleep"?(Te("home"),L.set(E.position.x+.44*E.scale.x,0,E.position.z+E.scale.x*1.96),$e(L),ce("回小窝打个盹…")):W==="feed"?(Te("feed"),L.set(l.position.x,0,l.position.z-.85*C.root.scale.x),$e(L),ce("开饭啦！")):(Te("pet"),ce("好喜欢你呀 ♥"))}function Q(W){xe=!1;const z=e.getBoundingClientRect();F.setFromCamera(new ft((W.clientX-z.left)/z.width*2-1,1-(W.clientY-z.top)/z.height*2),u);const J=F.intersectObjects([C.root,I,E,l,T],!0)[0];if(J){let ae=J.object;for(;ae.parent&&ae.parent!==g&&ae.parent!==R;)ae=ae.parent;if(ae===I)return s();if(ae===l)return V("feed");if(ae===T)return V("play");if(ae===C.root)return V("pet");if(ae===E)return V("sleep")}F.ray.intersectPlane(h,p)&&(Te("walk"),L.copy(p),$e(L),H.position.set(L.x,.023,L.z),ce("",0))}const G=W=>{if(W.type==="keyup"){Ie.delete(W.code);return}W.altKey||W.metaKey||W.ctrlKey||document.querySelector("dialog[open]")||["KeyA","KeyD","KeyW","KeyS","ArrowLeft","ArrowRight","ArrowDown","ArrowUp"].includes(W.code)&&(W.preventDefault(),Ie.add(W.code))};function Se(){Ie.clear()}e.addEventListener("pointerup",Q),window.addEventListener("keydown",G),window.addEventListener("keyup",G),window.addEventListener("blur",Se);const ne=(W,z)=>Number(Ie.has(W)||Ie.has(z));function Ee(W){const z=Math.min(.22,Math.max(0,(W-qe)*.001));if(qe=W,document.hidden||document.querySelector("dialog[open]")){Ie.clear();return}if(Pe+=z,Oe+=z,Pe-De>=5&&(De=Pe,We(-.46,-.32,pe==="sleep"?0:-.22)),X>0&&Pe>X&&(i(""),X=0),pe==="idle"&&Oe>12&&X===0&&(Oe=0,Fe.food<22?ce("肚子咕咕叫了…"):Fe.energy<22?ce("想睡个午觉…"):Fe.joy<35&&ce("陪我玩一会儿吧！")),!Ie.size&&xe&&pe==="walk"&&(L.copy(x),xe=!1),Ie.size&&(xe=!0,L.set(x.x+ne("ArrowRight","KeyD")-ne("ArrowLeft","KeyA"),0,x.z+ne("ArrowDown","KeyS")-ne("ArrowUp","KeyW")),$e(L),Te("walk"),H.visible=!1),pe==="chase"){const K=Math.min(1,Oe/.78);T.position.lerpVectors(o,y,K),T.position.y=y.y+Math.abs(Math.sin(K*Math.PI*2))*(1-K)*2.12,T.rotation.x=Oe*7}else T.position.y=.32*T.scale.x;const J=p.subVectors(L,x),ae=J.length(),se=["walk","chase","home","feed"].includes(pe)&&ae>.045;if(se){const K=(pe==="chase"?4.64:3.06)*(Fe.energy<8?.52:1),B=Math.min(z*K,ae);x.addScaledVector(J,B/ae),$e(x),He=Math.atan2(J.x,J.z),Ye+=B*4.6,Fe.energy=Math.max(0,Fe.energy-B*.17),pe==="feed"&&(Oe=0)}else pe==="walk"&&Te("idle"),pe==="home"&&(Te("sleep"),ce("Z z z …",7)),pe==="chase"&&Oe>.81&&(Te("play"),ce("捡到了！再来一次？"),We(-7,22,-12),v?.push("play")),pe==="feed"&&Oe>2.3&&(We(32,4,3),v?.push("feed"),Te("idle"),ce("吃饱啦！")),pe==="pet"&&Oe>1.57&&(We(0,14,0),v?.push("pet"),Te("idle")),pe==="play"&&Oe>1.06&&Te("idle"),pe==="sleep"&&(Fe.energy=Math.min(100,Fe.energy+z*13),Oe>7.8?(Te("idle"),ce("睡醒啦！"),ge(),v?.push("sleep")):Math.floor(Oe*3)!==Math.floor((Oe-z)*3)&&t({...Fe})),He=pe==="feed"?0:pe==="sleep"?.08:-.255+Math.sin(Pe*.72)*.15;const ie=C.root;ie.rotation.y+=Math.atan2(Math.sin(He-ie.rotation.y),Math.cos(He-ie.rotation.y))*(1-Math.exp(-z*12));const Ce=pe==="sleep",b=pe==="pet",ee=pe==="feed"&&!se,re=pe==="play"?Math.abs(Math.sin(Oe*6))*.42:0,he=1-Math.exp(-z*9);C.body.position.y+=((Ce?-.34:se?.082*Math.abs(Math.sin(Ye)):re)-C.body.position.y)*he,C.head.position.y+=((Ce?.968:ee?.91+.073*Math.sin(Pe*14):1.42+.021*Math.sin(Pe*2.9))-C.head.position.y)*he,C.head.rotation.x+=((ee?.784:Ce?.21:-.116)-C.head.rotation.x)*he,C.head.rotation.z=b?.25*Math.sin(Oe*6):Ce?.25:.064*Math.sin(Pe*1.64),C.tail.rotation.z=Math.sin(Pe*(b?17:9))*.95,C.tail.rotation.y=.66*Math.sin(Pe*7),C.legs.forEach((K,B)=>{K.rotation.x=se?Math.sin(Ye)*(B===0||B===3?.61:-.61):Ce?1.35:0}),C.eyes.forEach(K=>{const B=b||Ce||Pe%4.1<.135;K.scale.y=B?.068:1,K.children[1].visible=K.children[2].visible=!B}),C.ears.forEach((K,B)=>K.rotation.x=se?.35*Math.sin(Ye*2+B):.057*Math.sin(Pe*2.5)),C.tongue.scale.y=Ce?.035:.107+Math.sin(Pe*7)*.016;for(const[K,B]of[[j,ie],[Y,T],[oe,l]])K.position.set(B.position.x,.018,B.position.z);Me.forEach((K,B)=>{const de=Oe-B*.145;K.visible=(b||pe==="play")&&de>0&&de<1.08,K.visible&&(K.position.copy(x),K.position.x+=(B%2?1:-1)*(.63+.28*Math.sin(de*2+B)),K.position.y+=(1.49+de*.99)*ie.scale.x,K.scale.setScalar(Math.sin(de*2.9)*1.27))}),Re.forEach(({root:K,wings:B},de)=>{K.position.set(Math.sin(de*2.45+Pe*.4)*4.9,1.35+Math.sin(Pe*1.79+de)*.33,Math.cos(de*2+Pe*.32)*1.45-2.26),B.forEach((ye,Xe)=>ye.rotation.y=(Xe===0?-1:1)*Math.sin(Pe*14)*1.2)}),X>0&&(D.copy(x),D.y=(Ce?1.5:2.27)*ie.scale.x+re,D.project(u),n.style.left=Math.max(88,Math.min(e.clientWidth-88,(D.x+1)*e.clientWidth/2))+"px",n.style.top=(1-D.y)*e.clientHeight/2+"px"),f.render(g,u)}return f.setAnimationLoop(Ee),{act:V,dispose(){v?.close(),f.setAnimationLoop(null),m.disconnect(),window.removeEventListener("keydown",G),window.removeEventListener("keyup",G),window.removeEventListener("blur",Se),e.removeEventListener("pointerup",Q),P.dispose(),R.traverse(W=>{W instanceof Un&&W.shadow.dispose()});for(const W of[R,g])W.traverse(z=>{z instanceof ct&&(z.geometry.dispose(),z.material.dispose(),z instanceof yr&&z.dispose())});A.shadow.dispose(),f.dispose()}}}export{Zn as initial,Ed as play};
