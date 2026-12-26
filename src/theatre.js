/*! Three.js r180
The MIT License

Copyright © 2010-2025 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
*/
function createParade(){
var Theatre=(()=>{var hd=Object.defineProperty;var yx=Object.getOwnPropertyDescriptor;var _x=Object.getOwnPropertyNames;var bx=Object.prototype.hasOwnProperty;var r0=(s,t)=>{for(var e in t)hd(s,e,{get:t[e],enumerable:!0})},Mx=(s,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of _x(t))!bx.call(s,i)&&i!==e&&hd(s,i,{get:()=>t[i],enumerable:!(n=yx(t,i))||n.enumerable});return s};var Sx=s=>Mx(hd({},"__esModule",{value:!0}),s);var W4={};r0(W4,{analyzeFile:()=>Km,cancelAnalysis:()=>Up,chapters:()=>Xm,cuts:()=>hi,fallback:()=>dx,mount:()=>ux,performanceData:()=>$m,readPulse:()=>Sl,readRhythm:()=>Yo,response:()=>Jm,revision:()=>H4,serve:()=>G4,shotAt:()=>ed,useResponse:()=>Lp});var Z={};r0(Z,{ACESFilmicToneMapping:()=>Ff,AddEquation:()=>Qi,AddOperation:()=>Pf,AdditiveAnimationBlendMode:()=>Ou,AdditiveBlending:()=>Au,AgXToneMapping:()=>kf,AlphaFormat:()=>Fu,AlwaysCompare:()=>jf,AlwaysDepth:()=>Ec,AlwaysStencilFunc:()=>vh,AmbientLight:()=>fc,AnimationAction:()=>wc,AnimationClip:()=>Is,AnimationLoader:()=>kh,AnimationMixer:()=>$h,AnimationObjectGroup:()=>Jh,AnimationUtils:()=>Nh,ArcCurve:()=>ka,ArrayCamera:()=>_c,ArrowHelper:()=>_u,AttachedBindMode:()=>xh,Audio:()=>Mc,AudioAnalyser:()=>Zh,AudioContext:()=>Do,AudioListener:()=>qh,AudioLoader:()=>Wh,AxesHelper:()=>bu,BackSide:()=>Tn,BasicDepthPacking:()=>Gf,BasicShadowMap:()=>g1,BatchedMesh:()=>Ra,Bone:()=>uo,BooleanKeyframeTrack:()=>Li,Box2:()=>au,Box3:()=>on,Box3Helper:()=>vu,BoxGeometry:()=>ri,BoxHelper:()=>xu,BufferAttribute:()=>De,BufferGeometry:()=>ge,BufferGeometryLoader:()=>yc,ByteType:()=>Pu,Cache:()=>vi,Camera:()=>nr,CameraHelper:()=>gu,CanvasTexture:()=>Uh,CapsuleGeometry:()=>La,CatmullRomCurve3:()=>cr,CineonToneMapping:()=>Uf,CircleGeometry:()=>Ua,ClampToEdgeWrapping:()=>Zn,Clock:()=>bc,Color:()=>Zt,ColorKeyframeTrack:()=>Ro,ColorManagement:()=>Ae,CompressedArrayTexture:()=>Dh,CompressedCubeTexture:()=>Lh,CompressedTexture:()=>or,CompressedTextureLoader:()=>Oh,ConeGeometry:()=>go,ConstantAlphaFactor:()=>Cf,ConstantColorFactor:()=>Ef,Controls:()=>Su,CubeCamera:()=>ya,CubeReflectionMapping:()=>ki,CubeRefractionMapping:()=>rs,CubeTexture:()=>Ss,CubeTextureLoader:()=>zh,CubeUVReflectionMapping:()=>mr,CubicBezierCurve:()=>xo,CubicBezierCurve3:()=>Oa,CubicInterpolant:()=>rc,CullFaceBack:()=>Tu,CullFaceFront:()=>hf,CullFaceFrontBack:()=>m1,CullFaceNone:()=>lf,Curve:()=>Hn,CurvePath:()=>Ba,CustomBlending:()=>df,CustomToneMapping:()=>Nf,CylinderGeometry:()=>Ts,Cylindrical:()=>ru,Data3DTexture:()=>tr,DataArrayTexture:()=>Qs,DataTexture:()=>$n,DataTextureLoader:()=>Bh,DataUtils:()=>bh,DecrementStencilOp:()=>I1,DecrementWrapStencilOp:()=>D1,DefaultLoadingManager:()=>op,DepthFormat:()=>$s,DepthStencilFormat:()=>_r,DepthTexture:()=>po,DetachedBindMode:()=>zf,DirectionalLight:()=>dc,DirectionalLightHelper:()=>mu,DiscreteInterpolant:()=>oc,DodecahedronGeometry:()=>Fa,DoubleSide:()=>ti,DstAlphaFactor:()=>bf,DstColorFactor:()=>Sf,DynamicCopyUsage:()=>Y1,DynamicDrawUsage:()=>V1,DynamicReadUsage:()=>W1,EdgesGeometry:()=>Na,EllipseCurve:()=>ar,EqualCompare:()=>Zf,EqualDepth:()=>Cc,EqualStencilFunc:()=>N1,EquirectangularReflectionMapping:()=>Uo,EquirectangularRefractionMapping:()=>Fo,Euler:()=>Vn,EventDispatcher:()=>Kn,ExternalTexture:()=>mo,ExtrudeGeometry:()=>So,FileLoader:()=>oi,Float16BufferAttribute:()=>Ah,Float32BufferAttribute:()=>$t,FloatType:()=>Un,Fog:()=>Ma,FogExp2:()=>ba,FramebufferTexture:()=>Ph,FrontSide:()=>Pi,Frustum:()=>ns,FrustumArray:()=>Ca,GLBufferAttribute:()=>eu,GLSL1:()=>J1,GLSL3:()=>Bu,GreaterCompare:()=>Jf,GreaterDepth:()=>Ic,GreaterEqualCompare:()=>Kf,GreaterEqualDepth:()=>Rc,GreaterEqualStencilFunc:()=>B1,GreaterStencilFunc:()=>O1,GridHelper:()=>fu,Group:()=>xi,HalfFloatType:()=>vr,HemisphereLight:()=>cc,HemisphereLightHelper:()=>du,IcosahedronGeometry:()=>Wa,ImageBitmapLoader:()=>Gh,ImageLoader:()=>Ps,ImageUtils:()=>va,IncrementStencilOp:()=>R1,IncrementWrapStencilOp:()=>P1,InstancedBufferAttribute:()=>es,InstancedBufferGeometry:()=>vc,InstancedInterleavedBuffer:()=>tu,InstancedMesh:()=>rr,Int16BufferAttribute:()=>Th,Int32BufferAttribute:()=>Eh,Int8BufferAttribute:()=>Mh,IntType:()=>Lc,InterleavedBuffer:()=>sr,InterleavedBufferAttribute:()=>ws,Interpolant:()=>Es,InterpolateDiscrete:()=>eo,InterpolateLinear:()=>xa,InterpolateSmooth:()=>ua,InterpolationSamplingMode:()=>j1,InterpolationSamplingType:()=>K1,InvertStencilOp:()=>L1,KeepStencilOp:()=>xs,KeyframeTrack:()=>Fn,LOD:()=>Ta,LatheGeometry:()=>ur,Layers:()=>er,LessCompare:()=>Yf,LessDepth:()=>Ac,LessEqualCompare:()=>zu,LessEqualDepth:()=>bs,LessEqualStencilFunc:()=>k1,LessStencilFunc:()=>F1,Light:()=>Mi,LightProbe:()=>gc,Line:()=>bi,Line3:()=>cu,LineBasicMaterial:()=>fn,LineCurve:()=>vo,LineCurve3:()=>za,LineDashedMaterial:()=>sc,LineLoop:()=>Ia,LineSegments:()=>Qn,LinearFilter:()=>en,LinearInterpolant:()=>Co,LinearMipMapLinearFilter:()=>_1,LinearMipMapNearestFilter:()=>y1,LinearMipmapLinearFilter:()=>wi,LinearMipmapNearestFilter:()=>No,LinearSRGBColorSpace:()=>Ms,LinearToneMapping:()=>Df,LinearTransfer:()=>io,Loader:()=>mn,LoaderUtils:()=>Po,LoadingManager:()=>Io,LoopOnce:()=>Bf,LoopPingPong:()=>Hf,LoopRepeat:()=>Vf,MOUSE:()=>f1,Material:()=>an,MaterialLoader:()=>xc,MathUtils:()=>Q1,Matrix2:()=>ou,Matrix3:()=>xe,Matrix4:()=>pe,MaxEquation:()=>gf,Mesh:()=>Ge,MeshBasicMaterial:()=>_i,MeshDepthMaterial:()=>Eo,MeshDistanceMaterial:()=>Ao,MeshLambertMaterial:()=>nc,MeshMatcapMaterial:()=>ic,MeshNormalMaterial:()=>ec,MeshPhongMaterial:()=>Qa,MeshPhysicalMaterial:()=>ja,MeshStandardMaterial:()=>To,MeshToonMaterial:()=>tc,MinEquation:()=>mf,MirroredRepeatWrapping:()=>to,MixOperation:()=>If,MultiplyBlending:()=>Ru,MultiplyOperation:()=>Lo,NearestFilter:()=>dn,NearestMipMapLinearFilter:()=>v1,NearestMipMapNearestFilter:()=>x1,NearestMipmapLinearFilter:()=>gr,NearestMipmapNearestFilter:()=>Iu,NeutralToneMapping:()=>Of,NeverCompare:()=>qf,NeverDepth:()=>Tc,NeverStencilFunc:()=>U1,NoBlending:()=>Fi,NoColorSpace:()=>zi,NoToneMapping:()=>Ni,NormalAnimationBlendMode:()=>fl,NormalBlending:()=>_s,NotEqualCompare:()=>$f,NotEqualDepth:()=>Pc,NotEqualStencilFunc:()=>z1,NumberKeyframeTrack:()=>As,Object3D:()=>Re,ObjectLoader:()=>Hh,ObjectSpaceNormalMap:()=>Xf,OctahedronGeometry:()=>wo,OneFactor:()=>vf,OneMinusConstantAlphaFactor:()=>Rf,OneMinusConstantColorFactor:()=>Af,OneMinusDstAlphaFactor:()=>Mf,OneMinusDstColorFactor:()=>wf,OneMinusSrcAlphaFactor:()=>ga,OneMinusSrcColorFactor:()=>_f,OrthographicCamera:()=>pr,PCFShadowMap:()=>Eu,PCFSoftShadowMap:()=>uf,PMREMGenerator:()=>ml,Path:()=>lr,PerspectiveCamera:()=>tn,Plane:()=>pi,PlaneGeometry:()=>ss,PlaneHelper:()=>yu,PointLight:()=>uc,PointLightHelper:()=>uu,Points:()=>Pa,PointsMaterial:()=>fo,PolarGridHelper:()=>pu,PolyhedronGeometry:()=>is,PositionalAudio:()=>Yh,PropertyBinding:()=>Ue,PropertyMixer:()=>Sc,QuadraticBezierCurve:()=>yo,QuadraticBezierCurve3:()=>_o,Quaternion:()=>pn,QuaternionKeyframeTrack:()=>Cs,QuaternionLinearInterpolant:()=>ac,RED_GREEN_RGTC2_Format:()=>ul,RED_RGTC1_Format:()=>ll,REVISION:()=>cf,RGBADepthPacking:()=>Wf,RGBAFormat:()=>Sn,RGBAIntegerFormat:()=>Oc,RGBA_ASTC_10x10_Format:()=>il,RGBA_ASTC_10x5_Format:()=>tl,RGBA_ASTC_10x6_Format:()=>el,RGBA_ASTC_10x8_Format:()=>nl,RGBA_ASTC_12x10_Format:()=>sl,RGBA_ASTC_12x12_Format:()=>rl,RGBA_ASTC_4x4_Format:()=>qc,RGBA_ASTC_5x4_Format:()=>Yc,RGBA_ASTC_5x5_Format:()=>Zc,RGBA_ASTC_6x5_Format:()=>Jc,RGBA_ASTC_6x6_Format:()=>$c,RGBA_ASTC_8x5_Format:()=>Kc,RGBA_ASTC_8x6_Format:()=>jc,RGBA_ASTC_8x8_Format:()=>Qc,RGBA_BPTC_Format:()=>ol,RGBA_ETC2_EAC_Format:()=>Xc,RGBA_PVRTC_2BPPV1_Format:()=>Hc,RGBA_PVRTC_4BPPV1_Format:()=>Vc,RGBA_S3TC_DXT1_Format:()=>zo,RGBA_S3TC_DXT3_Format:()=>Bo,RGBA_S3TC_DXT5_Format:()=>Vo,RGBDepthPacking:()=>T1,RGBFormat:()=>Nu,RGBIntegerFormat:()=>b1,RGB_BPTC_SIGNED_Format:()=>al,RGB_BPTC_UNSIGNED_Format:()=>cl,RGB_ETC1_Format:()=>Gc,RGB_ETC2_Format:()=>Wc,RGB_PVRTC_2BPPV1_Format:()=>Bc,RGB_PVRTC_4BPPV1_Format:()=>zc,RGB_S3TC_DXT1_Format:()=>Oo,RGDepthPacking:()=>E1,RGFormat:()=>ku,RGIntegerFormat:()=>kc,RawShaderMaterial:()=>Ka,Ray:()=>ts,Raycaster:()=>nu,RectAreaLight:()=>pc,RedFormat:()=>Nc,RedIntegerFormat:()=>ko,ReinhardToneMapping:()=>Lf,RenderTarget:()=>ao,RenderTarget3D:()=>Kh,RepeatWrapping:()=>Qr,ReplaceStencilOp:()=>C1,ReverseSubtractEquation:()=>pf,RingGeometry:()=>Xa,SIGNED_RED_GREEN_RGTC2_Format:()=>dl,SIGNED_RED_RGTC1_Format:()=>hl,SRGBColorSpace:()=>Dn,SRGBTransfer:()=>Fe,Scene:()=>Sa,ShaderChunk:()=>_e,ShaderLib:()=>Ti,ShaderMaterial:()=>wn,ShadowMaterial:()=>$a,Shape:()=>yi,ShapeGeometry:()=>qa,ShapePath:()=>Mu,ShapeUtils:()=>si,ShortType:()=>Du,Skeleton:()=>Aa,SkeletonHelper:()=>hu,SkinnedMesh:()=>Ea,Source:()=>gi,Sphere:()=>nn,SphereGeometry:()=>Di,Spherical:()=>su,SphericalHarmonics3:()=>mc,SplineCurve:()=>bo,SpotLight:()=>hc,SpotLightHelper:()=>lu,Sprite:()=>wa,SpriteMaterial:()=>ho,SrcAlphaFactor:()=>ma,SrcAlphaSaturateFactor:()=>Tf,SrcColorFactor:()=>yf,StaticCopyUsage:()=>q1,StaticDrawUsage:()=>so,StaticReadUsage:()=>G1,StereoCamera:()=>Xh,StreamCopyUsage:()=>Z1,StreamDrawUsage:()=>H1,StreamReadUsage:()=>X1,StringKeyframeTrack:()=>Ui,SubtractEquation:()=>ff,SubtractiveBlending:()=>Cu,TOUCH:()=>p1,TangentSpaceNormalMap:()=>os,TetrahedronGeometry:()=>Ya,Texture:()=>je,TextureLoader:()=>Vh,TextureUtils:()=>wu,Timer:()=>iu,TimestampQuery:()=>$1,TorusGeometry:()=>dr,TorusKnotGeometry:()=>Za,Triangle:()=>mi,TriangleFanDrawMode:()=>w1,TriangleStripDrawMode:()=>S1,TrianglesDrawMode:()=>M1,TubeGeometry:()=>fr,UVMapping:()=>Dc,Uint16BufferAttribute:()=>co,Uint32BufferAttribute:()=>lo,Uint8BufferAttribute:()=>Sh,Uint8ClampedBufferAttribute:()=>wh,Uniform:()=>jh,UniformsGroup:()=>Qh,UniformsLib:()=>Wt,UniformsUtils:()=>ip,UnsignedByteType:()=>ai,UnsignedInt101111Type:()=>Uu,UnsignedInt248Type:()=>yr,UnsignedInt5999Type:()=>Lu,UnsignedIntType:()=>Oi,UnsignedShort4444Type:()=>Uc,UnsignedShort5551Type:()=>Fc,UnsignedShortType:()=>xr,VSMShadowMap:()=>Si,Vector2:()=>_t,Vector3:()=>U,Vector4:()=>Te,VectorKeyframeTrack:()=>Rs,VideoFrameTexture:()=>Ih,VideoTexture:()=>Da,WebGL3DRenderTarget:()=>_h,WebGLArrayRenderTarget:()=>yh,WebGLCoordinateSystem:()=>Bn,WebGLCubeRenderTarget:()=>_a,WebGLRenderTarget:()=>jn,WebGLRenderer:()=>Sp,WebGLUtils:()=>Om,WebGPUCoordinateSystem:()=>Ks,WebXRController:()=>ir,WireframeGeometry:()=>Ja,WrapAroundEnding:()=>no,ZeroCurvatureEnding:()=>vs,ZeroFactor:()=>xf,ZeroSlopeEnding:()=>ys,ZeroStencilOp:()=>A1,createCanvasElement:()=>ep});var cf="180",f1={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},p1={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},lf=0,Tu=1,hf=2,m1=3,g1=0,Eu=1,uf=2,Si=3,Pi=0,Tn=1,ti=2,Fi=0,_s=1,Au=2,Cu=3,Ru=4,df=5,Qi=100,ff=101,pf=102,mf=103,gf=104,xf=200,vf=201,yf=202,_f=203,ma=204,ga=205,bf=206,Mf=207,Sf=208,wf=209,Tf=210,Ef=211,Af=212,Cf=213,Rf=214,Tc=0,Ec=1,Ac=2,bs=3,Cc=4,Rc=5,Ic=6,Pc=7,Lo=0,If=1,Pf=2,Ni=0,Df=1,Lf=2,Uf=3,Ff=4,Nf=5,kf=6,Of=7,xh="attached",zf="detached",Dc=300,ki=301,rs=302,Uo=303,Fo=304,mr=306,Qr=1e3,Zn=1001,to=1002,dn=1003,Iu=1004,x1=1004,gr=1005,v1=1005,en=1006,No=1007,y1=1007,wi=1008,_1=1008,ai=1009,Pu=1010,Du=1011,xr=1012,Lc=1013,Oi=1014,Un=1015,vr=1016,Uc=1017,Fc=1018,yr=1020,Lu=35902,Uu=35899,Fu=1021,Nu=1022,Sn=1023,$s=1026,_r=1027,Nc=1028,ko=1029,ku=1030,kc=1031,b1=1032,Oc=1033,Oo=33776,zo=33777,Bo=33778,Vo=33779,zc=35840,Bc=35841,Vc=35842,Hc=35843,Gc=36196,Wc=37492,Xc=37496,qc=37808,Yc=37809,Zc=37810,Jc=37811,$c=37812,Kc=37813,jc=37814,Qc=37815,tl=37816,el=37817,nl=37818,il=37819,sl=37820,rl=37821,ol=36492,al=36494,cl=36495,ll=36283,hl=36284,ul=36285,dl=36286,Bf=2200,Vf=2201,Hf=2202,eo=2300,xa=2301,ua=2302,vs=2400,ys=2401,no=2402,fl=2500,Ou=2501,M1=0,S1=1,w1=2,Gf=3200,Wf=3201,T1=3202,E1=3203,os=0,Xf=1,zi="",Dn="srgb",Ms="srgb-linear",io="linear",Fe="srgb",A1=0,xs=7680,C1=7681,R1=7682,I1=7683,P1=34055,D1=34056,L1=5386,U1=512,F1=513,N1=514,k1=515,O1=516,z1=517,B1=518,vh=519,qf=512,Yf=513,Zf=514,zu=515,Jf=516,$f=517,Kf=518,jf=519,so=35044,V1=35048,H1=35040,G1=35045,W1=35049,X1=35041,q1=35046,Y1=35050,Z1=35042,J1="100",Bu="300 es",Bn=2e3,Ks=2001,$1={COMPUTE:"compute",RENDER:"render"},K1={PERSPECTIVE:"perspective",LINEAR:"linear",FLAT:"flat"},j1={NORMAL:"normal",CENTROID:"centroid",SAMPLE:"sample",FIRST:"first",EITHER:"either"},Kn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},_n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],o0=1234567,Js=Math.PI/180,js=180/Math.PI;function Jn(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_n[s&255]+_n[s>>8&255]+_n[s>>16&255]+_n[s>>24&255]+"-"+_n[t&255]+_n[t>>8&255]+"-"+_n[t>>16&15|64]+_n[t>>24&255]+"-"+_n[e&63|128]+_n[e>>8&255]+"-"+_n[e>>16&255]+_n[e>>24&255]+_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]).toLowerCase()}function fe(s,t,e){return Math.max(t,Math.min(e,s))}function Qf(s,t){return(s%t+t)%t}function wx(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function Tx(s,t,e){return s!==t?(e-s)/(t-s):0}function da(s,t,e){return(1-e)*s+e*t}function Ex(s,t,e,n){return da(s,t,1-Math.exp(-e*n))}function Ax(s,t=1){return t-Math.abs(Qf(s,t*2)-t)}function Cx(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Rx(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Ix(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Px(s,t){return s+Math.random()*(t-s)}function Dx(s){return s*(.5-Math.random())}function Lx(s){s!==void 0&&(o0=s);let t=o0+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ux(s){return s*Js}function Fx(s){return s*js}function Nx(s){return(s&s-1)===0&&s!==0}function kx(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Ox(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function zx(s,t,e,n,i){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),p=o((n-t)/2);switch(i){case"XYX":s.set(a*h,l*u,l*d,a*c);break;case"YZY":s.set(l*d,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*d,a*h,a*c);break;case"XZX":s.set(a*h,l*p,l*f,a*c);break;case"YXY":s.set(l*f,a*h,l*p,a*c);break;case"ZYZ":s.set(l*p,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Ln(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ye(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Q1={DEG2RAD:Js,RAD2DEG:js,generateUUID:Jn,clamp:fe,euclideanModulo:Qf,mapLinear:wx,inverseLerp:Tx,lerp:da,damp:Ex,pingpong:Ax,smoothstep:Cx,smootherstep:Rx,randInt:Ix,randFloat:Px,randFloatSpread:Dx,seededRandom:Lx,degToRad:Ux,radToDeg:Fx,isPowerOfTwo:Nx,ceilPowerOfTwo:kx,floorPowerOfTwo:Ox,setQuaternionFromProperEuler:zx,normalize:ye,denormalize:Ln},_t=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},pn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=r[o+0],f=r[o+1],p=r[o+2],g=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=p,t[e+3]=g;return}if(u!==g||l!==d||c!==f||h!==p){let m=1-a,x=l*d+c*f+h*p+u*g,v=x>=0?1:-1,y=1-x*x;if(y>Number.EPSILON){let M=Math.sqrt(y),w=Math.atan2(M,x*v);m=Math.sin(m*w)/M,a=Math.sin(a*w)/M}let _=a*v;if(l=l*m+d*_,c=c*m+f*_,h=h*m+p*_,u=u*m+g*_,m===1-a){let M=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=M,c*=M,h*=M,u*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+h*u+l*f-c*d,t[e+1]=l*p+h*d+c*u-a*f,t[e+2]=c*p+h*f+a*d-l*u,t[e+3]=h*p-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),d=l(n/2),f=l(i/2),p=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(fe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(a0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(a0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ud.copy(this).projectOnVector(t),this.sub(ud)}reflect(t){return this.sub(ud.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ud=new U,a0=new pn,xe=class s{constructor(t,e,n,i,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],g=i[0],m=i[3],x=i[6],v=i[1],y=i[4],_=i[7],M=i[2],w=i[5],T=i[8];return r[0]=o*g+a*v+l*M,r[3]=o*m+a*y+l*w,r[6]=o*x+a*_+l*T,r[1]=c*g+h*v+u*M,r[4]=c*m+h*y+u*w,r[7]=c*x+h*_+u*T,r[2]=d*g+f*v+p*M,r[5]=d*m+f*y+p*w,r[8]=d*x+f*_+p*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,p=e*u+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return t[0]=u*g,t[1]=(i*c-h*n)*g,t[2]=(a*n-i*o)*g,t[3]=d*g,t[4]=(h*e-i*l)*g,t[5]=(i*r-a*e)*g,t[6]=f*g,t[7]=(n*l-c*e)*g,t[8]=(o*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(dd.makeScale(t,e)),this}rotate(t){return this.premultiply(dd.makeRotation(-t)),this}translate(t,e){return this.premultiply(dd.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},dd=new xe;function tp(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var Bx={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};function Kr(s,t){return new Bx[s](t)}function ro(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function ep(){let s=ro("canvas");return s.style.display="block",s}var c0={};function oo(s){s in c0||(c0[s]=!0,console.warn(s))}function tm(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var l0=new xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),h0=new xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vx(){let s={enabled:!0,workingColorSpace:Ms,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Fe&&(i.r=ji(i.r),i.g=ji(i.g),i.b=ji(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Fe&&(i.r=jr(i.r),i.g=jr(i.g),i.b=jr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===zi?io:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return oo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return oo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Ms]:{primaries:t,whitePoint:n,transfer:io,toXYZ:l0,fromXYZ:h0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Dn},outputColorSpaceConfig:{drawingBufferColorSpace:Dn}},[Dn]:{primaries:t,whitePoint:n,transfer:Fe,toXYZ:l0,fromXYZ:h0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Dn}}}),s}var Ae=Vx();function ji(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function jr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Pr,va=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Pr===void 0&&(Pr=ro("canvas")),Pr.width=t.width,Pr.height=t.height;let i=Pr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Pr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ro("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=ji(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ji(e[n]/255)*255):e[n]=ji(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Hx=0,gi=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Hx++}),this.uuid=Jn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(fd(i[o].image)):r.push(fd(i[o]))}else r=fd(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function fd(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?va.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Gx=0,pd=new U,je=class s extends Kn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Zn,i=Zn,r=en,o=wi,a=Sn,l=ai,c=s.DEFAULT_ANISOTROPY,h=zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gx++}),this.uuid=Jn(),this.name="",this.source=new gi(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new _t(0,0),this.repeat=new _t(1,1),this.center=new _t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(pd).x}get height(){return this.source.getSize(pd).y}get depth(){return this.source.getSize(pd).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Dc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Qr:t.x=t.x-Math.floor(t.x);break;case Zn:t.x=t.x<0?0:1;break;case to:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Qr:t.y=t.y-Math.floor(t.y);break;case Zn:t.y=t.y<0?0:1;break;case to:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};je.DEFAULT_IMAGE=null;je.DEFAULT_MAPPING=Dc;je.DEFAULT_ANISOTROPY=1;var Te=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],g=l[2],m=l[6],x=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,_=(f+1)/2,M=(x+1)/2,w=(h+d)/4,T=(u+g)/4,E=(p+m)/4;return y>_&&y>M?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=w/n,r=T/n):_>M?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=w/i,r=E/i):M<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(M),n=T/r,i=E/r),this.set(n,i,r,e),this}let v=Math.sqrt((m-p)*(m-p)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(u-g)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this.w=fe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this.w=fe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ao=class extends Kn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e);let i={width:t,height:e,depth:n.depth},r=new je(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:en,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new gi(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},jn=class extends ao{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Qs=class extends je{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=dn,this.minFilter=dn,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},yh=class extends jn{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new Qs(null,t,e,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},tr=class extends je{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=dn,this.minFilter=dn,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},_h=class extends jn{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new tr(null,t,e,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},on=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ui.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ui.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ui.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ui):ui.fromBufferAttribute(r,o),ui.applyMatrix4(t.matrixWorld),this.expandByPoint(ui);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Rl.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Rl.copy(n.boundingBox)),Rl.applyMatrix4(t.matrixWorld),this.union(Rl)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ui),ui.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ko),Il.subVectors(this.max,Ko),Dr.subVectors(t.a,Ko),Lr.subVectors(t.b,Ko),Ur.subVectors(t.c,Ko),hs.subVectors(Lr,Dr),us.subVectors(Ur,Lr),Ns.subVectors(Dr,Ur);let e=[0,-hs.z,hs.y,0,-us.z,us.y,0,-Ns.z,Ns.y,hs.z,0,-hs.x,us.z,0,-us.x,Ns.z,0,-Ns.x,-hs.y,hs.x,0,-us.y,us.x,0,-Ns.y,Ns.x,0];return!md(e,Dr,Lr,Ur,Il)||(e=[1,0,0,0,1,0,0,0,1],!md(e,Dr,Lr,Ur,Il))?!1:(Pl.crossVectors(hs,us),e=[Pl.x,Pl.y,Pl.z],md(e,Dr,Lr,Ur,Il))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ui).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ui).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Xi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Xi=[new U,new U,new U,new U,new U,new U,new U,new U],ui=new U,Rl=new on,Dr=new U,Lr=new U,Ur=new U,hs=new U,us=new U,Ns=new U,Ko=new U,Il=new U,Pl=new U,ks=new U;function md(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){ks.fromArray(s,r);let a=i.x*Math.abs(ks.x)+i.y*Math.abs(ks.y)+i.z*Math.abs(ks.z),l=t.dot(ks),c=e.dot(ks),h=n.dot(ks);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Wx=new on,jo=new U,gd=new U,nn=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Wx.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;jo.subVectors(t,this.center);let e=jo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(jo,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(gd.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(jo.copy(t.center).add(gd)),this.expandByPoint(jo.copy(t.center).sub(gd))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},qi=new U,xd=new U,Dl=new U,ds=new U,vd=new U,Ll=new U,yd=new U,ts=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,qi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=qi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(qi.copy(this.origin).addScaledVector(this.direction,e),qi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){xd.copy(t).add(e).multiplyScalar(.5),Dl.copy(e).sub(t).normalize(),ds.copy(this.origin).sub(xd);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Dl),a=ds.dot(this.direction),l=-ds.dot(Dl),c=ds.lengthSq(),h=Math.abs(1-o*o),u,d,f,p;if(h>0)if(u=o*l-a,d=o*a-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let g=1/h;u*=g,d*=g,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(xd).addScaledVector(Dl,d),f}intersectSphere(t,e){qi.subVectors(t.center,this.origin);let n=qi.dot(this.direction),i=qi.dot(qi)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,qi)!==null}intersectTriangle(t,e,n,i,r){vd.subVectors(e,t),Ll.subVectors(n,t),yd.crossVectors(vd,Ll);let o=this.direction.dot(yd),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ds.subVectors(this.origin,t);let l=a*this.direction.dot(Ll.crossVectors(ds,Ll));if(l<0)return null;let c=a*this.direction.dot(vd.cross(ds));if(c<0||l+c>o)return null;let h=-a*ds.dot(yd);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pe=class s{constructor(t,e,n,i,r,o,a,l,c,h,u,d,f,p,g,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,h,u,d,f,p,g,m)}set(t,e,n,i,r,o,a,l,c,h,u,d,f,p,g,m){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=i,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=h,x[10]=u,x[14]=d,x[3]=f,x[7]=p,x[11]=g,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/Fr.setFromMatrixColumn(t,0).length(),r=1/Fr.setFromMatrixColumn(t,1).length(),o=1/Fr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,p=a*h,g=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+p*c,e[5]=d-g*c,e[9]=-a*l,e[2]=g-d*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,p=c*h,g=c*u;e[0]=d+g*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-p,e[6]=g+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,p=c*h,g=c*u;e[0]=d-g*a,e[4]=-o*u,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*h,e[9]=g-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,p=a*h,g=a*u;e[0]=l*h,e[4]=p*c-f,e[8]=d*c+g,e[1]=l*u,e[5]=g*c+d,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,p=a*l,g=a*c;e[0]=l*h,e[4]=g-d*u,e[8]=p*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+p,e[10]=d-g*u}else if(t.order==="XZY"){let d=o*l,f=o*c,p=a*l,g=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+g,e[5]=o*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=a*h,e[10]=g*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Xx,t,qx)}lookAt(t,e,n){let i=this.elements;return qn.subVectors(t,e),qn.lengthSq()===0&&(qn.z=1),qn.normalize(),fs.crossVectors(n,qn),fs.lengthSq()===0&&(Math.abs(n.z)===1?qn.x+=1e-4:qn.z+=1e-4,qn.normalize(),fs.crossVectors(n,qn)),fs.normalize(),Ul.crossVectors(qn,fs),i[0]=fs.x,i[4]=Ul.x,i[8]=qn.x,i[1]=fs.y,i[5]=Ul.y,i[9]=qn.y,i[2]=fs.z,i[6]=Ul.z,i[10]=qn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],g=n[6],m=n[10],x=n[14],v=n[3],y=n[7],_=n[11],M=n[15],w=i[0],T=i[4],E=i[8],b=i[12],S=i[1],A=i[5],I=i[9],N=i[13],k=i[2],O=i[6],B=i[10],q=i[14],W=i[3],at=i[7],st=i[11],ft=i[15];return r[0]=o*w+a*S+l*k+c*W,r[4]=o*T+a*A+l*O+c*at,r[8]=o*E+a*I+l*B+c*st,r[12]=o*b+a*N+l*q+c*ft,r[1]=h*w+u*S+d*k+f*W,r[5]=h*T+u*A+d*O+f*at,r[9]=h*E+u*I+d*B+f*st,r[13]=h*b+u*N+d*q+f*ft,r[2]=p*w+g*S+m*k+x*W,r[6]=p*T+g*A+m*O+x*at,r[10]=p*E+g*I+m*B+x*st,r[14]=p*b+g*N+m*q+x*ft,r[3]=v*w+y*S+_*k+M*W,r[7]=v*T+y*A+_*O+M*at,r[11]=v*E+y*I+_*B+M*st,r[15]=v*b+y*N+_*q+M*ft,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],g=t[7],m=t[11],x=t[15];return p*(+r*l*u-i*c*u-r*a*d+n*c*d+i*a*f-n*l*f)+g*(+e*l*f-e*c*d+r*o*d-i*o*f+i*c*h-r*l*h)+m*(+e*c*u-e*a*f-r*o*u+n*o*f+r*a*h-n*c*h)+x*(-i*a*h-e*l*u+e*a*d+i*o*u-n*o*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],g=t[13],m=t[14],x=t[15],v=u*m*c-g*d*c+g*l*f-a*m*f-u*l*x+a*d*x,y=p*d*c-h*m*c-p*l*f+o*m*f+h*l*x-o*d*x,_=h*g*c-p*u*c+p*a*f-o*g*f-h*a*x+o*u*x,M=p*u*l-h*g*l-p*a*d+o*g*d+h*a*m-o*u*m,w=e*v+n*y+i*_+r*M;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/w;return t[0]=v*T,t[1]=(g*d*r-u*m*r-g*i*f+n*m*f+u*i*x-n*d*x)*T,t[2]=(a*m*r-g*l*r+g*i*c-n*m*c-a*i*x+n*l*x)*T,t[3]=(u*l*r-a*d*r-u*i*c+n*d*c+a*i*f-n*l*f)*T,t[4]=y*T,t[5]=(h*m*r-p*d*r+p*i*f-e*m*f-h*i*x+e*d*x)*T,t[6]=(p*l*r-o*m*r-p*i*c+e*m*c+o*i*x-e*l*x)*T,t[7]=(o*d*r-h*l*r+h*i*c-e*d*c-o*i*f+e*l*f)*T,t[8]=_*T,t[9]=(p*u*r-h*g*r-p*n*f+e*g*f+h*n*x-e*u*x)*T,t[10]=(o*g*r-p*a*r+p*n*c-e*g*c-o*n*x+e*a*x)*T,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*f-e*a*f)*T,t[12]=M*T,t[13]=(h*g*i-p*u*i+p*n*d-e*g*d-h*n*m+e*u*m)*T,t[14]=(p*a*i-o*g*i-p*n*l+e*g*l+o*n*m-e*a*m)*T,t[15]=(o*u*i-h*a*i+h*n*l-e*u*l-o*n*d+e*a*d)*T,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,p=r*u,g=o*h,m=o*u,x=a*u,v=l*c,y=l*h,_=l*u,M=n.x,w=n.y,T=n.z;return i[0]=(1-(g+x))*M,i[1]=(f+_)*M,i[2]=(p-y)*M,i[3]=0,i[4]=(f-_)*w,i[5]=(1-(d+x))*w,i[6]=(m+v)*w,i[7]=0,i[8]=(p+y)*T,i[9]=(m-v)*T,i[10]=(1-(d+g))*T,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=Fr.set(i[0],i[1],i[2]).length(),o=Fr.set(i[4],i[5],i[6]).length(),a=Fr.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],di.copy(this);let c=1/r,h=1/o,u=1/a;return di.elements[0]*=c,di.elements[1]*=c,di.elements[2]*=c,di.elements[4]*=h,di.elements[5]*=h,di.elements[6]*=h,di.elements[8]*=u,di.elements[9]*=u,di.elements[10]*=u,e.setFromRotationMatrix(di),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=Bn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i),p,g;if(l)p=r/(o-r),g=o*r/(o-r);else if(a===Bn)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Ks)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=Bn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-i),d=-(e+t)/(e-t),f=-(n+i)/(n-i),p,g;if(l)p=1/(o-r),g=o/(o-r);else if(a===Bn)p=-2/(o-r),g=-(o+r)/(o-r);else if(a===Ks)p=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Fr=new U,di=new pe,Xx=new U(0,0,0),qx=new U(1,1,1),fs=new U,Ul=new U,qn=new U,u0=new pe,d0=new pn,Vn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-fe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(fe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-fe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(fe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return u0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(u0,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return d0.setFromEuler(this),this.setFromQuaternion(d0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vn.DEFAULT_ORDER="XYZ";var er=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Yx=0,f0=new U,Nr=new pn,Yi=new pe,Fl=new U,Qo=new U,Zx=new U,Jx=new pn,p0=new U(1,0,0),m0=new U(0,1,0),g0=new U(0,0,1),x0={type:"added"},$x={type:"removed"},kr={type:"childadded",child:null},_d={type:"childremoved",child:null},Re=class s extends Kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yx++}),this.uuid=Jn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new U,e=new Vn,n=new pn,i=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new pe},normalMatrix:{value:new xe}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new er,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Nr.setFromAxisAngle(t,e),this.quaternion.multiply(Nr),this}rotateOnWorldAxis(t,e){return Nr.setFromAxisAngle(t,e),this.quaternion.premultiply(Nr),this}rotateX(t){return this.rotateOnAxis(p0,t)}rotateY(t){return this.rotateOnAxis(m0,t)}rotateZ(t){return this.rotateOnAxis(g0,t)}translateOnAxis(t,e){return f0.copy(t).applyQuaternion(this.quaternion),this.position.add(f0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(p0,t)}translateY(t){return this.translateOnAxis(m0,t)}translateZ(t){return this.translateOnAxis(g0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Yi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Fl.copy(t):Fl.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Qo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yi.lookAt(Qo,Fl,this.up):Yi.lookAt(Fl,Qo,this.up),this.quaternion.setFromRotationMatrix(Yi),i&&(Yi.extractRotation(i.matrixWorld),Nr.setFromRotationMatrix(Yi),this.quaternion.premultiply(Nr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(x0),kr.child=t,this.dispatchEvent(kr),kr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent($x),_d.child=t,this.dispatchEvent(_d),_d.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Yi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Yi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Yi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(x0),kr.child=t,this.dispatchEvent(kr),kr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qo,t,Zx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qo,Jx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};Re.DEFAULT_UP=new U(0,1,0);Re.DEFAULT_MATRIX_AUTO_UPDATE=!0;Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var fi=new U,Zi=new U,bd=new U,Ji=new U,Or=new U,zr=new U,v0=new U,Md=new U,Sd=new U,wd=new U,Td=new Te,Ed=new Te,Ad=new Te,mi=class s{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),fi.subVectors(t,e),i.cross(fi);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){fi.subVectors(i,e),Zi.subVectors(n,e),bd.subVectors(t,e);let o=fi.dot(fi),a=fi.dot(Zi),l=fi.dot(bd),c=Zi.dot(Zi),h=Zi.dot(bd),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,p=(o*h-a*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Ji)===null?!1:Ji.x>=0&&Ji.y>=0&&Ji.x+Ji.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,Ji)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ji.x),l.addScaledVector(o,Ji.y),l.addScaledVector(a,Ji.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return Td.setScalar(0),Ed.setScalar(0),Ad.setScalar(0),Td.fromBufferAttribute(t,e),Ed.fromBufferAttribute(t,n),Ad.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Td,r.x),o.addScaledVector(Ed,r.y),o.addScaledVector(Ad,r.z),o}static isFrontFacing(t,e,n,i){return fi.subVectors(n,e),Zi.subVectors(t,e),fi.cross(Zi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return fi.subVectors(this.c,this.b),Zi.subVectors(this.a,this.b),fi.cross(Zi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;Or.subVectors(i,n),zr.subVectors(r,n),Md.subVectors(t,n);let l=Or.dot(Md),c=zr.dot(Md);if(l<=0&&c<=0)return e.copy(n);Sd.subVectors(t,i);let h=Or.dot(Sd),u=zr.dot(Sd);if(h>=0&&u<=h)return e.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Or,o);wd.subVectors(t,r);let f=Or.dot(wd),p=zr.dot(wd);if(p>=0&&f<=p)return e.copy(r);let g=f*c-l*p;if(g<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(zr,a);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return v0.subVectors(r,i),a=(u-h)/(u-h+(f-p)),e.copy(i).addScaledVector(v0,a);let x=1/(m+g+d);return o=g*x,a=d*x,e.copy(n).addScaledVector(Or,o).addScaledVector(zr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},em={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ps={h:0,s:0,l:0},Nl={h:0,s:0,l:0};function Cd(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Dn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ae.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ae.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Ae.workingColorSpace){if(t=Qf(t,1),e=fe(e,0,1),n=fe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Cd(o,r,t+1/3),this.g=Cd(o,r,t),this.b=Cd(o,r,t-1/3)}return Ae.colorSpaceToWorking(this,i),this}setStyle(t,e=Dn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Dn){let n=em[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ji(t.r),this.g=ji(t.g),this.b=ji(t.b),this}copyLinearToSRGB(t){return this.r=jr(t.r),this.g=jr(t.g),this.b=jr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Dn){return Ae.workingToColorSpace(bn.copy(this),t),Math.round(fe(bn.r*255,0,255))*65536+Math.round(fe(bn.g*255,0,255))*256+Math.round(fe(bn.b*255,0,255))}getHexString(t=Dn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ae.workingColorSpace){Ae.workingToColorSpace(bn.copy(this),e);let n=bn.r,i=bn.g,r=bn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ae.workingColorSpace){return Ae.workingToColorSpace(bn.copy(this),e),t.r=bn.r,t.g=bn.g,t.b=bn.b,t}getStyle(t=Dn){Ae.workingToColorSpace(bn.copy(this),t);let e=bn.r,n=bn.g,i=bn.b;return t!==Dn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ps),this.setHSL(ps.h+t,ps.s+e,ps.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ps),t.getHSL(Nl);let n=da(ps.h,Nl.h,e),i=da(ps.s,Nl.s,e),r=da(ps.l,Nl.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bn=new Zt;Zt.NAMES=em;var Kx=0,an=class extends Kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kx++}),this.uuid=Jn(),this.name="",this.type="Material",this.blending=_s,this.side=Pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ma,this.blendDst=ga,this.blendEquation=Qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xs,this.stencilZFail=xs,this.stencilZPass=xs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==_s&&(n.blending=this.blending),this.side!==Pi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ma&&(n.blendSrc=this.blendSrc),this.blendDst!==ga&&(n.blendDst=this.blendDst),this.blendEquation!==Qi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==bs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==vh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==xs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==xs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==xs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},_i=class extends an{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=Lo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ki=jx();function jx(){let s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:o,offsetTable:a}}function zn(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=fe(s,-65504,65504),Ki.floatView[0]=s;let t=Ki.uint32View[0],e=t>>23&511;return Ki.baseTable[e]+((t&8388607)>>Ki.shiftTable[e])}function la(s){let t=s>>10;return Ki.uint32View[0]=Ki.mantissaTable[Ki.offsetTable[t]+(s&1023)]+Ki.exponentTable[t],Ki.floatView[0]}var bh=class{static toHalfFloat(t){return zn(t)}static fromHalfFloat(t){return la(t)}},Qe=new U,kl=new _t,Qx=0,De=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Qx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=so,this.updateRanges=[],this.gpuType=Un,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)kl.fromBufferAttribute(this,e),kl.applyMatrix3(t),this.setXY(e,kl.x,kl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix3(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix4(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyNormalMatrix(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.transformDirection(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ln(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ye(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ln(e,this.array)),e}setX(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ln(e,this.array)),e}setY(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ln(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ln(e,this.array)),e}setW(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array),i=ye(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array),i=ye(i,this.array),r=ye(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==so&&(t.usage=this.usage),t}},Mh=class extends De{constructor(t,e,n){super(new Int8Array(t),e,n)}},Sh=class extends De{constructor(t,e,n){super(new Uint8Array(t),e,n)}},wh=class extends De{constructor(t,e,n){super(new Uint8ClampedArray(t),e,n)}},Th=class extends De{constructor(t,e,n){super(new Int16Array(t),e,n)}},co=class extends De{constructor(t,e,n){super(new Uint16Array(t),e,n)}},Eh=class extends De{constructor(t,e,n){super(new Int32Array(t),e,n)}},lo=class extends De{constructor(t,e,n){super(new Uint32Array(t),e,n)}},Ah=class extends De{constructor(t,e,n){super(new Uint16Array(t),e,n),this.isFloat16BufferAttribute=!0}getX(t){let e=la(this.array[t*this.itemSize]);return this.normalized&&(e=Ln(e,this.array)),e}setX(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize]=zn(e),this}getY(t){let e=la(this.array[t*this.itemSize+1]);return this.normalized&&(e=Ln(e,this.array)),e}setY(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize+1]=zn(e),this}getZ(t){let e=la(this.array[t*this.itemSize+2]);return this.normalized&&(e=Ln(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize+2]=zn(e),this}getW(t){let e=la(this.array[t*this.itemSize+3]);return this.normalized&&(e=Ln(e,this.array)),e}setW(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize+3]=zn(e),this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array)),this.array[t+0]=zn(e),this.array[t+1]=zn(n),this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array),i=ye(i,this.array)),this.array[t+0]=zn(e),this.array[t+1]=zn(n),this.array[t+2]=zn(i),this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array),i=ye(i,this.array),r=ye(r,this.array)),this.array[t+0]=zn(e),this.array[t+1]=zn(n),this.array[t+2]=zn(i),this.array[t+3]=zn(r),this}},$t=class extends De{constructor(t,e,n){super(new Float32Array(t),e,n)}},t2=0,ii=new pe,Rd=new Re,Br=new U,Yn=new on,ta=new on,un=new U,ge=class s extends Kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:t2++}),this.uuid=Jn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(tp(t)?lo:co)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new xe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ii.makeRotationFromQuaternion(t),this.applyMatrix4(ii),this}rotateX(t){return ii.makeRotationX(t),this.applyMatrix4(ii),this}rotateY(t){return ii.makeRotationY(t),this.applyMatrix4(ii),this}rotateZ(t){return ii.makeRotationZ(t),this.applyMatrix4(ii),this}translate(t,e,n){return ii.makeTranslation(t,e,n),this.applyMatrix4(ii),this}scale(t,e,n){return ii.makeScale(t,e,n),this.applyMatrix4(ii),this}lookAt(t){return Rd.lookAt(t),Rd.updateMatrix(),this.applyMatrix4(Rd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Br).negate(),this.translate(Br.x,Br.y,Br.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new $t(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new on);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];Yn.setFromBufferAttribute(r),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,Yn.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,Yn.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint(Yn.min),this.boundingBox.expandByPoint(Yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new nn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(Yn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ta.setFromBufferAttribute(a),this.morphTargetsRelative?(un.addVectors(Yn.min,ta.min),Yn.expandByPoint(un),un.addVectors(Yn.max,ta.max),Yn.expandByPoint(un)):(Yn.expandByPoint(ta.min),Yn.expandByPoint(ta.max))}Yn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)un.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(un));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)un.fromBufferAttribute(a,c),l&&(Br.fromBufferAttribute(t,c),un.add(Br)),i=Math.max(i,n.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new De(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let E=0;E<n.count;E++)a[E]=new U,l[E]=new U;let c=new U,h=new U,u=new U,d=new _t,f=new _t,p=new _t,g=new U,m=new U;function x(E,b,S){c.fromBufferAttribute(n,E),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,S),d.fromBufferAttribute(r,E),f.fromBufferAttribute(r,b),p.fromBufferAttribute(r,S),h.sub(c),u.sub(c),f.sub(d),p.sub(d);let A=1/(f.x*p.y-p.x*f.y);isFinite(A)&&(g.copy(h).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(A),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(A),a[E].add(g),a[b].add(g),a[S].add(g),l[E].add(m),l[b].add(m),l[S].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let E=0,b=v.length;E<b;++E){let S=v[E],A=S.start,I=S.count;for(let N=A,k=A+I;N<k;N+=3)x(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let y=new U,_=new U,M=new U,w=new U;function T(E){M.fromBufferAttribute(i,E),w.copy(M);let b=a[E];y.copy(b),y.sub(M.multiplyScalar(M.dot(b))).normalize(),_.crossVectors(w,b);let A=_.dot(l[E])<0?-1:1;o.setXYZW(E,y.x,y.y,y.z,A)}for(let E=0,b=v.length;E<b;++E){let S=v[E],A=S.start,I=S.count;for(let N=A,k=A+I;N<k;N+=3)T(t.getX(N+0)),T(t.getX(N+1)),T(t.getX(N+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new De(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new U,r=new U,o=new U,a=new U,l=new U,c=new U,h=new U,u=new U;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),g=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)un.fromBufferAttribute(t,e),un.normalize(),t.setXYZ(e,un.x,un.y,un.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let g=0,m=l.length;g<m;g++){a.isInterleavedBufferAttribute?f=l[g]*a.data.stride+a.offset:f=l[g]*h;for(let x=0;x<h;x++)d[p++]=c[f++]}return new De(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},y0=new pe,Os=new ts,Ol=new nn,_0=new U,zl=new U,Bl=new U,Vl=new U,Id=new U,Hl=new U,b0=new U,Gl=new U,Ge=class extends Re{constructor(t=new ge,e=new _i){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){Hl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Id.fromBufferAttribute(u,t),o?Hl.addScaledVector(Id,h):Hl.addScaledVector(Id.sub(e),h))}e.add(Hl)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ol.copy(n.boundingSphere),Ol.applyMatrix4(r),Os.copy(t.ray).recast(t.near),!(Ol.containsPoint(Os.origin)===!1&&(Os.intersectSphere(Ol,_0)===null||Os.origin.distanceToSquared(_0)>(t.far-t.near)**2))&&(y0.copy(r).invert(),Os.copy(t.ray).applyMatrix4(y0),!(n.boundingBox!==null&&Os.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Os)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,g=d.length;p<g;p++){let m=d[p],x=o[m.materialIndex],v=Math.max(m.start,f.start),y=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=v,M=y;_<M;_+=3){let w=a.getX(_),T=a.getX(_+1),E=a.getX(_+2);i=Wl(this,x,t,n,c,h,u,w,T,E),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),g=Math.min(a.count,f.start+f.count);for(let m=p,x=g;m<x;m+=3){let v=a.getX(m),y=a.getX(m+1),_=a.getX(m+2);i=Wl(this,o,t,n,c,h,u,v,y,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,g=d.length;p<g;p++){let m=d[p],x=o[m.materialIndex],v=Math.max(m.start,f.start),y=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=v,M=y;_<M;_+=3){let w=_,T=_+1,E=_+2;i=Wl(this,x,t,n,c,h,u,w,T,E),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let m=p,x=g;m<x;m+=3){let v=m,y=m+1,_=m+2;i=Wl(this,o,t,n,c,h,u,v,y,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function e2(s,t,e,n,i,r,o,a){let l;if(t.side===Tn?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===Pi,a),l===null)return null;Gl.copy(a),Gl.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Gl);return c<e.near||c>e.far?null:{distance:c,point:Gl.clone(),object:s}}function Wl(s,t,e,n,i,r,o,a,l,c){s.getVertexPosition(a,zl),s.getVertexPosition(l,Bl),s.getVertexPosition(c,Vl);let h=e2(s,t,e,n,zl,Bl,Vl,b0);if(h){let u=new U;mi.getBarycoord(b0,zl,Bl,Vl,u),i&&(h.uv=mi.getInterpolatedAttribute(i,a,l,c,u,new _t)),r&&(h.uv1=mi.getInterpolatedAttribute(r,a,l,c,u,new _t)),o&&(h.normal=mi.getInterpolatedAttribute(o,a,l,c,u,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new U,materialIndex:0};mi.getNormal(zl,Bl,Vl,d.normal),h.face=d,h.barycoord=u}return h}var ri=class s extends ge{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,i,o,2),p("x","z","y",1,-1,t,n,-e,i,o,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(u,2));function p(g,m,x,v,y,_,M,w,T,E,b){let S=_/T,A=M/E,I=_/2,N=M/2,k=w/2,O=T+1,B=E+1,q=0,W=0,at=new U;for(let st=0;st<B;st++){let ft=st*A-N;for(let Nt=0;Nt<O;Nt++){let Kt=Nt*S-I;at[g]=Kt*v,at[m]=ft*y,at[x]=k,c.push(at.x,at.y,at.z),at[g]=0,at[m]=0,at[x]=w>0?1:-1,h.push(at.x,at.y,at.z),u.push(Nt/T),u.push(1-st/E),q+=1}}for(let st=0;st<E;st++)for(let ft=0;ft<T;ft++){let Nt=d+ft+O*st,Kt=d+ft+O*(st+1),se=d+(ft+1)+O*(st+1),Ot=d+(ft+1)+O*st;l.push(Nt,Kt,Ot),l.push(Kt,se,Ot),W+=6}a.addGroup(f,W,b),f+=W,d+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function br(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function En(s){let t={};for(let e=0;e<s.length;e++){let n=br(s[e]);for(let i in n)t[i]=n[i]}return t}function n2(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function np(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ae.workingColorSpace}var ip={clone:br,merge:En},i2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,s2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,wn=class extends an{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=i2,this.fragmentShader=s2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=br(t.uniforms),this.uniformsGroups=n2(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},nr=class extends Re{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=Bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ms=new U,M0=new _t,S0=new _t,tn=class extends nr{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=js*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Js*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return js*2*Math.atan(Math.tan(Js*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ms.x,ms.y).multiplyScalar(-t/ms.z),ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ms.x,ms.y).multiplyScalar(-t/ms.z)}getViewSize(t,e){return this.getViewBounds(t,M0,S0),e.subVectors(S0,M0)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Js*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Vr=-90,Hr=1,ya=class extends Re{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new tn(Vr,Hr,t,e);i.layers=this.layers,this.add(i);let r=new tn(Vr,Hr,t,e);r.layers=this.layers,this.add(r);let o=new tn(Vr,Hr,t,e);o.layers=this.layers,this.add(o);let a=new tn(Vr,Hr,t,e);a.layers=this.layers,this.add(a);let l=new tn(Vr,Hr,t,e);l.layers=this.layers,this.add(l);let c=new tn(Vr,Hr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Bn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ks)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ss=class extends je{constructor(t=[],e=ki,n,i,r,o,a,l,c,h){super(t,e,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},_a=class extends jn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Ss(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new ri(5,5,5),r=new wn({name:"CubemapFromEquirect",uniforms:br(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Tn,blending:Fi});r.uniforms.tEquirect.value=e;let o=new Ge(i,r),a=e.minFilter;return e.minFilter===wi&&(e.minFilter=en),new ya(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},xi=class extends Re{constructor(){super(),this.isGroup=!0,this.type="Group"}},r2={type:"move"},ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let g of t.hand.values()){let m=e.getJointPose(g,n),x=this._getHandJoint(c,g);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(r2)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new xi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},ba=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Zt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Ma=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Zt(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Sa=class extends Re{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vn,this.environmentIntensity=1,this.environmentRotation=new Vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},sr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=so,this.updateRanges=[],this.version=0,this.uuid=Jn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Jn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Jn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Pn=new U,ws=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Pn.fromBufferAttribute(this,e),Pn.applyMatrix4(t),this.setXYZ(e,Pn.x,Pn.y,Pn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Pn.fromBufferAttribute(this,e),Pn.applyNormalMatrix(t),this.setXYZ(e,Pn.x,Pn.y,Pn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Pn.fromBufferAttribute(this,e),Pn.transformDirection(t),this.setXYZ(e,Pn.x,Pn.y,Pn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Ln(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ye(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ye(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ln(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ln(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ln(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ln(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array),i=ye(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array),i=ye(i,this.array),r=ye(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new De(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ho=class extends an{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Gr,ea=new U,Wr=new U,Xr=new U,qr=new _t,na=new _t,nm=new pe,Xl=new U,ia=new U,ql=new U,w0=new _t,Pd=new _t,T0=new _t,wa=class extends Re{constructor(t=new ho){if(super(),this.isSprite=!0,this.type="Sprite",Gr===void 0){Gr=new ge;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new sr(e,5);Gr.setIndex([0,1,2,0,2,3]),Gr.setAttribute("position",new ws(n,3,0,!1)),Gr.setAttribute("uv",new ws(n,2,3,!1))}this.geometry=Gr,this.material=t,this.center=new _t(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Wr.setFromMatrixScale(this.matrixWorld),nm.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Xr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Wr.multiplyScalar(-Xr.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;Yl(Xl.set(-.5,-.5,0),Xr,o,Wr,i,r),Yl(ia.set(.5,-.5,0),Xr,o,Wr,i,r),Yl(ql.set(.5,.5,0),Xr,o,Wr,i,r),w0.set(0,0),Pd.set(1,0),T0.set(1,1);let a=t.ray.intersectTriangle(Xl,ia,ql,!1,ea);if(a===null&&(Yl(ia.set(-.5,.5,0),Xr,o,Wr,i,r),Pd.set(0,1),a=t.ray.intersectTriangle(Xl,ql,ia,!1,ea),a===null))return;let l=t.ray.origin.distanceTo(ea);l<t.near||l>t.far||e.push({distance:l,point:ea.clone(),uv:mi.getInterpolation(ea,Xl,ia,ql,w0,Pd,T0,new _t),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Yl(s,t,e,n,i,r){qr.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(na.x=r*qr.x-i*qr.y,na.y=i*qr.x+r*qr.y):na.copy(qr),s.copy(t),s.x+=na.x,s.y+=na.y,s.applyMatrix4(nm)}var Zl=new U,E0=new U,Ta=class extends Re{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0}copy(t){super.copy(t,!1);let e=t.levels;for(let n=0,i=e.length;n<i;n++){let r=e[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=t.autoUpdate,this}addLevel(t,e=0,n=0){e=Math.abs(e);let i=this.levels,r;for(r=0;r<i.length&&!(e<i[r].distance);r++);return i.splice(r,0,{distance:e,hysteresis:n,object:t}),this.add(t),this}removeLevel(t){let e=this.levels;for(let n=0;n<e.length;n++)if(e[n].distance===t){let i=e.splice(n,1);return this.remove(i[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(t){let e=this.levels;if(e.length>0){let n,i;for(n=1,i=e.length;n<i;n++){let r=e[n].distance;if(e[n].object.visible&&(r-=r*e[n].hysteresis),t<r)break}return e[n-1].object}return null}raycast(t,e){if(this.levels.length>0){Zl.setFromMatrixPosition(this.matrixWorld);let i=t.ray.origin.distanceTo(Zl);this.getObjectForDistance(i).raycast(t,e)}}update(t){let e=this.levels;if(e.length>1){Zl.setFromMatrixPosition(t.matrixWorld),E0.setFromMatrixPosition(this.matrixWorld);let n=Zl.distanceTo(E0)/t.zoom;e[0].object.visible=!0;let i,r;for(i=1,r=e.length;i<r;i++){let o=e[i].distance;if(e[i].object.visible&&(o-=o*e[i].hysteresis),n>=o)e[i-1].object.visible=!1,e[i].object.visible=!0;else break}for(this._currentLevel=i-1;i<r;i++)e[i].object.visible=!1}}toJSON(t){let e=super.toJSON(t);this.autoUpdate===!1&&(e.object.autoUpdate=!1),e.object.levels=[];let n=this.levels;for(let i=0,r=n.length;i<r;i++){let o=n[i];e.object.levels.push({object:o.object.uuid,distance:o.distance,hysteresis:o.hysteresis})}return e}},A0=new U,C0=new Te,R0=new Te,o2=new U,I0=new pe,Jl=new U,Dd=new nn,P0=new pe,Ld=new ts,Ea=class extends Ge{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=xh,this.bindMatrix=new pe,this.bindMatrixInverse=new pe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new on),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Jl),this.boundingBox.expandByPoint(Jl)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new nn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Jl),this.boundingSphere.expandByPoint(Jl)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Dd.copy(this.boundingSphere),Dd.applyMatrix4(i),t.ray.intersectsSphere(Dd)!==!1&&(P0.copy(i).invert(),Ld.copy(t.ray).applyMatrix4(P0),!(this.boundingBox!==null&&Ld.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Ld)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Te,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===xh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===zf?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;C0.fromBufferAttribute(i.attributes.skinIndex,t),R0.fromBufferAttribute(i.attributes.skinWeight,t),A0.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=R0.getComponent(r);if(o!==0){let a=C0.getComponent(r);I0.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(o2.copy(A0).applyMatrix4(I0),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},uo=class extends Re{constructor(){super(),this.isBone=!0,this.type="Bone"}},$n=class extends je{constructor(t=null,e=1,n=1,i,r,o,a,l,c=dn,h=dn,u,d){super(null,o,a,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},D0=new pe,a2=new pe,Aa=class s{constructor(t=[],e=[]){this.uuid=Jn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new pe)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new pe;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:a2;D0.multiplyMatrices(a,e[r]),D0.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new $n(e,t,t,Sn,Un);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new uo),this.bones.push(o),this.boneInverses.push(new pe().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){let o=e[i];t.bones.push(o.uuid);let a=n[i];t.boneInverses.push(a.toArray())}return t}},es=class extends De{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Yr=new pe,L0=new pe,$l=[],U0=new on,c2=new pe,sa=new Ge,ra=new nn,rr=class extends Ge{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new es(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,c2)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new on),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Yr),U0.copy(t.boundingBox).applyMatrix4(Yr),this.boundingBox.union(U0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new nn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Yr),ra.copy(t.boundingSphere).applyMatrix4(Yr),this.boundingSphere.union(ra)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(sa.geometry=this.geometry,sa.material=this.material,sa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ra.copy(this.boundingSphere),ra.applyMatrix4(n),t.ray.intersectsSphere(ra)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Yr),L0.multiplyMatrices(n,Yr),sa.matrixWorld=L0,sa.raycast(t,$l);for(let o=0,a=$l.length;o<a;o++){let l=$l[o];l.instanceId=r,l.object=this,e.push(l)}$l.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new es(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new $n(new Float32Array(i*this.count),i,this.count,Nc,Un));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ud=new U,l2=new U,h2=new xe,pi=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Ud.subVectors(n,e).cross(l2.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Ud),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||h2.getNormalMatrix(t),i=this.coplanarPoint(Ud).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},zs=new nn,u2=new _t(.5,.5),Kl=new U,ns=class{constructor(t=new pi,e=new pi,n=new pi,i=new pi,r=new pi,o=new pi){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Bn,n=!1){let i=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],g=r[9],m=r[10],x=r[11],v=r[12],y=r[13],_=r[14],M=r[15];if(i[0].setComponents(c-o,f-h,x-p,M-v).normalize(),i[1].setComponents(c+o,f+h,x+p,M+v).normalize(),i[2].setComponents(c+a,f+u,x+g,M+y).normalize(),i[3].setComponents(c-a,f-u,x-g,M-y).normalize(),n)i[4].setComponents(l,d,m,_).normalize(),i[5].setComponents(c-l,f-d,x-m,M-_).normalize();else if(i[4].setComponents(c-l,f-d,x-m,M-_).normalize(),e===Bn)i[5].setComponents(c+l,f+d,x+m,M+_).normalize();else if(e===Ks)i[5].setComponents(l,d,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),zs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),zs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(zs)}intersectsSprite(t){zs.center.set(0,0,0);let e=u2.distanceTo(t.center);return zs.radius=.7071067811865476+e,zs.applyMatrix4(t.matrixWorld),this.intersectsSphere(zs)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Kl.x=i.normal.x>0?t.max.x:t.min.x,Kl.y=i.normal.y>0?t.max.y:t.min.y,Kl.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Kl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ri=new pe,Ii=new ns,Ca=class s{constructor(){this.coordinateSystem=Bn}intersectsObject(t,e){if(!e.isArrayCamera||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let i=e.cameras[n];if(Ri.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Ii.setFromProjectionMatrix(Ri,i.coordinateSystem,i.reversedDepth),Ii.intersectsObject(t))return!0}return!1}intersectsSprite(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let i=e.cameras[n];if(Ri.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Ii.setFromProjectionMatrix(Ri,i.coordinateSystem,i.reversedDepth),Ii.intersectsSprite(t))return!0}return!1}intersectsSphere(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let i=e.cameras[n];if(Ri.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Ii.setFromProjectionMatrix(Ri,i.coordinateSystem,i.reversedDepth),Ii.intersectsSphere(t))return!0}return!1}intersectsBox(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let i=e.cameras[n];if(Ri.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Ii.setFromProjectionMatrix(Ri,i.coordinateSystem,i.reversedDepth),Ii.intersectsBox(t))return!0}return!1}containsPoint(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let i=e.cameras[n];if(Ri.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Ii.setFromProjectionMatrix(Ri,i.coordinateSystem,i.reversedDepth),Ii.containsPoint(t))return!0}return!1}clone(){return new s}};function Fd(s,t){return s-t}function d2(s,t){return s.z-t.z}function f2(s,t){return t.z-s.z}var Jd=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,n,i){let r=this.pool,o=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let a=r[this.index];o.push(a),this.index++,a.start=t,a.count=e,a.z=n,a.index=i}reset(){this.list.length=0,this.index=0}},On=new pe,p2=new Zt(1,1,1),F0=new ns,m2=new Ca,jl=new on,Bs=new nn,oa=new U,N0=new U,g2=new U,Nd=new Jd,Mn=new Ge,Ql=[];function x2(s,t,e=0){let n=t.itemSize;if(s.isInterleavedBufferAttribute||s.array.constructor!==t.array.constructor){let i=s.count;for(let r=0;r<i;r++)for(let o=0;o<n;o++)t.setComponent(r+e,o,s.getComponent(r,o))}else t.array.set(s.array,e*n);t.needsUpdate=!0}function Vs(s,t){if(s.constructor!==t.constructor){let e=Math.min(s.length,t.length);for(let n=0;n<e;n++)t[n]=s[n]}else{let e=Math.min(s.length,t.length);t.set(new s.constructor(s.buffer,0,e))}}var Ra=class extends Ge{constructor(t,e,n=e*2,i){super(new ge,i),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=t,this._maxVertexCount=e,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(t),this._multiDrawStarts=new Int32Array(t),this._multiDrawCount=0,this._multiDrawInstances=null,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let t=Math.sqrt(this._maxInstanceCount*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4),n=new $n(e,t,t,Sn,Un);this._matricesTexture=n}_initIndirectTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Uint32Array(t*t),n=new $n(e,t,t,ko,Oi);this._indirectTexture=n}_initColorsTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Float32Array(t*t*4).fill(1),n=new $n(e,t,t,Sn,Un);n.colorSpace=Ae.workingColorSpace,this._colorsTexture=n}_initializeGeometry(t){let e=this.geometry,n=this._maxVertexCount,i=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in t.attributes){let o=t.getAttribute(r),{array:a,itemSize:l,normalized:c}=o,h=new a.constructor(n*l),u=new De(h,l,c);e.setAttribute(r,u)}if(t.getIndex()!==null){let r=n>65535?new Uint32Array(i):new Uint16Array(i);e.setIndex(new De(r,1))}this._geometryInitialized=!0}}_validateGeometry(t){let e=this.geometry;if(!!t.getIndex()!=!!e.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in e.attributes){if(!t.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let i=t.getAttribute(n),r=e.getAttribute(n);if(i.itemSize!==r.itemSize||i.normalized!==r.normalized)throw new Error("THREE.BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}validateInstanceId(t){let e=this._instanceInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${t}. Instance is either out of range or has been deleted.`)}validateGeometryId(t){let e=this._geometryInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${t}. Geometry is either out of range or has been deleted.`)}setCustomSort(t){return this.customSort=t,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new on);let t=this.boundingBox,e=this._instanceInfo;t.makeEmpty();for(let n=0,i=e.length;n<i;n++){if(e[n].active===!1)continue;let r=e[n].geometryIndex;this.getMatrixAt(n,On),this.getBoundingBoxAt(r,jl).applyMatrix4(On),t.union(jl)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new nn);let t=this.boundingSphere,e=this._instanceInfo;t.makeEmpty();for(let n=0,i=e.length;n<i;n++){if(e[n].active===!1)continue;let r=e[n].geometryIndex;this.getMatrixAt(n,On),this.getBoundingSphereAt(r,Bs).applyMatrix4(On),t.union(Bs)}}addInstance(t){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:t},i=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(Fd),i=this._availableInstanceIds.shift(),this._instanceInfo[i]=n):(i=this._instanceInfo.length,this._instanceInfo.push(n));let r=this._matricesTexture;On.identity().toArray(r.image.data,i*16),r.needsUpdate=!0;let o=this._colorsTexture;return o&&(p2.toArray(o.image.data,i*4),o.needsUpdate=!0),this._visibilityChanged=!0,i}addGeometry(t,e=-1,n=-1){this._initializeGeometry(t),this._validateGeometry(t);let i={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;i.vertexStart=this._nextVertexStart,i.reservedVertexCount=e===-1?t.getAttribute("position").count:e;let o=t.getIndex();if(o!==null&&(i.indexStart=this._nextIndexStart,i.reservedIndexCount=n===-1?o.count:n),i.indexStart!==-1&&i.indexStart+i.reservedIndexCount>this._maxIndexCount||i.vertexStart+i.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(Fd),l=this._availableGeometryIds.shift(),r[l]=i):(l=this._geometryCount,this._geometryCount++,r.push(i)),this.setGeometryAt(l,t),this._nextIndexStart=i.indexStart+i.reservedIndexCount,this._nextVertexStart=i.vertexStart+i.reservedVertexCount,l}setGeometryAt(t,e){if(t>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(e);let n=this.geometry,i=n.getIndex()!==null,r=n.getIndex(),o=e.getIndex(),a=this._geometryInfo[t];if(i&&o.count>a.reservedIndexCount||e.attributes.position.count>a.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let l=a.vertexStart,c=a.reservedVertexCount;a.vertexCount=e.getAttribute("position").count;for(let h in n.attributes){let u=e.getAttribute(h),d=n.getAttribute(h);x2(u,d,l);let f=u.itemSize;for(let p=u.count,g=c;p<g;p++){let m=l+p;for(let x=0;x<f;x++)d.setComponent(m,x,0)}d.needsUpdate=!0,d.addUpdateRange(l*f,c*f)}if(i){let h=a.indexStart,u=a.reservedIndexCount;a.indexCount=e.getIndex().count;for(let d=0;d<o.count;d++)r.setX(h+d,l+o.getX(d));for(let d=o.count,f=u;d<f;d++)r.setX(h+d,l);r.needsUpdate=!0,r.addUpdateRange(h,a.reservedIndexCount)}return a.start=i?a.indexStart:a.vertexStart,a.count=i?a.indexCount:a.vertexCount,a.boundingBox=null,e.boundingBox!==null&&(a.boundingBox=e.boundingBox.clone()),a.boundingSphere=null,e.boundingSphere!==null&&(a.boundingSphere=e.boundingSphere.clone()),this._visibilityChanged=!0,t}deleteGeometry(t){let e=this._geometryInfo;if(t>=e.length||e[t].active===!1)return this;let n=this._instanceInfo;for(let i=0,r=n.length;i<r;i++)n[i].active&&n[i].geometryIndex===t&&this.deleteInstance(i);return e[t].active=!1,this._availableGeometryIds.push(t),this._visibilityChanged=!0,this}deleteInstance(t){return this.validateInstanceId(t),this._instanceInfo[t].active=!1,this._availableInstanceIds.push(t),this._visibilityChanged=!0,this}optimize(){let t=0,e=0,n=this._geometryInfo,i=n.map((o,a)=>a).sort((o,a)=>n[o].vertexStart-n[a].vertexStart),r=this.geometry;for(let o=0,a=n.length;o<a;o++){let l=i[o],c=n[l];if(c.active!==!1){if(r.index!==null){if(c.indexStart!==e){let{indexStart:h,vertexStart:u,reservedIndexCount:d}=c,f=r.index,p=f.array,g=t-u;for(let m=h;m<h+d;m++)p[m]=p[m]+g;f.array.copyWithin(e,h,h+d),f.addUpdateRange(e,d),c.indexStart=e}e+=c.reservedIndexCount}if(c.vertexStart!==t){let{vertexStart:h,reservedVertexCount:u}=c,d=r.attributes;for(let f in d){let p=d[f],{array:g,itemSize:m}=p;g.copyWithin(t*m,h*m,(h+u)*m),p.addUpdateRange(t*m,u*m)}c.vertexStart=t}t+=c.reservedVertexCount,c.start=r.index?c.indexStart:c.vertexStart,this._nextIndexStart=r.index?c.indexStart+c.reservedIndexCount:0,this._nextVertexStart=c.vertexStart+c.reservedVertexCount}}return this}getBoundingBoxAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[t];if(i.boundingBox===null){let r=new on,o=n.index,a=n.attributes.position;for(let l=i.start,c=i.start+i.count;l<c;l++){let h=l;o&&(h=o.getX(h)),r.expandByPoint(oa.fromBufferAttribute(a,h))}i.boundingBox=r}return e.copy(i.boundingBox),e}getBoundingSphereAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[t];if(i.boundingSphere===null){let r=new nn;this.getBoundingBoxAt(t,jl),jl.getCenter(r.center);let o=n.index,a=n.attributes.position,l=0;for(let c=i.start,h=i.start+i.count;c<h;c++){let u=c;o&&(u=o.getX(u)),oa.fromBufferAttribute(a,u),l=Math.max(l,r.center.distanceToSquared(oa))}r.radius=Math.sqrt(l),i.boundingSphere=r}return e.copy(i.boundingSphere),e}setMatrixAt(t,e){this.validateInstanceId(t);let n=this._matricesTexture,i=this._matricesTexture.image.data;return e.toArray(i,t*16),n.needsUpdate=!0,this}getMatrixAt(t,e){return this.validateInstanceId(t),e.fromArray(this._matricesTexture.image.data,t*16)}setColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null&&this._initColorsTexture(),e.toArray(this._colorsTexture.image.data,t*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(t,e){return this.validateInstanceId(t),e.fromArray(this._colorsTexture.image.data,t*4)}setVisibleAt(t,e){return this.validateInstanceId(t),this._instanceInfo[t].visible===e?this:(this._instanceInfo[t].visible=e,this._visibilityChanged=!0,this)}getVisibleAt(t){return this.validateInstanceId(t),this._instanceInfo[t].visible}setGeometryIdAt(t,e){return this.validateInstanceId(t),this.validateGeometryId(e),this._instanceInfo[t].geometryIndex=e,this}getGeometryIdAt(t){return this.validateInstanceId(t),this._instanceInfo[t].geometryIndex}getGeometryRangeAt(t,e={}){this.validateGeometryId(t);let n=this._geometryInfo[t];return e.vertexStart=n.vertexStart,e.vertexCount=n.vertexCount,e.reservedVertexCount=n.reservedVertexCount,e.indexStart=n.indexStart,e.indexCount=n.indexCount,e.reservedIndexCount=n.reservedIndexCount,e.start=n.start,e.count=n.count,e}setInstanceCount(t){let e=this._availableInstanceIds,n=this._instanceInfo;for(e.sort(Fd);e[e.length-1]===n.length-1;)n.pop(),e.pop();if(t<n.length)throw new Error(`BatchedMesh: Instance ids outside the range ${t} are being used. Cannot shrink instance count.`);let i=new Int32Array(t),r=new Int32Array(t);Vs(this._multiDrawCounts,i),Vs(this._multiDrawStarts,r),this._multiDrawCounts=i,this._multiDrawStarts=r,this._maxInstanceCount=t;let o=this._indirectTexture,a=this._matricesTexture,l=this._colorsTexture;o.dispose(),this._initIndirectTexture(),Vs(o.image.data,this._indirectTexture.image.data),a.dispose(),this._initMatricesTexture(),Vs(a.image.data,this._matricesTexture.image.data),l&&(l.dispose(),this._initColorsTexture(),Vs(l.image.data,this._colorsTexture.image.data))}setGeometrySize(t,e){let n=[...this._geometryInfo].filter(a=>a.active);if(Math.max(...n.map(a=>a.vertexStart+a.reservedVertexCount))>t)throw new Error(`BatchedMesh: Geometry vertex values are being used outside the range ${e}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(l=>l.indexStart+l.reservedIndexCount))>e)throw new Error(`BatchedMesh: Geometry index values are being used outside the range ${e}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=t,this._maxIndexCount=e,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new ge,this._initializeGeometry(r));let o=this.geometry;r.index&&Vs(r.index.array,o.index.array);for(let a in r.attributes)Vs(r.attributes[a].array,o.attributes[a].array)}raycast(t,e){let n=this._instanceInfo,i=this._geometryInfo,r=this.matrixWorld,o=this.geometry;Mn.material=this.material,Mn.geometry.index=o.index,Mn.geometry.attributes=o.attributes,Mn.geometry.boundingBox===null&&(Mn.geometry.boundingBox=new on),Mn.geometry.boundingSphere===null&&(Mn.geometry.boundingSphere=new nn);for(let a=0,l=n.length;a<l;a++){if(!n[a].visible||!n[a].active)continue;let c=n[a].geometryIndex,h=i[c];Mn.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(a,Mn.matrixWorld).premultiply(r),this.getBoundingBoxAt(c,Mn.geometry.boundingBox),this.getBoundingSphereAt(c,Mn.geometry.boundingSphere),Mn.raycast(t,Ql);for(let u=0,d=Ql.length;u<d;u++){let f=Ql[u];f.object=this,f.batchId=a,e.push(f)}Ql.length=0}Mn.material=null,Mn.geometry.index=null,Mn.geometry.attributes={},Mn.geometry.setDrawRange(0,1/0)}copy(t){return super.copy(t),this.geometry=t.geometry.clone(),this.perObjectFrustumCulled=t.perObjectFrustumCulled,this.sortObjects=t.sortObjects,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this._geometryInfo=t._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox!==null?e.boundingBox.clone():null,boundingSphere:e.boundingSphere!==null?e.boundingSphere.clone():null})),this._instanceInfo=t._instanceInfo.map(e=>({...e})),this._availableInstanceIds=t._availableInstanceIds.slice(),this._availableGeometryIds=t._availableGeometryIds.slice(),this._nextIndexStart=t._nextIndexStart,this._nextVertexStart=t._nextVertexStart,this._geometryCount=t._geometryCount,this._maxInstanceCount=t._maxInstanceCount,this._maxVertexCount=t._maxVertexCount,this._maxIndexCount=t._maxIndexCount,this._geometryInitialized=t._geometryInitialized,this._multiDrawCounts=t._multiDrawCounts.slice(),this._multiDrawStarts=t._multiDrawStarts.slice(),this._indirectTexture=t._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=t._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=t._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null)}onBeforeRender(t,e,n,i,r){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let o=i.getIndex(),a=o===null?1:o.array.BYTES_PER_ELEMENT,l=this._instanceInfo,c=this._multiDrawStarts,h=this._multiDrawCounts,u=this._geometryInfo,d=this.perObjectFrustumCulled,f=this._indirectTexture,p=f.image.data,g=n.isArrayCamera?m2:F0;d&&!n.isArrayCamera&&(On.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(this.matrixWorld),F0.setFromProjectionMatrix(On,n.coordinateSystem,n.reversedDepth));let m=0;if(this.sortObjects){On.copy(this.matrixWorld).invert(),oa.setFromMatrixPosition(n.matrixWorld).applyMatrix4(On),N0.set(0,0,-1).transformDirection(n.matrixWorld).transformDirection(On);for(let y=0,_=l.length;y<_;y++)if(l[y].visible&&l[y].active){let M=l[y].geometryIndex;this.getMatrixAt(y,On),this.getBoundingSphereAt(M,Bs).applyMatrix4(On);let w=!1;if(d&&(w=!g.intersectsSphere(Bs,n)),!w){let T=u[M],E=g2.subVectors(Bs.center,oa).dot(N0);Nd.push(T.start,T.count,E,y)}}let x=Nd.list,v=this.customSort;v===null?x.sort(r.transparent?f2:d2):v.call(this,x,n);for(let y=0,_=x.length;y<_;y++){let M=x[y];c[m]=M.start*a,h[m]=M.count,p[m]=M.index,m++}Nd.reset()}else for(let x=0,v=l.length;x<v;x++)if(l[x].visible&&l[x].active){let y=l[x].geometryIndex,_=!1;if(d&&(this.getMatrixAt(x,On),this.getBoundingSphereAt(y,Bs).applyMatrix4(On),_=!g.intersectsSphere(Bs,n)),!_){let M=u[y];c[m]=M.start*a,h[m]=M.count,p[m]=x,m++}}f.needsUpdate=!0,this._multiDrawCount=m,this._visibilityChanged=!1}onBeforeShadow(t,e,n,i,r,o){this.onBeforeRender(t,null,i,r,o)}},fn=class extends an{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Zt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ch=new U,Rh=new U,k0=new pe,aa=new ts,th=new nn,kd=new U,O0=new U,bi=class extends Re{constructor(t=new ge,e=new fn){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Ch.fromBufferAttribute(e,i-1),Rh.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Ch.distanceTo(Rh);t.setAttribute("lineDistance",new $t(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),th.copy(n.boundingSphere),th.applyMatrix4(i),th.radius+=r,t.ray.intersectsSphere(th)===!1)return;k0.copy(i).invert(),aa.copy(t.ray).applyMatrix4(k0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let g=f,m=p-1;g<m;g+=c){let x=h.getX(g),v=h.getX(g+1),y=eh(this,t,aa,l,x,v,g);y&&e.push(y)}if(this.isLineLoop){let g=h.getX(p-1),m=h.getX(f),x=eh(this,t,aa,l,g,m,p-1);x&&e.push(x)}}else{let f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let g=f,m=p-1;g<m;g+=c){let x=eh(this,t,aa,l,g,g+1,g);x&&e.push(x)}if(this.isLineLoop){let g=eh(this,t,aa,l,p-1,f,p-1);g&&e.push(g)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function eh(s,t,e,n,i,r,o){let a=s.geometry.attributes.position;if(Ch.fromBufferAttribute(a,i),Rh.fromBufferAttribute(a,r),e.distanceSqToSegment(Ch,Rh,kd,O0)>n)return;kd.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(kd);if(!(c<t.near||c>t.far))return{distance:c,point:O0.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var z0=new U,B0=new U,Qn=class extends bi{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)z0.fromBufferAttribute(e,i),B0.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+z0.distanceTo(B0);t.setAttribute("lineDistance",new $t(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ia=class extends bi{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},fo=class extends an{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},V0=new pe,$d=new ts,nh=new nn,ih=new U,Pa=class extends Re{constructor(t=new ge,e=new fo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),nh.copy(n.boundingSphere),nh.applyMatrix4(i),nh.radius+=r,t.ray.intersectsSphere(nh)===!1)return;V0.copy(i).invert(),$d.copy(t.ray).applyMatrix4(V0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=d,g=f;p<g;p++){let m=c.getX(p);ih.fromBufferAttribute(u,m),H0(ih,m,l,i,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let p=d,g=f;p<g;p++)ih.fromBufferAttribute(u,p),H0(ih,p,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function H0(s,t,e,n,i,r,o){let a=$d.distanceSqToPoint(s);if(a<e){let l=new U;$d.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Da=class extends je{constructor(t,e,n,i,r=en,o=en,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let h=this;function u(){h.needsUpdate=!0,h._requestVideoFrameCallbackId=t.requestVideoFrameCallback(u)}"requestVideoFrameCallback"in t&&(this._requestVideoFrameCallbackId=t.requestVideoFrameCallback(u))}clone(){return new this.constructor(this.image).copy(this)}update(){let t=this.image;"requestVideoFrameCallback"in t===!1&&t.readyState>=t.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),super.dispose()}},Ih=class extends Da{constructor(t,e,n,i,r,o,a,l){super({},t,e,n,i,r,o,a,l),this.isVideoFrameTexture=!0}update(){}clone(){return new this.constructor().copy(this)}setFrame(t){this.image=t,this.needsUpdate=!0}},Ph=class extends je{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=dn,this.minFilter=dn,this.generateMipmaps=!1,this.needsUpdate=!0}},or=class extends je{constructor(t,e,n,i,r,o,a,l,c,h,u,d){super(null,o,a,l,c,h,i,r,u,d),this.isCompressedTexture=!0,this.image={width:e,height:n},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}},Dh=class extends or{constructor(t,e,n,i,r,o){super(t,e,n,r,o),this.isCompressedArrayTexture=!0,this.image.depth=i,this.wrapR=Zn,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Lh=class extends or{constructor(t,e,n){super(void 0,t[0].width,t[0].height,e,n,ki),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=t}},Uh=class extends je{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},po=class extends je{constructor(t,e,n=Oi,i,r,o,a=dn,l=dn,c,h=$s,u=1){if(h!==$s&&h!==_r)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new gi(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},mo=class extends je{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},La=class s extends ge{constructor(t=1,e=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=e/2,u=Math.PI/2*t,d=e,f=2*u+d,p=n*2+r,g=i+1,m=new U,x=new U;for(let v=0;v<=p;v++){let y=0,_=0,M=0,w=0;if(v<=n){let b=v/n,S=b*Math.PI/2;_=-h-t*Math.cos(S),M=t*Math.sin(S),w=-t*Math.cos(S),y=b*u}else if(v<=n+r){let b=(v-n)/r;_=-h+b*e,M=t,w=0,y=u+b*d}else{let b=(v-n-r)/n,S=b*Math.PI/2;_=h+t*Math.sin(S),M=t*Math.cos(S),w=t*Math.sin(S),y=u+d+b*u}let T=Math.max(0,Math.min(1,y/f)),E=0;v===0?E=.5/i:v===p&&(E=-.5/i);for(let b=0;b<=i;b++){let S=b/i,A=S*Math.PI*2,I=Math.sin(A),N=Math.cos(A);x.x=-M*N,x.y=_,x.z=M*I,a.push(x.x,x.y,x.z),m.set(-M*N,w,M*I),m.normalize(),l.push(m.x,m.y,m.z),c.push(S+E,T)}if(v>0){let b=(v-1)*g;for(let S=0;S<i;S++){let A=b+S,I=b+S+1,N=v*g+S,k=v*g+S+1;o.push(A,I,N),o.push(I,k,N)}}}this.setIndex(o),this.setAttribute("position",new $t(a,3)),this.setAttribute("normal",new $t(l,3)),this.setAttribute("uv",new $t(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Ua=class s extends ge{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new U,h=new _t;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new $t(o,3)),this.setAttribute("normal",new $t(a,3)),this.setAttribute("uv",new $t(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ts=class s extends ge{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,g=[],m=n/2,x=0;v(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new $t(u,3)),this.setAttribute("normal",new $t(d,3)),this.setAttribute("uv",new $t(f,2));function v(){let _=new U,M=new U,w=0,T=(e-t)/n;for(let E=0;E<=r;E++){let b=[],S=E/r,A=S*(e-t)+t;for(let I=0;I<=i;I++){let N=I/i,k=N*l+a,O=Math.sin(k),B=Math.cos(k);M.x=A*O,M.y=-S*n+m,M.z=A*B,u.push(M.x,M.y,M.z),_.set(O,T,B).normalize(),d.push(_.x,_.y,_.z),f.push(N,1-S),b.push(p++)}g.push(b)}for(let E=0;E<i;E++)for(let b=0;b<r;b++){let S=g[b][E],A=g[b+1][E],I=g[b+1][E+1],N=g[b][E+1];(t>0||b!==0)&&(h.push(S,A,N),w+=3),(e>0||b!==r-1)&&(h.push(A,I,N),w+=3)}c.addGroup(x,w,0),x+=w}function y(_){let M=p,w=new _t,T=new U,E=0,b=_===!0?t:e,S=_===!0?1:-1;for(let I=1;I<=i;I++)u.push(0,m*S,0),d.push(0,S,0),f.push(.5,.5),p++;let A=p;for(let I=0;I<=i;I++){let k=I/i*l+a,O=Math.cos(k),B=Math.sin(k);T.x=b*B,T.y=m*S,T.z=b*O,u.push(T.x,T.y,T.z),d.push(0,S,0),w.x=O*.5+.5,w.y=B*.5*S+.5,f.push(w.x,w.y),p++}for(let I=0;I<i;I++){let N=M+I,k=A+I;_===!0?h.push(k,k+1,N):h.push(k+1,k,N),E+=3}c.addGroup(x,E,_===!0?1:2),x+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},go=class s extends Ts{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},is=class s extends ge{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],o=[];a(i),c(n),h(),this.setAttribute("position",new $t(r,3)),this.setAttribute("normal",new $t(r.slice(),3)),this.setAttribute("uv",new $t(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let y=new U,_=new U,M=new U;for(let w=0;w<e.length;w+=3)f(e[w+0],y),f(e[w+1],_),f(e[w+2],M),l(y,_,M,v)}function l(v,y,_,M){let w=M+1,T=[];for(let E=0;E<=w;E++){T[E]=[];let b=v.clone().lerp(_,E/w),S=y.clone().lerp(_,E/w),A=w-E;for(let I=0;I<=A;I++)I===0&&E===w?T[E][I]=b:T[E][I]=b.clone().lerp(S,I/A)}for(let E=0;E<w;E++)for(let b=0;b<2*(w-E)-1;b++){let S=Math.floor(b/2);b%2===0?(d(T[E][S+1]),d(T[E+1][S]),d(T[E][S])):(d(T[E][S+1]),d(T[E+1][S+1]),d(T[E+1][S]))}}function c(v){let y=new U;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(v),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function h(){let v=new U;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];let _=m(v)/2/Math.PI+.5,M=x(v)/Math.PI+.5;o.push(_,1-M)}p(),u()}function u(){for(let v=0;v<o.length;v+=6){let y=o[v+0],_=o[v+2],M=o[v+4],w=Math.max(y,_,M),T=Math.min(y,_,M);w>.9&&T<.1&&(y<.2&&(o[v+0]+=1),_<.2&&(o[v+2]+=1),M<.2&&(o[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,y){let _=v*3;y.x=t[_+0],y.y=t[_+1],y.z=t[_+2]}function p(){let v=new U,y=new U,_=new U,M=new U,w=new _t,T=new _t,E=new _t;for(let b=0,S=0;b<r.length;b+=9,S+=6){v.set(r[b+0],r[b+1],r[b+2]),y.set(r[b+3],r[b+4],r[b+5]),_.set(r[b+6],r[b+7],r[b+8]),w.set(o[S+0],o[S+1]),T.set(o[S+2],o[S+3]),E.set(o[S+4],o[S+5]),M.copy(v).add(y).add(_).divideScalar(3);let A=m(M);g(w,S+0,v,A),g(T,S+2,y,A),g(E,S+4,_,A)}}function g(v,y,_,M){M<0&&v.x===1&&(o[y]=v.x-1),_.x===0&&_.z===0&&(o[y]=M/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function x(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.details)}},Fa=class s extends is{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},sh=new U,rh=new U,Od=new U,oh=new mi,Na=class extends ge{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let i=Math.pow(10,4),r=Math.cos(Js*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},f=[];for(let p=0;p<l;p+=3){o?(c[0]=o.getX(p),c[1]=o.getX(p+1),c[2]=o.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);let{a:g,b:m,c:x}=oh;if(g.fromBufferAttribute(a,c[0]),m.fromBufferAttribute(a,c[1]),x.fromBufferAttribute(a,c[2]),oh.getNormal(Od),u[0]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,u[1]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,u[2]=`${Math.round(x.x*i)},${Math.round(x.y*i)},${Math.round(x.z*i)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let v=0;v<3;v++){let y=(v+1)%3,_=u[v],M=u[y],w=oh[h[v]],T=oh[h[y]],E=`${_}_${M}`,b=`${M}_${_}`;b in d&&d[b]?(Od.dot(d[b].normal)<=r&&(f.push(w.x,w.y,w.z),f.push(T.x,T.y,T.z)),d[b]=null):E in d||(d[E]={index0:c[v],index1:c[y],normal:Od.clone()})}}for(let p in d)if(d[p]){let{index0:g,index1:m}=d[p];sh.fromBufferAttribute(a,g),rh.fromBufferAttribute(a,m),f.push(sh.x,sh.y,sh.z),f.push(rh.x,rh.y,rh.z)}this.setAttribute("position",new $t(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},Hn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new _t:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new U,i=[],r=[],o=[],a=new U,l=new pe;for(let f=0;f<=t;f++){let p=f/t;i[f]=this.getTangentAt(p,new U)}r[0]=new U,o[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(fe(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(fe(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ar=class extends Hn{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new _t){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ka=class extends ar{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function sp(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var ah=new U,zd=new sp,Bd=new sp,Vd=new sp,cr=class extends Hn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new U){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(ah.subVectors(i[0],i[1]).add(i[0]),c=ah);let u=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(ah.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=ah),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);g<1e-4&&(g=1),p<1e-4&&(p=g),m<1e-4&&(m=g),zd.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,g,m),Bd.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,g,m),Vd.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,g,m)}else this.curveType==="catmullrom"&&(zd.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Bd.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Vd.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(zd.calc(l),Bd.calc(l),Vd.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new U().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function G0(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function v2(s,t){let e=1-s;return e*e*t}function y2(s,t){return 2*(1-s)*s*t}function _2(s,t){return s*s*t}function fa(s,t,e,n){return v2(s,t)+y2(s,e)+_2(s,n)}function b2(s,t){let e=1-s;return e*e*e*t}function M2(s,t){let e=1-s;return 3*e*e*s*t}function S2(s,t){return 3*(1-s)*s*s*t}function w2(s,t){return s*s*s*t}function pa(s,t,e,n,i){return b2(s,t)+M2(s,e)+S2(s,n)+w2(s,i)}var xo=class extends Hn{constructor(t=new _t,e=new _t,n=new _t,i=new _t){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new _t){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(pa(t,i.x,r.x,o.x,a.x),pa(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Oa=class extends Hn{constructor(t=new U,e=new U,n=new U,i=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new U){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(pa(t,i.x,r.x,o.x,a.x),pa(t,i.y,r.y,o.y,a.y),pa(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},vo=class extends Hn{constructor(t=new _t,e=new _t){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new _t){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new _t){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},za=class extends Hn{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},yo=class extends Hn{constructor(t=new _t,e=new _t,n=new _t){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new _t){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(fa(t,i.x,r.x,o.x),fa(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_o=class extends Hn{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(fa(t,i.x,r.x,o.x),fa(t,i.y,r.y,o.y),fa(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},bo=class extends Hn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new _t){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(G0(a,l.x,c.x,h.x,u.x),G0(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new _t().fromArray(i))}return this}},Fh=Object.freeze({__proto__:null,ArcCurve:ka,CatmullRomCurve3:cr,CubicBezierCurve:xo,CubicBezierCurve3:Oa,EllipseCurve:ar,LineCurve:vo,LineCurve3:za,QuadraticBezierCurve:yo,QuadraticBezierCurve3:_o,SplineCurve:bo}),Ba=class extends Hn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Fh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Fh[i.type]().fromJSON(i))}return this}},lr=class extends Ba{constructor(t){super(),this.type="Path",this.currentPoint=new _t,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new vo(this.currentPoint.clone(),new _t(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new yo(this.currentPoint.clone(),new _t(t,e),new _t(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){let a=new xo(this.currentPoint.clone(),new _t(t,e),new _t(n,i),new _t(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new bo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,o,a,l),this}absellipse(t,e,n,i,r,o,a,l){let c=new ar(t,e,n,i,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},yi=class extends lr{constructor(t){super(t),this.uuid=Jn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new lr().fromJSON(i))}return this}};function T2(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=im(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=I2(s,t,r,e)),s.length>80*e){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let d=e;d<i;d+=e){let f=s[d],p=s[d+1];f<a&&(a=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Va(r,o,e,a,l,c,0),o}function im(s,t,e,n,i){let r;if(i===V2(s,t,e,n)>0)for(let o=t;o<e;o+=n)r=W0(o/n|0,s[o],s[o+1],r);else for(let o=e-n;o>=t;o-=n)r=W0(o/n|0,s[o],s[o+1],r);return r&&Mo(r,r.next)&&(Ga(r),r=r.next),r}function hr(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Mo(e,e.next)||Ze(e.prev,e,e.next)===0)){if(Ga(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Va(s,t,e,n,i,r,o){if(!s)return;!o&&r&&F2(s,n,i,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?A2(s,n,i,r):E2(s)){t.push(l.i,s.i,c.i),Ga(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=C2(hr(s),t),Va(s,t,e,n,i,r,2)):o===2&&R2(s,t,e,n,i,r):Va(hr(s),t,e,n,i,r,1);break}}}function E2(s){let t=s.prev,e=s,n=s.next;if(Ze(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(i,r,o),u=Math.min(a,l,c),d=Math.max(i,r,o),f=Math.max(a,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&ha(i,a,r,l,o,c,p.x,p.y)&&Ze(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function A2(s,t,e,n){let i=s.prev,r=s,o=s.next;if(Ze(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,h=i.y,u=r.y,d=o.y,f=Math.min(a,l,c),p=Math.min(h,u,d),g=Math.max(a,l,c),m=Math.max(h,u,d),x=Kd(f,p,t,e,n),v=Kd(g,m,t,e,n),y=s.prevZ,_=s.nextZ;for(;y&&y.z>=x&&_&&_.z<=v;){if(y.x>=f&&y.x<=g&&y.y>=p&&y.y<=m&&y!==i&&y!==o&&ha(a,h,l,u,c,d,y.x,y.y)&&Ze(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=f&&_.x<=g&&_.y>=p&&_.y<=m&&_!==i&&_!==o&&ha(a,h,l,u,c,d,_.x,_.y)&&Ze(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=x;){if(y.x>=f&&y.x<=g&&y.y>=p&&y.y<=m&&y!==i&&y!==o&&ha(a,h,l,u,c,d,y.x,y.y)&&Ze(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=v;){if(_.x>=f&&_.x<=g&&_.y>=p&&_.y<=m&&_!==i&&_!==o&&ha(a,h,l,u,c,d,_.x,_.y)&&Ze(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function C2(s,t){let e=s;do{let n=e.prev,i=e.next.next;!Mo(n,i)&&rm(n,e,e.next,i)&&Ha(n,i)&&Ha(i,n)&&(t.push(n.i,e.i,i.i),Ga(e),Ga(e.next),e=s=i),e=e.next}while(e!==s);return hr(e)}function R2(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&O2(o,a)){let l=om(o,a);o=hr(o,o.next),l=hr(l,l.next),Va(o,t,e,n,i,r,0),Va(l,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function I2(s,t,e,n){let i=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:s.length,c=im(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(k2(c))}i.sort(P2);for(let r=0;r<i.length;r++)e=D2(i[r],e);return e}function P2(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function D2(s,t){let e=L2(s,t);if(!e)return t;let n=om(e,s);return hr(n,n.next),hr(e,e.next)}function L2(s,t){let e=t,n=s.x,i=s.y,r=-1/0,o;if(Mo(s,e))return e;do{if(Mo(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&sm(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){let u=Math.abs(i-e.y)/(n-e.x);Ha(e,s)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&U2(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function U2(s,t){return Ze(s.prev,s,t.prev)<0&&Ze(t.next,s,s.next)<0}function F2(s,t,e,n){let i=s;do i.z===0&&(i.z=Kd(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,N2(i)}function N2(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,e*=2}while(t>1);return s}function Kd(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function k2(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function sm(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function ha(s,t,e,n,i,r,o,a){return!(s===o&&t===a)&&sm(s,t,e,n,i,r,o,a)}function O2(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!z2(s,t)&&(Ha(s,t)&&Ha(t,s)&&B2(s,t)&&(Ze(s.prev,s,t.prev)||Ze(s,t.prev,t))||Mo(s,t)&&Ze(s.prev,s,s.next)>0&&Ze(t.prev,t,t.next)>0)}function Ze(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Mo(s,t){return s.x===t.x&&s.y===t.y}function rm(s,t,e,n){let i=lh(Ze(s,t,e)),r=lh(Ze(s,t,n)),o=lh(Ze(e,n,s)),a=lh(Ze(e,n,t));return!!(i!==r&&o!==a||i===0&&ch(s,e,t)||r===0&&ch(s,n,t)||o===0&&ch(e,s,n)||a===0&&ch(e,t,n))}function ch(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function lh(s){return s>0?1:s<0?-1:0}function z2(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&rm(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Ha(s,t){return Ze(s.prev,s,s.next)<0?Ze(s,t,s.next)>=0&&Ze(s,s.prev,t)>=0:Ze(s,t,s.prev)<0||Ze(s,s.next,t)<0}function B2(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function om(s,t){let e=jd(s.i,s.x,s.y),n=jd(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function W0(s,t,e,n){let i=jd(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ga(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function jd(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function V2(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var Qd=class{static triangulate(t,e,n=2){return T2(t,e,n)}},si=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];X0(t),q0(n,t);let o=t.length;e.forEach(X0);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,q0(n,e[l]);let a=Qd.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function X0(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function q0(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var So=class s extends ge{constructor(t=new yi([new _t(.5,.5),new _t(-.5,.5),new _t(-.5,-.5),new _t(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new $t(i,3)),this.setAttribute("uv",new $t(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:H2,y,_=!1,M,w,T,E;x&&(y=x.getSpacedPoints(h),_=!0,d=!1,M=x.computeFrenetFrames(h,!1),w=new U,T=new U,E=new U),d||(m=0,f=0,p=0,g=0);let b=a.extractPoints(c),S=b.shape,A=b.holes;if(!si.isClockWise(S)){S=S.reverse();for(let tt=0,Q=A.length;tt<Q;tt++){let K=A[tt];si.isClockWise(K)&&(A[tt]=K.reverse())}}function N(tt){let K=10000000000000001e-36,$=tt[0];for(let et=1;et<=tt.length;et++){let ct=et%tt.length,xt=tt[ct],te=xt.x-$.x,ie=xt.y-$.y,L=te*te+ie*ie,R=Math.max(Math.abs(xt.x),Math.abs(xt.y),Math.abs($.x),Math.abs($.y)),X=K*R*R;if(L<=X){tt.splice(ct,1),et--;continue}$=xt}}N(S),A.forEach(N);let k=A.length,O=S;for(let tt=0;tt<k;tt++){let Q=A[tt];S=S.concat(Q)}function B(tt,Q,K){return Q||console.error("THREE.ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(Q,K)}let q=S.length;function W(tt,Q,K){let $,et,ct,xt=tt.x-Q.x,te=tt.y-Q.y,ie=K.x-tt.x,L=K.y-tt.y,R=xt*xt+te*te,X=xt*L-te*ie;if(Math.abs(X)>Number.EPSILON){let j=Math.sqrt(R),bt=Math.sqrt(ie*ie+L*L),rt=Q.x-te/j,Yt=Q.y+xt/j,vt=K.x-L/bt,wt=K.y+ie/bt,Ft=((vt-rt)*L-(wt-Yt)*ie)/(xt*L-te*ie);$=rt+xt*Ft-tt.x,et=Yt+te*Ft-tt.y;let yt=$*$+et*et;if(yt<=2)return new _t($,et);ct=Math.sqrt(yt/2)}else{let j=!1;xt>Number.EPSILON?ie>Number.EPSILON&&(j=!0):xt<-Number.EPSILON?ie<-Number.EPSILON&&(j=!0):Math.sign(te)===Math.sign(L)&&(j=!0),j?($=-te,et=xt,ct=Math.sqrt(R)):($=xt,et=te,ct=Math.sqrt(R/2))}return new _t($/ct,et/ct)}let at=[];for(let tt=0,Q=O.length,K=Q-1,$=tt+1;tt<Q;tt++,K++,$++)K===Q&&(K=0),$===Q&&($=0),at[tt]=W(O[tt],O[K],O[$]);let st=[],ft,Nt=at.concat();for(let tt=0,Q=k;tt<Q;tt++){let K=A[tt];ft=[];for(let $=0,et=K.length,ct=et-1,xt=$+1;$<et;$++,ct++,xt++)ct===et&&(ct=0),xt===et&&(xt=0),ft[$]=W(K[$],K[ct],K[xt]);st.push(ft),Nt=Nt.concat(ft)}let Kt;if(m===0)Kt=si.triangulateShape(O,A);else{let tt=[],Q=[];for(let K=0;K<m;K++){let $=K/m,et=f*Math.cos($*Math.PI/2),ct=p*Math.sin($*Math.PI/2)+g;for(let xt=0,te=O.length;xt<te;xt++){let ie=B(O[xt],at[xt],ct);Rt(ie.x,ie.y,-et),$===0&&tt.push(ie)}for(let xt=0,te=k;xt<te;xt++){let ie=A[xt];ft=st[xt];let L=[];for(let R=0,X=ie.length;R<X;R++){let j=B(ie[R],ft[R],ct);Rt(j.x,j.y,-et),$===0&&L.push(j)}$===0&&Q.push(L)}}Kt=si.triangulateShape(tt,Q)}let se=Kt.length,Ot=p+g;for(let tt=0;tt<q;tt++){let Q=d?B(S[tt],Nt[tt],Ot):S[tt];_?(T.copy(M.normals[0]).multiplyScalar(Q.x),w.copy(M.binormals[0]).multiplyScalar(Q.y),E.copy(y[0]).add(T).add(w),Rt(E.x,E.y,E.z)):Rt(Q.x,Q.y,0)}for(let tt=1;tt<=h;tt++)for(let Q=0;Q<q;Q++){let K=d?B(S[Q],Nt[Q],Ot):S[Q];_?(T.copy(M.normals[tt]).multiplyScalar(K.x),w.copy(M.binormals[tt]).multiplyScalar(K.y),E.copy(y[tt]).add(T).add(w),Rt(E.x,E.y,E.z)):Rt(K.x,K.y,u/h*tt)}for(let tt=m-1;tt>=0;tt--){let Q=tt/m,K=f*Math.cos(Q*Math.PI/2),$=p*Math.sin(Q*Math.PI/2)+g;for(let et=0,ct=O.length;et<ct;et++){let xt=B(O[et],at[et],$);Rt(xt.x,xt.y,u+K)}for(let et=0,ct=A.length;et<ct;et++){let xt=A[et];ft=st[et];for(let te=0,ie=xt.length;te<ie;te++){let L=B(xt[te],ft[te],$);_?Rt(L.x,L.y+y[h-1].y,y[h-1].x+K):Rt(L.x,L.y,u+K)}}}nt(),lt();function nt(){let tt=i.length/3;if(d){let Q=0,K=q*Q;for(let $=0;$<se;$++){let et=Kt[$];V(et[2]+K,et[1]+K,et[0]+K)}Q=h+m*2,K=q*Q;for(let $=0;$<se;$++){let et=Kt[$];V(et[0]+K,et[1]+K,et[2]+K)}}else{for(let Q=0;Q<se;Q++){let K=Kt[Q];V(K[2],K[1],K[0])}for(let Q=0;Q<se;Q++){let K=Kt[Q];V(K[0]+q*h,K[1]+q*h,K[2]+q*h)}}n.addGroup(tt,i.length/3-tt,0)}function lt(){let tt=i.length/3,Q=0;Pt(O,Q),Q+=O.length;for(let K=0,$=A.length;K<$;K++){let et=A[K];Pt(et,Q),Q+=et.length}n.addGroup(tt,i.length/3-tt,1)}function Pt(tt,Q){let K=tt.length;for(;--K>=0;){let $=K,et=K-1;et<0&&(et=tt.length-1);for(let ct=0,xt=h+m*2;ct<xt;ct++){let te=q*ct,ie=q*(ct+1),L=Q+$+te,R=Q+et+te,X=Q+et+ie,j=Q+$+ie;ht(L,R,X,j)}}}function Rt(tt,Q,K){l.push(tt),l.push(Q),l.push(K)}function V(tt,Q,K){Vt(tt),Vt(Q),Vt(K);let $=i.length/3,et=v.generateTopUV(n,i,$-3,$-2,$-1);D(et[0]),D(et[1]),D(et[2])}function ht(tt,Q,K,$){Vt(tt),Vt(Q),Vt($),Vt(Q),Vt(K),Vt($);let et=i.length/3,ct=v.generateSideWallUV(n,i,et-6,et-3,et-2,et-1);D(ct[0]),D(ct[1]),D(ct[3]),D(ct[1]),D(ct[2]),D(ct[3])}function Vt(tt){i.push(l[tt*3+0]),i.push(l[tt*3+1]),i.push(l[tt*3+2])}function D(tt){r.push(tt.x),r.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return G2(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Fh[i.type]().fromJSON(i)),new s(n,t.options)}},H2={generateTopUV:function(s,t,e,n,i){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new _t(r,o),new _t(a,l),new _t(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[i*3],f=t[i*3+1],p=t[i*3+2],g=t[r*3],m=t[r*3+1],x=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new _t(o,1-l),new _t(c,1-u),new _t(d,1-p),new _t(g,1-x)]:[new _t(a,1-l),new _t(h,1-u),new _t(f,1-p),new _t(m,1-x)]}};function G2(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Wa=class s extends is{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},ur=class s extends ge{constructor(t=[new _t(0,-.5),new _t(.5,0),new _t(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=fe(i,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new U,d=new _t,f=new U,p=new U,g=new U,m=0,x=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,x=t[v+1].y-t[v].y,f.x=x*1,f.y=-m,f.z=x*0,g.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(g.x,g.y,g.z);break;default:m=t[v+1].x-t[v].x,x=t[v+1].y-t[v].y,f.x=x*1,f.y=-m,f.z=x*0,p.copy(f),f.x+=g.x,f.y+=g.y,f.z+=g.z,f.normalize(),l.push(f.x,f.y,f.z),g.copy(p)}for(let v=0;v<=e;v++){let y=n+v*h*i,_=Math.sin(y),M=Math.cos(y);for(let w=0;w<=t.length-1;w++){u.x=t[w].x*_,u.y=t[w].y,u.z=t[w].x*M,o.push(u.x,u.y,u.z),d.x=v/e,d.y=w/(t.length-1),a.push(d.x,d.y);let T=l[3*w+0]*_,E=l[3*w+1],b=l[3*w+0]*M;c.push(T,E,b)}}for(let v=0;v<e;v++)for(let y=0;y<t.length-1;y++){let _=y+v*t.length,M=_,w=_+t.length,T=_+t.length+1,E=_+1;r.push(M,w,E),r.push(T,E,w)}this.setIndex(r),this.setAttribute("position",new $t(o,3)),this.setAttribute("uv",new $t(a,2)),this.setAttribute("normal",new $t(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}},wo=class s extends is{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},ss=class s extends ge{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,d=e/l,f=[],p=[],g=[],m=[];for(let x=0;x<h;x++){let v=x*d-o;for(let y=0;y<c;y++){let _=y*u-r;p.push(_,-v,0),g.push(0,0,1),m.push(y/a),m.push(1-x/l)}}for(let x=0;x<l;x++)for(let v=0;v<a;v++){let y=v+c*x,_=v+c*(x+1),M=v+1+c*(x+1),w=v+1+c*x;f.push(y,_,w),f.push(_,M,w)}this.setIndex(f),this.setAttribute("position",new $t(p,3)),this.setAttribute("normal",new $t(g,3)),this.setAttribute("uv",new $t(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},Xa=class s extends ge{constructor(t=.5,e=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],l=[],c=[],h=[],u=t,d=(e-t)/i,f=new U,p=new _t;for(let g=0;g<=i;g++){for(let m=0;m<=n;m++){let x=r+m/n*o;f.x=u*Math.cos(x),f.y=u*Math.sin(x),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}u+=d}for(let g=0;g<i;g++){let m=g*(n+1);for(let x=0;x<n;x++){let v=x+m,y=v,_=v+n+1,M=v+n+2,w=v+1;a.push(y,_,w),a.push(_,M,w)}}this.setIndex(a),this.setAttribute("position",new $t(l,3)),this.setAttribute("normal",new $t(c,3)),this.setAttribute("uv",new $t(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},qa=class s extends ge{constructor(t=new yi([new _t(0,.5),new _t(-.5,-.5),new _t(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new $t(i,3)),this.setAttribute("normal",new $t(r,3)),this.setAttribute("uv",new $t(o,2));function c(h){let u=i.length/3,d=h.extractPoints(e),f=d.shape,p=d.holes;si.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,x=p.length;m<x;m++){let v=p[m];si.isClockWise(v)===!0&&(p[m]=v.reverse())}let g=si.triangulateShape(f,p);for(let m=0,x=p.length;m<x;m++){let v=p[m];f=f.concat(v)}for(let m=0,x=f.length;m<x;m++){let v=f[m];i.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let m=0,x=g.length;m<x;m++){let v=g[m],y=v[0]+u,_=v[1]+u,M=v[2]+u;n.push(y,_,M),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return W2(e,t)}static fromJSON(t,e){let n=[];for(let i=0,r=t.shapes.length;i<r;i++){let o=e[t.shapes[i]];n.push(o)}return new s(n,t.curveSegments)}};function W2(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){let i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}var Di=class s extends ge{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new U,d=new U,f=[],p=[],g=[],m=[];for(let x=0;x<=n;x++){let v=[],y=x/n,_=0;x===0&&o===0?_=.5/e:x===n&&l===Math.PI&&(_=-.5/e);for(let M=0;M<=e;M++){let w=M/e;u.x=-t*Math.cos(i+w*r)*Math.sin(o+y*a),u.y=t*Math.cos(o+y*a),u.z=t*Math.sin(i+w*r)*Math.sin(o+y*a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),m.push(w+_,1-y),v.push(c++)}h.push(v)}for(let x=0;x<n;x++)for(let v=0;v<e;v++){let y=h[x][v+1],_=h[x][v],M=h[x+1][v],w=h[x+1][v+1];(x!==0||o>0)&&f.push(y,_,w),(x!==n-1||l<Math.PI)&&f.push(_,M,w)}this.setIndex(f),this.setAttribute("position",new $t(p,3)),this.setAttribute("normal",new $t(g,3)),this.setAttribute("uv",new $t(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Ya=class s extends is{constructor(t=1,e=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],i=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,i,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},dr=class s extends ge{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],l=[],c=[],h=new U,u=new U,d=new U;for(let f=0;f<=n;f++)for(let p=0;p<=i;p++){let g=p/i*r,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(g),u.y=(t+e*Math.cos(m))*Math.sin(g),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(g),h.y=t*Math.sin(g),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(p/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=i;p++){let g=(i+1)*f+p-1,m=(i+1)*(f-1)+p-1,x=(i+1)*(f-1)+p,v=(i+1)*f+p;o.push(g,m,v),o.push(m,x,v)}this.setIndex(o),this.setAttribute("position",new $t(a,3)),this.setAttribute("normal",new $t(l,3)),this.setAttribute("uv",new $t(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},Za=class s extends ge{constructor(t=1,e=.4,n=64,i=8,r=2,o=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:n,radialSegments:i,p:r,q:o},n=Math.floor(n),i=Math.floor(i);let a=[],l=[],c=[],h=[],u=new U,d=new U,f=new U,p=new U,g=new U,m=new U,x=new U;for(let y=0;y<=n;++y){let _=y/n*r*Math.PI*2;v(_,r,o,t,f),v(_+.01,r,o,t,p),m.subVectors(p,f),x.addVectors(p,f),g.crossVectors(m,x),x.crossVectors(g,m),g.normalize(),x.normalize();for(let M=0;M<=i;++M){let w=M/i*Math.PI*2,T=-e*Math.cos(w),E=e*Math.sin(w);u.x=f.x+(T*x.x+E*g.x),u.y=f.y+(T*x.y+E*g.y),u.z=f.z+(T*x.z+E*g.z),l.push(u.x,u.y,u.z),d.subVectors(u,f).normalize(),c.push(d.x,d.y,d.z),h.push(y/n),h.push(M/i)}}for(let y=1;y<=n;y++)for(let _=1;_<=i;_++){let M=(i+1)*(y-1)+(_-1),w=(i+1)*y+(_-1),T=(i+1)*y+_,E=(i+1)*(y-1)+_;a.push(M,w,E),a.push(w,T,E)}this.setIndex(a),this.setAttribute("position",new $t(l,3)),this.setAttribute("normal",new $t(c,3)),this.setAttribute("uv",new $t(h,2));function v(y,_,M,w,T){let E=Math.cos(y),b=Math.sin(y),S=M/_*y,A=Math.cos(S);T.x=w*(2+A)*.5*E,T.y=w*(2+A)*b*.5,T.z=w*Math.sin(S)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}},fr=class s extends ge{constructor(t=new _o(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new U,l=new U,c=new _t,h=new U,u=[],d=[],f=[],p=[];g(),this.setIndex(p),this.setAttribute("position",new $t(u,3)),this.setAttribute("normal",new $t(d,3)),this.setAttribute("uv",new $t(f,2));function g(){for(let y=0;y<e;y++)m(y);m(r===!1?e:0),v(),x()}function m(y){h=t.getPointAt(y/e,h);let _=o.normals[y],M=o.binormals[y];for(let w=0;w<=i;w++){let T=w/i*Math.PI*2,E=Math.sin(T),b=-Math.cos(T);l.x=b*_.x+E*M.x,l.y=b*_.y+E*M.y,l.z=b*_.z+E*M.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function x(){for(let y=1;y<=e;y++)for(let _=1;_<=i;_++){let M=(i+1)*(y-1)+(_-1),w=(i+1)*y+(_-1),T=(i+1)*y+_,E=(i+1)*(y-1)+_;p.push(M,w,E),p.push(w,T,E)}}function v(){for(let y=0;y<=e;y++)for(let _=0;_<=i;_++)c.x=y/e,c.y=_/i,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new Fh[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},Ja=class extends ge{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,i=new U,r=new U;if(t.index!==null){let o=t.attributes.position,a=t.index,l=t.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start,f=u.count;for(let p=d,g=d+f;p<g;p+=3)for(let m=0;m<3;m++){let x=a.getX(p+m),v=a.getX(p+(m+1)%3);i.fromBufferAttribute(o,x),r.fromBufferAttribute(o,v),Y0(i,r,n)===!0&&(e.push(i.x,i.y,i.z),e.push(r.x,r.y,r.z))}}}else{let o=t.attributes.position;for(let a=0,l=o.count/3;a<l;a++)for(let c=0;c<3;c++){let h=3*a+c,u=3*a+(c+1)%3;i.fromBufferAttribute(o,h),r.fromBufferAttribute(o,u),Y0(i,r,n)===!0&&(e.push(i.x,i.y,i.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new $t(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function Y0(s,t,e){let n=`${s.x},${s.y},${s.z}-${t.x},${t.y},${t.z}`,i=`${t.x},${t.y},${t.z}-${s.x},${s.y},${s.z}`;return e.has(n)===!0||e.has(i)===!0?!1:(e.add(n),e.add(i),!0)}var Z0=Object.freeze({__proto__:null,BoxGeometry:ri,CapsuleGeometry:La,CircleGeometry:Ua,ConeGeometry:go,CylinderGeometry:Ts,DodecahedronGeometry:Fa,EdgesGeometry:Na,ExtrudeGeometry:So,IcosahedronGeometry:Wa,LatheGeometry:ur,OctahedronGeometry:wo,PlaneGeometry:ss,PolyhedronGeometry:is,RingGeometry:Xa,ShapeGeometry:qa,SphereGeometry:Di,TetrahedronGeometry:Ya,TorusGeometry:dr,TorusKnotGeometry:Za,TubeGeometry:fr,WireframeGeometry:Ja}),$a=class extends an{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Zt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}},Ka=class extends wn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},To=class extends an{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=os,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ja=class extends To{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new _t(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return fe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Zt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Zt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Zt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},Qa=class extends an{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Zt(16777215),this.specular=new Zt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=os,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=Lo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},tc=class extends an{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Zt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=os,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ec=class extends an{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=os,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}},nc=class extends an{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=os,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=Lo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Eo=class extends an{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ao=class extends an{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},ic=class extends an{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new Zt(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=os,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.flatShading=t.flatShading,this.fog=t.fog,this}},sc=class extends fn{constructor(t){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}};function Zs(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function am(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function cm(s){function t(i,r){return s[i]-s[r]}let e=s.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function tf(s,t,e){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=e[r]*t;for(let l=0;l!==t;++l)i[o++]=s[a+l]}return i}function rp(s,t,e,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(t.push(r.time),e.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(t.push(r.time),o.toArray(e,e.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(t.push(r.time),e.push(o)),r=s[i++];while(r!==void 0)}function X2(s,t,e,n,i=30){let r=s.clone();r.name=t;let o=[];for(let l=0;l<r.tracks.length;++l){let c=r.tracks[l],h=c.getValueSize(),u=[],d=[];for(let f=0;f<c.times.length;++f){let p=c.times[f]*i;if(!(p<e||p>=n)){u.push(c.times[f]);for(let g=0;g<h;++g)d.push(c.values[f*h+g])}}u.length!==0&&(c.times=Zs(u,c.times.constructor),c.values=Zs(d,c.values.constructor),o.push(c))}r.tracks=o;let a=1/0;for(let l=0;l<r.tracks.length;++l)a>r.tracks[l].times[0]&&(a=r.tracks[l].times[0]);for(let l=0;l<r.tracks.length;++l)r.tracks[l].shift(-1*a);return r.resetDuration(),r}function q2(s,t=0,e=s,n=30){n<=0&&(n=30);let i=e.tracks.length,r=t/n;for(let o=0;o<i;++o){let a=e.tracks[o],l=a.ValueTypeName;if(l==="bool"||l==="string")continue;let c=s.tracks.find(function(x){return x.name===a.name&&x.ValueTypeName===l});if(c===void 0)continue;let h=0,u=a.getValueSize();a.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=u/3);let d=0,f=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(d=f/3);let p=a.times.length-1,g;if(r<=a.times[0]){let x=h,v=u-h;g=a.values.slice(x,v)}else if(r>=a.times[p]){let x=p*u+h,v=x+u-h;g=a.values.slice(x,v)}else{let x=a.createInterpolant(),v=h,y=u-h;x.evaluate(r),g=x.resultBuffer.slice(v,y)}l==="quaternion"&&new pn().fromArray(g).normalize().conjugate().toArray(g);let m=c.times.length;for(let x=0;x<m;++x){let v=x*f+d;if(l==="quaternion")pn.multiplyQuaternionsFlat(c.values,v,g,0,c.values,v);else{let y=f-d*2;for(let _=0;_<y;++_)c.values[v+_]-=g[_]}}}return s.blendMode=Ou,s}var Nh=class{static convertArray(t,e){return Zs(t,e)}static isTypedArray(t){return am(t)}static getKeyframeOrder(t){return cm(t)}static sortedArray(t,e,n){return tf(t,e,n)}static flattenJSON(t,e,n,i){rp(t,e,n,i)}static subclip(t,e,n,i,r=30){return X2(t,e,n,i,r)}static makeClipAdditive(t,e=0,n=t,i=30){return q2(t,e,n,i)}},Es=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];t:{e:{let o;n:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break e}o=e.length;break n}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break e}o=n,n=0;break n}break t}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},rc=class extends Es{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vs,endingEnd:vs}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case ys:r=t,a=2*e-n;break;case no:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ys:o=t,l=2*n-e;break;case no:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(i-e),g=p*p,m=g*p,x=-d*m+2*d*g-d*p,v=(1+d)*m+(-1.5-2*d)*g+(-.5+d)*p+1,y=(-1-f)*m+(1.5+f)*g+.5*p,_=f*m-f*g;for(let M=0;M!==a;++M)r[M]=x*o[h+M]+v*o[c+M]+y*o[l+M]+_*o[u+M];return r}},Co=class extends Es{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},oc=class extends Es{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Fn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Zs(e,this.TimeBufferType),this.values=Zs(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Zs(t.times,Array),values:Zs(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new oc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Co(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new rc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case eo:e=this.InterpolantFactoryMethodDiscrete;break;case xa:e=this.InterpolantFactoryMethodLinear;break;case ua:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return eo;case this.InterpolantFactoryMethodLinear:return xa;case this.InterpolantFactoryMethodSmooth:return ua}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&am(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ua,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let g=e[u+p];if(g!==e[d+p]||g!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};Fn.prototype.ValueTypeName="";Fn.prototype.TimeBufferType=Float32Array;Fn.prototype.ValueBufferType=Float32Array;Fn.prototype.DefaultInterpolation=xa;var Li=class extends Fn{constructor(t,e,n){super(t,e,n)}};Li.prototype.ValueTypeName="bool";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=eo;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var Ro=class extends Fn{constructor(t,e,n,i){super(t,e,n,i)}};Ro.prototype.ValueTypeName="color";var As=class extends Fn{constructor(t,e,n,i){super(t,e,n,i)}};As.prototype.ValueTypeName="number";var ac=class extends Es{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)pn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Cs=class extends Fn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new ac(this.times,this.values,this.getValueSize(),t)}};Cs.prototype.ValueTypeName="quaternion";Cs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ui=class extends Fn{constructor(t,e,n){super(t,e,n)}};Ui.prototype.ValueTypeName="string";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=eo;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var Rs=class extends Fn{constructor(t,e,n,i){super(t,e,n,i)}};Rs.prototype.ValueTypeName="vector";var Is=class{constructor(t="",e=-1,n=[],i=fl){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=Jn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,i=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(Z2(n[o]).scale(i));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r.userData=JSON.parse(t.userData||"{}"),r}static toJSON(t){let e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let r=0,o=n.length;r!==o;++r)e.push(Fn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(t,e,n,i){let r=e.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=cm(l);l=tf(l,1,h),c=tf(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new As(".morphTargetInfluences["+e[a].name+"]",l,c).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=t.length;a<l;a++){let c=t[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],e,n));return o}static parseAnimation(t,e){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,f,p,g){if(f.length!==0){let m=[],x=[];rp(f,m,x,p),m.length!==0&&g.push(new u(d,m,x))}},i=[],r=t.name||"default",o=t.fps||30,a=t.blendMode,l=t.length||-1,c=t.hierarchy||[];for(let u=0;u<c.length;u++){let d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},p;for(p=0;p<d.length;p++)if(d[p].morphTargets)for(let g=0;g<d[p].morphTargets.length;g++)f[d[p].morphTargets[g]]=-1;for(let g in f){let m=[],x=[];for(let v=0;v!==d[p].morphTargets.length;++v){let y=d[p];m.push(y.time),x.push(y.morphTarget===g?1:0)}i.push(new As(".morphTargetInfluence["+g+"]",m,x))}l=f.length*o}else{let f=".bones["+e[u].name+"]";n(Rs,f+".position",d,"pos",i),n(Cs,f+".quaternion",d,"rot",i),n(Rs,f+".scale",d,"scl",i)}}return i.length===0?null:new this(r,l,i,a)}resetDuration(){let t=this.tracks,e=0;for(let n=0,i=t.length;n!==i;++n){let r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());let e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}};function Y2(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return As;case"vector":case"vector2":case"vector3":case"vector4":return Rs;case"color":return Ro;case"quaternion":return Cs;case"bool":case"boolean":return Li;case"string":return Ui}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Z2(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=Y2(s.type);if(s.times===void 0){let e=[],n=[];rp(s.keys,e,n,"value"),s.times=e,s.values=n}return t.parse!==void 0?t.parse(s):new t(s.name,s.times,s.values,s.interpolation)}var vi={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},Io=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},op=new Io,mn=class{constructor(t){this.manager=t!==void 0?t:op,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};mn.DEFAULT_MATERIAL_NAME="__DEFAULT";var $i={},ef=class extends Error{constructor(t,e){super(t),this.response=e}},oi=class extends mn{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=vi.get(`file:${t}`);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if($i[t]!==void 0){$i[t].push({onLoad:e,onProgress:n,onError:i});return}$i[t]=[],$i[t].push({onLoad:e,onProgress:n,onError:i});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=$i[t],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,g=0,m=new ReadableStream({start(x){v();function v(){u.read().then(({done:y,value:_})=>{if(y)x.close();else{g+=_.byteLength;let M=new ProgressEvent("progress",{lengthComputable:p,loaded:g,total:f});for(let w=0,T=h.length;w<T;w++){let E=h[w];E.onProgress&&E.onProgress(M)}x.enqueue(_),v()}},y=>{x.error(y)})}}});return new Response(m)}else throw new ef(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{vi.add(`file:${t}`,c);let h=$i[t];delete $i[t];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=$i[t];if(h===void 0)throw this.manager.itemError(t),c;delete $i[t];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},kh=class extends mn{constructor(t){super(t)}load(t,e,n,i){let r=this,o=new oi(this.manager);o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(t,function(a){try{e(r.parse(JSON.parse(a)))}catch(l){i?i(l):console.error(l),r.manager.itemError(t)}},n,i)}parse(t){let e=[];for(let n=0;n<t.length;n++){let i=Is.parse(t[n]);e.push(i)}return e}},Oh=class extends mn{constructor(t){super(t)}load(t,e,n,i){let r=this,o=[],a=new or,l=new oi(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(r.withCredentials);let c=0;function h(u){l.load(t[u],function(d){let f=r.parse(d,!0);o[u]={width:f.width,height:f.height,format:f.format,mipmaps:f.mipmaps},c+=1,c===6&&(f.mipmapCount===1&&(a.minFilter=en),a.image=o,a.format=f.format,a.needsUpdate=!0,e&&e(a))},n,i)}if(Array.isArray(t))for(let u=0,d=t.length;u<d;++u)h(u);else l.load(t,function(u){let d=r.parse(u,!0);if(d.isCubemap){let f=d.mipmaps.length/d.mipmapCount;for(let p=0;p<f;p++){o[p]={mipmaps:[]};for(let g=0;g<d.mipmapCount;g++)o[p].mipmaps.push(d.mipmaps[p*d.mipmapCount+g]),o[p].format=d.format,o[p].width=d.width,o[p].height=d.height}a.image=o}else a.image.width=d.width,a.image.height=d.height,a.mipmaps=d.mipmaps;d.mipmapCount===1&&(a.minFilter=en),a.format=d.format,a.needsUpdate=!0,e&&e(a)},n,i);return a}},Zr=new WeakMap,Ps=class extends mn{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=vi.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=Zr.get(o);u===void 0&&(u=[],Zr.set(o,u)),u.push({onLoad:e,onError:i})}return o}let a=ro("img");function l(){h(),e&&e(this);let u=Zr.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}Zr.delete(this),r.manager.itemEnd(t)}function c(u){h(),i&&i(u),vi.remove(`image:${t}`);let d=Zr.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(u)}Zr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),vi.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}},zh=class extends mn{constructor(t){super(t)}load(t,e,n,i){let r=new Ss;r.colorSpace=Dn;let o=new Ps(this.manager);o.setCrossOrigin(this.crossOrigin),o.setPath(this.path);let a=0;function l(c){o.load(t[c],function(h){r.images[c]=h,a++,a===6&&(r.needsUpdate=!0,e&&e(r))},void 0,i)}for(let c=0;c<t.length;++c)l(c);return r}},Bh=class extends mn{constructor(t){super(t)}load(t,e,n,i){let r=this,o=new $n,a=new oi(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(r.withCredentials),a.load(t,function(l){let c;try{c=r.parse(l)}catch(h){if(i!==void 0)i(h);else{console.error(h);return}}c.image!==void 0?o.image=c.image:c.data!==void 0&&(o.image.width=c.width,o.image.height=c.height,o.image.data=c.data),o.wrapS=c.wrapS!==void 0?c.wrapS:Zn,o.wrapT=c.wrapT!==void 0?c.wrapT:Zn,o.magFilter=c.magFilter!==void 0?c.magFilter:en,o.minFilter=c.minFilter!==void 0?c.minFilter:en,o.anisotropy=c.anisotropy!==void 0?c.anisotropy:1,c.colorSpace!==void 0&&(o.colorSpace=c.colorSpace),c.flipY!==void 0&&(o.flipY=c.flipY),c.format!==void 0&&(o.format=c.format),c.type!==void 0&&(o.type=c.type),c.mipmaps!==void 0&&(o.mipmaps=c.mipmaps,o.minFilter=wi),c.mipmapCount===1&&(o.minFilter=en),c.generateMipmaps!==void 0&&(o.generateMipmaps=c.generateMipmaps),o.needsUpdate=!0,e&&e(o,c)},n,i),o}},Vh=class extends mn{constructor(t){super(t)}load(t,e,n,i){let r=new je,o=new Ps(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}},Mi=class extends Re{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},cc=class extends Mi{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Hd=new pe,J0=new U,$0=new U,lc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _t(512,512),this.mapType=ai,this.map=null,this.mapPass=null,this.matrix=new pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ns,this._frameExtents=new _t(1,1),this._viewportCount=1,this._viewports=[new Te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;J0.setFromMatrixPosition(t.matrixWorld),e.position.copy(J0),$0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt($0),e.updateMatrixWorld(),Hd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hd,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Hd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},nf=class extends lc{constructor(){super(new tn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=js*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},hc=class extends Mi{constructor(t,e,n=0,i=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.target=new Re,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new nf}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},K0=new pe,ca=new U,Gd=new U,sf=class extends lc{constructor(){super(new tn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new _t(4,2),this._viewportCount=6,this._viewports=[new Te(2,1,1,1),new Te(0,1,1,1),new Te(3,1,1,1),new Te(1,1,1,1),new Te(3,0,1,1),new Te(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ca.setFromMatrixPosition(t.matrixWorld),n.position.copy(ca),Gd.copy(n.position),Gd.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Gd),n.updateMatrixWorld(),i.makeTranslation(-ca.x,-ca.y,-ca.z),K0.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(K0,n.coordinateSystem,n.reversedDepth)}},uc=class extends Mi{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new sf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},pr=class extends nr{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},rf=class extends lc{constructor(){super(new pr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},dc=class extends Mi{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.target=new Re,this.shadow=new rf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},fc=class extends Mi{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}},pc=class extends Mi{constructor(t,e,n=10,i=10){super(t,e),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=i}get power(){return this.intensity*this.width*this.height*Math.PI}set power(t){this.intensity=t/(this.width*this.height*Math.PI)}copy(t){return super.copy(t),this.width=t.width,this.height=t.height,this}toJSON(t){let e=super.toJSON(t);return e.object.width=this.width,e.object.height=this.height,e}},mc=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let t=0;t<9;t++)this.coefficients.push(new U)}set(t){for(let e=0;e<9;e++)this.coefficients[e].copy(t[e]);return this}zero(){for(let t=0;t<9;t++)this.coefficients[t].set(0,0,0);return this}getAt(t,e){let n=t.x,i=t.y,r=t.z,o=this.coefficients;return e.copy(o[0]).multiplyScalar(.282095),e.addScaledVector(o[1],.488603*i),e.addScaledVector(o[2],.488603*r),e.addScaledVector(o[3],.488603*n),e.addScaledVector(o[4],1.092548*(n*i)),e.addScaledVector(o[5],1.092548*(i*r)),e.addScaledVector(o[6],.315392*(3*r*r-1)),e.addScaledVector(o[7],1.092548*(n*r)),e.addScaledVector(o[8],.546274*(n*n-i*i)),e}getIrradianceAt(t,e){let n=t.x,i=t.y,r=t.z,o=this.coefficients;return e.copy(o[0]).multiplyScalar(.886227),e.addScaledVector(o[1],2*.511664*i),e.addScaledVector(o[2],2*.511664*r),e.addScaledVector(o[3],2*.511664*n),e.addScaledVector(o[4],2*.429043*n*i),e.addScaledVector(o[5],2*.429043*i*r),e.addScaledVector(o[6],.743125*r*r-.247708),e.addScaledVector(o[7],2*.429043*n*r),e.addScaledVector(o[8],.429043*(n*n-i*i)),e}add(t){for(let e=0;e<9;e++)this.coefficients[e].add(t.coefficients[e]);return this}addScaledSH(t,e){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(t.coefficients[n],e);return this}scale(t){for(let e=0;e<9;e++)this.coefficients[e].multiplyScalar(t);return this}lerp(t,e){for(let n=0;n<9;n++)this.coefficients[n].lerp(t.coefficients[n],e);return this}equals(t){for(let e=0;e<9;e++)if(!this.coefficients[e].equals(t.coefficients[e]))return!1;return!0}copy(t){return this.set(t.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(t,e=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].fromArray(t,e+i*3);return this}toArray(t=[],e=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].toArray(t,e+i*3);return t}static getBasisAt(t,e){let n=t.x,i=t.y,r=t.z;e[0]=.282095,e[1]=.488603*i,e[2]=.488603*r,e[3]=.488603*n,e[4]=1.092548*n*i,e[5]=1.092548*i*r,e[6]=.315392*(3*r*r-1),e[7]=1.092548*n*r,e[8]=.546274*(n*n-i*i)}},gc=class extends Mi{constructor(t=new mc,e=1){super(void 0,e),this.isLightProbe=!0,this.sh=t}copy(t){return super.copy(t),this.sh.copy(t.sh),this}fromJSON(t){return this.intensity=t.intensity,this.sh.fromArray(t.sh),this}toJSON(t){let e=super.toJSON(t);return e.object.sh=this.sh.toArray(),e}},xc=class s extends mn{constructor(t){super(t),this.textures={}}load(t,e,n,i){let r=this,o=new oi(r.manager);o.setPath(r.path),o.setRequestHeader(r.requestHeader),o.setWithCredentials(r.withCredentials),o.load(t,function(a){try{e(r.parse(JSON.parse(a)))}catch(l){i?i(l):console.error(l),r.manager.itemError(t)}},n,i)}parse(t){let e=this.textures;function n(r){return e[r]===void 0&&console.warn("THREE.MaterialLoader: Undefined texture",r),e[r]}let i=this.createMaterialFromType(t.type);if(t.uuid!==void 0&&(i.uuid=t.uuid),t.name!==void 0&&(i.name=t.name),t.color!==void 0&&i.color!==void 0&&i.color.setHex(t.color),t.roughness!==void 0&&(i.roughness=t.roughness),t.metalness!==void 0&&(i.metalness=t.metalness),t.sheen!==void 0&&(i.sheen=t.sheen),t.sheenColor!==void 0&&(i.sheenColor=new Zt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(i.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&i.emissive!==void 0&&i.emissive.setHex(t.emissive),t.specular!==void 0&&i.specular!==void 0&&i.specular.setHex(t.specular),t.specularIntensity!==void 0&&(i.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&i.specularColor!==void 0&&i.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(i.shininess=t.shininess),t.clearcoat!==void 0&&(i.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(i.dispersion=t.dispersion),t.iridescence!==void 0&&(i.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(i.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(i.transmission=t.transmission),t.thickness!==void 0&&(i.thickness=t.thickness),t.attenuationDistance!==void 0&&(i.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&i.attenuationColor!==void 0&&i.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(i.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(i.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(i.fog=t.fog),t.flatShading!==void 0&&(i.flatShading=t.flatShading),t.blending!==void 0&&(i.blending=t.blending),t.combine!==void 0&&(i.combine=t.combine),t.side!==void 0&&(i.side=t.side),t.shadowSide!==void 0&&(i.shadowSide=t.shadowSide),t.opacity!==void 0&&(i.opacity=t.opacity),t.transparent!==void 0&&(i.transparent=t.transparent),t.alphaTest!==void 0&&(i.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(i.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(i.depthFunc=t.depthFunc),t.depthTest!==void 0&&(i.depthTest=t.depthTest),t.depthWrite!==void 0&&(i.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(i.colorWrite=t.colorWrite),t.blendSrc!==void 0&&(i.blendSrc=t.blendSrc),t.blendDst!==void 0&&(i.blendDst=t.blendDst),t.blendEquation!==void 0&&(i.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(i.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(i.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(i.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&i.blendColor!==void 0&&i.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(i.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(i.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(i.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(i.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(i.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(i.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(i.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(i.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(i.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(i.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(i.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(i.rotation=t.rotation),t.linewidth!==void 0&&(i.linewidth=t.linewidth),t.dashSize!==void 0&&(i.dashSize=t.dashSize),t.gapSize!==void 0&&(i.gapSize=t.gapSize),t.scale!==void 0&&(i.scale=t.scale),t.polygonOffset!==void 0&&(i.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(i.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(i.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(i.dithering=t.dithering),t.alphaToCoverage!==void 0&&(i.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(i.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(i.forceSinglePass=t.forceSinglePass),t.visible!==void 0&&(i.visible=t.visible),t.toneMapped!==void 0&&(i.toneMapped=t.toneMapped),t.userData!==void 0&&(i.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?i.vertexColors=t.vertexColors>0:i.vertexColors=t.vertexColors),t.uniforms!==void 0)for(let r in t.uniforms){let o=t.uniforms[r];switch(i.uniforms[r]={},o.type){case"t":i.uniforms[r].value=n(o.value);break;case"c":i.uniforms[r].value=new Zt().setHex(o.value);break;case"v2":i.uniforms[r].value=new _t().fromArray(o.value);break;case"v3":i.uniforms[r].value=new U().fromArray(o.value);break;case"v4":i.uniforms[r].value=new Te().fromArray(o.value);break;case"m3":i.uniforms[r].value=new xe().fromArray(o.value);break;case"m4":i.uniforms[r].value=new pe().fromArray(o.value);break;default:i.uniforms[r].value=o.value}}if(t.defines!==void 0&&(i.defines=t.defines),t.vertexShader!==void 0&&(i.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(i.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(i.glslVersion=t.glslVersion),t.extensions!==void 0)for(let r in t.extensions)i.extensions[r]=t.extensions[r];if(t.lights!==void 0&&(i.lights=t.lights),t.clipping!==void 0&&(i.clipping=t.clipping),t.size!==void 0&&(i.size=t.size),t.sizeAttenuation!==void 0&&(i.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(i.map=n(t.map)),t.matcap!==void 0&&(i.matcap=n(t.matcap)),t.alphaMap!==void 0&&(i.alphaMap=n(t.alphaMap)),t.bumpMap!==void 0&&(i.bumpMap=n(t.bumpMap)),t.bumpScale!==void 0&&(i.bumpScale=t.bumpScale),t.normalMap!==void 0&&(i.normalMap=n(t.normalMap)),t.normalMapType!==void 0&&(i.normalMapType=t.normalMapType),t.normalScale!==void 0){let r=t.normalScale;Array.isArray(r)===!1&&(r=[r,r]),i.normalScale=new _t().fromArray(r)}return t.displacementMap!==void 0&&(i.displacementMap=n(t.displacementMap)),t.displacementScale!==void 0&&(i.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(i.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(i.roughnessMap=n(t.roughnessMap)),t.metalnessMap!==void 0&&(i.metalnessMap=n(t.metalnessMap)),t.emissiveMap!==void 0&&(i.emissiveMap=n(t.emissiveMap)),t.emissiveIntensity!==void 0&&(i.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(i.specularMap=n(t.specularMap)),t.specularIntensityMap!==void 0&&(i.specularIntensityMap=n(t.specularIntensityMap)),t.specularColorMap!==void 0&&(i.specularColorMap=n(t.specularColorMap)),t.envMap!==void 0&&(i.envMap=n(t.envMap)),t.envMapRotation!==void 0&&i.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(i.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(i.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(i.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(i.lightMap=n(t.lightMap)),t.lightMapIntensity!==void 0&&(i.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(i.aoMap=n(t.aoMap)),t.aoMapIntensity!==void 0&&(i.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(i.gradientMap=n(t.gradientMap)),t.clearcoatMap!==void 0&&(i.clearcoatMap=n(t.clearcoatMap)),t.clearcoatRoughnessMap!==void 0&&(i.clearcoatRoughnessMap=n(t.clearcoatRoughnessMap)),t.clearcoatNormalMap!==void 0&&(i.clearcoatNormalMap=n(t.clearcoatNormalMap)),t.clearcoatNormalScale!==void 0&&(i.clearcoatNormalScale=new _t().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(i.iridescenceMap=n(t.iridescenceMap)),t.iridescenceThicknessMap!==void 0&&(i.iridescenceThicknessMap=n(t.iridescenceThicknessMap)),t.transmissionMap!==void 0&&(i.transmissionMap=n(t.transmissionMap)),t.thicknessMap!==void 0&&(i.thicknessMap=n(t.thicknessMap)),t.anisotropyMap!==void 0&&(i.anisotropyMap=n(t.anisotropyMap)),t.sheenColorMap!==void 0&&(i.sheenColorMap=n(t.sheenColorMap)),t.sheenRoughnessMap!==void 0&&(i.sheenRoughnessMap=n(t.sheenRoughnessMap)),i}setTextures(t){return this.textures=t,this}createMaterialFromType(t){return s.createMaterialFromType(t)}static createMaterialFromType(t){let e={ShadowMaterial:$a,SpriteMaterial:ho,RawShaderMaterial:Ka,ShaderMaterial:wn,PointsMaterial:fo,MeshPhysicalMaterial:ja,MeshStandardMaterial:To,MeshPhongMaterial:Qa,MeshToonMaterial:tc,MeshNormalMaterial:ec,MeshLambertMaterial:nc,MeshDepthMaterial:Eo,MeshDistanceMaterial:Ao,MeshBasicMaterial:_i,MeshMatcapMaterial:ic,LineDashedMaterial:sc,LineBasicMaterial:fn,Material:an};return new e[t]}},Po=class{static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}},vc=class extends ge{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},yc=class extends mn{constructor(t){super(t)}load(t,e,n,i){let r=this,o=new oi(r.manager);o.setPath(r.path),o.setRequestHeader(r.requestHeader),o.setWithCredentials(r.withCredentials),o.load(t,function(a){try{e(r.parse(JSON.parse(a)))}catch(l){i?i(l):console.error(l),r.manager.itemError(t)}},n,i)}parse(t){let e={},n={};function i(f,p){if(e[p]!==void 0)return e[p];let m=f.interleavedBuffers[p],x=r(f,m.buffer),v=Kr(m.type,x),y=new sr(v,m.stride);return y.uuid=m.uuid,e[p]=y,y}function r(f,p){if(n[p]!==void 0)return n[p];let m=f.arrayBuffers[p],x=new Uint32Array(m).buffer;return n[p]=x,x}let o=t.isInstancedBufferGeometry?new vc:new ge,a=t.data.index;if(a!==void 0){let f=Kr(a.type,a.array);o.setIndex(new De(f,1))}let l=t.data.attributes;for(let f in l){let p=l[f],g;if(p.isInterleavedBufferAttribute){let m=i(t.data,p.data);g=new ws(m,p.itemSize,p.offset,p.normalized)}else{let m=Kr(p.type,p.array),x=p.isInstancedBufferAttribute?es:De;g=new x(m,p.itemSize,p.normalized)}p.name!==void 0&&(g.name=p.name),p.usage!==void 0&&g.setUsage(p.usage),o.setAttribute(f,g)}let c=t.data.morphAttributes;if(c)for(let f in c){let p=c[f],g=[];for(let m=0,x=p.length;m<x;m++){let v=p[m],y;if(v.isInterleavedBufferAttribute){let _=i(t.data,v.data);y=new ws(_,v.itemSize,v.offset,v.normalized)}else{let _=Kr(v.type,v.array);y=new De(_,v.itemSize,v.normalized)}v.name!==void 0&&(y.name=v.name),g.push(y)}o.morphAttributes[f]=g}t.data.morphTargetsRelative&&(o.morphTargetsRelative=!0);let u=t.data.groups||t.data.drawcalls||t.data.offsets;if(u!==void 0)for(let f=0,p=u.length;f!==p;++f){let g=u[f];o.addGroup(g.start,g.count,g.materialIndex)}let d=t.data.boundingSphere;return d!==void 0&&(o.boundingSphere=new nn().fromJSON(d)),t.name&&(o.name=t.name),t.userData&&(o.userData=t.userData),o}},Hh=class extends mn{constructor(t){super(t)}load(t,e,n,i){let r=this,o=this.path===""?Po.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||o;let a=new oi(this.manager);a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(t,function(l){let c=null;try{c=JSON.parse(l)}catch(u){i!==void 0&&i(u),console.error("THREE:ObjectLoader: Can't parse "+t+".",u.message);return}let h=c.metadata;if(h===void 0||h.type===void 0||h.type.toLowerCase()==="geometry"){i!==void 0&&i(new Error("THREE.ObjectLoader: Can't load "+t)),console.error("THREE.ObjectLoader: Can't load "+t);return}r.parse(c,e)},n,i)}async loadAsync(t,e){let n=this,i=this.path===""?Po.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||i;let r=new oi(this.manager);r.setPath(this.path),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials);let o=await r.loadAsync(t,e),a=JSON.parse(o),l=a.metadata;if(l===void 0||l.type===void 0||l.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+t);return await n.parseAsync(a)}parse(t,e){let n=this.parseAnimations(t.animations),i=this.parseShapes(t.shapes),r=this.parseGeometries(t.geometries,i),o=this.parseImages(t.images,function(){e!==void 0&&e(c)}),a=this.parseTextures(t.textures,o),l=this.parseMaterials(t.materials,a),c=this.parseObject(t.object,r,l,a,n),h=this.parseSkeletons(t.skeletons,c);if(this.bindSkeletons(c,h),this.bindLightTargets(c),e!==void 0){let u=!1;for(let d in o)if(o[d].data instanceof HTMLImageElement){u=!0;break}u===!1&&e(c)}return c}async parseAsync(t){let e=this.parseAnimations(t.animations),n=this.parseShapes(t.shapes),i=this.parseGeometries(t.geometries,n),r=await this.parseImagesAsync(t.images),o=this.parseTextures(t.textures,r),a=this.parseMaterials(t.materials,o),l=this.parseObject(t.object,i,a,o,e),c=this.parseSkeletons(t.skeletons,l);return this.bindSkeletons(l,c),this.bindLightTargets(l),l}parseShapes(t){let e={};if(t!==void 0)for(let n=0,i=t.length;n<i;n++){let r=new yi().fromJSON(t[n]);e[r.uuid]=r}return e}parseSkeletons(t,e){let n={},i={};if(e.traverse(function(r){r.isBone&&(i[r.uuid]=r)}),t!==void 0)for(let r=0,o=t.length;r<o;r++){let a=new Aa().fromJSON(t[r],i);n[a.uuid]=a}return n}parseGeometries(t,e){let n={};if(t!==void 0){let i=new yc;for(let r=0,o=t.length;r<o;r++){let a,l=t[r];switch(l.type){case"BufferGeometry":case"InstancedBufferGeometry":a=i.parse(l);break;default:l.type in Z0?a=Z0[l.type].fromJSON(l,e):console.warn(`THREE.ObjectLoader: Unsupported geometry type "${l.type}"`)}a.uuid=l.uuid,l.name!==void 0&&(a.name=l.name),l.userData!==void 0&&(a.userData=l.userData),n[l.uuid]=a}}return n}parseMaterials(t,e){let n={},i={};if(t!==void 0){let r=new xc;r.setTextures(e);for(let o=0,a=t.length;o<a;o++){let l=t[o];n[l.uuid]===void 0&&(n[l.uuid]=r.parse(l)),i[l.uuid]=n[l.uuid]}}return i}parseAnimations(t){let e={};if(t!==void 0)for(let n=0;n<t.length;n++){let i=t[n],r=Is.parse(i);e[r.uuid]=r}return e}parseImages(t,e){let n=this,i={},r;function o(l){return n.manager.itemStart(l),r.load(l,function(){n.manager.itemEnd(l)},void 0,function(){n.manager.itemError(l),n.manager.itemEnd(l)})}function a(l){if(typeof l=="string"){let c=l,h=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(c)?c:n.resourcePath+c;return o(h)}else return l.data?{data:Kr(l.type,l.data),width:l.width,height:l.height}:null}if(t!==void 0&&t.length>0){let l=new Io(e);r=new Ps(l),r.setCrossOrigin(this.crossOrigin);for(let c=0,h=t.length;c<h;c++){let u=t[c],d=u.url;if(Array.isArray(d)){let f=[];for(let p=0,g=d.length;p<g;p++){let m=d[p],x=a(m);x!==null&&(x instanceof HTMLImageElement?f.push(x):f.push(new $n(x.data,x.width,x.height)))}i[u.uuid]=new gi(f)}else{let f=a(u.url);i[u.uuid]=new gi(f)}}}return i}async parseImagesAsync(t){let e=this,n={},i;async function r(o){if(typeof o=="string"){let a=o,l=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(a)?a:e.resourcePath+a;return await i.loadAsync(l)}else return o.data?{data:Kr(o.type,o.data),width:o.width,height:o.height}:null}if(t!==void 0&&t.length>0){i=new Ps(this.manager),i.setCrossOrigin(this.crossOrigin);for(let o=0,a=t.length;o<a;o++){let l=t[o],c=l.url;if(Array.isArray(c)){let h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u],p=await r(f);p!==null&&(p instanceof HTMLImageElement?h.push(p):h.push(new $n(p.data,p.width,p.height)))}n[l.uuid]=new gi(h)}else{let h=await r(l.url);n[l.uuid]=new gi(h)}}}return n}parseTextures(t,e){function n(r,o){return typeof r=="number"?r:(console.warn("THREE.ObjectLoader.parseTexture: Constant should be in numeric form.",r),o[r])}let i={};if(t!==void 0)for(let r=0,o=t.length;r<o;r++){let a=t[r];a.image===void 0&&console.warn('THREE.ObjectLoader: No "image" specified for',a.uuid),e[a.image]===void 0&&console.warn("THREE.ObjectLoader: Undefined image",a.image);let l=e[a.image],c=l.data,h;Array.isArray(c)?(h=new Ss,c.length===6&&(h.needsUpdate=!0)):(c&&c.data?h=new $n:h=new je,c&&(h.needsUpdate=!0)),h.source=l,h.uuid=a.uuid,a.name!==void 0&&(h.name=a.name),a.mapping!==void 0&&(h.mapping=n(a.mapping,J2)),a.channel!==void 0&&(h.channel=a.channel),a.offset!==void 0&&h.offset.fromArray(a.offset),a.repeat!==void 0&&h.repeat.fromArray(a.repeat),a.center!==void 0&&h.center.fromArray(a.center),a.rotation!==void 0&&(h.rotation=a.rotation),a.wrap!==void 0&&(h.wrapS=n(a.wrap[0],j0),h.wrapT=n(a.wrap[1],j0)),a.format!==void 0&&(h.format=a.format),a.internalFormat!==void 0&&(h.internalFormat=a.internalFormat),a.type!==void 0&&(h.type=a.type),a.colorSpace!==void 0&&(h.colorSpace=a.colorSpace),a.minFilter!==void 0&&(h.minFilter=n(a.minFilter,Q0)),a.magFilter!==void 0&&(h.magFilter=n(a.magFilter,Q0)),a.anisotropy!==void 0&&(h.anisotropy=a.anisotropy),a.flipY!==void 0&&(h.flipY=a.flipY),a.generateMipmaps!==void 0&&(h.generateMipmaps=a.generateMipmaps),a.premultiplyAlpha!==void 0&&(h.premultiplyAlpha=a.premultiplyAlpha),a.unpackAlignment!==void 0&&(h.unpackAlignment=a.unpackAlignment),a.compareFunction!==void 0&&(h.compareFunction=a.compareFunction),a.userData!==void 0&&(h.userData=a.userData),i[a.uuid]=h}return i}parseObject(t,e,n,i,r){let o;function a(d){return e[d]===void 0&&console.warn("THREE.ObjectLoader: Undefined geometry",d),e[d]}function l(d){if(d!==void 0){if(Array.isArray(d)){let f=[];for(let p=0,g=d.length;p<g;p++){let m=d[p];n[m]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",m),f.push(n[m])}return f}return n[d]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",d),n[d]}}function c(d){return i[d]===void 0&&console.warn("THREE.ObjectLoader: Undefined texture",d),i[d]}let h,u;switch(t.type){case"Scene":o=new Sa,t.background!==void 0&&(Number.isInteger(t.background)?o.background=new Zt(t.background):o.background=c(t.background)),t.environment!==void 0&&(o.environment=c(t.environment)),t.fog!==void 0&&(t.fog.type==="Fog"?o.fog=new Ma(t.fog.color,t.fog.near,t.fog.far):t.fog.type==="FogExp2"&&(o.fog=new ba(t.fog.color,t.fog.density)),t.fog.name!==""&&(o.fog.name=t.fog.name)),t.backgroundBlurriness!==void 0&&(o.backgroundBlurriness=t.backgroundBlurriness),t.backgroundIntensity!==void 0&&(o.backgroundIntensity=t.backgroundIntensity),t.backgroundRotation!==void 0&&o.backgroundRotation.fromArray(t.backgroundRotation),t.environmentIntensity!==void 0&&(o.environmentIntensity=t.environmentIntensity),t.environmentRotation!==void 0&&o.environmentRotation.fromArray(t.environmentRotation);break;case"PerspectiveCamera":o=new tn(t.fov,t.aspect,t.near,t.far),t.focus!==void 0&&(o.focus=t.focus),t.zoom!==void 0&&(o.zoom=t.zoom),t.filmGauge!==void 0&&(o.filmGauge=t.filmGauge),t.filmOffset!==void 0&&(o.filmOffset=t.filmOffset),t.view!==void 0&&(o.view=Object.assign({},t.view));break;case"OrthographicCamera":o=new pr(t.left,t.right,t.top,t.bottom,t.near,t.far),t.zoom!==void 0&&(o.zoom=t.zoom),t.view!==void 0&&(o.view=Object.assign({},t.view));break;case"AmbientLight":o=new fc(t.color,t.intensity);break;case"DirectionalLight":o=new dc(t.color,t.intensity),o.target=t.target||"";break;case"PointLight":o=new uc(t.color,t.intensity,t.distance,t.decay);break;case"RectAreaLight":o=new pc(t.color,t.intensity,t.width,t.height);break;case"SpotLight":o=new hc(t.color,t.intensity,t.distance,t.angle,t.penumbra,t.decay),o.target=t.target||"";break;case"HemisphereLight":o=new cc(t.color,t.groundColor,t.intensity);break;case"LightProbe":o=new gc().fromJSON(t);break;case"SkinnedMesh":h=a(t.geometry),u=l(t.material),o=new Ea(h,u),t.bindMode!==void 0&&(o.bindMode=t.bindMode),t.bindMatrix!==void 0&&o.bindMatrix.fromArray(t.bindMatrix),t.skeleton!==void 0&&(o.skeleton=t.skeleton);break;case"Mesh":h=a(t.geometry),u=l(t.material),o=new Ge(h,u);break;case"InstancedMesh":h=a(t.geometry),u=l(t.material);let d=t.count,f=t.instanceMatrix,p=t.instanceColor;o=new rr(h,u,d),o.instanceMatrix=new es(new Float32Array(f.array),16),p!==void 0&&(o.instanceColor=new es(new Float32Array(p.array),p.itemSize));break;case"BatchedMesh":h=a(t.geometry),u=l(t.material),o=new Ra(t.maxInstanceCount,t.maxVertexCount,t.maxIndexCount,u),o.geometry=h,o.perObjectFrustumCulled=t.perObjectFrustumCulled,o.sortObjects=t.sortObjects,o._drawRanges=t.drawRanges,o._reservedRanges=t.reservedRanges,o._geometryInfo=t.geometryInfo.map(g=>{let m=null,x=null;return g.boundingBox!==void 0&&(m=new on().fromJSON(g.boundingBox)),g.boundingSphere!==void 0&&(x=new nn().fromJSON(g.boundingSphere)),{...g,boundingBox:m,boundingSphere:x}}),o._instanceInfo=t.instanceInfo,o._availableInstanceIds=t._availableInstanceIds,o._availableGeometryIds=t._availableGeometryIds,o._nextIndexStart=t.nextIndexStart,o._nextVertexStart=t.nextVertexStart,o._geometryCount=t.geometryCount,o._maxInstanceCount=t.maxInstanceCount,o._maxVertexCount=t.maxVertexCount,o._maxIndexCount=t.maxIndexCount,o._geometryInitialized=t.geometryInitialized,o._matricesTexture=c(t.matricesTexture.uuid),o._indirectTexture=c(t.indirectTexture.uuid),t.colorsTexture!==void 0&&(o._colorsTexture=c(t.colorsTexture.uuid)),t.boundingSphere!==void 0&&(o.boundingSphere=new nn().fromJSON(t.boundingSphere)),t.boundingBox!==void 0&&(o.boundingBox=new on().fromJSON(t.boundingBox));break;case"LOD":o=new Ta;break;case"Line":o=new bi(a(t.geometry),l(t.material));break;case"LineLoop":o=new Ia(a(t.geometry),l(t.material));break;case"LineSegments":o=new Qn(a(t.geometry),l(t.material));break;case"PointCloud":case"Points":o=new Pa(a(t.geometry),l(t.material));break;case"Sprite":o=new wa(l(t.material));break;case"Group":o=new xi;break;case"Bone":o=new uo;break;default:o=new Re}if(o.uuid=t.uuid,t.name!==void 0&&(o.name=t.name),t.matrix!==void 0?(o.matrix.fromArray(t.matrix),t.matrixAutoUpdate!==void 0&&(o.matrixAutoUpdate=t.matrixAutoUpdate),o.matrixAutoUpdate&&o.matrix.decompose(o.position,o.quaternion,o.scale)):(t.position!==void 0&&o.position.fromArray(t.position),t.rotation!==void 0&&o.rotation.fromArray(t.rotation),t.quaternion!==void 0&&o.quaternion.fromArray(t.quaternion),t.scale!==void 0&&o.scale.fromArray(t.scale)),t.up!==void 0&&o.up.fromArray(t.up),t.castShadow!==void 0&&(o.castShadow=t.castShadow),t.receiveShadow!==void 0&&(o.receiveShadow=t.receiveShadow),t.shadow&&(t.shadow.intensity!==void 0&&(o.shadow.intensity=t.shadow.intensity),t.shadow.bias!==void 0&&(o.shadow.bias=t.shadow.bias),t.shadow.normalBias!==void 0&&(o.shadow.normalBias=t.shadow.normalBias),t.shadow.radius!==void 0&&(o.shadow.radius=t.shadow.radius),t.shadow.mapSize!==void 0&&o.shadow.mapSize.fromArray(t.shadow.mapSize),t.shadow.camera!==void 0&&(o.shadow.camera=this.parseObject(t.shadow.camera))),t.visible!==void 0&&(o.visible=t.visible),t.frustumCulled!==void 0&&(o.frustumCulled=t.frustumCulled),t.renderOrder!==void 0&&(o.renderOrder=t.renderOrder),t.userData!==void 0&&(o.userData=t.userData),t.layers!==void 0&&(o.layers.mask=t.layers),t.children!==void 0){let d=t.children;for(let f=0;f<d.length;f++)o.add(this.parseObject(d[f],e,n,i,r))}if(t.animations!==void 0){let d=t.animations;for(let f=0;f<d.length;f++){let p=d[f];o.animations.push(r[p])}}if(t.type==="LOD"){t.autoUpdate!==void 0&&(o.autoUpdate=t.autoUpdate);let d=t.levels;for(let f=0;f<d.length;f++){let p=d[f],g=o.getObjectByProperty("uuid",p.object);g!==void 0&&o.addLevel(g,p.distance,p.hysteresis)}}return o}bindSkeletons(t,e){Object.keys(e).length!==0&&t.traverse(function(n){if(n.isSkinnedMesh===!0&&n.skeleton!==void 0){let i=e[n.skeleton];i===void 0?console.warn("THREE.ObjectLoader: No skeleton found with UUID:",n.skeleton):n.bind(i,n.bindMatrix)}})}bindLightTargets(t){t.traverse(function(e){if(e.isDirectionalLight||e.isSpotLight){let n=e.target,i=t.getObjectByProperty("uuid",n);i!==void 0?e.target=i:e.target=new Re}})}},J2={UVMapping:Dc,CubeReflectionMapping:ki,CubeRefractionMapping:rs,EquirectangularReflectionMapping:Uo,EquirectangularRefractionMapping:Fo,CubeUVReflectionMapping:mr},j0={RepeatWrapping:Qr,ClampToEdgeWrapping:Zn,MirroredRepeatWrapping:to},Q0={NearestFilter:dn,NearestMipmapNearestFilter:Iu,NearestMipmapLinearFilter:gr,LinearFilter:en,LinearMipmapNearestFilter:No,LinearMipmapLinearFilter:wi},Wd=new WeakMap,Gh=class extends mn{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=vi.get(`image-bitmap:${t}`);if(o!==void 0){if(r.manager.itemStart(t),o.then){o.then(c=>{if(Wd.has(o)===!0)i&&i(Wd.get(o)),r.manager.itemError(t),r.manager.itemEnd(t);else return e&&e(c),r.manager.itemEnd(t),c});return}return setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(t,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return vi.add(`image-bitmap:${t}`,c),e&&e(c),r.manager.itemEnd(t),c}).catch(function(c){i&&i(c),Wd.set(l,c),vi.remove(`image-bitmap:${t}`),r.manager.itemError(t),r.manager.itemEnd(t)});vi.add(`image-bitmap:${t}`,l),r.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},hh,Do=class{static getContext(){return hh===void 0&&(hh=new(window.AudioContext||window.webkitAudioContext)),hh}static setContext(t){hh=t}},Wh=class extends mn{constructor(t){super(t)}load(t,e,n,i){let r=this,o=new oi(this.manager);o.setResponseType("arraybuffer"),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(t,function(l){try{let c=l.slice(0);Do.getContext().decodeAudioData(c,function(u){e(u)}).catch(a)}catch(c){a(c)}},n,i);function a(l){i?i(l):console.error(l),r.manager.itemError(t)}}},t1=new pe,e1=new pe,Hs=new pe,Xh=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new tn,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new tn,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(t){let e=this._cache;if(e.focus!==t.focus||e.fov!==t.fov||e.aspect!==t.aspect*this.aspect||e.near!==t.near||e.far!==t.far||e.zoom!==t.zoom||e.eyeSep!==this.eyeSep){e.focus=t.focus,e.fov=t.fov,e.aspect=t.aspect*this.aspect,e.near=t.near,e.far=t.far,e.zoom=t.zoom,e.eyeSep=this.eyeSep,Hs.copy(t.projectionMatrix);let i=e.eyeSep/2,r=i*e.near/e.focus,o=e.near*Math.tan(Js*e.fov*.5)/e.zoom,a,l;e1.elements[12]=-i,t1.elements[12]=i,a=-o*e.aspect+r,l=o*e.aspect+r,Hs.elements[0]=2*e.near/(l-a),Hs.elements[8]=(l+a)/(l-a),this.cameraL.projectionMatrix.copy(Hs),a=-o*e.aspect-r,l=o*e.aspect-r,Hs.elements[0]=2*e.near/(l-a),Hs.elements[8]=(l+a)/(l-a),this.cameraR.projectionMatrix.copy(Hs)}this.cameraL.matrixWorld.copy(t.matrixWorld).multiply(e1),this.cameraR.matrixWorld.copy(t.matrixWorld).multiply(t1)}},_c=class extends tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}},bc=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}},Gs=new U,Xd=new pn,$2=new U,Ws=new U,Xs=new U,qh=class extends Re{constructor(){super(),this.type="AudioListener",this.context=Do.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._clock=new bc}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(t){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=t,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}updateMatrixWorld(t){super.updateMatrixWorld(t);let e=this.context.listener;if(this.timeDelta=this._clock.getDelta(),this.matrixWorld.decompose(Gs,Xd,$2),Ws.set(0,0,-1).applyQuaternion(Xd),Xs.set(0,1,0).applyQuaternion(Xd),e.positionX){let n=this.context.currentTime+this.timeDelta;e.positionX.linearRampToValueAtTime(Gs.x,n),e.positionY.linearRampToValueAtTime(Gs.y,n),e.positionZ.linearRampToValueAtTime(Gs.z,n),e.forwardX.linearRampToValueAtTime(Ws.x,n),e.forwardY.linearRampToValueAtTime(Ws.y,n),e.forwardZ.linearRampToValueAtTime(Ws.z,n),e.upX.linearRampToValueAtTime(Xs.x,n),e.upY.linearRampToValueAtTime(Xs.y,n),e.upZ.linearRampToValueAtTime(Xs.z,n)}else e.setPosition(Gs.x,Gs.y,Gs.z),e.setOrientation(Ws.x,Ws.y,Ws.z,Xs.x,Xs.y,Xs.z)}},Mc=class extends Re{constructor(t){super(),this.type="Audio",this.listener=t,this.context=t.context,this.gain=this.context.createGain(),this.gain.connect(t.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(t){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=t,this.connect(),this}setMediaElementSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(t),this.connect(),this}setMediaStreamSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(t),this.connect(),this}setBuffer(t){return this.buffer=t,this.sourceType="buffer",this.autoplay&&this.play(),this}play(t=0){if(this.isPlaying===!0){console.warn("THREE.Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+t;let e=this.context.createBufferSource();return e.buffer=this.buffer,e.loop=this.loop,e.loopStart=this.loopStart,e.loopEnd=this.loopEnd,e.onended=this.onEnded.bind(this),e.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=e,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(t=0){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+t),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].connect(this.filters[t]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].disconnect(this.filters[t]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(t){return t||(t=[]),this._connected===!0?(this.disconnect(),this.filters=t.slice(),this.connect()):this.filters=t.slice(),this}setDetune(t){return this.detune=t,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(t){return this.setFilters(t?[t]:[])}setPlaybackRate(t){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.playbackRate=t,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1,this._progress=0}getLoop(){return this.hasPlaybackControl===!1?(console.warn("THREE.Audio: this Audio has no playback control."),!1):this.loop}setLoop(t){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.loop=t,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(t){return this.loopStart=t,this}setLoopEnd(t){return this.loopEnd=t,this}getVolume(){return this.gain.gain.value}setVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}copy(t,e){return super.copy(t,e),t.sourceType!=="buffer"?(console.warn("THREE.Audio: Audio source type cannot be copied."),this):(this.autoplay=t.autoplay,this.buffer=t.buffer,this.detune=t.detune,this.loop=t.loop,this.loopStart=t.loopStart,this.loopEnd=t.loopEnd,this.offset=t.offset,this.duration=t.duration,this.playbackRate=t.playbackRate,this.hasPlaybackControl=t.hasPlaybackControl,this.sourceType=t.sourceType,this.filters=t.filters.slice(),this)}clone(t){return new this.constructor(this.listener).copy(this,t)}},qs=new U,n1=new pn,K2=new U,Ys=new U,Yh=class extends Mc{constructor(t){super(t),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){return super.connect(),this.panner.connect(this.gain),this}disconnect(){return super.disconnect(),this.panner.disconnect(this.gain),this}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(t){return this.panner.refDistance=t,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(t){return this.panner.rolloffFactor=t,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(t){return this.panner.distanceModel=t,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(t){return this.panner.maxDistance=t,this}setDirectionalCone(t,e,n){return this.panner.coneInnerAngle=t,this.panner.coneOuterAngle=e,this.panner.coneOuterGain=n,this}updateMatrixWorld(t){if(super.updateMatrixWorld(t),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(qs,n1,K2),Ys.set(0,0,1).applyQuaternion(n1);let e=this.panner;if(e.positionX){let n=this.context.currentTime+this.listener.timeDelta;e.positionX.linearRampToValueAtTime(qs.x,n),e.positionY.linearRampToValueAtTime(qs.y,n),e.positionZ.linearRampToValueAtTime(qs.z,n),e.orientationX.linearRampToValueAtTime(Ys.x,n),e.orientationY.linearRampToValueAtTime(Ys.y,n),e.orientationZ.linearRampToValueAtTime(Ys.z,n)}else e.setPosition(qs.x,qs.y,qs.z),e.setOrientation(Ys.x,Ys.y,Ys.z)}},Zh=class{constructor(t,e=2048){this.analyser=t.context.createAnalyser(),this.analyser.fftSize=e,this.data=new Uint8Array(this.analyser.frequencyBinCount),t.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let t=0,e=this.getFrequencyData();for(let n=0;n<e.length;n++)t+=e[n];return t/e.length}},Sc=class{constructor(t,e,n){this.binding=t,this.valueSize=n;let i,r,o;switch(e){case"quaternion":i=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){let n=this.buffer,i=this.valueSize,r=t*i+i,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[r+a]=n[a];o=e}else{o+=e;let a=e/o;this._mixBufferRegion(n,r,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(t){let e=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,i,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){let e=this.valueSize,n=this.buffer,i=t*e+e,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=e*this._origIndex;this._mixBufferRegion(n,i,l,1-r,e)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*e,1,e);for(let l=e,c=e+e;l!==c;++l)if(n[l]!==n[l+e]){a.setValue(n,i);break}}saveOriginalState(){let t=this.binding,e=this.buffer,n=this.valueSize,i=n*this._origIndex;t.getValue(e,i);for(let r=n,o=i;r!==o;++r)e[r]=e[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){let t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,i,r){if(i>=.5)for(let o=0;o!==r;++o)t[e+o]=t[n+o]}_slerp(t,e,n,i){pn.slerpFlat(t,e,t,e,t,n,i)}_slerpAdditive(t,e,n,i,r){let o=this._workIndex*r;pn.multiplyQuaternionsFlat(t,o,t,e,t,n),pn.slerpFlat(t,e,t,e,t,o,i)}_lerp(t,e,n,i,r){let o=1-i;for(let a=0;a!==r;++a){let l=e+a;t[l]=t[l]*o+t[n+a]*i}}_lerpAdditive(t,e,n,i,r){for(let o=0;o!==r;++o){let a=e+o;t[a]=t[a]+t[n+o]*i}}},ap="\\[\\]\\.:\\/",j2=new RegExp("["+ap+"]","g"),cp="[^"+ap+"]",Q2="[^"+ap.replace("\\.","")+"]",t3=/((?:WC+[\/:])*)/.source.replace("WC",cp),e3=/(WCOD+)?/.source.replace("WCOD",Q2),n3=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",cp),i3=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",cp),s3=new RegExp("^"+t3+e3+n3+i3+"$"),r3=["material","materials","bones","map"],of=class{constructor(t,e,n){let i=n||Ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ue=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(j2,"")}static parseTrackName(t){let e=s3.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);r3.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ue.Composite=of;Ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ue.prototype.GetterByBindingType=[Ue.prototype._getValue_direct,Ue.prototype._getValue_array,Ue.prototype._getValue_arrayElement,Ue.prototype._getValue_toArray];Ue.prototype.SetterByBindingTypeAndVersioning=[[Ue.prototype._setValue_direct,Ue.prototype._setValue_direct_setNeedsUpdate,Ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_array,Ue.prototype._setValue_array_setNeedsUpdate,Ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_arrayElement,Ue.prototype._setValue_arrayElement_setNeedsUpdate,Ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_fromArray,Ue.prototype._setValue_fromArray_setNeedsUpdate,Ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Jh=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=Jn(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let t={};this._indicesByUUID=t;for(let n=0,i=arguments.length;n!==i;++n)t[arguments[n].uuid]=n;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let e=this;this.stats={objects:{get total(){return e._objects.length},get inUse(){return this.total-e.nCachedObjects_}},get bindingsPerObject(){return e._bindings.length}}}add(){let t=this._objects,e=this._indicesByUUID,n=this._paths,i=this._parsedPaths,r=this._bindings,o=r.length,a,l=t.length,c=this.nCachedObjects_;for(let h=0,u=arguments.length;h!==u;++h){let d=arguments[h],f=d.uuid,p=e[f];if(p===void 0){p=l++,e[f]=p,t.push(d);for(let g=0,m=o;g!==m;++g)r[g].push(new Ue(d,n[g],i[g]))}else if(p<c){a=t[p];let g=--c,m=t[g];e[m.uuid]=p,t[p]=m,e[f]=g,t[g]=d;for(let x=0,v=o;x!==v;++x){let y=r[x],_=y[g],M=y[p];y[p]=_,M===void 0&&(M=new Ue(d,n[x],i[x])),y[g]=M}}else t[p]!==a&&console.error("THREE.AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=c}remove(){let t=this._objects,e=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_;for(let o=0,a=arguments.length;o!==a;++o){let l=arguments[o],c=l.uuid,h=e[c];if(h!==void 0&&h>=r){let u=r++,d=t[u];e[d.uuid]=h,t[h]=d,e[c]=u,t[u]=l;for(let f=0,p=i;f!==p;++f){let g=n[f],m=g[u],x=g[h];g[h]=m,g[u]=x}}}this.nCachedObjects_=r}uncache(){let t=this._objects,e=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_,o=t.length;for(let a=0,l=arguments.length;a!==l;++a){let c=arguments[a],h=c.uuid,u=e[h];if(u!==void 0)if(delete e[h],u<r){let d=--r,f=t[d],p=--o,g=t[p];e[f.uuid]=u,t[u]=f,e[g.uuid]=d,t[d]=g,t.pop();for(let m=0,x=i;m!==x;++m){let v=n[m],y=v[d],_=v[p];v[u]=y,v[d]=_,v.pop()}}else{let d=--o,f=t[d];d>0&&(e[f.uuid]=u),t[u]=f,t.pop();for(let p=0,g=i;p!==g;++p){let m=n[p];m[u]=m[d],m.pop()}}}this.nCachedObjects_=r}subscribe_(t,e){let n=this._bindingsIndicesByPath,i=n[t],r=this._bindings;if(i!==void 0)return r[i];let o=this._paths,a=this._parsedPaths,l=this._objects,c=l.length,h=this.nCachedObjects_,u=new Array(c);i=r.length,n[t]=i,o.push(t),a.push(e),r.push(u);for(let d=h,f=l.length;d!==f;++d){let p=l[d];u[d]=new Ue(p,t,e)}return u}unsubscribe_(t){let e=this._bindingsIndicesByPath,n=e[t];if(n!==void 0){let i=this._paths,r=this._parsedPaths,o=this._bindings,a=o.length-1,l=o[a],c=t[a];e[c]=n,o[n]=l,o.pop(),r[n]=r[a],r.pop(),i[n]=i[a],i.pop()}}},wc=class{constructor(t,e,n=null,i=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=i;let r=e.tracks,o=r.length,a=new Array(o),l={endingStart:vs,endingEnd:vs};for(let c=0;c!==o;++c){let h=r[c].createInterpolant(null);a[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Vf,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n=!1){if(t.fadeOut(e),this.fadeIn(e),n===!0){let i=this._clip.duration,r=t._clip.duration,o=r/i,a=i/r;t.warp(1,o,e),this.warp(a,1,e)}return this}crossFadeTo(t,e,n=!1){return t.crossFadeFrom(this,e,n)}stopFading(){let t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){let i=this._mixer,r=i.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=t/o,c[1]=e/o,this}stopWarping(){let t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,i){if(!this.enabled){this._updateWeight(t);return}let r=this._startTime;if(r!==null){let l=(t-r)*n;l<0||n===0?e=0:(this._startTime=null,e=n*l)}e*=this._updateTimeScale(t);let o=this._updateTime(e),a=this._updateWeight(t);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Ou:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulateAdditive(a);break;case fl:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulate(i,a)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopWarping(),e===0?this.paused=!0:this.timeScale=e)}}return this._effectiveTimeScale=e,e}_updateTime(t){let e=this._clip.duration,n=this.loop,i=this.time+t,r=this._loopCount,o=n===Hf;if(t===0)return r===-1?i:o&&(r&1)===1?e-i:i;if(n===Bf){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(i>=e)i=e;else if(i<0)i=0;else{this.time=i;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(r===-1&&(t>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=e||i<0){let a=Math.floor(i/e);i-=e*a,r+=Math.abs(a);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=t>0?e:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(l===1){let c=t<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(r&1)===1)return e-i}return i}_setEndings(t,e,n){let i=this._interpolantSettings;n?(i.endingStart=ys,i.endingEnd=ys):(t?i.endingStart=this.zeroSlopeAtStart?ys:vs:i.endingStart=no,e?i.endingEnd=this.zeroSlopeAtEnd?ys:vs:i.endingEnd=no)}_scheduleFading(t,e,n){let i=this._mixer,r=i.time,o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=e,a[1]=r+t,l[1]=n,this}},o3=new Float32Array(1),$h=class extends Kn{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(t,e){let n=t._localRoot||this._root,i=t._clip.tracks,r=i.length,o=t._propertyBindings,a=t._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==r;++u){let d=i[u],f=d.name,p=h[f];if(p!==void 0)++p.referenceCount,o[u]=p;else{if(p=o[u],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,f));continue}let g=e&&e._propertyBindings[u].binding.parsedPath;p=new Sc(Ue.create(n,f,g),d.ValueTypeName,d.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,f),o[u]=p}a[u].resultBuffer=p.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){let n=(t._localRoot||this._root).uuid,i=t._clip.uuid,r=this._actionsByClip[i];this._bindAction(t,r&&r.knownActions[0]),this._addInactiveAction(t,i,n)}let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let r=e[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let r=e[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){let e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){let i=this._actions,r=this._actionsByClip,o=r[e];if(o===void 0)o={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,r[e]=o;else{let a=o.knownActions;t._byClipCacheIndex=a.length,a.push(t)}t._cacheIndex=i.length,i.push(t),o.actionByRoot[n]=t}_removeInactiveAction(t){let e=this._actions,n=e[e.length-1],i=t._cacheIndex;n._cacheIndex=i,e[i]=n,e.pop(),t._cacheIndex=null;let r=t._clip.uuid,o=this._actionsByClip,a=o[r],l=a.knownActions,c=l[l.length-1],h=t._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),t._byClipCacheIndex=null;let u=a.actionByRoot,d=(t._localRoot||this._root).uuid;delete u[d],l.length===0&&delete o[r],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let r=e[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(t){let e=this._actions,n=t._cacheIndex,i=this._nActiveActions++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_takeBackAction(t){let e=this._actions,n=t._cacheIndex,i=--this._nActiveActions,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_addInactiveBinding(t,e,n){let i=this._bindingsByRootAndName,r=this._bindings,o=i[e];o===void 0&&(o={},i[e]=o),o[n]=t,t._cacheIndex=r.length,r.push(t)}_removeInactiveBinding(t){let e=this._bindings,n=t.binding,i=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[i],l=e[e.length-1],c=t._cacheIndex;l._cacheIndex=c,e[c]=l,e.pop(),delete a[r],Object.keys(a).length===0&&delete o[i]}_lendBinding(t){let e=this._bindings,n=t._cacheIndex,i=this._nActiveBindings++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_takeBackBinding(t){let e=this._bindings,n=t._cacheIndex,i=--this._nActiveBindings,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_lendControlInterpolant(){let t=this._controlInterpolants,e=this._nActiveControlInterpolants++,n=t[e];return n===void 0&&(n=new Co(new Float32Array(2),new Float32Array(2),1,o3),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){let e=this._controlInterpolants,n=t.__cacheIndex,i=--this._nActiveControlInterpolants,r=e[i];t.__cacheIndex=i,e[i]=t,r.__cacheIndex=n,e[n]=r}clipAction(t,e,n){let i=e||this._root,r=i.uuid,o=typeof t=="string"?Is.findByName(i,t):t,a=o!==null?o.uuid:t,l=this._actionsByClip[a],c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=fl),l!==void 0){let u=l.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let h=new wc(this,o,e,n);return this._bindAction(h,c),this._addInactiveAction(h,a,r),h}existingAction(t,e){let n=e||this._root,i=n.uuid,r=typeof t=="string"?Is.findByName(n,t):t,o=r?r.uuid:t,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){let t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;let e=this._actions,n=this._nActiveActions,i=this.time+=t,r=Math.sign(t),o=this._accuIndex^=1;for(let c=0;c!==n;++c)e[c]._update(i,t,r,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){let e=this._actions,n=t.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){let o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let h=c._cacheIndex,u=e[e.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,e[h]=u,e.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(t){let e=t.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,l=a[e];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let i=this._bindingsByRootAndName,r=i[e];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(t,e){let n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},Kh=class extends ao{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isRenderTarget3D=!0,this.depth=n,this.texture=new tr(null,t,e,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},jh=class s{constructor(t){this.value=t}clone(){return new s(this.value.clone===void 0?this.value:this.value.clone())}},a3=0,Qh=class extends Kn{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:a3++}),this.name="",this.usage=so,this.uniforms=[]}add(t){return this.uniforms.push(t),this}remove(t){let e=this.uniforms.indexOf(t);return e!==-1&&this.uniforms.splice(e,1),this}setName(t){return this.name=t,this}setUsage(t){return this.usage=t,this}dispose(){this.dispatchEvent({type:"dispose"})}copy(t){this.name=t.name,this.usage=t.usage;let e=t.uniforms;this.uniforms.length=0;for(let n=0,i=e.length;n<i;n++){let r=Array.isArray(e[n])?e[n]:[e[n]];for(let o=0;o<r.length;o++)this.uniforms.push(r[o].clone())}return this}clone(){return new this.constructor().copy(this)}},tu=class extends sr{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}},eu=class{constructor(t,e,n,i,r,o=!1){this.isGLBufferAttribute=!0,this.name="",this.buffer=t,this.type=e,this.itemSize=n,this.elementSize=i,this.count=r,this.normalized=o,this.version=0}set needsUpdate(t){t===!0&&this.version++}setBuffer(t){return this.buffer=t,this}setType(t,e){return this.type=t,this.elementSize=e,this}setItemSize(t){return this.itemSize=t,this}setCount(t){return this.count=t,this}},i1=new pe,nu=class{constructor(t,e,n=0,i=1/0){this.ray=new ts(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new er,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return i1.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(i1),this}intersectObject(t,e=!0,n=[]){return af(t,this,n,e),n.sort(s1),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)af(t[i],this,n,e);return n.sort(s1),n}};function s1(s,t){return s.distance-t.distance}function af(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)af(r[o],t,e,!0)}}var iu=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=c3.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function c3(){this._document.hidden===!1&&this.reset()}var su=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=fe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(fe(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},ru=class{constructor(t=1,e=0,n=0){this.radius=t,this.theta=e,this.y=n}set(t,e,n){return this.radius=t,this.theta=e,this.y=n,this}copy(t){return this.radius=t.radius,this.theta=t.theta,this.y=t.y,this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+n*n),this.theta=Math.atan2(t,n),this.y=e,this}clone(){return new this.constructor().copy(this)}},ou=class s{constructor(t,e,n,i){s.prototype.isMatrix2=!0,this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}},r1=new _t,au=class{constructor(t=new _t(1/0,1/0),e=new _t(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=r1.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,r1).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},o1=new U,uh=new U,Jr=new U,$r=new U,qd=new U,l3=new U,h3=new U,cu=class{constructor(t=new U,e=new U){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){o1.subVectors(t,this.start),uh.subVectors(this.end,this.start);let n=uh.dot(uh),r=uh.dot(o1)/n;return e&&(r=fe(r,0,1)),r}closestPointToPoint(t,e,n){let i=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(i).add(this.start)}distanceSqToLine3(t,e=l3,n=h3){let i=10000000000000001e-32,r,o,a=this.start,l=t.start,c=this.end,h=t.end;Jr.subVectors(c,a),$r.subVectors(h,l),qd.subVectors(a,l);let u=Jr.dot(Jr),d=$r.dot($r),f=$r.dot(qd);if(u<=i&&d<=i)return e.copy(a),n.copy(l),e.sub(n),e.dot(e);if(u<=i)r=0,o=f/d,o=fe(o,0,1);else{let p=Jr.dot(qd);if(d<=i)o=0,r=fe(-p/u,0,1);else{let g=Jr.dot($r),m=u*d-g*g;m!==0?r=fe((g*f-p*d)/m,0,1):r=0,o=(g*r+f)/d,o<0?(o=0,r=fe(-p/u,0,1)):o>1&&(o=1,r=fe((g-p)/u,0,1))}}return e.copy(a).add(Jr.multiplyScalar(r)),n.copy(l).add($r.multiplyScalar(o)),e.sub(n),e.dot(e)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},a1=new U,lu=class extends Re{constructor(t,e){super(),this.light=t,this.matrixAutoUpdate=!1,this.color=e,this.type="SpotLightHelper";let n=new ge,i=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let o=0,a=1,l=32;o<l;o++,a++){let c=o/l*Math.PI*2,h=a/l*Math.PI*2;i.push(Math.cos(c),Math.sin(c),1,Math.cos(h),Math.sin(h),1)}n.setAttribute("position",new $t(i,3));let r=new fn({fog:!1,toneMapped:!1});this.cone=new Qn(n,r),this.add(this.cone),this.update()}dispose(){this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorld.copy(this.light.matrixWorld);let t=this.light.distance?this.light.distance:1e3,e=t*Math.tan(this.light.angle);this.cone.scale.set(e,e,t),a1.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(a1),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},gs=new U,dh=new pe,Yd=new pe,hu=class extends Qn{constructor(t){let e=lm(t),n=new ge,i=[],r=[];for(let c=0;c<e.length;c++){let h=e[c];h.parent&&h.parent.isBone&&(i.push(0,0,0),i.push(0,0,0),r.push(0,0,0),r.push(0,0,0))}n.setAttribute("position",new $t(i,3)),n.setAttribute("color",new $t(r,3));let o=new fn({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,o),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=t,this.bones=e,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1;let a=new Zt(255),l=new Zt(65280);this.setColors(a,l)}updateMatrixWorld(t){let e=this.bones,n=this.geometry,i=n.getAttribute("position");Yd.copy(this.root.matrixWorld).invert();for(let r=0,o=0;r<e.length;r++){let a=e[r];a.parent&&a.parent.isBone&&(dh.multiplyMatrices(Yd,a.matrixWorld),gs.setFromMatrixPosition(dh),i.setXYZ(o,gs.x,gs.y,gs.z),dh.multiplyMatrices(Yd,a.parent.matrixWorld),gs.setFromMatrixPosition(dh),i.setXYZ(o+1,gs.x,gs.y,gs.z),o+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(t)}setColors(t,e){let i=this.geometry.getAttribute("color");for(let r=0;r<i.count;r+=2)i.setXYZ(r,t.r,t.g,t.b),i.setXYZ(r+1,e.r,e.g,e.b);return i.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}};function lm(s){let t=[];s.isBone===!0&&t.push(s);for(let e=0;e<s.children.length;e++)t.push(...lm(s.children[e]));return t}var uu=class extends Ge{constructor(t,e,n){let i=new Di(e,4,2),r=new _i({wireframe:!0,fog:!1,toneMapped:!1});super(i,r),this.light=t,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){this.geometry.dispose(),this.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},u3=new U,c1=new Zt,l1=new Zt,du=class extends Re{constructor(t,e,n){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";let i=new wo(e);i.rotateY(Math.PI*.5),this.material=new _i({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let r=i.getAttribute("position"),o=new Float32Array(r.count*3);i.setAttribute("color",new De(o,3)),this.add(new Ge(i,this.material)),this.update()}dispose(){this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let t=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let e=t.geometry.getAttribute("color");c1.copy(this.light.color),l1.copy(this.light.groundColor);for(let n=0,i=e.count;n<i;n++){let r=n<i/2?c1:l1;e.setXYZ(n,r.r,r.g,r.b)}e.needsUpdate=!0}this.light.updateWorldMatrix(!0,!1),t.lookAt(u3.setFromMatrixPosition(this.light.matrixWorld).negate())}},fu=class extends Qn{constructor(t=10,e=10,n=4473924,i=8947848){n=new Zt(n),i=new Zt(i);let r=e/2,o=t/e,a=t/2,l=[],c=[];for(let d=0,f=0,p=-a;d<=e;d++,p+=o){l.push(-a,0,p,a,0,p),l.push(p,0,-a,p,0,a);let g=d===r?n:i;g.toArray(c,f),f+=3,g.toArray(c,f),f+=3,g.toArray(c,f),f+=3,g.toArray(c,f),f+=3}let h=new ge;h.setAttribute("position",new $t(l,3)),h.setAttribute("color",new $t(c,3));let u=new fn({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},pu=class extends Qn{constructor(t=10,e=16,n=8,i=64,r=4473924,o=8947848){r=new Zt(r),o=new Zt(o);let a=[],l=[];if(e>1)for(let u=0;u<e;u++){let d=u/e*(Math.PI*2),f=Math.sin(d)*t,p=Math.cos(d)*t;a.push(0,0,0),a.push(f,0,p);let g=u&1?r:o;l.push(g.r,g.g,g.b),l.push(g.r,g.g,g.b)}for(let u=0;u<n;u++){let d=u&1?r:o,f=t-t/n*u;for(let p=0;p<i;p++){let g=p/i*(Math.PI*2),m=Math.sin(g)*f,x=Math.cos(g)*f;a.push(m,0,x),l.push(d.r,d.g,d.b),g=(p+1)/i*(Math.PI*2),m=Math.sin(g)*f,x=Math.cos(g)*f,a.push(m,0,x),l.push(d.r,d.g,d.b)}}let c=new ge;c.setAttribute("position",new $t(a,3)),c.setAttribute("color",new $t(l,3));let h=new fn({vertexColors:!0,toneMapped:!1});super(c,h),this.type="PolarGridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},h1=new U,fh=new U,u1=new U,mu=class extends Re{constructor(t,e,n){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",e===void 0&&(e=1);let i=new ge;i.setAttribute("position",new $t([-e,e,0,e,e,0,e,-e,0,-e,-e,0,-e,e,0],3));let r=new fn({fog:!1,toneMapped:!1});this.lightPlane=new bi(i,r),this.add(this.lightPlane),i=new ge,i.setAttribute("position",new $t([0,0,0,0,0,1],3)),this.targetLine=new bi(i,r),this.add(this.targetLine),this.update()}dispose(){this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),h1.setFromMatrixPosition(this.light.matrixWorld),fh.setFromMatrixPosition(this.light.target.matrixWorld),u1.subVectors(fh,h1),this.lightPlane.lookAt(fh),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(fh),this.targetLine.scale.z=u1.length()}},ph=new U,$e=new nr,gu=class extends Qn{constructor(t){let e=new ge,n=new fn({color:16777215,vertexColors:!0,toneMapped:!1}),i=[],r=[],o={};a("n1","n2"),a("n2","n4"),a("n4","n3"),a("n3","n1"),a("f1","f2"),a("f2","f4"),a("f4","f3"),a("f3","f1"),a("n1","f1"),a("n2","f2"),a("n3","f3"),a("n4","f4"),a("p","n1"),a("p","n2"),a("p","n3"),a("p","n4"),a("u1","u2"),a("u2","u3"),a("u3","u1"),a("c","t"),a("p","c"),a("cn1","cn2"),a("cn3","cn4"),a("cf1","cf2"),a("cf3","cf4");function a(p,g){l(p),l(g)}function l(p){i.push(0,0,0),r.push(0,0,0),o[p]===void 0&&(o[p]=[]),o[p].push(i.length/3-1)}e.setAttribute("position",new $t(i,3)),e.setAttribute("color",new $t(r,3)),super(e,n),this.type="CameraHelper",this.camera=t,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=o,this.update();let c=new Zt(16755200),h=new Zt(16711680),u=new Zt(43775),d=new Zt(16777215),f=new Zt(3355443);this.setColors(c,h,u,d,f)}setColors(t,e,n,i,r){let a=this.geometry.getAttribute("color");return a.setXYZ(0,t.r,t.g,t.b),a.setXYZ(1,t.r,t.g,t.b),a.setXYZ(2,t.r,t.g,t.b),a.setXYZ(3,t.r,t.g,t.b),a.setXYZ(4,t.r,t.g,t.b),a.setXYZ(5,t.r,t.g,t.b),a.setXYZ(6,t.r,t.g,t.b),a.setXYZ(7,t.r,t.g,t.b),a.setXYZ(8,t.r,t.g,t.b),a.setXYZ(9,t.r,t.g,t.b),a.setXYZ(10,t.r,t.g,t.b),a.setXYZ(11,t.r,t.g,t.b),a.setXYZ(12,t.r,t.g,t.b),a.setXYZ(13,t.r,t.g,t.b),a.setXYZ(14,t.r,t.g,t.b),a.setXYZ(15,t.r,t.g,t.b),a.setXYZ(16,t.r,t.g,t.b),a.setXYZ(17,t.r,t.g,t.b),a.setXYZ(18,t.r,t.g,t.b),a.setXYZ(19,t.r,t.g,t.b),a.setXYZ(20,t.r,t.g,t.b),a.setXYZ(21,t.r,t.g,t.b),a.setXYZ(22,t.r,t.g,t.b),a.setXYZ(23,t.r,t.g,t.b),a.setXYZ(24,e.r,e.g,e.b),a.setXYZ(25,e.r,e.g,e.b),a.setXYZ(26,e.r,e.g,e.b),a.setXYZ(27,e.r,e.g,e.b),a.setXYZ(28,e.r,e.g,e.b),a.setXYZ(29,e.r,e.g,e.b),a.setXYZ(30,e.r,e.g,e.b),a.setXYZ(31,e.r,e.g,e.b),a.setXYZ(32,n.r,n.g,n.b),a.setXYZ(33,n.r,n.g,n.b),a.setXYZ(34,n.r,n.g,n.b),a.setXYZ(35,n.r,n.g,n.b),a.setXYZ(36,n.r,n.g,n.b),a.setXYZ(37,n.r,n.g,n.b),a.setXYZ(38,i.r,i.g,i.b),a.setXYZ(39,i.r,i.g,i.b),a.setXYZ(40,r.r,r.g,r.b),a.setXYZ(41,r.r,r.g,r.b),a.setXYZ(42,r.r,r.g,r.b),a.setXYZ(43,r.r,r.g,r.b),a.setXYZ(44,r.r,r.g,r.b),a.setXYZ(45,r.r,r.g,r.b),a.setXYZ(46,r.r,r.g,r.b),a.setXYZ(47,r.r,r.g,r.b),a.setXYZ(48,r.r,r.g,r.b),a.setXYZ(49,r.r,r.g,r.b),a.needsUpdate=!0,this}update(){let t=this.geometry,e=this.pointMap,n=1,i=1,r,o;if($e.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),this.camera.reversedDepth===!0)r=1,o=0;else if(this.camera.coordinateSystem===Bn)r=-1,o=1;else if(this.camera.coordinateSystem===Ks)r=0,o=1;else throw new Error("THREE.CameraHelper.update(): Invalid coordinate system: "+this.camera.coordinateSystem);Ke("c",e,t,$e,0,0,r),Ke("t",e,t,$e,0,0,o),Ke("n1",e,t,$e,-n,-i,r),Ke("n2",e,t,$e,n,-i,r),Ke("n3",e,t,$e,-n,i,r),Ke("n4",e,t,$e,n,i,r),Ke("f1",e,t,$e,-n,-i,o),Ke("f2",e,t,$e,n,-i,o),Ke("f3",e,t,$e,-n,i,o),Ke("f4",e,t,$e,n,i,o),Ke("u1",e,t,$e,n*.7,i*1.1,r),Ke("u2",e,t,$e,-n*.7,i*1.1,r),Ke("u3",e,t,$e,0,i*2,r),Ke("cf1",e,t,$e,-n,0,o),Ke("cf2",e,t,$e,n,0,o),Ke("cf3",e,t,$e,0,-i,o),Ke("cf4",e,t,$e,0,i,o),Ke("cn1",e,t,$e,-n,0,r),Ke("cn2",e,t,$e,n,0,r),Ke("cn3",e,t,$e,0,-i,r),Ke("cn4",e,t,$e,0,i,r),t.getAttribute("position").needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}};function Ke(s,t,e,n,i,r,o){ph.set(i,r,o).unproject(n);let a=t[s];if(a!==void 0){let l=e.getAttribute("position");for(let c=0,h=a.length;c<h;c++)l.setXYZ(a[c],ph.x,ph.y,ph.z)}}var mh=new on,xu=class extends Qn{constructor(t,e=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=new Float32Array(24),r=new ge;r.setIndex(new De(n,1)),r.setAttribute("position",new De(i,3)),super(r,new fn({color:e,toneMapped:!1})),this.object=t,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&mh.setFromObject(this.object),mh.isEmpty())return;let t=mh.min,e=mh.max,n=this.geometry.attributes.position,i=n.array;i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=t.x,i[4]=e.y,i[5]=e.z,i[6]=t.x,i[7]=t.y,i[8]=e.z,i[9]=e.x,i[10]=t.y,i[11]=e.z,i[12]=e.x,i[13]=e.y,i[14]=t.z,i[15]=t.x,i[16]=e.y,i[17]=t.z,i[18]=t.x,i[19]=t.y,i[20]=t.z,i[21]=e.x,i[22]=t.y,i[23]=t.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(t){return this.object=t,this.update(),this}copy(t,e){return super.copy(t,e),this.object=t.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}},vu=class extends Qn{constructor(t,e=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new ge;r.setIndex(new De(n,1)),r.setAttribute("position",new $t(i,3)),super(r,new fn({color:e,toneMapped:!1})),this.box=t,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(t){let e=this.box;e.isEmpty()||(e.getCenter(this.position),e.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(t))}dispose(){this.geometry.dispose(),this.material.dispose()}},yu=class extends bi{constructor(t,e=1,n=16776960){let i=n,r=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],o=new ge;o.setAttribute("position",new $t(r,3)),o.computeBoundingSphere(),super(o,new fn({color:i,toneMapped:!1})),this.type="PlaneHelper",this.plane=t,this.size=e;let a=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],l=new ge;l.setAttribute("position",new $t(a,3)),l.computeBoundingSphere(),this.add(new Ge(l,new _i({color:i,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(t){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(t)}dispose(){this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},d1=new U,gh,Zd,_u=class extends Re{constructor(t=new U(0,0,1),e=new U(0,0,0),n=1,i=16776960,r=n*.2,o=r*.2){super(),this.type="ArrowHelper",gh===void 0&&(gh=new ge,gh.setAttribute("position",new $t([0,0,0,0,1,0],3)),Zd=new go(.5,1,5,1),Zd.translate(0,-.5,0)),this.position.copy(e),this.line=new bi(gh,new fn({color:i,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new Ge(Zd,new _i({color:i,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(t),this.setLength(n,r,o)}setDirection(t){if(t.y>.99999)this.quaternion.set(0,0,0,1);else if(t.y<-.99999)this.quaternion.set(1,0,0,0);else{d1.set(t.z,0,-t.x).normalize();let e=Math.acos(t.y);this.quaternion.setFromAxisAngle(d1,e)}}setLength(t,e=t*.2,n=e*.2){this.line.scale.set(1,Math.max(1e-4,t-e),1),this.line.updateMatrix(),this.cone.scale.set(n,e,n),this.cone.position.y=t,this.cone.updateMatrix()}setColor(t){this.line.material.color.set(t),this.cone.material.color.set(t)}copy(t){return super.copy(t,!1),this.line.copy(t.line),this.cone.copy(t.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},bu=class extends Qn{constructor(t=1){let e=[0,0,0,t,0,0,0,0,0,0,t,0,0,0,0,0,0,t],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],i=new ge;i.setAttribute("position",new $t(e,3)),i.setAttribute("color",new $t(n,3));let r=new fn({vertexColors:!0,toneMapped:!1});super(i,r),this.type="AxesHelper"}setColors(t,e,n){let i=new Zt,r=this.geometry.attributes.color.array;return i.set(t),i.toArray(r,0),i.toArray(r,3),i.set(e),i.toArray(r,6),i.toArray(r,9),i.set(n),i.toArray(r,12),i.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}},Mu=class{constructor(){this.type="ShapePath",this.color=new Zt,this.subPaths=[],this.currentPath=null}moveTo(t,e){return this.currentPath=new lr,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,n,i){return this.currentPath.quadraticCurveTo(t,e,n,i),this}bezierCurveTo(t,e,n,i,r,o){return this.currentPath.bezierCurveTo(t,e,n,i,r,o),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(t){function e(x){let v=[];for(let y=0,_=x.length;y<_;y++){let M=x[y],w=new yi;w.curves=M.curves,v.push(w)}return v}function n(x,v){let y=v.length,_=!1;for(let M=y-1,w=0;w<y;M=w++){let T=v[M],E=v[w],b=E.x-T.x,S=E.y-T.y;if(Math.abs(S)>Number.EPSILON){if(S<0&&(T=v[w],b=-b,E=v[M],S=-S),x.y<T.y||x.y>E.y)continue;if(x.y===T.y){if(x.x===T.x)return!0}else{let A=S*(x.x-T.x)-b*(x.y-T.y);if(A===0)return!0;if(A<0)continue;_=!_}}else{if(x.y!==T.y)continue;if(E.x<=x.x&&x.x<=T.x||T.x<=x.x&&x.x<=E.x)return!0}}return _}let i=si.isClockWise,r=this.subPaths;if(r.length===0)return[];let o,a,l,c=[];if(r.length===1)return a=r[0],l=new yi,l.curves=a.curves,c.push(l),c;let h=!i(r[0].getPoints());h=t?!h:h;let u=[],d=[],f=[],p=0,g;d[p]=void 0,f[p]=[];for(let x=0,v=r.length;x<v;x++)a=r[x],g=a.getPoints(),o=i(g),o=t?!o:o,o?(!h&&d[p]&&p++,d[p]={s:new yi,p:g},d[p].s.curves=a.curves,h&&p++,f[p]=[]):f[p].push({h:a,p:g[0]});if(!d[0])return e(r);if(d.length>1){let x=!1,v=0;for(let y=0,_=d.length;y<_;y++)u[y]=[];for(let y=0,_=d.length;y<_;y++){let M=f[y];for(let w=0;w<M.length;w++){let T=M[w],E=!0;for(let b=0;b<d.length;b++)n(T.p,d[b].p)&&(y!==b&&v++,E?(E=!1,u[b].push(T)):x=!0);E&&u[y].push(T)}}v>0&&x===!1&&(f=u)}let m;for(let x=0,v=d.length;x<v;x++){l=d[x].s,c.push(l),m=f[x];for(let y=0,_=m.length;y<_;y++)l.holes.push(m[y].h)}return c}},Su=class extends Kn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function d3(s,t){let e=s.image&&s.image.width?s.image.width/s.image.height:1;return e>t?(s.repeat.x=1,s.repeat.y=e/t,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2):(s.repeat.x=t/e,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0),s}function f3(s,t){let e=s.image&&s.image.width?s.image.width/s.image.height:1;return e>t?(s.repeat.x=t/e,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0):(s.repeat.x=1,s.repeat.y=e/t,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2),s}function p3(s){return s.repeat.x=1,s.repeat.y=1,s.offset.x=0,s.offset.y=0,s}function Vu(s,t,e,n){let i=m3(n);switch(e){case Fu:return s*t;case Nc:return s*t/i.components*i.byteLength;case ko:return s*t/i.components*i.byteLength;case ku:return s*t*2/i.components*i.byteLength;case kc:return s*t*2/i.components*i.byteLength;case Nu:return s*t*3/i.components*i.byteLength;case Sn:return s*t*4/i.components*i.byteLength;case Oc:return s*t*4/i.components*i.byteLength;case Oo:case zo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Bo:case Vo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Bc:case Hc:return Math.max(s,16)*Math.max(t,8)/4;case zc:case Vc:return Math.max(s,8)*Math.max(t,8)/2;case Gc:case Wc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Xc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case qc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Yc:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Zc:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Jc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case $c:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Kc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case jc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Qc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case tl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case el:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case nl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case il:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case sl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case rl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case ol:case al:case cl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case ll:case hl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case ul:case dl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function m3(s){switch(s){case ai:case Pu:return{byteLength:1,components:1};case xr:case Du:case vr:return{byteLength:2,components:1};case Uc:case Fc:return{byteLength:2,components:4};case Oi:case Lc:case Un:return{byteLength:4,components:1};case Lu:case Uu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}var wu=class{static contain(t,e){return d3(t,e)}static cover(t,e){return f3(t,e)}static fill(t){return p3(t)}static getByteLength(t,e,n,i){return Vu(t,e,n,i)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Lm(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function g3(s){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],g=u[f];g.start<=p.start+p.count+1?p.count=Math.max(p.count,g.start+g.count-p.start):(++d,u[d]=g)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let g=u[f];s.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var x3=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,v3=`#ifdef USE_ALPHAHASH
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
#endif`,y3=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_3=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,b3=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,M3=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,S3=`#ifdef USE_AOMAP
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
#endif`,w3=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,T3=`#ifdef USE_BATCHING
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
#endif`,E3=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,A3=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,C3=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,R3=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,I3=`#ifdef USE_IRIDESCENCE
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
#endif`,P3=`#ifdef USE_BUMPMAP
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
#endif`,D3=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,L3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,U3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,F3=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,N3=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,k3=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,O3=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,z3=`#if defined( USE_COLOR_ALPHA )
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
#endif`,B3=`#define PI 3.141592653589793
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
} // validated`,V3=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,H3=`vec3 transformedNormal = objectNormal;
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
#endif`,G3=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,W3=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,X3=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,q3=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Y3="gl_FragColor = linearToOutputTexel( gl_FragColor );",Z3=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,J3=`#ifdef USE_ENVMAP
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
#endif`,$3=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif

#endif`,K3=`#ifdef USE_ENVMAP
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
#endif`,j3=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Q3=`#ifdef USE_ENVMAP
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
#endif`,tv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ev=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,nv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,iv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sv=`#ifdef USE_GRADIENTMAP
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
}`,rv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ov=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,av=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cv=`uniform bool receiveShadow;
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
#endif`,lv=`#ifdef USE_ENVMAP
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
#endif`,hv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,uv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pv=`PhysicalMaterial material;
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
#endif`,mv=`struct PhysicalMaterial {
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
}`,gv=`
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
#endif`,xv=`#if defined( RE_IndirectDiffuse )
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
#endif`,vv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_v=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ev=`#if defined( USE_POINTS_UV )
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
#endif`,Av=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Iv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Pv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dv=`#ifdef USE_MORPHTARGETS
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
#endif`,Lv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Uv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Fv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Nv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ov=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,zv=`#ifdef USE_NORMALMAP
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
#endif`,Bv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,qv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Yv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$v=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Kv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ty=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ey=`float getShadowMask() {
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
}`,ny=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,iy=`#ifdef USE_SKINNING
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
#endif`,sy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ry=`#ifdef USE_SKINNING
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
#endif`,oy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ay=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ly=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hy=`#ifdef USE_TRANSMISSION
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
#endif`,uy=`#ifdef USE_TRANSMISSION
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
#endif`,dy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,py=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,my=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,gy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xy=`uniform sampler2D t2D;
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
}`,vy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,_y=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,by=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,My=`#include <common>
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
}`,Sy=`#if DEPTH_PACKING == 3200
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
}`,wy=`#define DISTANCE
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
}`,Ty=`#define DISTANCE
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
}`,Ey=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ay=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cy=`uniform float scale;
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
}`,Ry=`uniform vec3 diffuse;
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
}`,Iy=`#include <common>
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
}`,Py=`uniform vec3 diffuse;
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
}`,Dy=`#define LAMBERT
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
}`,Ly=`#define LAMBERT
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
}`,Uy=`#define MATCAP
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
}`,Fy=`#define MATCAP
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
}`,Ny=`#define NORMAL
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
}`,ky=`#define NORMAL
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
}`,Oy=`#define PHONG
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
}`,zy=`#define PHONG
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
}`,By=`#define STANDARD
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
}`,Vy=`#define STANDARD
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
}`,Hy=`#define TOON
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
}`,Gy=`#define TOON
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
}`,Wy=`uniform float size;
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
}`,Xy=`uniform vec3 diffuse;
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
}`,qy=`#include <common>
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
}`,Yy=`uniform vec3 color;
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
}`,Zy=`uniform float rotation;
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
}`,Jy=`uniform vec3 diffuse;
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
}`,_e={alphahash_fragment:x3,alphahash_pars_fragment:v3,alphamap_fragment:y3,alphamap_pars_fragment:_3,alphatest_fragment:b3,alphatest_pars_fragment:M3,aomap_fragment:S3,aomap_pars_fragment:w3,batching_pars_vertex:T3,batching_vertex:E3,begin_vertex:A3,beginnormal_vertex:C3,bsdfs:R3,iridescence_fragment:I3,bumpmap_pars_fragment:P3,clipping_planes_fragment:D3,clipping_planes_pars_fragment:L3,clipping_planes_pars_vertex:U3,clipping_planes_vertex:F3,color_fragment:N3,color_pars_fragment:k3,color_pars_vertex:O3,color_vertex:z3,common:B3,cube_uv_reflection_fragment:V3,defaultnormal_vertex:H3,displacementmap_pars_vertex:G3,displacementmap_vertex:W3,emissivemap_fragment:X3,emissivemap_pars_fragment:q3,colorspace_fragment:Y3,colorspace_pars_fragment:Z3,envmap_fragment:J3,envmap_common_pars_fragment:$3,envmap_pars_fragment:K3,envmap_pars_vertex:j3,envmap_physical_pars_fragment:lv,envmap_vertex:Q3,fog_vertex:tv,fog_pars_vertex:ev,fog_fragment:nv,fog_pars_fragment:iv,gradientmap_pars_fragment:sv,lightmap_pars_fragment:rv,lights_lambert_fragment:ov,lights_lambert_pars_fragment:av,lights_pars_begin:cv,lights_toon_fragment:hv,lights_toon_pars_fragment:uv,lights_phong_fragment:dv,lights_phong_pars_fragment:fv,lights_physical_fragment:pv,lights_physical_pars_fragment:mv,lights_fragment_begin:gv,lights_fragment_maps:xv,lights_fragment_end:vv,logdepthbuf_fragment:yv,logdepthbuf_pars_fragment:_v,logdepthbuf_pars_vertex:bv,logdepthbuf_vertex:Mv,map_fragment:Sv,map_pars_fragment:wv,map_particle_fragment:Tv,map_particle_pars_fragment:Ev,metalnessmap_fragment:Av,metalnessmap_pars_fragment:Cv,morphinstance_vertex:Rv,morphcolor_vertex:Iv,morphnormal_vertex:Pv,morphtarget_pars_vertex:Dv,morphtarget_vertex:Lv,normal_fragment_begin:Uv,normal_fragment_maps:Fv,normal_pars_fragment:Nv,normal_pars_vertex:kv,normal_vertex:Ov,normalmap_pars_fragment:zv,clearcoat_normal_fragment_begin:Bv,clearcoat_normal_fragment_maps:Vv,clearcoat_pars_fragment:Hv,iridescence_pars_fragment:Gv,opaque_fragment:Wv,packing:Xv,premultiplied_alpha_fragment:qv,project_vertex:Yv,dithering_fragment:Zv,dithering_pars_fragment:Jv,roughnessmap_fragment:$v,roughnessmap_pars_fragment:Kv,shadowmap_pars_fragment:jv,shadowmap_pars_vertex:Qv,shadowmap_vertex:ty,shadowmask_pars_fragment:ey,skinbase_vertex:ny,skinning_pars_vertex:iy,skinning_vertex:sy,skinnormal_vertex:ry,specularmap_fragment:oy,specularmap_pars_fragment:ay,tonemapping_fragment:cy,tonemapping_pars_fragment:ly,transmission_fragment:hy,transmission_pars_fragment:uy,uv_pars_fragment:dy,uv_pars_vertex:fy,uv_vertex:py,worldpos_vertex:my,background_vert:gy,background_frag:xy,backgroundCube_vert:vy,backgroundCube_frag:yy,cube_vert:_y,cube_frag:by,depth_vert:My,depth_frag:Sy,distanceRGBA_vert:wy,distanceRGBA_frag:Ty,equirect_vert:Ey,equirect_frag:Ay,linedashed_vert:Cy,linedashed_frag:Ry,meshbasic_vert:Iy,meshbasic_frag:Py,meshlambert_vert:Dy,meshlambert_frag:Ly,meshmatcap_vert:Uy,meshmatcap_frag:Fy,meshnormal_vert:Ny,meshnormal_frag:ky,meshphong_vert:Oy,meshphong_frag:zy,meshphysical_vert:By,meshphysical_frag:Vy,meshtoon_vert:Hy,meshtoon_frag:Gy,points_vert:Wy,points_frag:Xy,shadow_vert:qy,shadow_frag:Yy,sprite_vert:Zy,sprite_frag:Jy},Wt={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xe}},envmap:{envMap:{value:null},envMapRotation:{value:new xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xe},normalScale:{value:new _t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0},uvTransform:{value:new xe}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new _t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}}},Ti={basic:{uniforms:En([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.fog]),vertexShader:_e.meshbasic_vert,fragmentShader:_e.meshbasic_frag},lambert:{uniforms:En([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,Wt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:_e.meshlambert_vert,fragmentShader:_e.meshlambert_frag},phong:{uniforms:En([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,Wt.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30}}]),vertexShader:_e.meshphong_vert,fragmentShader:_e.meshphong_frag},standard:{uniforms:En([Wt.common,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.roughnessmap,Wt.metalnessmap,Wt.fog,Wt.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag},toon:{uniforms:En([Wt.common,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.gradientmap,Wt.fog,Wt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:_e.meshtoon_vert,fragmentShader:_e.meshtoon_frag},matcap:{uniforms:En([Wt.common,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,{matcap:{value:null}}]),vertexShader:_e.meshmatcap_vert,fragmentShader:_e.meshmatcap_frag},points:{uniforms:En([Wt.points,Wt.fog]),vertexShader:_e.points_vert,fragmentShader:_e.points_frag},dashed:{uniforms:En([Wt.common,Wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_e.linedashed_vert,fragmentShader:_e.linedashed_frag},depth:{uniforms:En([Wt.common,Wt.displacementmap]),vertexShader:_e.depth_vert,fragmentShader:_e.depth_frag},normal:{uniforms:En([Wt.common,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,{opacity:{value:1}}]),vertexShader:_e.meshnormal_vert,fragmentShader:_e.meshnormal_frag},sprite:{uniforms:En([Wt.sprite,Wt.fog]),vertexShader:_e.sprite_vert,fragmentShader:_e.sprite_frag},background:{uniforms:{uvTransform:{value:new xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_e.background_vert,fragmentShader:_e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xe}},vertexShader:_e.backgroundCube_vert,fragmentShader:_e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_e.cube_vert,fragmentShader:_e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_e.equirect_vert,fragmentShader:_e.equirect_frag},distanceRGBA:{uniforms:En([Wt.common,Wt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_e.distanceRGBA_vert,fragmentShader:_e.distanceRGBA_frag},shadow:{uniforms:En([Wt.lights,Wt.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:_e.shadow_vert,fragmentShader:_e.shadow_frag}};Ti.physical={uniforms:En([Ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xe},clearcoatNormalScale:{value:new _t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xe},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xe},transmissionSamplerSize:{value:new _t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xe},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xe},anisotropyVector:{value:new _t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xe}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag};var Hu={r:0,b:0,g:0},Mr=new Vn,$y=new pe;function Ky(s,t,e,n,i,r,o){let a=new Zt(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function p(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?e:t).get(_)),_}function g(y){let _=!1,M=p(y);M===null?x(a,l):M&&M.isColor&&(x(M,1),_=!0);let w=s.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(y,_){let M=p(_);M&&(M.isCubeTexture||M.mapping===mr)?(h===void 0&&(h=new Ge(new ri(1,1,1),new wn({name:"BackgroundCubeMaterial",uniforms:br(Ti.backgroundCube.uniforms),vertexShader:Ti.backgroundCube.vertexShader,fragmentShader:Ti.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,T,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Mr.copy(_.backgroundRotation),Mr.x*=-1,Mr.y*=-1,Mr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Mr.y*=-1,Mr.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4($y.makeRotationFromEuler(Mr)),h.material.toneMapped=Ae.getTransfer(M.colorSpace)!==Fe,(u!==M||d!==M.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=M,d=M.version,f=s.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Ge(new ss(2,2),new wn({name:"BackgroundMaterial",uniforms:br(Ti.background.uniforms),vertexShader:Ti.background.vertexShader,fragmentShader:Ti.background.fragmentShader,side:Pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=Ae.getTransfer(M.colorSpace)!==Fe,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||d!==M.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=M,d=M.version,f=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function x(y,_){y.getRGB(Hu,np(s)),n.buffers.color.setClear(Hu.r,Hu.g,Hu.b,_,o)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),l=_,x(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,x(a,l)},render:g,addToRenderList:m,dispose:v}}function jy(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,o=!1;function a(S,A,I,N,k){let O=!1,B=u(N,I,A);r!==B&&(r=B,c(r.object)),O=f(S,N,I,k),O&&p(S,N,I,k),k!==null&&t.update(k,s.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,_(S,A,I,N),k!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return s.createVertexArray()}function c(S){return s.bindVertexArray(S)}function h(S){return s.deleteVertexArray(S)}function u(S,A,I){let N=I.wireframe===!0,k=n[S.id];k===void 0&&(k={},n[S.id]=k);let O=k[A.id];O===void 0&&(O={},k[A.id]=O);let B=O[N];return B===void 0&&(B=d(l()),O[N]=B),B}function d(S){let A=[],I=[],N=[];for(let k=0;k<e;k++)A[k]=0,I[k]=0,N[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:I,attributeDivisors:N,object:S,attributes:{},index:null}}function f(S,A,I,N){let k=r.attributes,O=A.attributes,B=0,q=I.getAttributes();for(let W in q)if(q[W].location>=0){let st=k[W],ft=O[W];if(ft===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(ft=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(ft=S.instanceColor)),st===void 0||st.attribute!==ft||ft&&st.data!==ft.data)return!0;B++}return r.attributesNum!==B||r.index!==N}function p(S,A,I,N){let k={},O=A.attributes,B=0,q=I.getAttributes();for(let W in q)if(q[W].location>=0){let st=O[W];st===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(st=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(st=S.instanceColor));let ft={};ft.attribute=st,st&&st.data&&(ft.data=st.data),k[W]=ft,B++}r.attributes=k,r.attributesNum=B,r.index=N}function g(){let S=r.newAttributes;for(let A=0,I=S.length;A<I;A++)S[A]=0}function m(S){x(S,0)}function x(S,A){let I=r.newAttributes,N=r.enabledAttributes,k=r.attributeDivisors;I[S]=1,N[S]===0&&(s.enableVertexAttribArray(S),N[S]=1),k[S]!==A&&(s.vertexAttribDivisor(S,A),k[S]=A)}function v(){let S=r.newAttributes,A=r.enabledAttributes;for(let I=0,N=A.length;I<N;I++)A[I]!==S[I]&&(s.disableVertexAttribArray(I),A[I]=0)}function y(S,A,I,N,k,O,B){B===!0?s.vertexAttribIPointer(S,A,I,k,O):s.vertexAttribPointer(S,A,I,N,k,O)}function _(S,A,I,N){g();let k=N.attributes,O=I.getAttributes(),B=A.defaultAttributeValues;for(let q in O){let W=O[q];if(W.location>=0){let at=k[q];if(at===void 0&&(q==="instanceMatrix"&&S.instanceMatrix&&(at=S.instanceMatrix),q==="instanceColor"&&S.instanceColor&&(at=S.instanceColor)),at!==void 0){let st=at.normalized,ft=at.itemSize,Nt=t.get(at);if(Nt===void 0)continue;let Kt=Nt.buffer,se=Nt.type,Ot=Nt.bytesPerElement,nt=se===s.INT||se===s.UNSIGNED_INT||at.gpuType===Lc;if(at.isInterleavedBufferAttribute){let lt=at.data,Pt=lt.stride,Rt=at.offset;if(lt.isInstancedInterleavedBuffer){for(let V=0;V<W.locationSize;V++)x(W.location+V,lt.meshPerAttribute);S.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let V=0;V<W.locationSize;V++)m(W.location+V);s.bindBuffer(s.ARRAY_BUFFER,Kt);for(let V=0;V<W.locationSize;V++)y(W.location+V,ft/W.locationSize,se,st,Pt*Ot,(Rt+ft/W.locationSize*V)*Ot,nt)}else{if(at.isInstancedBufferAttribute){for(let lt=0;lt<W.locationSize;lt++)x(W.location+lt,at.meshPerAttribute);S.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let lt=0;lt<W.locationSize;lt++)m(W.location+lt);s.bindBuffer(s.ARRAY_BUFFER,Kt);for(let lt=0;lt<W.locationSize;lt++)y(W.location+lt,ft/W.locationSize,se,st,ft*Ot,ft/W.locationSize*lt*Ot,nt)}}else if(B!==void 0){let st=B[q];if(st!==void 0)switch(st.length){case 2:s.vertexAttrib2fv(W.location,st);break;case 3:s.vertexAttrib3fv(W.location,st);break;case 4:s.vertexAttrib4fv(W.location,st);break;default:s.vertexAttrib1fv(W.location,st)}}}}v()}function M(){E();for(let S in n){let A=n[S];for(let I in A){let N=A[I];for(let k in N)h(N[k].object),delete N[k];delete A[I]}delete n[S]}}function w(S){if(n[S.id]===void 0)return;let A=n[S.id];for(let I in A){let N=A[I];for(let k in N)h(N[k].object),delete N[k];delete A[I]}delete n[S.id]}function T(S){for(let A in n){let I=n[A];if(I[S.id]===void 0)continue;let N=I[S.id];for(let k in N)h(N[k].object),delete N[k];delete I[S.id]}}function E(){b(),o=!0,r!==i&&(r=i,c(r.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:E,resetDefaultState:b,dispose:M,releaseStatesOfGeometry:w,releaseStatesOfProgram:T,initAttributes:g,enableAttribute:m,disableUnusedAttributes:v}}function Qy(s,t,e){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let p=0;p<u;p++)f+=h[p];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<c.length;p++)o(c[p],h[p],d[p]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g]*d[g];e.update(p,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function t_(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(T){return!(T!==Sn&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let E=T===vr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==ai&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Un&&!E)}function l(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),x=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),M=p>0,w=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:M,maxSamples:w}}function e_(s){let t=this,e=null,n=0,i=!1,r=!1,o=new pi,a=new xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,x=s.get(u);if(!i||p===null||p.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,y=v*4,_=x.clippingState||null;l.value=_,_=h(p,d,y,f);for(let M=0;M!==y;++M)_[M]=e[M];x.clippingState=_,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,p){let g=u!==null?u.length:0,m=null;if(g!==0){if(m=l.value,p!==!0||m===null){let x=f+g*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<x)&&(m=new Float32Array(x));for(let y=0,_=f;y!==g;++y,_+=4)o.copy(u[y]).applyMatrix4(v,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function n_(s){let t=new WeakMap;function e(o,a){return a===Uo?o.mapping=ki:a===Fo&&(o.mapping=rs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Uo||a===Fo)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new _a(l.height);return c.fromEquirectangularTexture(s,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Go=4,hm=[.125,.215,.35,.446,.526,.582],Tr=20,lp=new pr,um=new Zt,hp=null,up=0,dp=0,fp=!1,wr=(1+Math.sqrt(5))/2,Ho=1/wr,dm=[new U(-wr,Ho,0),new U(wr,Ho,0),new U(-Ho,0,wr),new U(Ho,0,wr),new U(0,wr,-Ho),new U(0,wr,Ho),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],i_=new U,ml=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,r={}){let{size:o=256,position:a=i_}=r;hp=this._renderer.getRenderTarget(),up=this._renderer.getActiveCubeFace(),dp=this._renderer.getActiveMipmapLevel(),fp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(hp,up,dp),this._renderer.xr.enabled=fp,t.scissorTest=!1,Gu(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ki||t.mapping===rs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),hp=this._renderer.getRenderTarget(),up=this._renderer.getActiveCubeFace(),dp=this._renderer.getActiveMipmapLevel(),fp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:en,minFilter:en,generateMipmaps:!1,type:vr,format:Sn,colorSpace:Ms,depthBuffer:!1},i=fm(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=fm(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=s_(r)),this._blurMaterial=r_(r,t,e)}return i}_compileMaterial(t){let e=new Ge(this._lodPlanes[0],t);this._renderer.compile(e,lp)}_sceneToCubeUV(t,e,n,i,r){let l=new tn(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(um),u.toneMapping=Ni,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));let g=new _i({name:"PMREM.Background",side:Tn,depthWrite:!1,depthTest:!1}),m=new Ge(new ri,g),x=!1,v=t.background;v?v.isColor&&(g.color.copy(v),t.background=null,x=!0):(g.color.copy(um),x=!0);for(let y=0;y<6;y++){let _=y%3;_===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[y],r.y,r.z)):_===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[y]));let M=this._cubeSize;Gu(i,_*M,y>2?M:0,M,M),u.setRenderTarget(i),x&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=v}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===ki||t.mapping===rs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=mm()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=pm());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new Ge(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Gu(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,lp)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=dm[(i-r-1)%dm.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ge(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Tr-1),g=r/p,m=isFinite(r)?1+Math.floor(h*g):Tr;m>Tr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Tr}`);let x=[],v=0;for(let T=0;T<Tr;++T){let E=T/g,b=Math.exp(-E*E/2);x.push(b),T===0?v+=b:T<m&&(v+=2*b)}for(let T=0;T<x.length;T++)x[T]=x[T]/v;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=x,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:y}=this;d.dTheta.value=p,d.mipInt.value=y-n;let _=this._sizeLods[i],M=3*_*(i>y-Go?i-y+Go:0),w=4*(this._cubeSize-_);Gu(e,M,w,3*_,2*_),l.setRenderTarget(e),l.render(u,lp)}};function s_(s){let t=[],e=[],n=[],i=s,r=s-Go+1+hm.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);e.push(a);let l=1/a;o>s-Go?l=hm[o-s+Go-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,p=6,g=3,m=2,x=1,v=new Float32Array(g*p*f),y=new Float32Array(m*p*f),_=new Float32Array(x*p*f);for(let w=0;w<f;w++){let T=w%3*2/3-1,E=w>2?0:-1,b=[T,E,0,T+2/3,E,0,T+2/3,E+1,0,T,E,0,T+2/3,E+1,0,T,E+1,0];v.set(b,g*p*w),y.set(d,m*p*w);let S=[w,w,w,w,w,w];_.set(S,x*p*w)}let M=new ge;M.setAttribute("position",new De(v,g)),M.setAttribute("uv",new De(y,m)),M.setAttribute("faceIndex",new De(_,x)),t.push(M),i>Go&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function fm(s,t,e){let n=new jn(s,t,e);return n.texture.mapping=mr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Gu(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function r_(s,t,e){let n=new Float32Array(Tr),i=new U(0,1,0);return new wn({name:"SphericalGaussianBlur",defines:{n:Tr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:wp(),fragmentShader:`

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
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function pm(){return new wn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wp(),fragmentShader:`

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
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function mm(){return new wn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function wp(){return`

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
	`}function o_(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Uo||l===Fo,h=l===ki||l===rs;if(c||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new ml(s)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new ml(s)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function a_(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&oo("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function c_(s,t,e,n){let i={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let p in d.attributes)t.remove(d.attributes[p]);d.removeEventListener("dispose",o),delete i[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let f in d)t.update(d[f],s.ARRAY_BUFFER)}function c(u){let d=[],f=u.index,p=u.attributes.position,g=0;if(f!==null){let v=f.array;g=f.version;for(let y=0,_=v.length;y<_;y+=3){let M=v[y+0],w=v[y+1],T=v[y+2];d.push(M,w,w,T,T,M)}}else if(p!==void 0){let v=p.array;g=p.version;for(let y=0,_=v.length/3-1;y<_;y+=3){let M=y+0,w=y+1,T=y+2;d.push(M,w,w,T,T,M)}}else return;let m=new(tp(d)?lo:co)(d,1);m.version=g;let x=r.get(u);x&&t.remove(x),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function l_(s,t,e){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){s.drawElements(n,f,r,d*o),e.update(f,n,1)}function c(d,f,p){p!==0&&(s.drawElementsInstanced(n,f,r,d*o,p),e.update(f,n,p))}function h(d,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,p);let m=0;for(let x=0;x<p;x++)m+=f[x];e.update(m,n,1)}function u(d,f,p,g){if(p===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let x=0;x<d.length;x++)c(d[x]/o,f[x],g[x]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,g,0,p);let x=0;for(let v=0;v<p;v++)x+=f[v]*g[v];e.update(x,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function h_(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function u_(s,t,e){let n=new WeakMap,i=new Te;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let b=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],y=0;f===!0&&(y=1),p===!0&&(y=2),g===!0&&(y=3);let _=a.attributes.position.count*y,M=1;_>t.maxTextureSize&&(M=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let w=new Float32Array(_*M*4*u),T=new Qs(w,_,M,u);T.type=Un,T.needsUpdate=!0;let E=y*4;for(let S=0;S<u;S++){let A=m[S],I=x[S],N=v[S],k=_*M*4*S;for(let O=0;O<A.count;O++){let B=O*E;f===!0&&(i.fromBufferAttribute(A,O),w[k+B+0]=i.x,w[k+B+1]=i.y,w[k+B+2]=i.z,w[k+B+3]=0),p===!0&&(i.fromBufferAttribute(I,O),w[k+B+4]=i.x,w[k+B+5]=i.y,w[k+B+6]=i.z,w[k+B+7]=0),g===!0&&(i.fromBufferAttribute(N,O),w[k+B+8]=i.x,w[k+B+9]=i.y,w[k+B+10]=i.z,w[k+B+11]=N.itemSize===4?i.w:1)}}d={count:u,texture:T,size:new _t(_,M)},n.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let f=0;for(let g=0;g<c.length;g++)f+=c[g];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function d_(s,t,e,n){let i=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Um=new je,gm=new po(1,1),Fm=new Qs,Nm=new tr,km=new Ss,xm=[],vm=[],ym=new Float32Array(16),_m=new Float32Array(9),bm=new Float32Array(4);function Xo(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=xm[i];if(r===void 0&&(r=new Float32Array(i),xm[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function cn(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function ln(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Xu(s,t){let e=vm[t];e===void 0&&(e=new Int32Array(t),vm[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function f_(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function p_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;s.uniform2fv(this.addr,t),ln(e,t)}}function m_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(cn(e,t))return;s.uniform3fv(this.addr,t),ln(e,t)}}function g_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;s.uniform4fv(this.addr,t),ln(e,t)}}function x_(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),ln(e,t)}else{if(cn(e,n))return;bm.set(n),s.uniformMatrix2fv(this.addr,!1,bm),ln(e,n)}}function v_(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),ln(e,t)}else{if(cn(e,n))return;_m.set(n),s.uniformMatrix3fv(this.addr,!1,_m),ln(e,n)}}function y_(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),ln(e,t)}else{if(cn(e,n))return;ym.set(n),s.uniformMatrix4fv(this.addr,!1,ym),ln(e,n)}}function __(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function b_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;s.uniform2iv(this.addr,t),ln(e,t)}}function M_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;s.uniform3iv(this.addr,t),ln(e,t)}}function S_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;s.uniform4iv(this.addr,t),ln(e,t)}}function w_(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function T_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;s.uniform2uiv(this.addr,t),ln(e,t)}}function E_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;s.uniform3uiv(this.addr,t),ln(e,t)}}function A_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;s.uniform4uiv(this.addr,t),ln(e,t)}}function C_(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(gm.compareFunction=zu,r=gm):r=Um,e.setTexture2D(t||r,i)}function R_(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Nm,i)}function I_(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||km,i)}function P_(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Fm,i)}function D_(s){switch(s){case 5126:return f_;case 35664:return p_;case 35665:return m_;case 35666:return g_;case 35674:return x_;case 35675:return v_;case 35676:return y_;case 5124:case 35670:return __;case 35667:case 35671:return b_;case 35668:case 35672:return M_;case 35669:case 35673:return S_;case 5125:return w_;case 36294:return T_;case 36295:return E_;case 36296:return A_;case 35678:case 36198:case 36298:case 36306:case 35682:return C_;case 35679:case 36299:case 36307:return R_;case 35680:case 36300:case 36308:case 36293:return I_;case 36289:case 36303:case 36311:case 36292:return P_}}function L_(s,t){s.uniform1fv(this.addr,t)}function U_(s,t){let e=Xo(t,this.size,2);s.uniform2fv(this.addr,e)}function F_(s,t){let e=Xo(t,this.size,3);s.uniform3fv(this.addr,e)}function N_(s,t){let e=Xo(t,this.size,4);s.uniform4fv(this.addr,e)}function k_(s,t){let e=Xo(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function O_(s,t){let e=Xo(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function z_(s,t){let e=Xo(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function B_(s,t){s.uniform1iv(this.addr,t)}function V_(s,t){s.uniform2iv(this.addr,t)}function H_(s,t){s.uniform3iv(this.addr,t)}function G_(s,t){s.uniform4iv(this.addr,t)}function W_(s,t){s.uniform1uiv(this.addr,t)}function X_(s,t){s.uniform2uiv(this.addr,t)}function q_(s,t){s.uniform3uiv(this.addr,t)}function Y_(s,t){s.uniform4uiv(this.addr,t)}function Z_(s,t,e){let n=this.cache,i=t.length,r=Xu(e,i);cn(n,r)||(s.uniform1iv(this.addr,r),ln(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||Um,r[o])}function J_(s,t,e){let n=this.cache,i=t.length,r=Xu(e,i);cn(n,r)||(s.uniform1iv(this.addr,r),ln(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Nm,r[o])}function $_(s,t,e){let n=this.cache,i=t.length,r=Xu(e,i);cn(n,r)||(s.uniform1iv(this.addr,r),ln(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||km,r[o])}function K_(s,t,e){let n=this.cache,i=t.length,r=Xu(e,i);cn(n,r)||(s.uniform1iv(this.addr,r),ln(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Fm,r[o])}function j_(s){switch(s){case 5126:return L_;case 35664:return U_;case 35665:return F_;case 35666:return N_;case 35674:return k_;case 35675:return O_;case 35676:return z_;case 5124:case 35670:return B_;case 35667:case 35671:return V_;case 35668:case 35672:return H_;case 35669:case 35673:return G_;case 5125:return W_;case 36294:return X_;case 36295:return q_;case 36296:return Y_;case 35678:case 36198:case 36298:case 36306:case 35682:return Z_;case 35679:case 36299:case 36307:return J_;case 35680:case 36300:case 36308:case 36293:return $_;case 36289:case 36303:case 36311:case 36292:return K_}}var mp=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=D_(e.type)}},gp=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=j_(e.type)}},xp=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},pp=/(\w+)(\])?(\[|\.)?/g;function Mm(s,t){s.seq.push(t),s.map[t.id]=t}function Q_(s,t,e){let n=s.name,i=n.length;for(pp.lastIndex=0;;){let r=pp.exec(n),o=pp.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Mm(e,c===void 0?new mp(a,s,t):new gp(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new xp(a),Mm(e,u)),e=u}}}var Wo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);Q_(r,o,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function Sm(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var tb=37297,eb=0;function nb(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var wm=new xe;function ib(s){Ae._getMatrix(wm,Ae.workingColorSpace,s);let t=`mat3( ${wm.elements.map(e=>e.toFixed(4))} )`;switch(Ae.getTransfer(s)){case io:return[t,"LinearTransferOETF"];case Fe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Tm(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+nb(s.getShaderSource(t),a)}else return r}function sb(s,t){let e=ib(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function rb(s,t){let e;switch(t){case Df:e="Linear";break;case Lf:e="Reinhard";break;case Uf:e="Cineon";break;case Ff:e="ACESFilmic";break;case kf:e="AgX";break;case Of:e="Neutral";break;case Nf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Wu=new U;function ob(){Ae.getLuminanceCoefficients(Wu);let s=Wu.x.toFixed(4),t=Wu.y.toFixed(4),e=Wu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ab(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(pl).join(`
`)}function cb(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function lb(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function pl(s){return s!==""}function Em(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Am(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var hb=/^[ \t]*#include +<([\w\d./]+)>/gm;function vp(s){return s.replace(hb,db)}var ub=new Map;function db(s,t){let e=_e[t];if(e===void 0){let n=ub.get(t);if(n!==void 0)e=_e[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return vp(e)}var fb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cm(s){return s.replace(fb,pb)}function pb(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Rm(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function mb(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Eu?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===uf?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Si&&(t="SHADOWMAP_TYPE_VSM"),t}function gb(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ki:case rs:t="ENVMAP_TYPE_CUBE";break;case mr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function xb(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case rs:t="ENVMAP_MODE_REFRACTION";break}return t}function vb(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Lo:t="ENVMAP_BLENDING_MULTIPLY";break;case If:t="ENVMAP_BLENDING_MIX";break;case Pf:t="ENVMAP_BLENDING_ADD";break}return t}function yb(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function _b(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=mb(e),c=gb(e),h=xb(e),u=vb(e),d=yb(e),f=ab(e),p=cb(r),g=i.createProgram(),m,x,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(pl).join(`
`),m.length>0&&(m+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(pl).join(`
`),x.length>0&&(x+=`
`)):(m=[Rm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pl).join(`
`),x=[Rm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ni?"#define TONE_MAPPING":"",e.toneMapping!==Ni?_e.tonemapping_pars_fragment:"",e.toneMapping!==Ni?rb("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",_e.colorspace_pars_fragment,sb("linearToOutputTexel",e.outputColorSpace),ob(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(pl).join(`
`)),o=vp(o),o=Em(o,e),o=Am(o,e),a=vp(a),a=Em(a,e),a=Am(a,e),o=Cm(o),a=Cm(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,x=["#define varying in",e.glslVersion===Bu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Bu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let y=v+m+o,_=v+x+a,M=Sm(i,i.VERTEX_SHADER,y),w=Sm(i,i.FRAGMENT_SHADER,_);i.attachShader(g,M),i.attachShader(g,w),e.index0AttributeName!==void 0?i.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function T(A){if(s.debug.checkShaderErrors){let I=i.getProgramInfoLog(g)||"",N=i.getShaderInfoLog(M)||"",k=i.getShaderInfoLog(w)||"",O=I.trim(),B=N.trim(),q=k.trim(),W=!0,at=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(W=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,M,w);else{let st=Tm(i,M,"vertex"),ft=Tm(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+O+`
`+st+`
`+ft)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(B===""||q==="")&&(at=!1);at&&(A.diagnostics={runnable:W,programLog:O,vertexShader:{log:B,prefix:m},fragmentShader:{log:q,prefix:x}})}i.deleteShader(M),i.deleteShader(w),E=new Wo(i,g),b=lb(i,g)}let E;this.getUniforms=function(){return E===void 0&&T(this),E};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(g,tb)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=eb++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=w,this}var bb=0,yp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new _p(t),e.set(t,n)),n}},_p=class{constructor(t){this.id=bb++,this.code=t,this.usedTimes=0}};function Mb(s,t,e,n,i,r,o){let a=new er,l=new yp,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,S,A,I,N){let k=I.fog,O=N.geometry,B=b.isMeshStandardMaterial?I.environment:null,q=(b.isMeshStandardMaterial?e:t).get(b.envMap||B),W=q&&q.mapping===mr?q.image.height:null,at=p[b.type];b.precision!==null&&(f=i.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));let st=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ft=st!==void 0?st.length:0,Nt=0;O.morphAttributes.position!==void 0&&(Nt=1),O.morphAttributes.normal!==void 0&&(Nt=2),O.morphAttributes.color!==void 0&&(Nt=3);let Kt,se,Ot,nt;if(at){let Ee=Ti[at];Kt=Ee.vertexShader,se=Ee.fragmentShader}else Kt=b.vertexShader,se=b.fragmentShader,l.update(b),Ot=l.getVertexShaderID(b),nt=l.getFragmentShaderID(b);let lt=s.getRenderTarget(),Pt=s.state.buffers.depth.getReversed(),Rt=N.isInstancedMesh===!0,V=N.isBatchedMesh===!0,ht=!!b.map,Vt=!!b.matcap,D=!!q,tt=!!b.aoMap,Q=!!b.lightMap,K=!!b.bumpMap,$=!!b.normalMap,et=!!b.displacementMap,ct=!!b.emissiveMap,xt=!!b.metalnessMap,te=!!b.roughnessMap,ie=b.anisotropy>0,L=b.clearcoat>0,R=b.dispersion>0,X=b.iridescence>0,j=b.sheen>0,bt=b.transmission>0,rt=ie&&!!b.anisotropyMap,Yt=L&&!!b.clearcoatMap,vt=L&&!!b.clearcoatNormalMap,wt=L&&!!b.clearcoatRoughnessMap,Ft=X&&!!b.iridescenceMap,yt=X&&!!b.iridescenceThicknessMap,zt=j&&!!b.sheenColorMap,ne=j&&!!b.sheenRoughnessMap,kt=!!b.specularMap,Et=!!b.specularColorMap,ae=!!b.specularIntensityMap,H=bt&&!!b.transmissionMap,Mt=bt&&!!b.thicknessMap,At=!!b.gradientMap,Ht=!!b.alphaMap,St=b.alphaTest>0,pt=!!b.alphaHash,qt=!!b.extensions,ce=Ni;b.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(ce=s.toneMapping);let Ce={shaderID:at,shaderType:b.type,shaderName:b.name,vertexShader:Kt,fragmentShader:se,defines:b.defines,customVertexShaderID:Ot,customFragmentShaderID:nt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:V,batchingColor:V&&N._colorsTexture!==null,instancing:Rt,instancingColor:Rt&&N.instanceColor!==null,instancingMorph:Rt&&N.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:lt===null?s.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:Ms,alphaToCoverage:!!b.alphaToCoverage,map:ht,matcap:Vt,envMap:D,envMapMode:D&&q.mapping,envMapCubeUVHeight:W,aoMap:tt,lightMap:Q,bumpMap:K,normalMap:$,displacementMap:d&&et,emissiveMap:ct,normalMapObjectSpace:$&&b.normalMapType===Xf,normalMapTangentSpace:$&&b.normalMapType===os,metalnessMap:xt,roughnessMap:te,anisotropy:ie,anisotropyMap:rt,clearcoat:L,clearcoatMap:Yt,clearcoatNormalMap:vt,clearcoatRoughnessMap:wt,dispersion:R,iridescence:X,iridescenceMap:Ft,iridescenceThicknessMap:yt,sheen:j,sheenColorMap:zt,sheenRoughnessMap:ne,specularMap:kt,specularColorMap:Et,specularIntensityMap:ae,transmission:bt,transmissionMap:H,thicknessMap:Mt,gradientMap:At,opaque:b.transparent===!1&&b.blending===_s&&b.alphaToCoverage===!1,alphaMap:Ht,alphaTest:St,alphaHash:pt,combine:b.combine,mapUv:ht&&g(b.map.channel),aoMapUv:tt&&g(b.aoMap.channel),lightMapUv:Q&&g(b.lightMap.channel),bumpMapUv:K&&g(b.bumpMap.channel),normalMapUv:$&&g(b.normalMap.channel),displacementMapUv:et&&g(b.displacementMap.channel),emissiveMapUv:ct&&g(b.emissiveMap.channel),metalnessMapUv:xt&&g(b.metalnessMap.channel),roughnessMapUv:te&&g(b.roughnessMap.channel),anisotropyMapUv:rt&&g(b.anisotropyMap.channel),clearcoatMapUv:Yt&&g(b.clearcoatMap.channel),clearcoatNormalMapUv:vt&&g(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:wt&&g(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ft&&g(b.iridescenceMap.channel),iridescenceThicknessMapUv:yt&&g(b.iridescenceThicknessMap.channel),sheenColorMapUv:zt&&g(b.sheenColorMap.channel),sheenRoughnessMapUv:ne&&g(b.sheenRoughnessMap.channel),specularMapUv:kt&&g(b.specularMap.channel),specularColorMapUv:Et&&g(b.specularColorMap.channel),specularIntensityMapUv:ae&&g(b.specularIntensityMap.channel),transmissionMapUv:H&&g(b.transmissionMap.channel),thicknessMapUv:Mt&&g(b.thicknessMap.channel),alphaMapUv:Ht&&g(b.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&($||ie),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!O.attributes.uv&&(ht||Ht),fog:!!k,useFog:b.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Pt,skinning:N.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ft,morphTextureStride:Nt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&A.length>0,shadowMapType:s.shadowMap.type,toneMapping:ce,decodeVideoTexture:ht&&b.map.isVideoTexture===!0&&Ae.getTransfer(b.map.colorSpace)===Fe,decodeVideoTextureEmissive:ct&&b.emissiveMap.isVideoTexture===!0&&Ae.getTransfer(b.emissiveMap.colorSpace)===Fe,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===ti,flipSided:b.side===Tn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:qt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&b.extensions.multiDraw===!0||V)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ce.vertexUv1s=c.has(1),Ce.vertexUv2s=c.has(2),Ce.vertexUv3s=c.has(3),c.clear(),Ce}function x(b){let S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(let A in b.defines)S.push(A),S.push(b.defines[A]);return b.isRawShaderMaterial===!1&&(v(S,b),y(S,b),S.push(s.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function v(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function y(b,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),b.push(a.mask)}function _(b){let S=p[b.type],A;if(S){let I=Ti[S];A=ip.clone(I.uniforms)}else A=b.uniforms;return A}function M(b,S){let A;for(let I=0,N=h.length;I<N;I++){let k=h[I];if(k.cacheKey===S){A=k,++A.usedTimes;break}}return A===void 0&&(A=new _b(s,S,b,r),h.push(A)),A}function w(b){if(--b.usedTimes===0){let S=h.indexOf(b);h[S]=h[h.length-1],h.pop(),b.destroy()}}function T(b){l.remove(b)}function E(){l.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:_,acquireProgram:M,releaseProgram:w,releaseShaderCache:T,programs:h,dispose:E}}function Sb(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function wb(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Im(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Pm(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(u,d,f,p,g,m){let x=s[t];return x===void 0?(x={id:u.id,object:u,geometry:d,material:f,groupOrder:p,renderOrder:u.renderOrder,z:g,group:m},s[t]=x):(x.id=u.id,x.object=u,x.geometry=d,x.material=f,x.groupOrder=p,x.renderOrder=u.renderOrder,x.z=g,x.group=m),t++,x}function a(u,d,f,p,g,m){let x=o(u,d,f,p,g,m);f.transmission>0?n.push(x):f.transparent===!0?i.push(x):e.push(x)}function l(u,d,f,p,g,m){let x=o(u,d,f,p,g,m);f.transmission>0?n.unshift(x):f.transparent===!0?i.unshift(x):e.unshift(x)}function c(u,d){e.length>1&&e.sort(u||wb),n.length>1&&n.sort(d||Im),i.length>1&&i.sort(d||Im)}function h(){for(let u=t,d=s.length;u<d;u++){let f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function Tb(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new Pm,s.set(n,[o])):i>=r.length?(o=new Pm,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function Eb(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new Zt};break;case"SpotLight":e={position:new U,direction:new U,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new U,halfWidth:new U,halfHeight:new U};break}return s[t.id]=e,e}}}function Ab(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Cb=0;function Rb(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Ib(s){let t=new Eb,e=Ab(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);let i=new U,r=new pe,o=new pe;function a(c){let h=0,u=0,d=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let f=0,p=0,g=0,m=0,x=0,v=0,y=0,_=0,M=0,w=0,T=0;c.sort(Rb);for(let b=0,S=c.length;b<S;b++){let A=c[b],I=A.color,N=A.intensity,k=A.distance,O=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=I.r*N,u+=I.g*N,d+=I.b*N;else if(A.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(A.sh.coefficients[B],N);T++}else if(A.isDirectionalLight){let B=t.get(A);if(B.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let q=A.shadow,W=e.get(A);W.shadowIntensity=q.intensity,W.shadowBias=q.bias,W.shadowNormalBias=q.normalBias,W.shadowRadius=q.radius,W.shadowMapSize=q.mapSize,n.directionalShadow[f]=W,n.directionalShadowMap[f]=O,n.directionalShadowMatrix[f]=A.shadow.matrix,v++}n.directional[f]=B,f++}else if(A.isSpotLight){let B=t.get(A);B.position.setFromMatrixPosition(A.matrixWorld),B.color.copy(I).multiplyScalar(N),B.distance=k,B.coneCos=Math.cos(A.angle),B.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),B.decay=A.decay,n.spot[g]=B;let q=A.shadow;if(A.map&&(n.spotLightMap[M]=A.map,M++,q.updateMatrices(A),A.castShadow&&w++),n.spotLightMatrix[g]=q.matrix,A.castShadow){let W=e.get(A);W.shadowIntensity=q.intensity,W.shadowBias=q.bias,W.shadowNormalBias=q.normalBias,W.shadowRadius=q.radius,W.shadowMapSize=q.mapSize,n.spotShadow[g]=W,n.spotShadowMap[g]=O,_++}g++}else if(A.isRectAreaLight){let B=t.get(A);B.color.copy(I).multiplyScalar(N),B.halfWidth.set(A.width*.5,0,0),B.halfHeight.set(0,A.height*.5,0),n.rectArea[m]=B,m++}else if(A.isPointLight){let B=t.get(A);if(B.color.copy(A.color).multiplyScalar(A.intensity),B.distance=A.distance,B.decay=A.decay,A.castShadow){let q=A.shadow,W=e.get(A);W.shadowIntensity=q.intensity,W.shadowBias=q.bias,W.shadowNormalBias=q.normalBias,W.shadowRadius=q.radius,W.shadowMapSize=q.mapSize,W.shadowCameraNear=q.camera.near,W.shadowCameraFar=q.camera.far,n.pointShadow[p]=W,n.pointShadowMap[p]=O,n.pointShadowMatrix[p]=A.shadow.matrix,y++}n.point[p]=B,p++}else if(A.isHemisphereLight){let B=t.get(A);B.skyColor.copy(A.color).multiplyScalar(N),B.groundColor.copy(A.groundColor).multiplyScalar(N),n.hemi[x]=B,x++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Wt.LTC_FLOAT_1,n.rectAreaLTC2=Wt.LTC_FLOAT_2):(n.rectAreaLTC1=Wt.LTC_HALF_1,n.rectAreaLTC2=Wt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let E=n.hash;(E.directionalLength!==f||E.pointLength!==p||E.spotLength!==g||E.rectAreaLength!==m||E.hemiLength!==x||E.numDirectionalShadows!==v||E.numPointShadows!==y||E.numSpotShadows!==_||E.numSpotMaps!==M||E.numLightProbes!==T)&&(n.directional.length=f,n.spot.length=g,n.rectArea.length=m,n.point.length=p,n.hemi.length=x,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+M-w,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=T,E.directionalLength=f,E.pointLength=p,E.spotLength=g,E.rectAreaLength=m,E.hemiLength=x,E.numDirectionalShadows=v,E.numPointShadows=y,E.numSpotShadows=_,E.numSpotMaps=M,E.numLightProbes=T,n.version=Cb++)}function l(c,h){let u=0,d=0,f=0,p=0,g=0,m=h.matrixWorldInverse;for(let x=0,v=c.length;x<v;x++){let y=c[x];if(y.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),u++}else if(y.isSpotLight){let _=n.spot[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),f++}else if(y.isRectAreaLight){let _=n.rectArea[p];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),p++}else if(y.isPointLight){let _=n.point[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let _=n.hemi[g];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:n}}function Dm(s){let t=new Ib(s),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Pb(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new Dm(s),t.set(i,[a])):r>=o.length?(a=new Dm(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Db=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Lb=`uniform sampler2D shadow_pass;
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
}`;function Ub(s,t,e){let n=new ns,i=new _t,r=new _t,o=new Te,a=new Eo({depthPacking:Wf}),l=new Ao,c={},h=e.maxTextureSize,u={[Pi]:Tn,[Tn]:Pi,[ti]:ti},d=new wn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _t},radius:{value:4}},vertexShader:Db,fragmentShader:Lb}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new ge;p.setAttribute("position",new De(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Ge(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Eu;let x=this.type;this.render=function(w,T,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let b=s.getRenderTarget(),S=s.getActiveCubeFace(),A=s.getActiveMipmapLevel(),I=s.state;I.setBlending(Fi),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let N=x!==Si&&this.type===Si,k=x===Si&&this.type!==Si;for(let O=0,B=w.length;O<B;O++){let q=w[O],W=q.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;i.copy(W.mapSize);let at=W.getFrameExtents();if(i.multiply(at),r.copy(W.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/at.x),i.x=r.x*at.x,W.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/at.y),i.y=r.y*at.y,W.mapSize.y=r.y)),W.map===null||N===!0||k===!0){let ft=this.type!==Si?{minFilter:dn,magFilter:dn}:{};W.map!==null&&W.map.dispose(),W.map=new jn(i.x,i.y,ft),W.map.texture.name=q.name+".shadowMap",W.camera.updateProjectionMatrix()}s.setRenderTarget(W.map),s.clear();let st=W.getViewportCount();for(let ft=0;ft<st;ft++){let Nt=W.getViewport(ft);o.set(r.x*Nt.x,r.y*Nt.y,r.x*Nt.z,r.y*Nt.w),I.viewport(o),W.updateMatrices(q,ft),n=W.getFrustum(),_(T,E,W.camera,q,this.type)}W.isPointLightShadow!==!0&&this.type===Si&&v(W,E),W.needsUpdate=!1}x=this.type,m.needsUpdate=!1,s.setRenderTarget(b,S,A)};function v(w,T){let E=t.update(g);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new jn(i.x,i.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(T,null,E,d,g,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(T,null,E,f,g,null)}function y(w,T,E,b){let S=null,A=E.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(A!==void 0)S=A;else if(S=E.isPointLight===!0?l:a,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let I=S.uuid,N=T.uuid,k=c[I];k===void 0&&(k={},c[I]=k);let O=k[N];O===void 0&&(O=S.clone(),k[N]=O,T.addEventListener("dispose",M)),S=O}if(S.visible=T.visible,S.wireframe=T.wireframe,b===Si?S.side=T.shadowSide!==null?T.shadowSide:T.side:S.side=T.shadowSide!==null?T.shadowSide:u[T.side],S.alphaMap=T.alphaMap,S.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,S.map=T.map,S.clipShadows=T.clipShadows,S.clippingPlanes=T.clippingPlanes,S.clipIntersection=T.clipIntersection,S.displacementMap=T.displacementMap,S.displacementScale=T.displacementScale,S.displacementBias=T.displacementBias,S.wireframeLinewidth=T.wireframeLinewidth,S.linewidth=T.linewidth,E.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let I=s.properties.get(S);I.light=E}return S}function _(w,T,E,b,S){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&S===Si)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,w.matrixWorld);let N=t.update(w),k=w.material;if(Array.isArray(k)){let O=N.groups;for(let B=0,q=O.length;B<q;B++){let W=O[B],at=k[W.materialIndex];if(at&&at.visible){let st=y(w,at,b,S);w.onBeforeShadow(s,w,T,E,N,st,W),s.renderBufferDirect(E,null,N,st,w,W),w.onAfterShadow(s,w,T,E,N,st,W)}}}else if(k.visible){let O=y(w,k,b,S);w.onBeforeShadow(s,w,T,E,N,O,null),s.renderBufferDirect(E,null,N,O,w,null),w.onAfterShadow(s,w,T,E,N,O,null)}}let I=w.children;for(let N=0,k=I.length;N<k;N++)_(I[N],T,E,b,S)}function M(w){w.target.removeEventListener("dispose",M);for(let E in c){let b=c[E],S=w.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}var Fb={[Tc]:Ec,[Ac]:Ic,[Cc]:Pc,[bs]:Rc,[Ec]:Tc,[Ic]:Ac,[Pc]:Cc,[Rc]:bs};function Nb(s,t){function e(){let H=!1,Mt=new Te,At=null,Ht=new Te(0,0,0,0);return{setMask:function(St){At!==St&&!H&&(s.colorMask(St,St,St,St),At=St)},setLocked:function(St){H=St},setClear:function(St,pt,qt,ce,Ce){Ce===!0&&(St*=ce,pt*=ce,qt*=ce),Mt.set(St,pt,qt,ce),Ht.equals(Mt)===!1&&(s.clearColor(St,pt,qt,ce),Ht.copy(Mt))},reset:function(){H=!1,At=null,Ht.set(-1,0,0,0)}}}function n(){let H=!1,Mt=!1,At=null,Ht=null,St=null;return{setReversed:function(pt){if(Mt!==pt){let qt=t.get("EXT_clip_control");pt?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT),Mt=pt;let ce=St;St=null,this.setClear(ce)}},getReversed:function(){return Mt},setTest:function(pt){pt?lt(s.DEPTH_TEST):Pt(s.DEPTH_TEST)},setMask:function(pt){At!==pt&&!H&&(s.depthMask(pt),At=pt)},setFunc:function(pt){if(Mt&&(pt=Fb[pt]),Ht!==pt){switch(pt){case Tc:s.depthFunc(s.NEVER);break;case Ec:s.depthFunc(s.ALWAYS);break;case Ac:s.depthFunc(s.LESS);break;case bs:s.depthFunc(s.LEQUAL);break;case Cc:s.depthFunc(s.EQUAL);break;case Rc:s.depthFunc(s.GEQUAL);break;case Ic:s.depthFunc(s.GREATER);break;case Pc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Ht=pt}},setLocked:function(pt){H=pt},setClear:function(pt){St!==pt&&(Mt&&(pt=1-pt),s.clearDepth(pt),St=pt)},reset:function(){H=!1,At=null,Ht=null,St=null,Mt=!1}}}function i(){let H=!1,Mt=null,At=null,Ht=null,St=null,pt=null,qt=null,ce=null,Ce=null;return{setTest:function(Ee){H||(Ee?lt(s.STENCIL_TEST):Pt(s.STENCIL_TEST))},setMask:function(Ee){Mt!==Ee&&!H&&(s.stencilMask(Ee),Mt=Ee)},setFunc:function(Ee,Wi,Ci){(At!==Ee||Ht!==Wi||St!==Ci)&&(s.stencilFunc(Ee,Wi,Ci),At=Ee,Ht=Wi,St=Ci)},setOp:function(Ee,Wi,Ci){(pt!==Ee||qt!==Wi||ce!==Ci)&&(s.stencilOp(Ee,Wi,Ci),pt=Ee,qt=Wi,ce=Ci)},setLocked:function(Ee){H=Ee},setClear:function(Ee){Ce!==Ee&&(s.clearStencil(Ee),Ce=Ee)},reset:function(){H=!1,Mt=null,At=null,Ht=null,St=null,pt=null,qt=null,ce=null,Ce=null}}}let r=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],p=null,g=!1,m=null,x=null,v=null,y=null,_=null,M=null,w=null,T=new Zt(0,0,0),E=0,b=!1,S=null,A=null,I=null,N=null,k=null,O=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,q=0,W=s.getParameter(s.VERSION);W.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(W)[1]),B=q>=1):W.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),B=q>=2);let at=null,st={},ft=s.getParameter(s.SCISSOR_BOX),Nt=s.getParameter(s.VIEWPORT),Kt=new Te().fromArray(ft),se=new Te().fromArray(Nt);function Ot(H,Mt,At,Ht){let St=new Uint8Array(4),pt=s.createTexture();s.bindTexture(H,pt),s.texParameteri(H,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(H,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let qt=0;qt<At;qt++)H===s.TEXTURE_3D||H===s.TEXTURE_2D_ARRAY?s.texImage3D(Mt,0,s.RGBA,1,1,Ht,0,s.RGBA,s.UNSIGNED_BYTE,St):s.texImage2D(Mt+qt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,St);return pt}let nt={};nt[s.TEXTURE_2D]=Ot(s.TEXTURE_2D,s.TEXTURE_2D,1),nt[s.TEXTURE_CUBE_MAP]=Ot(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),nt[s.TEXTURE_2D_ARRAY]=Ot(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),nt[s.TEXTURE_3D]=Ot(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),lt(s.DEPTH_TEST),o.setFunc(bs),K(!1),$(Tu),lt(s.CULL_FACE),tt(Fi);function lt(H){h[H]!==!0&&(s.enable(H),h[H]=!0)}function Pt(H){h[H]!==!1&&(s.disable(H),h[H]=!1)}function Rt(H,Mt){return u[H]!==Mt?(s.bindFramebuffer(H,Mt),u[H]=Mt,H===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=Mt),H===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=Mt),!0):!1}function V(H,Mt){let At=f,Ht=!1;if(H){At=d.get(Mt),At===void 0&&(At=[],d.set(Mt,At));let St=H.textures;if(At.length!==St.length||At[0]!==s.COLOR_ATTACHMENT0){for(let pt=0,qt=St.length;pt<qt;pt++)At[pt]=s.COLOR_ATTACHMENT0+pt;At.length=St.length,Ht=!0}}else At[0]!==s.BACK&&(At[0]=s.BACK,Ht=!0);Ht&&s.drawBuffers(At)}function ht(H){return p!==H?(s.useProgram(H),p=H,!0):!1}let Vt={[Qi]:s.FUNC_ADD,[ff]:s.FUNC_SUBTRACT,[pf]:s.FUNC_REVERSE_SUBTRACT};Vt[mf]=s.MIN,Vt[gf]=s.MAX;let D={[xf]:s.ZERO,[vf]:s.ONE,[yf]:s.SRC_COLOR,[ma]:s.SRC_ALPHA,[Tf]:s.SRC_ALPHA_SATURATE,[Sf]:s.DST_COLOR,[bf]:s.DST_ALPHA,[_f]:s.ONE_MINUS_SRC_COLOR,[ga]:s.ONE_MINUS_SRC_ALPHA,[wf]:s.ONE_MINUS_DST_COLOR,[Mf]:s.ONE_MINUS_DST_ALPHA,[Ef]:s.CONSTANT_COLOR,[Af]:s.ONE_MINUS_CONSTANT_COLOR,[Cf]:s.CONSTANT_ALPHA,[Rf]:s.ONE_MINUS_CONSTANT_ALPHA};function tt(H,Mt,At,Ht,St,pt,qt,ce,Ce,Ee){if(H===Fi){g===!0&&(Pt(s.BLEND),g=!1);return}if(g===!1&&(lt(s.BLEND),g=!0),H!==df){if(H!==m||Ee!==b){if((x!==Qi||_!==Qi)&&(s.blendEquation(s.FUNC_ADD),x=Qi,_=Qi),Ee)switch(H){case _s:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Au:s.blendFunc(s.ONE,s.ONE);break;case Cu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ru:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case _s:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Au:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Cu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ru:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}v=null,y=null,M=null,w=null,T.set(0,0,0),E=0,m=H,b=Ee}return}St=St||Mt,pt=pt||At,qt=qt||Ht,(Mt!==x||St!==_)&&(s.blendEquationSeparate(Vt[Mt],Vt[St]),x=Mt,_=St),(At!==v||Ht!==y||pt!==M||qt!==w)&&(s.blendFuncSeparate(D[At],D[Ht],D[pt],D[qt]),v=At,y=Ht,M=pt,w=qt),(ce.equals(T)===!1||Ce!==E)&&(s.blendColor(ce.r,ce.g,ce.b,Ce),T.copy(ce),E=Ce),m=H,b=!1}function Q(H,Mt){H.side===ti?Pt(s.CULL_FACE):lt(s.CULL_FACE);let At=H.side===Tn;Mt&&(At=!At),K(At),H.blending===_s&&H.transparent===!1?tt(Fi):tt(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);let Ht=H.stencilWrite;a.setTest(Ht),Ht&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),ct(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?lt(s.SAMPLE_ALPHA_TO_COVERAGE):Pt(s.SAMPLE_ALPHA_TO_COVERAGE)}function K(H){S!==H&&(H?s.frontFace(s.CW):s.frontFace(s.CCW),S=H)}function $(H){H!==lf?(lt(s.CULL_FACE),H!==A&&(H===Tu?s.cullFace(s.BACK):H===hf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Pt(s.CULL_FACE),A=H}function et(H){H!==I&&(B&&s.lineWidth(H),I=H)}function ct(H,Mt,At){H?(lt(s.POLYGON_OFFSET_FILL),(N!==Mt||k!==At)&&(s.polygonOffset(Mt,At),N=Mt,k=At)):Pt(s.POLYGON_OFFSET_FILL)}function xt(H){H?lt(s.SCISSOR_TEST):Pt(s.SCISSOR_TEST)}function te(H){H===void 0&&(H=s.TEXTURE0+O-1),at!==H&&(s.activeTexture(H),at=H)}function ie(H,Mt,At){At===void 0&&(at===null?At=s.TEXTURE0+O-1:At=at);let Ht=st[At];Ht===void 0&&(Ht={type:void 0,texture:void 0},st[At]=Ht),(Ht.type!==H||Ht.texture!==Mt)&&(at!==At&&(s.activeTexture(At),at=At),s.bindTexture(H,Mt||nt[H]),Ht.type=H,Ht.texture=Mt)}function L(){let H=st[at];H!==void 0&&H.type!==void 0&&(s.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function R(){try{s.compressedTexImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function X(){try{s.compressedTexImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function j(){try{s.texSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function bt(){try{s.texSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function rt(){try{s.compressedTexSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Yt(){try{s.compressedTexSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function vt(){try{s.texStorage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function wt(){try{s.texStorage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ft(){try{s.texImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function yt(){try{s.texImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function zt(H){Kt.equals(H)===!1&&(s.scissor(H.x,H.y,H.z,H.w),Kt.copy(H))}function ne(H){se.equals(H)===!1&&(s.viewport(H.x,H.y,H.z,H.w),se.copy(H))}function kt(H,Mt){let At=c.get(Mt);At===void 0&&(At=new WeakMap,c.set(Mt,At));let Ht=At.get(H);Ht===void 0&&(Ht=s.getUniformBlockIndex(Mt,H.name),At.set(H,Ht))}function Et(H,Mt){let Ht=c.get(Mt).get(H);l.get(Mt)!==Ht&&(s.uniformBlockBinding(Mt,Ht,H.__bindingPointIndex),l.set(Mt,Ht))}function ae(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},at=null,st={},u={},d=new WeakMap,f=[],p=null,g=!1,m=null,x=null,v=null,y=null,_=null,M=null,w=null,T=new Zt(0,0,0),E=0,b=!1,S=null,A=null,I=null,N=null,k=null,Kt.set(0,0,s.canvas.width,s.canvas.height),se.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:lt,disable:Pt,bindFramebuffer:Rt,drawBuffers:V,useProgram:ht,setBlending:tt,setMaterial:Q,setFlipSided:K,setCullFace:$,setLineWidth:et,setPolygonOffset:ct,setScissorTest:xt,activeTexture:te,bindTexture:ie,unbindTexture:L,compressedTexImage2D:R,compressedTexImage3D:X,texImage2D:Ft,texImage3D:yt,updateUBOMapping:kt,uniformBlockBinding:Et,texStorage2D:vt,texStorage3D:wt,texSubImage2D:j,texSubImage3D:bt,compressedTexSubImage2D:rt,compressedTexSubImage3D:Yt,scissor:zt,viewport:ne,reset:ae}}function kb(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new _t,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(L,R){return f?new OffscreenCanvas(L,R):ro("canvas")}function g(L,R,X){let j=1,bt=ie(L);if((bt.width>X||bt.height>X)&&(j=X/Math.max(bt.width,bt.height)),j<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let rt=Math.floor(j*bt.width),Yt=Math.floor(j*bt.height);u===void 0&&(u=p(rt,Yt));let vt=R?p(rt,Yt):u;return vt.width=rt,vt.height=Yt,vt.getContext("2d").drawImage(L,0,0,rt,Yt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+bt.width+"x"+bt.height+") to ("+rt+"x"+Yt+")."),vt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+bt.width+"x"+bt.height+")."),L;return L}function m(L){return L.generateMipmaps}function x(L){s.generateMipmap(L)}function v(L){return L.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?s.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(L,R,X,j,bt=!1){if(L!==null){if(s[L]!==void 0)return s[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let rt=R;if(R===s.RED&&(X===s.FLOAT&&(rt=s.R32F),X===s.HALF_FLOAT&&(rt=s.R16F),X===s.UNSIGNED_BYTE&&(rt=s.R8)),R===s.RED_INTEGER&&(X===s.UNSIGNED_BYTE&&(rt=s.R8UI),X===s.UNSIGNED_SHORT&&(rt=s.R16UI),X===s.UNSIGNED_INT&&(rt=s.R32UI),X===s.BYTE&&(rt=s.R8I),X===s.SHORT&&(rt=s.R16I),X===s.INT&&(rt=s.R32I)),R===s.RG&&(X===s.FLOAT&&(rt=s.RG32F),X===s.HALF_FLOAT&&(rt=s.RG16F),X===s.UNSIGNED_BYTE&&(rt=s.RG8)),R===s.RG_INTEGER&&(X===s.UNSIGNED_BYTE&&(rt=s.RG8UI),X===s.UNSIGNED_SHORT&&(rt=s.RG16UI),X===s.UNSIGNED_INT&&(rt=s.RG32UI),X===s.BYTE&&(rt=s.RG8I),X===s.SHORT&&(rt=s.RG16I),X===s.INT&&(rt=s.RG32I)),R===s.RGB_INTEGER&&(X===s.UNSIGNED_BYTE&&(rt=s.RGB8UI),X===s.UNSIGNED_SHORT&&(rt=s.RGB16UI),X===s.UNSIGNED_INT&&(rt=s.RGB32UI),X===s.BYTE&&(rt=s.RGB8I),X===s.SHORT&&(rt=s.RGB16I),X===s.INT&&(rt=s.RGB32I)),R===s.RGBA_INTEGER&&(X===s.UNSIGNED_BYTE&&(rt=s.RGBA8UI),X===s.UNSIGNED_SHORT&&(rt=s.RGBA16UI),X===s.UNSIGNED_INT&&(rt=s.RGBA32UI),X===s.BYTE&&(rt=s.RGBA8I),X===s.SHORT&&(rt=s.RGBA16I),X===s.INT&&(rt=s.RGBA32I)),R===s.RGB&&(X===s.UNSIGNED_INT_5_9_9_9_REV&&(rt=s.RGB9_E5),X===s.UNSIGNED_INT_10F_11F_11F_REV&&(rt=s.R11F_G11F_B10F)),R===s.RGBA){let Yt=bt?io:Ae.getTransfer(j);X===s.FLOAT&&(rt=s.RGBA32F),X===s.HALF_FLOAT&&(rt=s.RGBA16F),X===s.UNSIGNED_BYTE&&(rt=Yt===Fe?s.SRGB8_ALPHA8:s.RGBA8),X===s.UNSIGNED_SHORT_4_4_4_4&&(rt=s.RGBA4),X===s.UNSIGNED_SHORT_5_5_5_1&&(rt=s.RGB5_A1)}return(rt===s.R16F||rt===s.R32F||rt===s.RG16F||rt===s.RG32F||rt===s.RGBA16F||rt===s.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function _(L,R){let X;return L?R===null||R===Oi||R===yr?X=s.DEPTH24_STENCIL8:R===Un?X=s.DEPTH32F_STENCIL8:R===xr&&(X=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Oi||R===yr?X=s.DEPTH_COMPONENT24:R===Un?X=s.DEPTH_COMPONENT32F:R===xr&&(X=s.DEPTH_COMPONENT16),X}function M(L,R){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==dn&&L.minFilter!==en?Math.log2(Math.max(R.width,R.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?R.mipmaps.length:1}function w(L){let R=L.target;R.removeEventListener("dispose",w),E(R),R.isVideoTexture&&h.delete(R)}function T(L){let R=L.target;R.removeEventListener("dispose",T),S(R)}function E(L){let R=n.get(L);if(R.__webglInit===void 0)return;let X=L.source,j=d.get(X);if(j){let bt=j[R.__cacheKey];bt.usedTimes--,bt.usedTimes===0&&b(L),Object.keys(j).length===0&&d.delete(X)}n.remove(L)}function b(L){let R=n.get(L);s.deleteTexture(R.__webglTexture);let X=L.source,j=d.get(X);delete j[R.__cacheKey],o.memory.textures--}function S(L){let R=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(R.__webglFramebuffer[j]))for(let bt=0;bt<R.__webglFramebuffer[j].length;bt++)s.deleteFramebuffer(R.__webglFramebuffer[j][bt]);else s.deleteFramebuffer(R.__webglFramebuffer[j]);R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer[j])}else{if(Array.isArray(R.__webglFramebuffer))for(let j=0;j<R.__webglFramebuffer.length;j++)s.deleteFramebuffer(R.__webglFramebuffer[j]);else s.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&s.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let j=0;j<R.__webglColorRenderbuffer.length;j++)R.__webglColorRenderbuffer[j]&&s.deleteRenderbuffer(R.__webglColorRenderbuffer[j]);R.__webglDepthRenderbuffer&&s.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let X=L.textures;for(let j=0,bt=X.length;j<bt;j++){let rt=n.get(X[j]);rt.__webglTexture&&(s.deleteTexture(rt.__webglTexture),o.memory.textures--),n.remove(X[j])}n.remove(L)}let A=0;function I(){A=0}function N(){let L=A;return L>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+i.maxTextures),A+=1,L}function k(L){let R=[];return R.push(L.wrapS),R.push(L.wrapT),R.push(L.wrapR||0),R.push(L.magFilter),R.push(L.minFilter),R.push(L.anisotropy),R.push(L.internalFormat),R.push(L.format),R.push(L.type),R.push(L.generateMipmaps),R.push(L.premultiplyAlpha),R.push(L.flipY),R.push(L.unpackAlignment),R.push(L.colorSpace),R.join()}function O(L,R){let X=n.get(L);if(L.isVideoTexture&&xt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&X.__version!==L.version){let j=L.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{nt(X,L,R);return}}else L.isExternalTexture&&(X.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,X.__webglTexture,s.TEXTURE0+R)}function B(L,R){let X=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&X.__version!==L.version){nt(X,L,R);return}e.bindTexture(s.TEXTURE_2D_ARRAY,X.__webglTexture,s.TEXTURE0+R)}function q(L,R){let X=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&X.__version!==L.version){nt(X,L,R);return}e.bindTexture(s.TEXTURE_3D,X.__webglTexture,s.TEXTURE0+R)}function W(L,R){let X=n.get(L);if(L.version>0&&X.__version!==L.version){lt(X,L,R);return}e.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture,s.TEXTURE0+R)}let at={[Qr]:s.REPEAT,[Zn]:s.CLAMP_TO_EDGE,[to]:s.MIRRORED_REPEAT},st={[dn]:s.NEAREST,[Iu]:s.NEAREST_MIPMAP_NEAREST,[gr]:s.NEAREST_MIPMAP_LINEAR,[en]:s.LINEAR,[No]:s.LINEAR_MIPMAP_NEAREST,[wi]:s.LINEAR_MIPMAP_LINEAR},ft={[qf]:s.NEVER,[jf]:s.ALWAYS,[Yf]:s.LESS,[zu]:s.LEQUAL,[Zf]:s.EQUAL,[Kf]:s.GEQUAL,[Jf]:s.GREATER,[$f]:s.NOTEQUAL};function Nt(L,R){if(R.type===Un&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===en||R.magFilter===No||R.magFilter===gr||R.magFilter===wi||R.minFilter===en||R.minFilter===No||R.minFilter===gr||R.minFilter===wi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(L,s.TEXTURE_WRAP_S,at[R.wrapS]),s.texParameteri(L,s.TEXTURE_WRAP_T,at[R.wrapT]),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,at[R.wrapR]),s.texParameteri(L,s.TEXTURE_MAG_FILTER,st[R.magFilter]),s.texParameteri(L,s.TEXTURE_MIN_FILTER,st[R.minFilter]),R.compareFunction&&(s.texParameteri(L,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(L,s.TEXTURE_COMPARE_FUNC,ft[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===dn||R.minFilter!==gr&&R.minFilter!==wi||R.type===Un&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let X=t.get("EXT_texture_filter_anisotropic");s.texParameterf(L,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,i.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function Kt(L,R){let X=!1;L.__webglInit===void 0&&(L.__webglInit=!0,R.addEventListener("dispose",w));let j=R.source,bt=d.get(j);bt===void 0&&(bt={},d.set(j,bt));let rt=k(R);if(rt!==L.__cacheKey){bt[rt]===void 0&&(bt[rt]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,X=!0),bt[rt].usedTimes++;let Yt=bt[L.__cacheKey];Yt!==void 0&&(bt[L.__cacheKey].usedTimes--,Yt.usedTimes===0&&b(R)),L.__cacheKey=rt,L.__webglTexture=bt[rt].texture}return X}function se(L,R,X){return Math.floor(Math.floor(L/X)/R)}function Ot(L,R,X,j){let rt=L.updateRanges;if(rt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,R.width,R.height,X,j,R.data);else{rt.sort((yt,zt)=>yt.start-zt.start);let Yt=0;for(let yt=1;yt<rt.length;yt++){let zt=rt[Yt],ne=rt[yt],kt=zt.start+zt.count,Et=se(ne.start,R.width,4),ae=se(zt.start,R.width,4);ne.start<=kt+1&&Et===ae&&se(ne.start+ne.count-1,R.width,4)===Et?zt.count=Math.max(zt.count,ne.start+ne.count-zt.start):(++Yt,rt[Yt]=ne)}rt.length=Yt+1;let vt=s.getParameter(s.UNPACK_ROW_LENGTH),wt=s.getParameter(s.UNPACK_SKIP_PIXELS),Ft=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,R.width);for(let yt=0,zt=rt.length;yt<zt;yt++){let ne=rt[yt],kt=Math.floor(ne.start/4),Et=Math.ceil(ne.count/4),ae=kt%R.width,H=Math.floor(kt/R.width),Mt=Et,At=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,ae),s.pixelStorei(s.UNPACK_SKIP_ROWS,H),e.texSubImage2D(s.TEXTURE_2D,0,ae,H,Mt,At,X,j,R.data)}L.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,vt),s.pixelStorei(s.UNPACK_SKIP_PIXELS,wt),s.pixelStorei(s.UNPACK_SKIP_ROWS,Ft)}}function nt(L,R,X){let j=s.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(j=s.TEXTURE_2D_ARRAY),R.isData3DTexture&&(j=s.TEXTURE_3D);let bt=Kt(L,R),rt=R.source;e.bindTexture(j,L.__webglTexture,s.TEXTURE0+X);let Yt=n.get(rt);if(rt.version!==Yt.__version||bt===!0){e.activeTexture(s.TEXTURE0+X);let vt=Ae.getPrimaries(Ae.workingColorSpace),wt=R.colorSpace===zi?null:Ae.getPrimaries(R.colorSpace),Ft=R.colorSpace===zi||vt===wt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft);let yt=g(R.image,!1,i.maxTextureSize);yt=te(R,yt);let zt=r.convert(R.format,R.colorSpace),ne=r.convert(R.type),kt=y(R.internalFormat,zt,ne,R.colorSpace,R.isVideoTexture);Nt(j,R);let Et,ae=R.mipmaps,H=R.isVideoTexture!==!0,Mt=Yt.__version===void 0||bt===!0,At=rt.dataReady,Ht=M(R,yt);if(R.isDepthTexture)kt=_(R.format===_r,R.type),Mt&&(H?e.texStorage2D(s.TEXTURE_2D,1,kt,yt.width,yt.height):e.texImage2D(s.TEXTURE_2D,0,kt,yt.width,yt.height,0,zt,ne,null));else if(R.isDataTexture)if(ae.length>0){H&&Mt&&e.texStorage2D(s.TEXTURE_2D,Ht,kt,ae[0].width,ae[0].height);for(let St=0,pt=ae.length;St<pt;St++)Et=ae[St],H?At&&e.texSubImage2D(s.TEXTURE_2D,St,0,0,Et.width,Et.height,zt,ne,Et.data):e.texImage2D(s.TEXTURE_2D,St,kt,Et.width,Et.height,0,zt,ne,Et.data);R.generateMipmaps=!1}else H?(Mt&&e.texStorage2D(s.TEXTURE_2D,Ht,kt,yt.width,yt.height),At&&Ot(R,yt,zt,ne)):e.texImage2D(s.TEXTURE_2D,0,kt,yt.width,yt.height,0,zt,ne,yt.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){H&&Mt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Ht,kt,ae[0].width,ae[0].height,yt.depth);for(let St=0,pt=ae.length;St<pt;St++)if(Et=ae[St],R.format!==Sn)if(zt!==null)if(H){if(At)if(R.layerUpdates.size>0){let qt=Vu(Et.width,Et.height,R.format,R.type);for(let ce of R.layerUpdates){let Ce=Et.data.subarray(ce*qt/Et.data.BYTES_PER_ELEMENT,(ce+1)*qt/Et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,St,0,0,ce,Et.width,Et.height,1,zt,Ce)}R.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,St,0,0,0,Et.width,Et.height,yt.depth,zt,Et.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,St,kt,Et.width,Et.height,yt.depth,0,Et.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?At&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,St,0,0,0,Et.width,Et.height,yt.depth,zt,ne,Et.data):e.texImage3D(s.TEXTURE_2D_ARRAY,St,kt,Et.width,Et.height,yt.depth,0,zt,ne,Et.data)}else{H&&Mt&&e.texStorage2D(s.TEXTURE_2D,Ht,kt,ae[0].width,ae[0].height);for(let St=0,pt=ae.length;St<pt;St++)Et=ae[St],R.format!==Sn?zt!==null?H?At&&e.compressedTexSubImage2D(s.TEXTURE_2D,St,0,0,Et.width,Et.height,zt,Et.data):e.compressedTexImage2D(s.TEXTURE_2D,St,kt,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?At&&e.texSubImage2D(s.TEXTURE_2D,St,0,0,Et.width,Et.height,zt,ne,Et.data):e.texImage2D(s.TEXTURE_2D,St,kt,Et.width,Et.height,0,zt,ne,Et.data)}else if(R.isDataArrayTexture)if(H){if(Mt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Ht,kt,yt.width,yt.height,yt.depth),At)if(R.layerUpdates.size>0){let St=Vu(yt.width,yt.height,R.format,R.type);for(let pt of R.layerUpdates){let qt=yt.data.subarray(pt*St/yt.data.BYTES_PER_ELEMENT,(pt+1)*St/yt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,pt,yt.width,yt.height,1,zt,ne,qt)}R.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,yt.width,yt.height,yt.depth,zt,ne,yt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,kt,yt.width,yt.height,yt.depth,0,zt,ne,yt.data);else if(R.isData3DTexture)H?(Mt&&e.texStorage3D(s.TEXTURE_3D,Ht,kt,yt.width,yt.height,yt.depth),At&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,yt.width,yt.height,yt.depth,zt,ne,yt.data)):e.texImage3D(s.TEXTURE_3D,0,kt,yt.width,yt.height,yt.depth,0,zt,ne,yt.data);else if(R.isFramebufferTexture){if(Mt)if(H)e.texStorage2D(s.TEXTURE_2D,Ht,kt,yt.width,yt.height);else{let St=yt.width,pt=yt.height;for(let qt=0;qt<Ht;qt++)e.texImage2D(s.TEXTURE_2D,qt,kt,St,pt,0,zt,ne,null),St>>=1,pt>>=1}}else if(ae.length>0){if(H&&Mt){let St=ie(ae[0]);e.texStorage2D(s.TEXTURE_2D,Ht,kt,St.width,St.height)}for(let St=0,pt=ae.length;St<pt;St++)Et=ae[St],H?At&&e.texSubImage2D(s.TEXTURE_2D,St,0,0,zt,ne,Et):e.texImage2D(s.TEXTURE_2D,St,kt,zt,ne,Et);R.generateMipmaps=!1}else if(H){if(Mt){let St=ie(yt);e.texStorage2D(s.TEXTURE_2D,Ht,kt,St.width,St.height)}At&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,zt,ne,yt)}else e.texImage2D(s.TEXTURE_2D,0,kt,zt,ne,yt);m(R)&&x(j),Yt.__version=rt.version,R.onUpdate&&R.onUpdate(R)}L.__version=R.version}function lt(L,R,X){if(R.image.length!==6)return;let j=Kt(L,R),bt=R.source;e.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+X);let rt=n.get(bt);if(bt.version!==rt.__version||j===!0){e.activeTexture(s.TEXTURE0+X);let Yt=Ae.getPrimaries(Ae.workingColorSpace),vt=R.colorSpace===zi?null:Ae.getPrimaries(R.colorSpace),wt=R.colorSpace===zi||Yt===vt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);let Ft=R.isCompressedTexture||R.image[0].isCompressedTexture,yt=R.image[0]&&R.image[0].isDataTexture,zt=[];for(let pt=0;pt<6;pt++)!Ft&&!yt?zt[pt]=g(R.image[pt],!0,i.maxCubemapSize):zt[pt]=yt?R.image[pt].image:R.image[pt],zt[pt]=te(R,zt[pt]);let ne=zt[0],kt=r.convert(R.format,R.colorSpace),Et=r.convert(R.type),ae=y(R.internalFormat,kt,Et,R.colorSpace),H=R.isVideoTexture!==!0,Mt=rt.__version===void 0||j===!0,At=bt.dataReady,Ht=M(R,ne);Nt(s.TEXTURE_CUBE_MAP,R);let St;if(Ft){H&&Mt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Ht,ae,ne.width,ne.height);for(let pt=0;pt<6;pt++){St=zt[pt].mipmaps;for(let qt=0;qt<St.length;qt++){let ce=St[qt];R.format!==Sn?kt!==null?H?At&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,qt,0,0,ce.width,ce.height,kt,ce.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,qt,ae,ce.width,ce.height,0,ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?At&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,qt,0,0,ce.width,ce.height,kt,Et,ce.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,qt,ae,ce.width,ce.height,0,kt,Et,ce.data)}}}else{if(St=R.mipmaps,H&&Mt){St.length>0&&Ht++;let pt=ie(zt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Ht,ae,pt.width,pt.height)}for(let pt=0;pt<6;pt++)if(yt){H?At&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,zt[pt].width,zt[pt].height,kt,Et,zt[pt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,ae,zt[pt].width,zt[pt].height,0,kt,Et,zt[pt].data);for(let qt=0;qt<St.length;qt++){let Ce=St[qt].image[pt].image;H?At&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,qt+1,0,0,Ce.width,Ce.height,kt,Et,Ce.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,qt+1,ae,Ce.width,Ce.height,0,kt,Et,Ce.data)}}else{H?At&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,kt,Et,zt[pt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,ae,kt,Et,zt[pt]);for(let qt=0;qt<St.length;qt++){let ce=St[qt];H?At&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,qt+1,0,0,kt,Et,ce.image[pt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,qt+1,ae,kt,Et,ce.image[pt])}}}m(R)&&x(s.TEXTURE_CUBE_MAP),rt.__version=bt.version,R.onUpdate&&R.onUpdate(R)}L.__version=R.version}function Pt(L,R,X,j,bt,rt){let Yt=r.convert(X.format,X.colorSpace),vt=r.convert(X.type),wt=y(X.internalFormat,Yt,vt,X.colorSpace),Ft=n.get(R),yt=n.get(X);if(yt.__renderTarget=R,!Ft.__hasExternalTextures){let zt=Math.max(1,R.width>>rt),ne=Math.max(1,R.height>>rt);bt===s.TEXTURE_3D||bt===s.TEXTURE_2D_ARRAY?e.texImage3D(bt,rt,wt,zt,ne,R.depth,0,Yt,vt,null):e.texImage2D(bt,rt,wt,zt,ne,0,Yt,vt,null)}e.bindFramebuffer(s.FRAMEBUFFER,L),ct(R)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,j,bt,yt.__webglTexture,0,et(R)):(bt===s.TEXTURE_2D||bt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&bt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,j,bt,yt.__webglTexture,rt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Rt(L,R,X){if(s.bindRenderbuffer(s.RENDERBUFFER,L),R.depthBuffer){let j=R.depthTexture,bt=j&&j.isDepthTexture?j.type:null,rt=_(R.stencilBuffer,bt),Yt=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,vt=et(R);ct(R)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,vt,rt,R.width,R.height):X?s.renderbufferStorageMultisample(s.RENDERBUFFER,vt,rt,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,rt,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Yt,s.RENDERBUFFER,L)}else{let j=R.textures;for(let bt=0;bt<j.length;bt++){let rt=j[bt],Yt=r.convert(rt.format,rt.colorSpace),vt=r.convert(rt.type),wt=y(rt.internalFormat,Yt,vt,rt.colorSpace),Ft=et(R);X&&ct(R)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ft,wt,R.width,R.height):ct(R)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ft,wt,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,wt,R.width,R.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function V(L,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,L),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=n.get(R.depthTexture);j.__renderTarget=R,(!j.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),O(R.depthTexture,0);let bt=j.__webglTexture,rt=et(R);if(R.depthTexture.format===$s)ct(R)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,bt,0,rt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,bt,0);else if(R.depthTexture.format===_r)ct(R)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,bt,0,rt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,bt,0);else throw new Error("Unknown depthTexture format")}function ht(L){let R=n.get(L),X=L.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==L.depthTexture){let j=L.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),j){let bt=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,j.removeEventListener("dispose",bt)};j.addEventListener("dispose",bt),R.__depthDisposeCallback=bt}R.__boundDepthTexture=j}if(L.depthTexture&&!R.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");let j=L.texture.mipmaps;j&&j.length>0?V(R.__webglFramebuffer[0],L):V(R.__webglFramebuffer,L)}else if(X){R.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[j]),R.__webglDepthbuffer[j]===void 0)R.__webglDepthbuffer[j]=s.createRenderbuffer(),Rt(R.__webglDepthbuffer[j],L,!1);else{let bt=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,rt=R.__webglDepthbuffer[j];s.bindRenderbuffer(s.RENDERBUFFER,rt),s.framebufferRenderbuffer(s.FRAMEBUFFER,bt,s.RENDERBUFFER,rt)}}else{let j=L.texture.mipmaps;if(j&&j.length>0?e.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=s.createRenderbuffer(),Rt(R.__webglDepthbuffer,L,!1);else{let bt=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,rt=R.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,rt),s.framebufferRenderbuffer(s.FRAMEBUFFER,bt,s.RENDERBUFFER,rt)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Vt(L,R,X){let j=n.get(L);R!==void 0&&Pt(j.__webglFramebuffer,L,L.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),X!==void 0&&ht(L)}function D(L){let R=L.texture,X=n.get(L),j=n.get(R);L.addEventListener("dispose",T);let bt=L.textures,rt=L.isWebGLCubeRenderTarget===!0,Yt=bt.length>1;if(Yt||(j.__webglTexture===void 0&&(j.__webglTexture=s.createTexture()),j.__version=R.version,o.memory.textures++),rt){X.__webglFramebuffer=[];for(let vt=0;vt<6;vt++)if(R.mipmaps&&R.mipmaps.length>0){X.__webglFramebuffer[vt]=[];for(let wt=0;wt<R.mipmaps.length;wt++)X.__webglFramebuffer[vt][wt]=s.createFramebuffer()}else X.__webglFramebuffer[vt]=s.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){X.__webglFramebuffer=[];for(let vt=0;vt<R.mipmaps.length;vt++)X.__webglFramebuffer[vt]=s.createFramebuffer()}else X.__webglFramebuffer=s.createFramebuffer();if(Yt)for(let vt=0,wt=bt.length;vt<wt;vt++){let Ft=n.get(bt[vt]);Ft.__webglTexture===void 0&&(Ft.__webglTexture=s.createTexture(),o.memory.textures++)}if(L.samples>0&&ct(L)===!1){X.__webglMultisampledFramebuffer=s.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let vt=0;vt<bt.length;vt++){let wt=bt[vt];X.__webglColorRenderbuffer[vt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,X.__webglColorRenderbuffer[vt]);let Ft=r.convert(wt.format,wt.colorSpace),yt=r.convert(wt.type),zt=y(wt.internalFormat,Ft,yt,wt.colorSpace,L.isXRRenderTarget===!0),ne=et(L);s.renderbufferStorageMultisample(s.RENDERBUFFER,ne,zt,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+vt,s.RENDERBUFFER,X.__webglColorRenderbuffer[vt])}s.bindRenderbuffer(s.RENDERBUFFER,null),L.depthBuffer&&(X.__webglDepthRenderbuffer=s.createRenderbuffer(),Rt(X.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(rt){e.bindTexture(s.TEXTURE_CUBE_MAP,j.__webglTexture),Nt(s.TEXTURE_CUBE_MAP,R);for(let vt=0;vt<6;vt++)if(R.mipmaps&&R.mipmaps.length>0)for(let wt=0;wt<R.mipmaps.length;wt++)Pt(X.__webglFramebuffer[vt][wt],L,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,wt);else Pt(X.__webglFramebuffer[vt],L,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0);m(R)&&x(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Yt){for(let vt=0,wt=bt.length;vt<wt;vt++){let Ft=bt[vt],yt=n.get(Ft),zt=s.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(zt=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(zt,yt.__webglTexture),Nt(zt,Ft),Pt(X.__webglFramebuffer,L,Ft,s.COLOR_ATTACHMENT0+vt,zt,0),m(Ft)&&x(zt)}e.unbindTexture()}else{let vt=s.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(vt=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(vt,j.__webglTexture),Nt(vt,R),R.mipmaps&&R.mipmaps.length>0)for(let wt=0;wt<R.mipmaps.length;wt++)Pt(X.__webglFramebuffer[wt],L,R,s.COLOR_ATTACHMENT0,vt,wt);else Pt(X.__webglFramebuffer,L,R,s.COLOR_ATTACHMENT0,vt,0);m(R)&&x(vt),e.unbindTexture()}L.depthBuffer&&ht(L)}function tt(L){let R=L.textures;for(let X=0,j=R.length;X<j;X++){let bt=R[X];if(m(bt)){let rt=v(L),Yt=n.get(bt).__webglTexture;e.bindTexture(rt,Yt),x(rt),e.unbindTexture()}}}let Q=[],K=[];function $(L){if(L.samples>0){if(ct(L)===!1){let R=L.textures,X=L.width,j=L.height,bt=s.COLOR_BUFFER_BIT,rt=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Yt=n.get(L),vt=R.length>1;if(vt)for(let Ft=0;Ft<R.length;Ft++)e.bindFramebuffer(s.FRAMEBUFFER,Yt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ft,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Yt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ft,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Yt.__webglMultisampledFramebuffer);let wt=L.texture.mipmaps;wt&&wt.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Yt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Yt.__webglFramebuffer);for(let Ft=0;Ft<R.length;Ft++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(bt|=s.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(bt|=s.STENCIL_BUFFER_BIT)),vt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Yt.__webglColorRenderbuffer[Ft]);let yt=n.get(R[Ft]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,yt,0)}s.blitFramebuffer(0,0,X,j,0,0,X,j,bt,s.NEAREST),l===!0&&(Q.length=0,K.length=0,Q.push(s.COLOR_ATTACHMENT0+Ft),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Q.push(rt),K.push(rt),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,K)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Q))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),vt)for(let Ft=0;Ft<R.length;Ft++){e.bindFramebuffer(s.FRAMEBUFFER,Yt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ft,s.RENDERBUFFER,Yt.__webglColorRenderbuffer[Ft]);let yt=n.get(R[Ft]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Yt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ft,s.TEXTURE_2D,yt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Yt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){let R=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[R])}}}function et(L){return Math.min(i.maxSamples,L.samples)}function ct(L){let R=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function xt(L){let R=o.render.frame;h.get(L)!==R&&(h.set(L,R),L.update())}function te(L,R){let X=L.colorSpace,j=L.format,bt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||X!==Ms&&X!==zi&&(Ae.getTransfer(X)===Fe?(j!==Sn||bt!==ai)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),R}function ie(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=I,this.setTexture2D=O,this.setTexture2DArray=B,this.setTexture3D=q,this.setTextureCube=W,this.rebindTextures=Vt,this.setupRenderTarget=D,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=$,this.setupDepthRenderbuffer=ht,this.setupFrameBufferTexture=Pt,this.useMultisampledRTT=ct}function Om(s,t){function e(n,i=zi){let r,o=Ae.getTransfer(i);if(n===ai)return s.UNSIGNED_BYTE;if(n===Uc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Fc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Lu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Uu)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Pu)return s.BYTE;if(n===Du)return s.SHORT;if(n===xr)return s.UNSIGNED_SHORT;if(n===Lc)return s.INT;if(n===Oi)return s.UNSIGNED_INT;if(n===Un)return s.FLOAT;if(n===vr)return s.HALF_FLOAT;if(n===Fu)return s.ALPHA;if(n===Nu)return s.RGB;if(n===Sn)return s.RGBA;if(n===$s)return s.DEPTH_COMPONENT;if(n===_r)return s.DEPTH_STENCIL;if(n===Nc)return s.RED;if(n===ko)return s.RED_INTEGER;if(n===ku)return s.RG;if(n===kc)return s.RG_INTEGER;if(n===Oc)return s.RGBA_INTEGER;if(n===Oo||n===zo||n===Bo||n===Vo)if(o===Fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Oo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Oo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Bo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Vo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===zc||n===Bc||n===Vc||n===Hc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===zc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Bc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Vc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Hc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Gc||n===Wc||n===Xc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Gc||n===Wc)return o===Fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Xc)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===qc||n===Yc||n===Zc||n===Jc||n===$c||n===Kc||n===jc||n===Qc||n===tl||n===el||n===nl||n===il||n===sl||n===rl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===qc)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Yc)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Zc)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Jc)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===$c)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Kc)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===jc)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Qc)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===tl)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===el)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===nl)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===il)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===sl)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===rl)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ol||n===al||n===cl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ol)return o===Fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===al)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===cl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ll||n===hl||n===ul||n===dl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ll)return r.COMPRESSED_RED_RGTC1_EXT;if(n===hl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ul)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===dl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===yr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var Ob=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zb=`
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

}`,bp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new mo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new wn({vertexShader:Ob,fragmentShader:zb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ge(new ss(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Mp=class extends Kn{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,g=typeof XRWebGLBinding<"u",m=new bp,x={},v=e.getContextAttributes(),y=null,_=null,M=[],w=[],T=new _t,E=null,b=new tn;b.viewport=new Te;let S=new tn;S.viewport=new Te;let A=[b,S],I=new _c,N=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let lt=M[nt];return lt===void 0&&(lt=new ir,M[nt]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(nt){let lt=M[nt];return lt===void 0&&(lt=new ir,M[nt]=lt),lt.getGripSpace()},this.getHand=function(nt){let lt=M[nt];return lt===void 0&&(lt=new ir,M[nt]=lt),lt.getHandSpace()};function O(nt){let lt=w.indexOf(nt.inputSource);if(lt===-1)return;let Pt=M[lt];Pt!==void 0&&(Pt.update(nt.inputSource,nt.frame,c||o),Pt.dispatchEvent({type:nt.type,data:nt.inputSource}))}function B(){i.removeEventListener("select",O),i.removeEventListener("selectstart",O),i.removeEventListener("selectend",O),i.removeEventListener("squeeze",O),i.removeEventListener("squeezestart",O),i.removeEventListener("squeezeend",O),i.removeEventListener("end",B),i.removeEventListener("inputsourceschange",q);for(let nt=0;nt<M.length;nt++){let lt=w[nt];lt!==null&&(w[nt]=null,M[nt].disconnect(lt))}N=null,k=null,m.reset();for(let nt in x)delete x[nt];t.setRenderTarget(y),f=null,d=null,u=null,i=null,_=null,Ot.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(nt){r=nt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){a=nt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(nt){c=nt},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(nt){if(i=nt,i!==null){if(y=t.getRenderTarget(),i.addEventListener("select",O),i.addEventListener("selectstart",O),i.addEventListener("selectend",O),i.addEventListener("squeeze",O),i.addEventListener("squeezestart",O),i.addEventListener("squeezeend",O),i.addEventListener("end",B),i.addEventListener("inputsourceschange",q),v.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(T),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let Pt=null,Rt=null,V=null;v.depth&&(V=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Pt=v.stencil?_r:$s,Rt=v.stencil?yr:Oi);let ht={colorFormat:e.RGBA8,depthFormat:V,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(ht),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new jn(d.textureWidth,d.textureHeight,{format:Sn,type:ai,depthTexture:new po(d.textureWidth,d.textureHeight,Rt,void 0,void 0,void 0,void 0,void 0,void 0,Pt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let Pt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,Pt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new jn(f.framebufferWidth,f.framebufferHeight,{format:Sn,type:ai,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Ot.setContext(i),Ot.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function q(nt){for(let lt=0;lt<nt.removed.length;lt++){let Pt=nt.removed[lt],Rt=w.indexOf(Pt);Rt>=0&&(w[Rt]=null,M[Rt].disconnect(Pt))}for(let lt=0;lt<nt.added.length;lt++){let Pt=nt.added[lt],Rt=w.indexOf(Pt);if(Rt===-1){for(let ht=0;ht<M.length;ht++)if(ht>=w.length){w.push(Pt),Rt=ht;break}else if(w[ht]===null){w[ht]=Pt,Rt=ht;break}if(Rt===-1)break}let V=M[Rt];V&&V.connect(Pt)}}let W=new U,at=new U;function st(nt,lt,Pt){W.setFromMatrixPosition(lt.matrixWorld),at.setFromMatrixPosition(Pt.matrixWorld);let Rt=W.distanceTo(at),V=lt.projectionMatrix.elements,ht=Pt.projectionMatrix.elements,Vt=V[14]/(V[10]-1),D=V[14]/(V[10]+1),tt=(V[9]+1)/V[5],Q=(V[9]-1)/V[5],K=(V[8]-1)/V[0],$=(ht[8]+1)/ht[0],et=Vt*K,ct=Vt*$,xt=Rt/(-K+$),te=xt*-K;if(lt.matrixWorld.decompose(nt.position,nt.quaternion,nt.scale),nt.translateX(te),nt.translateZ(xt),nt.matrixWorld.compose(nt.position,nt.quaternion,nt.scale),nt.matrixWorldInverse.copy(nt.matrixWorld).invert(),V[10]===-1)nt.projectionMatrix.copy(lt.projectionMatrix),nt.projectionMatrixInverse.copy(lt.projectionMatrixInverse);else{let ie=Vt+xt,L=D+xt,R=et-te,X=ct+(Rt-te),j=tt*D/L*ie,bt=Q*D/L*ie;nt.projectionMatrix.makePerspective(R,X,j,bt,ie,L),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert()}}function ft(nt,lt){lt===null?nt.matrixWorld.copy(nt.matrix):nt.matrixWorld.multiplyMatrices(lt.matrixWorld,nt.matrix),nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}this.updateCamera=function(nt){if(i===null)return;let lt=nt.near,Pt=nt.far;m.texture!==null&&(m.depthNear>0&&(lt=m.depthNear),m.depthFar>0&&(Pt=m.depthFar)),I.near=S.near=b.near=lt,I.far=S.far=b.far=Pt,(N!==I.near||k!==I.far)&&(i.updateRenderState({depthNear:I.near,depthFar:I.far}),N=I.near,k=I.far),I.layers.mask=nt.layers.mask|6,b.layers.mask=I.layers.mask&3,S.layers.mask=I.layers.mask&5;let Rt=nt.parent,V=I.cameras;ft(I,Rt);for(let ht=0;ht<V.length;ht++)ft(V[ht],Rt);V.length===2?st(I,b,S):I.projectionMatrix.copy(b.projectionMatrix),Nt(nt,I,Rt)};function Nt(nt,lt,Pt){Pt===null?nt.matrix.copy(lt.matrixWorld):(nt.matrix.copy(Pt.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(lt.matrixWorld)),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(lt.projectionMatrix),nt.projectionMatrixInverse.copy(lt.projectionMatrixInverse),nt.isPerspectiveCamera&&(nt.fov=js*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(nt){l=nt,d!==null&&(d.fixedFoveation=nt),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=nt)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(nt){return x[nt]};let Kt=null;function se(nt,lt){if(h=lt.getViewerPose(c||o),p=lt,h!==null){let Pt=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let Rt=!1;Pt.length!==I.cameras.length&&(I.cameras.length=0,Rt=!0);for(let D=0;D<Pt.length;D++){let tt=Pt[D],Q=null;if(f!==null)Q=f.getViewport(tt);else{let $=u.getViewSubImage(d,tt);Q=$.viewport,D===0&&(t.setRenderTargetTextures(_,$.colorTexture,$.depthStencilTexture),t.setRenderTarget(_))}let K=A[D];K===void 0&&(K=new tn,K.layers.enable(D),K.viewport=new Te,A[D]=K),K.matrix.fromArray(tt.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(tt.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(Q.x,Q.y,Q.width,Q.height),D===0&&(I.matrix.copy(K.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Rt===!0&&I.cameras.push(K)}let V=i.enabledFeatures;if(V&&V.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&g){u=n.getBinding();let D=u.getDepthInformation(Pt[0]);D&&D.isValid&&D.texture&&m.init(D,i.renderState)}if(V&&V.includes("camera-access")&&g){t.state.unbindTexture(),u=n.getBinding();for(let D=0;D<Pt.length;D++){let tt=Pt[D].camera;if(tt){let Q=x[tt];Q||(Q=new mo,x[tt]=Q);let K=u.getCameraImage(tt);Q.sourceTexture=K}}}}for(let Pt=0;Pt<M.length;Pt++){let Rt=w[Pt],V=M[Pt];Rt!==null&&V!==void 0&&V.update(Rt,lt,c||o)}Kt&&Kt(nt,lt),lt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:lt}),p=null}let Ot=new Lm;Ot.setAnimationLoop(se),this.setAnimationLoop=function(nt){Kt=nt},this.dispose=function(){}}},Sr=new Vn,Bb=new pe;function Vb(s,t){function e(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function n(m,x){x.color.getRGB(m.fogColor.value,np(s)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function i(m,x,v,y,_){x.isMeshBasicMaterial||x.isMeshLambertMaterial?r(m,x):x.isMeshToonMaterial?(r(m,x),u(m,x)):x.isMeshPhongMaterial?(r(m,x),h(m,x)):x.isMeshStandardMaterial?(r(m,x),d(m,x),x.isMeshPhysicalMaterial&&f(m,x,_)):x.isMeshMatcapMaterial?(r(m,x),p(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),g(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(o(m,x),x.isLineDashedMaterial&&a(m,x)):x.isPointsMaterial?l(m,x,v,y):x.isSpriteMaterial?c(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,e(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===Tn&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,e(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===Tn&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,e(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,e(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let v=t.get(x),y=v.envMap,_=v.envMapRotation;y&&(m.envMap.value=y,Sr.copy(_),Sr.x*=-1,Sr.y*=-1,Sr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Sr.y*=-1,Sr.z*=-1),m.envMapRotation.value.setFromMatrix4(Bb.makeRotationFromEuler(Sr)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,m.aoMapTransform))}function o(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform))}function a(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function l(m,x,v,y){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*v,m.scale.value=y*.5,x.map&&(m.map.value=x.map,e(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function c(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function h(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function u(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function d(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function f(m,x,v){m.ior.value=x.ior,x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Tn&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,x){x.matcap&&(m.matcap.value=x.matcap)}function g(m,x){let v=t.get(x).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Hb(s,t,e,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,y){let _=y.program;n.uniformBlockBinding(v,_)}function c(v,y){let _=i[v.id];_===void 0&&(p(v),_=h(v),i[v.id]=_,v.addEventListener("dispose",m));let M=y.program;n.updateUBOMapping(v,M);let w=t.render.frame;r[v.id]!==w&&(d(v),r[v.id]=w)}function h(v){let y=u();v.__bindingPointIndex=y;let _=s.createBuffer(),M=v.__size,w=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,M,w),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,_),_}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let y=i[v.id],_=v.uniforms,M=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let w=0,T=_.length;w<T;w++){let E=Array.isArray(_[w])?_[w]:[_[w]];for(let b=0,S=E.length;b<S;b++){let A=E[b];if(f(A,w,b,M)===!0){let I=A.__offset,N=Array.isArray(A.value)?A.value:[A.value],k=0;for(let O=0;O<N.length;O++){let B=N[O],q=g(B);typeof B=="number"||typeof B=="boolean"?(A.__data[0]=B,s.bufferSubData(s.UNIFORM_BUFFER,I+k,A.__data)):B.isMatrix3?(A.__data[0]=B.elements[0],A.__data[1]=B.elements[1],A.__data[2]=B.elements[2],A.__data[3]=0,A.__data[4]=B.elements[3],A.__data[5]=B.elements[4],A.__data[6]=B.elements[5],A.__data[7]=0,A.__data[8]=B.elements[6],A.__data[9]=B.elements[7],A.__data[10]=B.elements[8],A.__data[11]=0):(B.toArray(A.__data,k),k+=q.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,I,A.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(v,y,_,M){let w=v.value,T=y+"_"+_;if(M[T]===void 0)return typeof w=="number"||typeof w=="boolean"?M[T]=w:M[T]=w.clone(),!0;{let E=M[T];if(typeof w=="number"||typeof w=="boolean"){if(E!==w)return M[T]=w,!0}else if(E.equals(w)===!1)return E.copy(w),!0}return!1}function p(v){let y=v.uniforms,_=0,M=16;for(let T=0,E=y.length;T<E;T++){let b=Array.isArray(y[T])?y[T]:[y[T]];for(let S=0,A=b.length;S<A;S++){let I=b[S],N=Array.isArray(I.value)?I.value:[I.value];for(let k=0,O=N.length;k<O;k++){let B=N[k],q=g(B),W=_%M,at=W%q.boundary,st=W+at;_+=at,st!==0&&M-st<q.storage&&(_+=M-st),I.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=_,_+=q.storage}}}let w=_%M;return w>0&&(_+=M-w),v.__size=_,v.__cache={},this}function g(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function m(v){let y=v.target;y.removeEventListener("dispose",m);let _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function x(){for(let v in i)s.deleteBuffer(i[v]);o=[],i={},r={}}return{bind:l,update:c,dispose:x}}var Sp=class{constructor(t={}){let{canvas:e=ep(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let p=new Uint32Array(4),g=new Int32Array(4),m=null,x=null,v=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,M=!1;this._outputColorSpace=Dn;let w=0,T=0,E=null,b=-1,S=null,A=new Te,I=new Te,N=null,k=new Zt(0),O=0,B=e.width,q=e.height,W=1,at=null,st=null,ft=new Te(0,0,B,q),Nt=new Te(0,0,B,q),Kt=!1,se=new ns,Ot=!1,nt=!1,lt=new pe,Pt=new U,Rt=new Te,V={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ht=!1;function Vt(){return E===null?W:1}let D=n;function tt(P,Y){return e.getContext(P,Y)}try{let P={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",At,!1),e.addEventListener("webglcontextrestored",Ht,!1),e.addEventListener("webglcontextcreationerror",St,!1),D===null){let Y="webgl2";if(D=tt(Y,P),D===null)throw tt(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let Q,K,$,et,ct,xt,te,ie,L,R,X,j,bt,rt,Yt,vt,wt,Ft,yt,zt,ne,kt,Et,ae;function H(){Q=new a_(D),Q.init(),kt=new Om(D,Q),K=new t_(D,Q,t,kt),$=new Nb(D,Q),K.reversedDepthBuffer&&d&&$.buffers.depth.setReversed(!0),et=new h_(D),ct=new Sb,xt=new kb(D,Q,$,ct,K,kt,et),te=new n_(_),ie=new o_(_),L=new g3(D),Et=new jy(D,L),R=new c_(D,L,et,Et),X=new d_(D,R,L,et),yt=new u_(D,K,xt),vt=new e_(ct),j=new Mb(_,te,ie,Q,K,Et,vt),bt=new Vb(_,ct),rt=new Tb,Yt=new Pb(Q),Ft=new Ky(_,te,ie,$,X,f,l),wt=new Ub(_,X,K),ae=new Hb(D,et,K,$),zt=new Qy(D,Q,et),ne=new l_(D,Q,et),et.programs=j.programs,_.capabilities=K,_.extensions=Q,_.properties=ct,_.renderLists=rt,_.shadowMap=wt,_.state=$,_.info=et}H();let Mt=new Mp(_,D);this.xr=Mt,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let P=Q.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=Q.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(P){P!==void 0&&(W=P,this.setSize(B,q,!1))},this.getSize=function(P){return P.set(B,q)},this.setSize=function(P,Y,it=!0){if(Mt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=P,q=Y,e.width=Math.floor(P*W),e.height=Math.floor(Y*W),it===!0&&(e.style.width=P+"px",e.style.height=Y+"px"),this.setViewport(0,0,P,Y)},this.getDrawingBufferSize=function(P){return P.set(B*W,q*W).floor()},this.setDrawingBufferSize=function(P,Y,it){B=P,q=Y,W=it,e.width=Math.floor(P*it),e.height=Math.floor(Y*it),this.setViewport(0,0,P,Y)},this.getCurrentViewport=function(P){return P.copy(A)},this.getViewport=function(P){return P.copy(ft)},this.setViewport=function(P,Y,it,ot){P.isVector4?ft.set(P.x,P.y,P.z,P.w):ft.set(P,Y,it,ot),$.viewport(A.copy(ft).multiplyScalar(W).round())},this.getScissor=function(P){return P.copy(Nt)},this.setScissor=function(P,Y,it,ot){P.isVector4?Nt.set(P.x,P.y,P.z,P.w):Nt.set(P,Y,it,ot),$.scissor(I.copy(Nt).multiplyScalar(W).round())},this.getScissorTest=function(){return Kt},this.setScissorTest=function(P){$.setScissorTest(Kt=P)},this.setOpaqueSort=function(P){at=P},this.setTransparentSort=function(P){st=P},this.getClearColor=function(P){return P.copy(Ft.getClearColor())},this.setClearColor=function(){Ft.setClearColor(...arguments)},this.getClearAlpha=function(){return Ft.getClearAlpha()},this.setClearAlpha=function(){Ft.setClearAlpha(...arguments)},this.clear=function(P=!0,Y=!0,it=!0){let ot=0;if(P){let J=!1;if(E!==null){let Dt=E.texture.format;J=Dt===Oc||Dt===kc||Dt===ko}if(J){let Dt=E.texture.type,Jt=Dt===ai||Dt===Oi||Dt===xr||Dt===yr||Dt===Uc||Dt===Fc,re=Ft.getClearColor(),ee=Ft.getClearAlpha(),de=re.r,me=re.g,he=re.b;Jt?(p[0]=de,p[1]=me,p[2]=he,p[3]=ee,D.clearBufferuiv(D.COLOR,0,p)):(g[0]=de,g[1]=me,g[2]=he,g[3]=ee,D.clearBufferiv(D.COLOR,0,g))}else ot|=D.COLOR_BUFFER_BIT}Y&&(ot|=D.DEPTH_BUFFER_BIT),it&&(ot|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(ot)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",At,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",St,!1),Ft.dispose(),rt.dispose(),Yt.dispose(),ct.dispose(),te.dispose(),ie.dispose(),X.dispose(),Et.dispose(),ae.dispose(),j.dispose(),Mt.dispose(),Mt.removeEventListener("sessionstart",Ci),Mt.removeEventListener("sessionend",Qp),Us.stop()};function At(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Ht(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let P=et.autoReset,Y=wt.enabled,it=wt.autoUpdate,ot=wt.needsUpdate,J=wt.type;H(),et.autoReset=P,wt.enabled=Y,wt.autoUpdate=it,wt.needsUpdate=ot,wt.type=J}function St(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function pt(P){let Y=P.target;Y.removeEventListener("dispose",pt),qt(Y)}function qt(P){ce(P),ct.remove(P)}function ce(P){let Y=ct.get(P).programs;Y!==void 0&&(Y.forEach(function(it){j.releaseProgram(it)}),P.isShaderMaterial&&j.releaseShaderCache(P))}this.renderBufferDirect=function(P,Y,it,ot,J,Dt){Y===null&&(Y=V);let Jt=J.isMesh&&J.matrixWorld.determinant()<0,re=fx(P,Y,it,ot,J);$.setMaterial(ot,Jt);let ee=it.index,de=1;if(ot.wireframe===!0){if(ee=R.getWireframeAttribute(it),ee===void 0)return;de=2}let me=it.drawRange,he=it.attributes.position,we=me.start*de,ke=(me.start+me.count)*de;Dt!==null&&(we=Math.max(we,Dt.start*de),ke=Math.min(ke,(Dt.start+Dt.count)*de)),ee!==null?(we=Math.max(we,0),ke=Math.min(ke,ee.count)):he!=null&&(we=Math.max(we,0),ke=Math.min(ke,he.count));let Je=ke-we;if(Je<0||Je===1/0)return;Et.setup(J,ot,re,it,ee);let He,ze=zt;if(ee!==null&&(He=L.get(ee),ze=ne,ze.setIndex(He)),J.isMesh)ot.wireframe===!0?($.setLineWidth(ot.wireframeLinewidth*Vt()),ze.setMode(D.LINES)):ze.setMode(D.TRIANGLES);else if(J.isLine){let ue=ot.linewidth;ue===void 0&&(ue=1),$.setLineWidth(ue*Vt()),J.isLineSegments?ze.setMode(D.LINES):J.isLineLoop?ze.setMode(D.LINE_LOOP):ze.setMode(D.LINE_STRIP)}else J.isPoints?ze.setMode(D.POINTS):J.isSprite&&ze.setMode(D.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)oo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ze.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(Q.get("WEBGL_multi_draw"))ze.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let ue=J._multiDrawStarts,qe=J._multiDrawCounts,Ie=J._multiDrawCount,Wn=ee?L.get(ee).bytesPerElement:1,Ir=ct.get(ot).currentProgram.getUniforms();for(let Xn=0;Xn<Ie;Xn++)Ir.setValue(D,"_gl_DrawID",Xn),ze.render(ue[Xn]/Wn,qe[Xn])}else if(J.isInstancedMesh)ze.renderInstances(we,Je,J.count);else if(it.isInstancedBufferGeometry){let ue=it._maxInstanceCount!==void 0?it._maxInstanceCount:1/0,qe=Math.min(it.instanceCount,ue);ze.renderInstances(we,Je,qe)}else ze.render(we,Je)};function Ce(P,Y,it){P.transparent===!0&&P.side===ti&&P.forceSinglePass===!1?(P.side=Tn,P.needsUpdate=!0,Cl(P,Y,it),P.side=Pi,P.needsUpdate=!0,Cl(P,Y,it),P.side=ti):Cl(P,Y,it)}this.compile=function(P,Y,it=null){it===null&&(it=P),x=Yt.get(it),x.init(Y),y.push(x),it.traverseVisible(function(J){J.isLight&&J.layers.test(Y.layers)&&(x.pushLight(J),J.castShadow&&x.pushShadow(J))}),P!==it&&P.traverseVisible(function(J){J.isLight&&J.layers.test(Y.layers)&&(x.pushLight(J),J.castShadow&&x.pushShadow(J))}),x.setupLights();let ot=new Set;return P.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Dt=J.material;if(Dt)if(Array.isArray(Dt))for(let Jt=0;Jt<Dt.length;Jt++){let re=Dt[Jt];Ce(re,it,J),ot.add(re)}else Ce(Dt,it,J),ot.add(Dt)}),x=y.pop(),ot},this.compileAsync=function(P,Y,it=null){let ot=this.compile(P,Y,it);return new Promise(J=>{function Dt(){if(ot.forEach(function(Jt){ct.get(Jt).currentProgram.isReady()&&ot.delete(Jt)}),ot.size===0){J(P);return}setTimeout(Dt,10)}Q.get("KHR_parallel_shader_compile")!==null?Dt():setTimeout(Dt,10)})};let Ee=null;function Wi(P){Ee&&Ee(P)}function Ci(){Us.stop()}function Qp(){Us.start()}let Us=new Lm;Us.setAnimationLoop(Wi),typeof self<"u"&&Us.setContext(self),this.setAnimationLoop=function(P){Ee=P,Mt.setAnimationLoop(P),P===null?Us.stop():Us.start()},Mt.addEventListener("sessionstart",Ci),Mt.addEventListener("sessionend",Qp),this.render=function(P,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),Mt.enabled===!0&&Mt.isPresenting===!0&&(Mt.cameraAutoUpdate===!0&&Mt.updateCamera(Y),Y=Mt.getCamera()),P.isScene===!0&&P.onBeforeRender(_,P,Y,E),x=Yt.get(P,y.length),x.init(Y),y.push(x),lt.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),se.setFromProjectionMatrix(lt,Bn,Y.reversedDepth),nt=this.localClippingEnabled,Ot=vt.init(this.clippingPlanes,nt),m=rt.get(P,v.length),m.init(),v.push(m),Mt.enabled===!0&&Mt.isPresenting===!0){let Dt=_.xr.getDepthSensingMesh();Dt!==null&&cd(Dt,Y,-1/0,_.sortObjects)}cd(P,Y,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(at,st),ht=Mt.enabled===!1||Mt.isPresenting===!1||Mt.hasDepthSensing()===!1,ht&&Ft.addToRenderList(m,P),this.info.render.frame++,Ot===!0&&vt.beginShadows();let it=x.state.shadowsArray;wt.render(it,P,Y),Ot===!0&&vt.endShadows(),this.info.autoReset===!0&&this.info.reset();let ot=m.opaque,J=m.transmissive;if(x.setupLights(),Y.isArrayCamera){let Dt=Y.cameras;if(J.length>0)for(let Jt=0,re=Dt.length;Jt<re;Jt++){let ee=Dt[Jt];e0(ot,J,P,ee)}ht&&Ft.render(P);for(let Jt=0,re=Dt.length;Jt<re;Jt++){let ee=Dt[Jt];t0(m,P,ee,ee.viewport)}}else J.length>0&&e0(ot,J,P,Y),ht&&Ft.render(P),t0(m,P,Y);E!==null&&T===0&&(xt.updateMultisampleRenderTarget(E),xt.updateRenderTargetMipmap(E)),P.isScene===!0&&P.onAfterRender(_,P,Y),Et.resetDefaultState(),b=-1,S=null,y.pop(),y.length>0?(x=y[y.length-1],Ot===!0&&vt.setGlobalState(_.clippingPlanes,x.state.camera)):x=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function cd(P,Y,it,ot){if(P.visible===!1)return;if(P.layers.test(Y.layers)){if(P.isGroup)it=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(Y);else if(P.isLight)x.pushLight(P),P.castShadow&&x.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||se.intersectsSprite(P)){ot&&Rt.setFromMatrixPosition(P.matrixWorld).applyMatrix4(lt);let Jt=X.update(P),re=P.material;re.visible&&m.push(P,Jt,re,it,Rt.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||se.intersectsObject(P))){let Jt=X.update(P),re=P.material;if(ot&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Rt.copy(P.boundingSphere.center)):(Jt.boundingSphere===null&&Jt.computeBoundingSphere(),Rt.copy(Jt.boundingSphere.center)),Rt.applyMatrix4(P.matrixWorld).applyMatrix4(lt)),Array.isArray(re)){let ee=Jt.groups;for(let de=0,me=ee.length;de<me;de++){let he=ee[de],we=re[he.materialIndex];we&&we.visible&&m.push(P,Jt,we,it,Rt.z,he)}}else re.visible&&m.push(P,Jt,re,it,Rt.z,null)}}let Dt=P.children;for(let Jt=0,re=Dt.length;Jt<re;Jt++)cd(Dt[Jt],Y,it,ot)}function t0(P,Y,it,ot){let J=P.opaque,Dt=P.transmissive,Jt=P.transparent;x.setupLightsView(it),Ot===!0&&vt.setGlobalState(_.clippingPlanes,it),ot&&$.viewport(A.copy(ot)),J.length>0&&Al(J,Y,it),Dt.length>0&&Al(Dt,Y,it),Jt.length>0&&Al(Jt,Y,it),$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),$.setPolygonOffset(!1)}function e0(P,Y,it,ot){if((it.isScene===!0?it.overrideMaterial:null)!==null)return;x.state.transmissionRenderTarget[ot.id]===void 0&&(x.state.transmissionRenderTarget[ot.id]=new jn(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float")?vr:ai,minFilter:wi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ae.workingColorSpace}));let Dt=x.state.transmissionRenderTarget[ot.id],Jt=ot.viewport||A;Dt.setSize(Jt.z*_.transmissionResolutionScale,Jt.w*_.transmissionResolutionScale);let re=_.getRenderTarget(),ee=_.getActiveCubeFace(),de=_.getActiveMipmapLevel();_.setRenderTarget(Dt),_.getClearColor(k),O=_.getClearAlpha(),O<1&&_.setClearColor(16777215,.5),_.clear(),ht&&Ft.render(it);let me=_.toneMapping;_.toneMapping=Ni;let he=ot.viewport;if(ot.viewport!==void 0&&(ot.viewport=void 0),x.setupLightsView(ot),Ot===!0&&vt.setGlobalState(_.clippingPlanes,ot),Al(P,it,ot),xt.updateMultisampleRenderTarget(Dt),xt.updateRenderTargetMipmap(Dt),Q.has("WEBGL_multisampled_render_to_texture")===!1){let we=!1;for(let ke=0,Je=Y.length;ke<Je;ke++){let He=Y[ke],ze=He.object,ue=He.geometry,qe=He.material,Ie=He.group;if(qe.side===ti&&ze.layers.test(ot.layers)){let Wn=qe.side;qe.side=Tn,qe.needsUpdate=!0,n0(ze,it,ot,ue,qe,Ie),qe.side=Wn,qe.needsUpdate=!0,we=!0}}we===!0&&(xt.updateMultisampleRenderTarget(Dt),xt.updateRenderTargetMipmap(Dt))}_.setRenderTarget(re,ee,de),_.setClearColor(k,O),he!==void 0&&(ot.viewport=he),_.toneMapping=me}function Al(P,Y,it){let ot=Y.isScene===!0?Y.overrideMaterial:null;for(let J=0,Dt=P.length;J<Dt;J++){let Jt=P[J],re=Jt.object,ee=Jt.geometry,de=Jt.group,me=Jt.material;me.allowOverride===!0&&ot!==null&&(me=ot),re.layers.test(it.layers)&&n0(re,Y,it,ee,me,de)}}function n0(P,Y,it,ot,J,Dt){P.onBeforeRender(_,Y,it,ot,J,Dt),P.modelViewMatrix.multiplyMatrices(it.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),J.onBeforeRender(_,Y,it,ot,P,Dt),J.transparent===!0&&J.side===ti&&J.forceSinglePass===!1?(J.side=Tn,J.needsUpdate=!0,_.renderBufferDirect(it,Y,ot,J,P,Dt),J.side=Pi,J.needsUpdate=!0,_.renderBufferDirect(it,Y,ot,J,P,Dt),J.side=ti):_.renderBufferDirect(it,Y,ot,J,P,Dt),P.onAfterRender(_,Y,it,ot,J,Dt)}function Cl(P,Y,it){Y.isScene!==!0&&(Y=V);let ot=ct.get(P),J=x.state.lights,Dt=x.state.shadowsArray,Jt=J.state.version,re=j.getParameters(P,J.state,Dt,Y,it),ee=j.getProgramCacheKey(re),de=ot.programs;ot.environment=P.isMeshStandardMaterial?Y.environment:null,ot.fog=Y.fog,ot.envMap=(P.isMeshStandardMaterial?ie:te).get(P.envMap||ot.environment),ot.envMapRotation=ot.environment!==null&&P.envMap===null?Y.environmentRotation:P.envMapRotation,de===void 0&&(P.addEventListener("dispose",pt),de=new Map,ot.programs=de);let me=de.get(ee);if(me!==void 0){if(ot.currentProgram===me&&ot.lightsStateVersion===Jt)return s0(P,re),me}else re.uniforms=j.getUniforms(P),P.onBeforeCompile(re,_),me=j.acquireProgram(re,ee),de.set(ee,me),ot.uniforms=re.uniforms;let he=ot.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(he.clippingPlanes=vt.uniform),s0(P,re),ot.needsLights=mx(P),ot.lightsStateVersion=Jt,ot.needsLights&&(he.ambientLightColor.value=J.state.ambient,he.lightProbe.value=J.state.probe,he.directionalLights.value=J.state.directional,he.directionalLightShadows.value=J.state.directionalShadow,he.spotLights.value=J.state.spot,he.spotLightShadows.value=J.state.spotShadow,he.rectAreaLights.value=J.state.rectArea,he.ltc_1.value=J.state.rectAreaLTC1,he.ltc_2.value=J.state.rectAreaLTC2,he.pointLights.value=J.state.point,he.pointLightShadows.value=J.state.pointShadow,he.hemisphereLights.value=J.state.hemi,he.directionalShadowMap.value=J.state.directionalShadowMap,he.directionalShadowMatrix.value=J.state.directionalShadowMatrix,he.spotShadowMap.value=J.state.spotShadowMap,he.spotLightMatrix.value=J.state.spotLightMatrix,he.spotLightMap.value=J.state.spotLightMap,he.pointShadowMap.value=J.state.pointShadowMap,he.pointShadowMatrix.value=J.state.pointShadowMatrix),ot.currentProgram=me,ot.uniformsList=null,me}function i0(P){if(P.uniformsList===null){let Y=P.currentProgram.getUniforms();P.uniformsList=Wo.seqWithValue(Y.seq,P.uniforms)}return P.uniformsList}function s0(P,Y){let it=ct.get(P);it.outputColorSpace=Y.outputColorSpace,it.batching=Y.batching,it.batchingColor=Y.batchingColor,it.instancing=Y.instancing,it.instancingColor=Y.instancingColor,it.instancingMorph=Y.instancingMorph,it.skinning=Y.skinning,it.morphTargets=Y.morphTargets,it.morphNormals=Y.morphNormals,it.morphColors=Y.morphColors,it.morphTargetsCount=Y.morphTargetsCount,it.numClippingPlanes=Y.numClippingPlanes,it.numIntersection=Y.numClipIntersection,it.vertexAlphas=Y.vertexAlphas,it.vertexTangents=Y.vertexTangents,it.toneMapping=Y.toneMapping}function fx(P,Y,it,ot,J){Y.isScene!==!0&&(Y=V),xt.resetTextureUnits();let Dt=Y.fog,Jt=ot.isMeshStandardMaterial?Y.environment:null,re=E===null?_.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Ms,ee=(ot.isMeshStandardMaterial?ie:te).get(ot.envMap||Jt),de=ot.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,me=!!it.attributes.tangent&&(!!ot.normalMap||ot.anisotropy>0),he=!!it.morphAttributes.position,we=!!it.morphAttributes.normal,ke=!!it.morphAttributes.color,Je=Ni;ot.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Je=_.toneMapping);let He=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,ze=He!==void 0?He.length:0,ue=ct.get(ot),qe=x.state.lights;if(Ot===!0&&(nt===!0||P!==S)){let In=P===S&&ot.id===b;vt.setState(ot,P,In)}let Ie=!1;ot.version===ue.__version?(ue.needsLights&&ue.lightsStateVersion!==qe.state.version||ue.outputColorSpace!==re||J.isBatchedMesh&&ue.batching===!1||!J.isBatchedMesh&&ue.batching===!0||J.isBatchedMesh&&ue.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&ue.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&ue.instancing===!1||!J.isInstancedMesh&&ue.instancing===!0||J.isSkinnedMesh&&ue.skinning===!1||!J.isSkinnedMesh&&ue.skinning===!0||J.isInstancedMesh&&ue.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&ue.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&ue.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&ue.instancingMorph===!1&&J.morphTexture!==null||ue.envMap!==ee||ot.fog===!0&&ue.fog!==Dt||ue.numClippingPlanes!==void 0&&(ue.numClippingPlanes!==vt.numPlanes||ue.numIntersection!==vt.numIntersection)||ue.vertexAlphas!==de||ue.vertexTangents!==me||ue.morphTargets!==he||ue.morphNormals!==we||ue.morphColors!==ke||ue.toneMapping!==Je||ue.morphTargetsCount!==ze)&&(Ie=!0):(Ie=!0,ue.__version=ot.version);let Wn=ue.currentProgram;Ie===!0&&(Wn=Cl(ot,Y,J));let Ir=!1,Xn=!1,$o=!1,Ye=Wn.getUniforms(),ei=ue.uniforms;if($.useProgram(Wn.program)&&(Ir=!0,Xn=!0,$o=!0),ot.id!==b&&(b=ot.id,Xn=!0),Ir||S!==P){$.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Ye.setValue(D,"projectionMatrix",P.projectionMatrix),Ye.setValue(D,"viewMatrix",P.matrixWorldInverse);let kn=Ye.map.cameraPosition;kn!==void 0&&kn.setValue(D,Pt.setFromMatrixPosition(P.matrixWorld)),K.logarithmicDepthBuffer&&Ye.setValue(D,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(ot.isMeshPhongMaterial||ot.isMeshToonMaterial||ot.isMeshLambertMaterial||ot.isMeshBasicMaterial||ot.isMeshStandardMaterial||ot.isShaderMaterial)&&Ye.setValue(D,"isOrthographic",P.isOrthographicCamera===!0),S!==P&&(S=P,Xn=!0,$o=!0)}if(J.isSkinnedMesh){Ye.setOptional(D,J,"bindMatrix"),Ye.setOptional(D,J,"bindMatrixInverse");let In=J.skeleton;In&&(In.boneTexture===null&&In.computeBoneTexture(),Ye.setValue(D,"boneTexture",In.boneTexture,xt))}J.isBatchedMesh&&(Ye.setOptional(D,J,"batchingTexture"),Ye.setValue(D,"batchingTexture",J._matricesTexture,xt),Ye.setOptional(D,J,"batchingIdTexture"),Ye.setValue(D,"batchingIdTexture",J._indirectTexture,xt),Ye.setOptional(D,J,"batchingColorTexture"),J._colorsTexture!==null&&Ye.setValue(D,"batchingColorTexture",J._colorsTexture,xt));let ni=it.morphAttributes;if((ni.position!==void 0||ni.normal!==void 0||ni.color!==void 0)&&yt.update(J,it,Wn),(Xn||ue.receiveShadow!==J.receiveShadow)&&(ue.receiveShadow=J.receiveShadow,Ye.setValue(D,"receiveShadow",J.receiveShadow)),ot.isMeshGouraudMaterial&&ot.envMap!==null&&(ei.envMap.value=ee,ei.flipEnvMap.value=ee.isCubeTexture&&ee.isRenderTargetTexture===!1?-1:1),ot.isMeshStandardMaterial&&ot.envMap===null&&Y.environment!==null&&(ei.envMapIntensity.value=Y.environmentIntensity),Xn&&(Ye.setValue(D,"toneMappingExposure",_.toneMappingExposure),ue.needsLights&&px(ei,$o),Dt&&ot.fog===!0&&bt.refreshFogUniforms(ei,Dt),bt.refreshMaterialUniforms(ei,ot,W,q,x.state.transmissionRenderTarget[P.id]),Wo.upload(D,i0(ue),ei,xt)),ot.isShaderMaterial&&ot.uniformsNeedUpdate===!0&&(Wo.upload(D,i0(ue),ei,xt),ot.uniformsNeedUpdate=!1),ot.isSpriteMaterial&&Ye.setValue(D,"center",J.center),Ye.setValue(D,"modelViewMatrix",J.modelViewMatrix),Ye.setValue(D,"normalMatrix",J.normalMatrix),Ye.setValue(D,"modelMatrix",J.matrixWorld),ot.isShaderMaterial||ot.isRawShaderMaterial){let In=ot.uniformsGroups;for(let kn=0,ld=In.length;kn<ld;kn++){let Fs=In[kn];ae.update(Fs,Wn),ae.bind(Fs,Wn)}}return Wn}function px(P,Y){P.ambientLightColor.needsUpdate=Y,P.lightProbe.needsUpdate=Y,P.directionalLights.needsUpdate=Y,P.directionalLightShadows.needsUpdate=Y,P.pointLights.needsUpdate=Y,P.pointLightShadows.needsUpdate=Y,P.spotLights.needsUpdate=Y,P.spotLightShadows.needsUpdate=Y,P.rectAreaLights.needsUpdate=Y,P.hemisphereLights.needsUpdate=Y}function mx(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(P,Y,it){let ot=ct.get(P);ot.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,ot.__autoAllocateDepthBuffer===!1&&(ot.__useRenderToTexture=!1),ct.get(P.texture).__webglTexture=Y,ct.get(P.depthTexture).__webglTexture=ot.__autoAllocateDepthBuffer?void 0:it,ot.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,Y){let it=ct.get(P);it.__webglFramebuffer=Y,it.__useDefaultFramebuffer=Y===void 0};let gx=D.createFramebuffer();this.setRenderTarget=function(P,Y=0,it=0){E=P,w=Y,T=it;let ot=!0,J=null,Dt=!1,Jt=!1;if(P){let ee=ct.get(P);if(ee.__useDefaultFramebuffer!==void 0)$.bindFramebuffer(D.FRAMEBUFFER,null),ot=!1;else if(ee.__webglFramebuffer===void 0)xt.setupRenderTarget(P);else if(ee.__hasExternalTextures)xt.rebindTextures(P,ct.get(P.texture).__webglTexture,ct.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let he=P.depthTexture;if(ee.__boundDepthTexture!==he){if(he!==null&&ct.has(he)&&(P.width!==he.image.width||P.height!==he.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");xt.setupDepthRenderbuffer(P)}}let de=P.texture;(de.isData3DTexture||de.isDataArrayTexture||de.isCompressedArrayTexture)&&(Jt=!0);let me=ct.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(me[Y])?J=me[Y][it]:J=me[Y],Dt=!0):P.samples>0&&xt.useMultisampledRTT(P)===!1?J=ct.get(P).__webglMultisampledFramebuffer:Array.isArray(me)?J=me[it]:J=me,A.copy(P.viewport),I.copy(P.scissor),N=P.scissorTest}else A.copy(ft).multiplyScalar(W).floor(),I.copy(Nt).multiplyScalar(W).floor(),N=Kt;if(it!==0&&(J=gx),$.bindFramebuffer(D.FRAMEBUFFER,J)&&ot&&$.drawBuffers(P,J),$.viewport(A),$.scissor(I),$.setScissorTest(N),Dt){let ee=ct.get(P.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ee.__webglTexture,it)}else if(Jt){let ee=Y;for(let de=0;de<P.textures.length;de++){let me=ct.get(P.textures[de]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+de,me.__webglTexture,it,ee)}}else if(P!==null&&it!==0){let ee=ct.get(P.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ee.__webglTexture,it)}b=-1},this.readRenderTargetPixels=function(P,Y,it,ot,J,Dt,Jt,re=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ee=ct.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Jt!==void 0&&(ee=ee[Jt]),ee){$.bindFramebuffer(D.FRAMEBUFFER,ee);try{let de=P.textures[re],me=de.format,he=de.type;if(!K.textureFormatReadable(me)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!K.textureTypeReadable(he)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=P.width-ot&&it>=0&&it<=P.height-J&&(P.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+re),D.readPixels(Y,it,ot,J,kt.convert(me),kt.convert(he),Dt))}finally{let de=E!==null?ct.get(E).__webglFramebuffer:null;$.bindFramebuffer(D.FRAMEBUFFER,de)}}},this.readRenderTargetPixelsAsync=async function(P,Y,it,ot,J,Dt,Jt,re=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ee=ct.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Jt!==void 0&&(ee=ee[Jt]),ee)if(Y>=0&&Y<=P.width-ot&&it>=0&&it<=P.height-J){$.bindFramebuffer(D.FRAMEBUFFER,ee);let de=P.textures[re],me=de.format,he=de.type;if(!K.textureFormatReadable(me))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!K.textureTypeReadable(he))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let we=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,we),D.bufferData(D.PIXEL_PACK_BUFFER,Dt.byteLength,D.STREAM_READ),P.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+re),D.readPixels(Y,it,ot,J,kt.convert(me),kt.convert(he),0);let ke=E!==null?ct.get(E).__webglFramebuffer:null;$.bindFramebuffer(D.FRAMEBUFFER,ke);let Je=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await tm(D,Je,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,we),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Dt),D.deleteBuffer(we),D.deleteSync(Je),Dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,Y=null,it=0){let ot=Math.pow(2,-it),J=Math.floor(P.image.width*ot),Dt=Math.floor(P.image.height*ot),Jt=Y!==null?Y.x:0,re=Y!==null?Y.y:0;xt.setTexture2D(P,0),D.copyTexSubImage2D(D.TEXTURE_2D,it,0,0,Jt,re,J,Dt),$.unbindTexture()};let xx=D.createFramebuffer(),vx=D.createFramebuffer();this.copyTextureToTexture=function(P,Y,it=null,ot=null,J=0,Dt=null){Dt===null&&(J!==0?(oo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Dt=J,J=0):Dt=0);let Jt,re,ee,de,me,he,we,ke,Je,He=P.isCompressedTexture?P.mipmaps[Dt]:P.image;if(it!==null)Jt=it.max.x-it.min.x,re=it.max.y-it.min.y,ee=it.isBox3?it.max.z-it.min.z:1,de=it.min.x,me=it.min.y,he=it.isBox3?it.min.z:0;else{let ni=Math.pow(2,-J);Jt=Math.floor(He.width*ni),re=Math.floor(He.height*ni),P.isDataArrayTexture?ee=He.depth:P.isData3DTexture?ee=Math.floor(He.depth*ni):ee=1,de=0,me=0,he=0}ot!==null?(we=ot.x,ke=ot.y,Je=ot.z):(we=0,ke=0,Je=0);let ze=kt.convert(Y.format),ue=kt.convert(Y.type),qe;Y.isData3DTexture?(xt.setTexture3D(Y,0),qe=D.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(xt.setTexture2DArray(Y,0),qe=D.TEXTURE_2D_ARRAY):(xt.setTexture2D(Y,0),qe=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,Y.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,Y.unpackAlignment);let Ie=D.getParameter(D.UNPACK_ROW_LENGTH),Wn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Ir=D.getParameter(D.UNPACK_SKIP_PIXELS),Xn=D.getParameter(D.UNPACK_SKIP_ROWS),$o=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,He.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,He.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,de),D.pixelStorei(D.UNPACK_SKIP_ROWS,me),D.pixelStorei(D.UNPACK_SKIP_IMAGES,he);let Ye=P.isDataArrayTexture||P.isData3DTexture,ei=Y.isDataArrayTexture||Y.isData3DTexture;if(P.isDepthTexture){let ni=ct.get(P),In=ct.get(Y),kn=ct.get(ni.__renderTarget),ld=ct.get(In.__renderTarget);$.bindFramebuffer(D.READ_FRAMEBUFFER,kn.__webglFramebuffer),$.bindFramebuffer(D.DRAW_FRAMEBUFFER,ld.__webglFramebuffer);for(let Fs=0;Fs<ee;Fs++)Ye&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ct.get(P).__webglTexture,J,he+Fs),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ct.get(Y).__webglTexture,Dt,Je+Fs)),D.blitFramebuffer(de,me,Jt,re,we,ke,Jt,re,D.DEPTH_BUFFER_BIT,D.NEAREST);$.bindFramebuffer(D.READ_FRAMEBUFFER,null),$.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(J!==0||P.isRenderTargetTexture||ct.has(P)){let ni=ct.get(P),In=ct.get(Y);$.bindFramebuffer(D.READ_FRAMEBUFFER,xx),$.bindFramebuffer(D.DRAW_FRAMEBUFFER,vx);for(let kn=0;kn<ee;kn++)Ye?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ni.__webglTexture,J,he+kn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ni.__webglTexture,J),ei?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,In.__webglTexture,Dt,Je+kn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,In.__webglTexture,Dt),J!==0?D.blitFramebuffer(de,me,Jt,re,we,ke,Jt,re,D.COLOR_BUFFER_BIT,D.NEAREST):ei?D.copyTexSubImage3D(qe,Dt,we,ke,Je+kn,de,me,Jt,re):D.copyTexSubImage2D(qe,Dt,we,ke,de,me,Jt,re);$.bindFramebuffer(D.READ_FRAMEBUFFER,null),$.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else ei?P.isDataTexture||P.isData3DTexture?D.texSubImage3D(qe,Dt,we,ke,Je,Jt,re,ee,ze,ue,He.data):Y.isCompressedArrayTexture?D.compressedTexSubImage3D(qe,Dt,we,ke,Je,Jt,re,ee,ze,He.data):D.texSubImage3D(qe,Dt,we,ke,Je,Jt,re,ee,ze,ue,He):P.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,Dt,we,ke,Jt,re,ze,ue,He.data):P.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,Dt,we,ke,He.width,He.height,ze,He.data):D.texSubImage2D(D.TEXTURE_2D,Dt,we,ke,Jt,re,ze,ue,He);D.pixelStorei(D.UNPACK_ROW_LENGTH,Ie),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Wn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ir),D.pixelStorei(D.UNPACK_SKIP_ROWS,Xn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,$o),Dt===0&&Y.generateMipmaps&&D.generateMipmap(qe),$.unbindTexture()},this.initRenderTarget=function(P){ct.get(P).__webglFramebuffer===void 0&&xt.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?xt.setTextureCube(P,0):P.isData3DTexture?xt.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?xt.setTexture2DArray(P,0):xt.setTexture2D(P,0),$.unbindTexture()},this.resetState=function(){w=0,T=0,E=null,$.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ae._getUnpackColorSpace()}};var gl=new U;function ci(s,t,e,n,i,r){let o=2*Math.PI*i/4,a=Math.max(r-2*i,0),l=Math.PI/4;gl.copy(t),gl[n]=0,gl.normalize();let c=.5*o/(o+a),h=1-gl.angleTo(s)/l;return Math.sign(gl[e])===1?h*c:a/(o+a)+c+c*(1-h)}var qu=class s extends ri{constructor(t=1,e=1,n=1,i=2,r=.1){let o=i*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new U,c=new U,h=new U(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,g=new U,m=.5/o;for(let x=0,v=0;x<u.length;x+=3,v+=2)switch(l.fromArray(u,x),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[x+0]=h.x*Math.sign(l.x)+c.x*r,u[x+1]=h.y*Math.sign(l.y)+c.y*r,u[x+2]=h.z*Math.sign(l.z)+c.z*r,d[x+0]=c.x,d[x+1]=c.y,d[x+2]=c.z,Math.floor(x/p)){case 0:g.set(1,0,0),f[v+0]=ci(g,c,"z","y",r,n),f[v+1]=1-ci(g,c,"y","z",r,e);break;case 1:g.set(-1,0,0),f[v+0]=1-ci(g,c,"z","y",r,n),f[v+1]=1-ci(g,c,"y","z",r,e);break;case 2:g.set(0,1,0),f[v+0]=1-ci(g,c,"x","z",r,t),f[v+1]=ci(g,c,"z","x",r,n);break;case 3:g.set(0,-1,0),f[v+0]=1-ci(g,c,"x","z",r,t),f[v+1]=1-ci(g,c,"z","x",r,n);break;case 4:g.set(0,0,1),f[v+0]=1-ci(g,c,"x","y",r,t),f[v+1]=1-ci(g,c,"y","x",r,e);break;case 5:g.set(0,0,-1),f[v+0]=ci(g,c,"x","y",r,t),f[v+1]=1-ci(g,c,"y","x",r,e);break}}static fromJSON(t){return new s(t.width,t.height,t.depth,t.segments,t.radius)}};var as=`
varying vec3 vW, vN, vRest, vTint;
varying vec2 vUV;
varying float vD;
uniform vec3 pigment;
uniform float clockTime;
uniform vec4 pulse, spectrum;
void main(){
  vec4 p=vec4(position,1.);
  vec3 n=normal;
  vUV=uv;
  vTint=pigment;
  #ifdef USE_INSTANCING
    mat3 m=mat3(instanceMatrix);
    n=m*(n/max(vec3(1.e-10),vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2]))));
    p=instanceMatrix*p;
  #endif
  #ifdef USE_INSTANCING_COLOR
    vTint*=instanceColor;
  #endif
  vec3 scale=vec3(length(modelMatrix[0].xyz),length(modelMatrix[1].xyz),length(modelMatrix[2].xyz));
  vRest=p.xyz*scale;
  vW=(modelMatrix*p).xyz;
  vN=normalize((vec4(normalMatrix*n,0.)*viewMatrix).xyz);
  vec4 eye=viewMatrix*vec4(vW,1.);
  vD=-eye.z;
  gl_Position=projectionMatrix*eye;
}`,cs=`
const float PI=3.14159265359;
uniform float clockTime;
uniform vec4 pulse, spectrum;
uniform vec3 sunVec,sunLux,skyLux,groundLux,fogLight;
uniform vec3 upperSky,lowerSky,cloudBase,cloudLight;
uniform vec4 weather;
uniform vec4 haze;
uniform vec4 lamps[4];
uniform vec3 power[4];
uniform sampler2D environment,shadowDepth,grit;
uniform highp sampler3D field;
uniform mat4 sunMatrix;
uniform vec3 shadowSize;
float sat(float x){return clamp(x,0.,1.);}
float sq(float x){return x*x;}
float hash(vec2 p){
  vec3 q=fract(p.xyx*vec3(.1031,.11369,.13787));
  q+=dot(q,q.yzx+19.19);
  return fract((q.x+q.y)*q.z);
}
vec2 latlon(vec3 v) {
  return vec2(atan(v.z,v.x)*.159154943+.5,asin(clamp(v.y,-1.,1.))*.318309886+.5);
}
vec3 skybox(vec3 dir,float rough) {
  vec3 r=normalize(dir);
  vec2 uv=latlon(r);
  float y=max(0.,r.y);
  float ang=atan(sunVec.z,sunVec.x);
  uv.x+=weather.z-ang*.159155+clockTime*.00048;
  uv.y=max(.001,uv.y*2.-1.);
  vec4 d=textureLod(environment,uv,rough*7.2);
  float facing=max(0.,dot(sunVec,r));
  vec3 clearSky=mix(lowerSky,upperSky,pow(y,.56));
  clearSky+=.44*cloudLight*max(0.,d.a-.48)*(1.-y*.46);
  vec3 sky=clearSky*(1.-sat(d.r*weather.x));
  vec3 cloud=cloudBase*d.r+cloudLight*(.42*d.b+.91*d.g);
  cloud+=cloudLight*pow(facing,7.)*(d.g*.52+d.r*.06);
  sky+=cloud*weather.x;
  sky+=sunLux*(.25*pow(facing,16.)+.91*pow(facing,94.))*(1.03-d.r*.96);
  sky=mix(lowerSky*.58+.32*fogLight,sky,smoothstep(-.023,.111,y));
  return mix(groundLux,sky,smoothstep(-.44,.0,r.y))*weather.w;
}
vec3 fogged(vec3 c,vec3 w,float d){
  vec3 dir=normalize(w-cameraPosition);
  float alt=clamp((.7*w.y+.3*cameraPosition.y-haze.z)*haze.y,-1.15,2.8);
  float t=max(d,0.)*haze.x*exp(-alt);
  float f=1.-exp(-t*(1.+.045*t));
  vec3 veil=fogLight+sunLux*(.012+.046*pow(max(0.,dot(dir,sunVec)),10.));
  if(haze.w>.01){
    vec2 p=w.xz*.009-dir.xz*2.+clockTime*.009;
    float shaft=texture2D(grit,p).x;
    veil*=.48+pow(shaft,2.)*2.+.6*max(0.,dir.y);
    c*=exp(-t*vec3(.89,.21,.08));
  }
  return mix(c,veil,f);
}
float shadeAt(vec3 w,vec3 n){
  if(shadowSize.z<.001)return 1.;
  vec4 proj=sunMatrix*vec4(w+n*shadowSize.y*.51,1.);
  vec3 at=proj.xyz/proj.w*.5+.5;
  float fade=smoothstep(.41,.49,max(abs(at.x-.5),abs(at.y-.5)));
  if(fade>=1.||at.z>.999||at.z<0.)return 1.;
  float bias=shadowSize.x*(.24+.44*(1.-max(0.,dot(n,sunVec))));
  vec2 s=at.xy/shadowSize.x-.5;
  vec2 st=floor(s),f=fract(s);
  float z=at.z-bias;
  float sum=0.;
  for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++) {
    vec2 q=vec2(float(x),float(y));
    float depth=texture2D(shadowDepth,(st+.5+q)*shadowSize.x).r;
    vec2 k=1.5-abs(q-f*.65);
    sum+=sat((depth-z)*6500.+.5)*max(.03,k.x)*max(.03,k.y);
  }
  return mix(1.,clamp(sum/((2.5-.65*f.x)*(2.5-.65*f.y)),0.,1.),(1.-fade)*shadowSize.z);
}
vec3 brdf(vec3 albedo,vec3 n,vec3 v,vec3 l,float rough,float metal){
  float nv=max(dot(n,v),.01),nl=max(dot(n,l),0.);
  vec3 h=normalize(v+l);
  float nh=max(dot(n,h),.0),vh=max(dot(v,h),.0);
  float a2=sq(sq(rough));
  float D=a2/(PI*sq(nh*nh*(a2-1.)+1.)+.000001);
  float k=.5*sq(rough);
  float vis=.25/(mix(nv,1.,k)*mix(nl,1.,k)+.0001);
  vec3 F0=mix(vec3(.042),albedo,metal);
  vec3 F=F0+(1.-F0)*pow(1.-vh,5.);
  return nl*(albedo*(1.-metal)*(1.-F)/PI+D*F*vis);
}
vec3 bump(vec3 n,vec3 w,float v,float amp) {
  vec3 x=dFdx(w), y=dFdy(w), a=cross(y,n), b=cross(n,x);
  float d=dot(x,a);
  vec3 g=(dFdx(v)*a+dFdy(v)*b)*sign(d)/max(1.e-11,abs(d));
  return normalize(n-clamp(g*amp,-.54,.54));
}`,Se=cs+`
varying vec3 vW,vN,vTint,vRest;
varying vec2 vUV;
varying float vD;
uniform vec4 finish;
void main(){
  vec3 v=normalize(cameraPosition-vW);
  vec3 n=normalize(vN)*(gl_FrontFacing?1.:-1.);
  vec3 base=vTint;
  float rough=finish.x,metal=finish.y,glow=finish.z;
  float kind=finish.w;
  float alpha=1.;
  vec3 p=vRest;
  vec4 w=texture(field,p*.087+.131);
  vec4 grit3=texture(field,p*.81+.412);
  float f=w.x-.5;
  float pits=grit3.x-.5;
  float height=grit3.x;
  float relief=.007;
  float wrap=0.;
  float dust=0.;
  if(kind<.5){ // basalt & lime plaster
    float streak=texture2D(grit,p.xz*.057+p.y*.008).r;
    base*=max(.12,1.+1.74*f+pits*.61);
    base*=mix(vec3(.36,.32,.25),vec3(1.),smoothstep(.19,.55,streak));
    relief=.038;
    height+=.55*w.y;
  }else if(kind<1.5){ // brushed and pitted metal
    float oxidation=smoothstep(.61,.86,w.x+.13*grit3.y);
    base=mix(base,base*.25+vec3(.072,.028,.008),oxidation*.68);
    base*=1.+f*.25+pits*.21;
    rough+=.23*(grit3.x-.28)+.27*oxidation;
    relief=.0047;
  }else if(kind<2.5){ // galvanized or painted steel with rust at chips
    float rust=smoothstep(.51,.72,w.r+(grit3.g-.5)*.47);
    base=mix(base*(1.+f*.74),vec3(.18,.046,.009)*(.72+pits),rust);
    base*=1.+.71*pits;
    relief=.015;
    height=grit3.g+w.r*.3;
    rough+=rust*.24;
    metal*=1.-rust*.75;
  }else if(kind<3.5){ // spun cloth, velvet and paper
    vec2 fiber=vUV*vec2(410.,326.);
    float keep=1.-smoothstep(.18,.51,length(fwidth(fiber)));
    float thread=sin(fiber.x*6.28)*sin(fiber.y*6.28)*keep;
    base*=.98+f*.56+pits*.43+.13*thread;
    wrap=.17;
    height+=thread*.23;
    relief=.0019;
  }else if(kind<4.5){ // driftwood and braided rope
    float grain=texture2D(grit,vec2(p.x*.23+p.z*.11,p.y*2.+w.r*.13)).b;
    base*=max(.2,1.+1.3*(grain-.5)+pits*.55+f*.51);
    height+=grain;relief=.009;
  }else if(kind<5.5){ // cetacean skin
    vec4 markings=texture(field,p*vec3(.021,.039,.037));
    float patina=smoothstep(.52,.78,markings.r+.24*pits+.22*f);
    base=mix(base,base*2.7+vec3(.058,.08,.089),patina);
    base*=.96+.49*f+.41*pits;
    height+=w.g*.55; relief=.022;
    rough+=f*.33;
    wrap=.036;
  }else if(kind<6.5){ // foliage
    base*=1.+.96*f+pits*.42;wrap=.26;
  }else if(kind<7.5){ // blown glass
    relief=.001;
    float edge=1.-sat(dot(v,n));
    alpha=.04+.68*pow(edge,2.3);
  }else if(kind<8.5){ // damp surfaces
    base*=max(.12,.85+1.33*f+.74*pits);
    rough+=max(0.,w.r-.54)*1.6;
    relief=.011;
  }else if(kind<9.5){ // coarse stone outcrops
    vec4 rock=texture(field,p*.0125);
    float band=texture2D(grit,vec2(p.z*.001+p.x*.006,p.y*.08+w.r*.018)).y;
    base*=max(.14,.51+rock.x+f+1.18*(band-.5)+pits*.23);
    height=w.r+band*.24; relief=.26;
  }else if(kind<10.5){ // lacquer, enamel
    height=w.g;relief=.00052;
  }else if(kind<11.5){ // tiny emitters, hot filaments
    gl_FragColor=vec4(fogged(base*glow*(1.+.08*pulse.z),vW,vD),1.);return;
  }else if(kind<12.5){ // paper diffusers
    base*=.95+.28*f+.22*pits;
    glow*=.88+.29*pulse.z;
    wrap=.28;
  }else{
    base*=.93+f*.35+pits*.18;
  }
  // HOOK_SURFACE
  n=bump(n,vW,height,relief);
  float nv=max(.001,dot(n,v));
  float fresnel=pow(max(0.,1.-nv),4.);
  // Filter the specular lobe by the subpixel normal variance. Fine
  // highlights on wet metal and glazed porcelain remain stable in a pan.
  vec3 dxn=dFdx(n),dyn=dFdy(n);
  float variance=min(.072,.21*(dot(dxn,dxn)+dot(dyn,dyn)));
  rough=clamp(sqrt(rough*rough+variance),.071,.98);
  vec3 R=reflect(-v,n);
  vec3 env=skybox(R,rough);
  vec3 F0=mix(vec3(.038),base,metal);
  vec3 ambient=mix(groundLux,skyLux,n.y*.5+.5);
  vec3 col=base*(1.-metal*.88)*ambient;
  col+=env*(F0*(1.-.42*rough)+fresnel*(1.-F0)*(1.-rough*.79));
  float sh=shadeAt(vW,n);
  col+=sunLux*brdf(base,n,v,sunVec,rough,metal)*sh;
  col+=base*sunLux*wrap*(.23+max(0.,-dot(n,sunVec))*.67)*sh;
  col+=skyLux*fresnel*wrap*1.3;
  for(int j=0;j<4;j++){
    vec4 light=lamps[j];
    if(light.w<0.)continue;
    vec3 dl=light.xyz-vW;
    float d=dot(dl,dl);
    vec3 l=normalize(dl);
    vec3 intensity=power[j]/(light.w*light.w+d);
    col+=intensity*(brdf(base,n,v,l,rough,metal)+base*wrap*.23);
    if(kind>6.5&&kind<7.5)col+=intensity*pow(max(0.,dot(l,R)),156.)*3.;
  }
  if(kind==5. || kind==8. || kind==10.){
    float coat=kind==8.?smoothstep(.28,.73,w.y):kind==5.?.46:.62;
    float fres=.038+.96*fresnel;
    vec3 film=skybox(R,.128)*fres;
    film+=sunLux*brdf(vec3(.0),n,v,sunVec,.147,.0)*sh;
    col=col*(1.-coat*fres)+coat*film;
  }
  col+=base*glow;
  if(kind>6.5&&kind<7.5) {
    col+=env*.39;
    alpha=sat(alpha+length(col)*.094);
  }
  // HOOK_SHADE
  gl_FragColor=vec4(fogged(col,vW,vD),alpha);
}
`,Gb={stone:[.84,.012,0,0],metal:[.26,.85,0,1],iron:[.35,.77,0,1],polish:[.108,.88,0,1],paint:[.39,.42,0,2],rust:[.59,.58,0,2],cloth:[.79,.01,0,3],paper:[.75,0,0,3],wood:[.59,.02,0,4],rope:[.66,.024,0,4],skin:[.26,.055,0,5],leaf:[.61,.015,0,6],glass:[.081,.36,0,7],wet:[.14,.065,0,8],cliff:[.94,.008,0,9],glaze:[.159,.08,0,10],ember:[.6,0,1.5,11],neon:[.4,0,9,11],fire:[.4,0,31,11],lit:[.88,0,3.3,12],bone:[.51,.02,0,13],leather:[.42,.05,0,13]};function ve(s,t,e,n={}){let i=Gb[t];if(!i)throw new Error("Unknown finish "+t);let r=new wn({vertexShader:as,fragmentShader:Se,uniforms:{...s,pigment:{value:e},finish:{value:new Te(...i)}},side:ti,transparent:t==="glass",depthWrite:t!=="glass",...n});return i[3]===11&&(r.userData.noShadow=!0),r}var{PI:G,sin:C,cos:z,tan:Wb,abs:Lt,pow:Pe,floor:Le,min:oe,max:dt,hypot:tM,sqrt:Ne,atan2:Xb,exp:Be}=Math,mt=2*G,Xt=(s,t,e)=>s+(t-s)*e,Nn=s=>s-Le(s),hn=s=>oe(1,dt(0,s)),gt=(s,t,e)=>(e=hn((e-s)/(t-s)),e*e*(3-2*e)),Yu=s=>gt(0,1,s),Tt=(s,t)=>Array.from({length:s},(e,n)=>t(n)),Ct=(...s)=>new U(...s),jt=s=>new Zt(s),Gt=s=>({value:s});function Bt(s=1763){let t=s|0,e=(n=0,i=1)=>(t^=t<<13,t^=t>>>17,t^=t<<5,Xt(n,i,(t>>>0)/4294967296));return e.pick=n=>n[Le(e(0,n.length))],e.sign=()=>e()>.5?1:-1,e}function sn(s,t,e=0){let n=Le(s),i=Le(t),r=Yu(Nn(s)),o=Yu(Nn(t)),a=(l,c)=>Nn(42249.78*C(l*15.483+c*191.247+e*45.72));return Xt(Xt(a(n,i),a(n+1,i),r),Xt(a(n,i+1),a(n+1,i+1),r),o)}function ut(s,t=0,e=0,n=0,i=0,r=1){let o=new xi;return s?.add(o),o.position.set(t,e,n),o.rotation.y=i,o.scale.setScalar(r),o}function We(s,t,e,n,i=1,r=i,o=i,a=0,l=0,c=0){return s.position.set(t,e,n),s.scale.set(i,r,o),s.rotation.set(a,l,c,"YXZ"),s}var Ep=Ct(0,1,0);function Oe(s,t,e,n=1){let i=Ct().subVectors(e,t);return s.scale.set(n,i.length(),n),s.quaternion.setFromUnitVectors(Ep,i.normalize()),s.position.addVectors(t,e).multiplyScalar(.5),s}function Ut(s,t,e,n=!1){let i=[],r=[],o=[];for(let l=0;l<=t;l++)for(let c=0;c<=s;c++){let h=c/s,u=l/t,d=l*(s+1)+c,f=e(h,u,c,l);if(f.isVector3?i.push(f.x,f.y,f.z):i.push(...f),r.push(h,u),c&&l){let p=d-s-2,g=d-s-1,m=d,x=d-1;n?o.push(p,x,g,g,x,m):o.push(p,g,x,g,m,x)}}let a=new ge;return a.setAttribute("position",new $t(i,3)),a.setAttribute("uv",new $t(r,2)),a.setIndex(o),a.computeVertexNormals(),a}function An(s,t,e,n,i=!0){let r=s.attributes.position;for(let o=0;o<=e;o++)for(let a=0;a<=t;a++){let l=n(a/t,o/e,a,o);r.setXYZ(o*(t+1)+a,...l)}r.needsUpdate=!0,i&&s.computeVertexNormals(),s.computeBoundingSphere()}function xl(s,t=.02,e=8,n=0,i=!1){let r=s.map(o=>o.isVector3?o:Ct(...o));return new fr(new cr(r,i),n||dt(10,(r.length-1)*4),t,e,i)}function gn(s,t=40){return new ur(s.map(([e,n])=>new _t(e,n)),t)}function Cn(s,t){let e=hn(t)*(s.length-1),n=oe(s.length-2,Le(e)),i=e-n,r=s[dt(0,n-1)],o=s[n],a=s[n+1],l=s[oe(s.length-1,n+2)];return o.map((c,h)=>c+.5*i*(a[h]-r[h]+i*(2*r[h]-5*c+4*a[h]-l[h]+i*(3*(c-a[h])+l[h]-r[h]))))}function It(s,t,e,n=0,i=0,r=s.u){let o=e.length===1?e[0]:Cn(e,s.still?.425+.15*r:r),a=s.camera;a.position.set(o[0],o[1],o[2]);let l=Ct(o[3],o[4],o[5]);a.up.set(0,1,0),a.lookAt(l),a.rotateZ((o[6]||0)*(s.still?.15:1));let c=(o[7]||t)*G/360;return a.fov=2*Xb(Wb(c)*dt(1,Pe(1.47/a.aspect,.73)),1)*180/G,a.updateProjectionMatrix(),a.updateMatrixWorld(),s.fx.aperture=n,s.fx.focus=i||o[8]||a.position.distanceTo(l),s.aim=l,a}var F={iron:3949895,paint:7956825,dark:1515560,rust:9390894,brass:12421190,gold:15381610,red:12786451,coal:1448478,hemp:11174740,silver:9870235,cream:16769699,paper:14866603,amber:16746802,light:16762984,tide:5344137},Zu=class{constructor(t){this.u=t,this.shapes=new Map,this.tools=new Map}geo(t,e){return this.shapes.has(t)||this.shapes.set(t,e()),this.shapes.get(t)}get box(){return this.geo("block",()=>new ri)}get soft(){return this.geo("soft",()=>new qu(1,1,1,2,.062))}get ball(){return this.geo("ball",()=>new Di(1,32,22))}get dot(){return this.geo("dot",()=>new Di(1,10,7))}get bead(){return this.geo("bead",()=>new Di(1,18,12))}get quad(){return this.geo("quad",()=>new ss)}cylinder(t=16,e=1){return this.geo("shaft"+t+"/"+e,()=>new Ts(e,1,1,t,1))}torus(t=.05,e=40,n=9,i=mt){return this.geo("ring"+[t,e,n,i],()=>new dr(1,t,n,e,i))}material(t="stone",e=16777215){if(t?.isMaterial)return t;if(e?.isMaterial)return e;let n=t+"/"+jt(e).getHex();return this.tools.has(n)||this.tools.set(n,ve(this.u,t,jt(e))),this.tools.get(n)}mesh(t,e,n,i,...r){let o=this.material(i,n),a=new Ge(e,o);return t.add(a),(o.transparent||o.userData.noShadow)&&a.layers.set(1),r.length&&We(a,...r),a}block(t,e,n,i,r,o,a,l,c="stone",h=!1){return this.mesh(t,h?this.soft:this.box,l,c,e,n,i,r,o,a)}orb(t,e,n,i,r,o,a="metal",l=1,c=1){return this.mesh(t,this.ball,o,a,e,n,i,r,r*l,r*c)}drum(t,e,n,i,r,o,a,l="metal",c=36,h=1){return this.mesh(t,this.cylinder(c,h),a,l,e,n,i,r,o,r)}rim(t,e,n,i,r,o,a,l="metal",c=56,h=0){return this.mesh(t,this.torus(o,c,10),a,l,e,n,i,r,r,r,h)}rod(t,e,n,i,r,o="metal",a=12){return Oe(this.mesh(t,this.cylinder(a),r,o),e.isVector3?e:Ct(...e),n.isVector3?n:Ct(...n),i)}cord(t,e,n,i,r="rope",o=8,a=0,l=!1){return this.mesh(t,xl(e,n,o,a,l),i,r)}batch(t){return new Tp(this,t)}},Tp=class{constructor(t,e){this.f=t,this.parent=e,this.bins=new Map,this.temp=new Re}put(t,e,n,...i){let r=We(this.temp,...i);return r.updateMatrix(),this.add(t,e,n,r.matrix)}basis(t=0,e=0,n=0,i=0,r=1,o=0,a=0){let l=We(this.temp,t,e,n,r,r,r,o,i,a);return l.updateMatrix(),this.base=l.matrix.clone(),this}reset(){return this.base=null,this}add(t,e,n="stone",i){let r=t.uuid+"/"+(n.isMaterial?n.uuid:n);this.bins.has(r)||this.bins.set(r,{geo:t,kind:n,list:[]});let o=i.clone();return this.base&&o.premultiply(this.base),this.bins.get(r).list.push([o,jt(e)]),this}box(t,e,n,i,r,o,a,l="stone",...c){return this.put(this.f.box,a,l,t,e,n,i,r,o,...c)}dot(t,e,n,i,r,o="metal",a=1,l=1){return this.put(this.f.dot,r,o,t,e,n,i,i*a,i*l)}rod(t,e,n,i,r="metal",o=8){let a=Oe(this.temp,t.isVector3?t:Ct(...t),e.isVector3?e:Ct(...e),n);return a.updateMatrix(),this.add(this.f.cylinder(o),i,r,a.matrix)}ring(t,e,n,i,r,o,a="metal",l=32,c=0,h=0,u=0){return this.put(this.f.torus(r,l,7),o,a,t,e,n,i,i,i,c,h,u)}seal(){let t=[];for(let{geo:e,kind:n,list:i}of this.bins.values()){let r=this.f.material(n),o=new rr(e,r,i.length);i.forEach(([a,l],c)=>{o.setMatrixAt(c,a),o.setColorAt(c,l)}),(r.transparent||r.userData.noShadow)&&o.layers.set(1),this.parent.add(o),t.push(o)}return this.bins.clear(),t}};var Hi=(s,t,e)=>4278190080|(oe(255,dt(0,s))|0)|oe(255,dt(0,t))<<8|oe(255,dt(0,e))<<16,Vi=s=>255*Ne(hn(s*(2.51*s+.03)/(s*(2.43*s+.59)+.14))),qo=(s,t)=>[Vi(s.r*t),Vi(s.g*t),Vi(s.b*t)],Ku=256,Bi=new Float32Array(Ku*Ku),qb=Bt(579122);for(let s=0;s<Bi.length;s++)Bi[s]=qb();function li(s,t){let e=Le(s),n=Le(t),i=e&255,r=e+1&255,o=(n&255)*Ku,a=(n+1&255)*Ku,l=s-e,c=t-n;return Xt(Xt(Bi[o+i],Bi[o+r],l),Xt(Bi[a+i],Bi[a+r],l),c)}var Ju=s=>oe(1,dt(0,s)),$u=(s,t)=>oe(1,dt(0,(s*t-1.013)*19))*dt(0,1-(s*t-1)*1.02),Ap=s=>s*s*s*s,Cp=s=>s-Le(s),ju=class{constructor(){this.keys=new Map,this.mats=[null],this.layers=[]}resize(t,e){this.ids=new Uint32Array(t*e)}clear(){this.ids.fill(0),this.mats.length=1,this.keys.clear(),this.layers.length=0}register(t,e){let n=t.uniforms.finish?.value,i=t.userData.facade,r=t.userData.print==="iris",o=r?e:i||(n?.w||0)*1e3+Math.round((n?.x||0)*100),a=this.keys.get(o);return a!==void 0||(a=this.mats.length,this.mats.push({kind:n?.w||0,rough:n?.x??.79,metal:n?.y||0,facade:i,eye:r?e.matrixWorld.clone().invert().elements:null}),this.keys.set(o,a)),a}particles(t,e,n){let i=n.material?.uniforms;if(!i?.space||!n.geometry.attributes.seed)return;let{w:r,h:o,depth:a,g:l}=t,c=n.geometry.attributes.position,h=n.geometry.attributes.seed.array,u=i.space.value,d=i.speed.value,f=i.clockTime.value,p=e.camera,g=p.position,m=t.sceneVP.elements,x=(T,E)=>(Cp((T-E)/u+.5)-.5)*u+E,[v,y,_]=qo(i.tint.value,1),M=n.isLineSegments,w="rgb("+v+","+y+","+_+")";l.fillStyle=w,l.strokeStyle=w,l.lineWidth=dt(.61,o/1550);for(let T=0;T<c.count;T+=M?2:1){let E=h[T*2],b=i.wind.value*(.79+E*.4),S=d*(.81+E*.4),A=x(c.getX(T)*u+f*b+C(E*715+f*1.44)*oe(1,1.45/Lt(d)),g.x),I=x(c.getY(T)*u+f*S,g.y),N=x(c.getZ(T)*u-.4*f+.46*z(E*54+f*.91),g.z),k=m[3]*A+m[7]*I+m[11]*N+m[15];if(k<.14)continue;let O=m[0]*A+m[4]*I+m[8]*N+m[12],B=m[1]*A+m[5]*I+m[9]*N+m[13];if(Lt(O)>k||Lt(B)>k)continue;let q=r*(.5+.5*O/k),W=o*(.5-.5*B/k);if(a[Le(W)*r+Le(q)]>1/k)continue;let at=Ne((A-g.x)**2+(I-g.y)**2+(N-g.z)**2),st=(1-gt(.29,.54,at/u))*(.22+.86*E*E)*gt(.13,1.23,k)*i.opacity.value;if(!(st<.02))if(l.globalAlpha=hn(st*e.fx.fade),M){let ft=.012+E*.016,Nt=k+ft*(m[3]*b+m[7]*S-.4*m[11]),Kt=O+ft*(m[0]*b+m[4]*S-.4*m[8]),se=B+ft*(m[1]*b+m[5]*S-.4*m[9]);l.beginPath(),l.moveTo(q,W),l.lineTo(r*(.5+.5*Kt/Nt),o*(.5-.5*se/Nt)),l.stroke()}else{let ft=oe(5,dt(.6,i.scale.value*(170+430*E)/k*.43));l.beginPath(),l.arc(q,W,ft,0,6.2831853),l.fill()}}l.globalAlpha=1}halo(t,e,n){let i=n.material.uniforms,{w:r,h:o,g:a,depth:l}=t,c=Ct().setFromMatrixPosition(n.matrixWorld),h=-c.applyMatrix4(e.camera.matrixWorldInverse).z;if(h<.01)return;c.applyMatrix4(e.camera.projectionMatrix);let u=(1+c.x)*r*.5,d=(1-c.y)*o*.5,f=n.matrixWorld.getMaxScaleOnAxis(),p=oe(1.3*o,o*.223*f*e.camera.projectionMatrix.elements[5]/h);if(u<-p||u>r+p||d<-p||d>o+p||p<.75||u>0&&u<r&&d>0&&d<o&&l[Le(d)*r+Le(u)]>1/dt(.01,h-.128*f))return;let m=qo(i.tone.value,.84).map(y=>Math.round(y)).join(","),x=oe(1,i.intensity.value*3.6);a.globalAlpha=x*e.fx.fade;let v=a.createRadialGradient(u,d,0,u,d,p);if(v.addColorStop(0,"rgba("+m+",.94)"),v.addColorStop(.074,"rgba("+m+",.62)"),v.addColorStop(.21,"rgba("+m+",.28)"),v.addColorStop(.49,"rgba("+m+",.068)"),v.addColorStop(1,"rgba("+m+",0)"),a.fillStyle=v,a.fillRect(u-p,d-p,p*2,p*2),i.streak.value>.01){a.globalAlpha=hn(x*i.streak.value*3.46)*e.fx.fade;let y=a.createLinearGradient(u-p,d,u+p,d);y.addColorStop(0,"rgba("+m+",0)"),y.addColorStop(.5,"rgba("+m+",.75)"),y.addColorStop(1,"rgba("+m+",0)"),a.fillStyle=y,a.fillRect(u-p,d-.5,p*2,dt(1,o/990))}a.globalAlpha=1}lens(t,e){let{w:n,h:i,colour:r,depth:o}=t,a=e.fx,l=n+1,c=l*(i+1);(this.stride!==l||this.height!==i)&&(this.integral=Array.from({length:6},()=>new Uint32Array(c)),this.stride=l,this.height=i);let[h,u,d,f,p,g]=this.integral;for(let y=0;y<i;y++){let _=0,M=0,w=0,T=0,E=0,b=0;for(let S=0,A=(y+1)*l+1,I=y*n;S<n;S++,A++,I++){let N=r[I],k=N&255,O=N>>8&255,B=N>>16&255,q=dt(0,(dt(k,O,B)*.78+(k+O+B)*.073-136)/117);_+=k,M+=O,w+=B,T+=k*q*q,E+=O*q*q,b+=B*q*q,h[A]=_+h[A-l],u[A]=M+u[A-l],d[A]=w+d[A-l],f[A]=T+f[A-l],p[A]=E+p[A-l],g[A]=b+g[A-l]}}let m=dt(2,Math.round(.013*i)),x=dt(6,m*4),v=a.bloom*2.47;for(let y=0;y<i;y++){let _=dt(0,y-m)*l,M=oe(i,y+m+1)*l,w=dt(0,y-x)*l,T=oe(i,y+x+1)*l;for(let E=0,b=y*n;E<n;E++,b++){let S=r[b],A=S&255,I=S>>8&255,N=S>>16&255,k=oe(.022,Lt(1-a.focus*o[b])*a.aperture)*i;if(k>.65){let Rt=dt(1,Math.round(k*.74)),V=dt(0,E-Rt),ht=oe(n,E+Rt+1),Vt=dt(0,y-Rt)*l,D=oe(i,y+Rt+1)*l,tt=Vt+V,Q=Vt+ht,K=D+V,$=D+ht,et=l/((ht-V)*(D-Vt)),ct=.936*gt(.65,2.75,k);A=Xt(A,(h[$]+h[tt]-h[Q]-h[K])*et,ct),I=Xt(I,(u[$]+u[tt]-u[Q]-u[K])*et,ct),N=Xt(N,(d[$]+d[tt]-d[Q]-d[K])*et,ct)}let O=dt(0,E-m),B=oe(n,E+m+1),q=_+O,W=_+B,at=M+O,st=M+B,ft=dt(0,E-x),Nt=oe(n,E+x+1),Kt=w+ft,se=w+Nt,Ot=T+ft,nt=T+Nt,lt=v*.53*l/((B-O)*(M-_)),Pt=v*.47*l/((Nt-ft)*(T-w));A+=lt*(f[st]+f[q]-f[W]-f[at])+Pt*(f[nt]+f[Kt]-f[se]-f[Ot]),I+=lt*(p[st]+p[q]-p[W]-p[at])+Pt*(p[nt]+p[Kt]-p[se]-p[Ot]),N+=lt*(g[st]+g[q]-g[W]-g[at])+Pt*(g[nt]+g[Kt]-g[se]-g[Ot]),r[b]=Hi(A,I,N)}}}shade(t,e){let{w:n,h:i,colour:r,depth:o}=t,{ids:a,mats:l}=this,c=e.camera,h=c.matrixWorld.elements,u=c.projectionMatrix.elements[0],d=c.projectionMatrix.elements[5],f=2/(u*n),p=2/(d*i),g=f*h[0],m=f*h[1],x=f*h[2],v=e.f.u,y=v.sunVec.value,_=v.sunLux.value,M=Ju((_.r+_.g+_.b)*.176),w=v.haze.value.w>.1,T=v.clockTime.value,E=v.haze.value.x,b=e.fx.contrast,S=e.fx.tint,A=Math.ceil(i*.014);for(let I=0;I<i;I++){let N=1/d-I*p,k=-h[0]/u+h[4]*N-h[8],O=-h[1]/u+h[5]*N-h[9],B=-h[2]/u+h[6]*N-h[10];for(let q=0;q<n;q++,k+=g,O+=m,B+=x){let W=I*n+q,at=a[W],st=o[W];if(!at||!st)continue;let ft=l[at>>>24],Nt=ft.kind,Kt=r[W],se=Kt&255,Ot=Kt>>8&255,nt=Kt>>16&255;if(Nt===11)continue;let lt=1/st,Pt=h[12]+lt*k,Rt=h[13]+lt*O,V=h[14]+lt*B,ht=(at&255)/127-1,Vt=(at>>8&255)/127-1,D=(at>>16&255)/127-1;if(ft.eye){let kt=ft.eye,Et=Pt*kt[0]+Rt*kt[4]+V*kt[8]+kt[12]-.021,ae=Pt*kt[1]+Rt*kt[5]+V*kt[9]+kt[13]-.021,H=Ne(Et*Et+ae*ae),Mt=Math.atan2(ae,Et),At=li(Mt*136,H*5)+.32*li(Mt*371+H*1.75,H*9),Ht=(.6*C(133*Mt+H*7.27)+.4*C(239*Mt+At*3))*32,St=gt(.181,.223,.846*(Et+.036)**2+1.93*(ae-.028)**2),qt=(.69+(At*147+Ht+77/(1+((H-.6)*31)**2))/135)*(1-gt(.69,.92,H))*St,ce=226/(1+134*((Et+.296)**2+(ae-.367)**2))+62/(1+1296*(ae-.38+.24*Et*Et)**2);se=6+qt*127+ce,Ot=14+qt*66+ce*1.23,nt=18+qt*14+ce*1.6}let tt=Lt(Vt)>.71,Q=Lt(ht)>.6?V:Pt,K=tt?V:Rt,$=1/(1+E*lt*.82),et=li(Q*.74+Rt*.27,K*.66+Pt*.13)-.5,ct=li(Q*4.63+V*.83,K*4.17+Rt*.47)-.5,xt=1,te=0;if(ft.facade&&!tt){let kt=Q/(1.69*ft.facade.scale),Et=Rt/(2.68*ft.facade.scale),ae=Le(Et),H=Le(kt),Mt=Bi[H*637+ae*1559+Le((Pt*ht+V*D)*6)*1753&65535],At=Cp(kt),Ht=Cp(Et);if(!(Lt(At-.5)>.448||Lt(Ht-.5)>.346)&&Lt(At-.5)>.036&&Lt(Ht-.51)>.027)if(Mt>1-ft.facade.light){let pt=(Ht>Mt?.67:1)*oe(1,$*1.42),qt=Bi[ae*433&65535]>.18;se=Xt(se,qt?255:177,pt),Ot=Xt(Ot,qt?209:231,pt),nt=Xt(nt,qt?133:255,pt),xt=1.06}else xt=.57+Mt*.33;else xt=.72+ct*.23}else if(Nt===0||Nt===9)xt=1+.28*et+.21*ct,Nt===9&&(xt+=.16*(li(Q*.036,K*.73+.34*et)-.5));else if(Nt===1||Nt===2){let kt=dt(0,ct+.76*et-.31);xt=.989+.21*ct+.08*et,Nt===2&&(se+=82*kt,Ot*=1-.48*kt,nt*=1-.79*kt)}else Nt===3||Nt===4?(xt=1+ct*.103+et*.13,Nt===4&&(xt+=(li(Q,K*9+et)-.5)*.31)):Nt===5?(te=dt(0,et+.47*ct-.16)*76,xt=1+ct*.28):Nt===6?xt=1+et*.26:Nt===8&&(xt=.97+et*.48+ct*.36);let ie=1/Ne(k*k+O*O+B*B),L=(ht*k+Vt*O+D*B)*ie,R=Ju(Lt(L)),X=ht*y.x+Vt*y.y+D*y.z,j=(y.x*k+y.y*O+y.z*B)*ie,bt=X*L<0?Ju(j-2*X*L+ct*.014):0,rt=Ap(Ap(bt));ft.rough<.52&&(rt*=rt),ft.rough<.29&&(rt*=rt);let Yt=Ap(1-R),vt=Ju(1.16-ft.rough),wt=Yt*(45+93*vt)+te,Ft=rt*M*vt*(77+166*ft.metal+53*vt),yt=1,zt=oe(A,dt(2,i*.14*st|0));if(q>zt&&q<n-zt&&I>zt&&I<i-zt){let kt=n*zt;yt=1-($u(o[W-zt],lt)+$u(o[W+zt],lt)+$u(o[W-kt],lt)+$u(o[W+kt],lt))*.107}if(w){let kt=C(Pt*1.04+V*.36+T*.71+et*.39)+C(V*1.41-Rt*.73+T*.41),Et=1/(1+kt*kt*95);nt+=31*Et,Ot+=28*Et}let ne=yt*Xt(1,xt,$)*(ft.metal>.62?.879:1);se=se*ne+$*(wt*.67+Ft),Ot=Ot*ne+$*(wt*.87+Ft*.83),nt=nt*ne+$*(wt+Ft*.62),r[W]=Hi((96+(se-96)*b)*S[0],(96+(Ot-96)*b)*S[1],(96+(nt-96)*b)*S[2])}}}};var vl=()=>({x:0,y:0,z:0}),Yb=jt(16777215),Qu=class{constructor(t){this.canvas=t,this.g=t.getContext("2d",{alpha:!1,willReadFrequently:!0}),this.local=new Z.Matrix4,this.world=new Z.Matrix4,this.m=new Z.Matrix4,this.normalMatrix=new Z.Matrix3,this.sceneVP=new Z.Matrix4,this.source=new Float32Array(9e4),this.cuts=[vl(),vl(),vl(),vl(),vl()],this.luminous=[],this.labels=[],this.light=new ju,this.tag=0}resize(t,e){t===this.w&&e===this.h||(this.canvas.width=this.w=t,this.canvas.height=this.h=e,this.pixels=this.g.createImageData(t,e),this.colour=new Uint32Array(this.pixels.data.buffer),this.depth=new Float32Array(t*e),this.light.resize(t,e))}horizon(t){let{camera:e}=t,n=this.w,i=this.h,r=this.colour,o=t.f.u,a=e.matrixWorld.elements,l=t.fx.exposure,c=qo(o.upperSky.value,l),h=qo(o.lowerSky.value,l*.92),u=qo(o.groundLux.value,l),d=o.sunVec.value.clone().multiplyScalar(900).add(e.position).project(e),f=n*(.5+.5*d.x),p=i*(.5-.5*d.y),g=2/e.projectionMatrix.elements[0],m=2/e.projectionMatrix.elements[5];this.sunPixel=f;let x=t.water?.position.y,v=o.haze.value.w>0;this.rays=[a[1]*g/n,-a[5]*m/i,.5*(a[5]*m-a[1]*g)-a[9]];for(let y=0;y<i;y++){let _=y*n,M=this.rays[1]*y+this.rays[2];for(let w=0;w<n;w++){let T=M+w*this.rays[0],E=(w-f)/i,b=(y-p)/i,S=w/i,A=y/i,I=d.z<1?dt(0,1/(.34+(E*E+b*b)*13)-.16)*61:0,k=(li(S*7,A*13)*.54+li(S*15,A*32)*.27+li(S*57,A*111)*.19-.5)*(v?57:127),O=T>=0?c:u,B=hn(.052+Lt(T)*(T>0?1.81:4.67)),q=v?.53+T*.43:x!==void 0&&T<0?.67:1,W=k+I;r[_+w]=Hi((Xt(h[0],O[0],B)+W)*q,(Xt(h[1],O[1],B)+W*.91)*q,(Xt(h[2],O[2],B)+W*.78)*q)}}}scan(t,e,n,i,r,o,a,l,c,h){if(r<e){let S=t;t=i,i=S,S=e,e=r,r=S,S=n,n=o,o=S}if(l<e){let S=t;t=a,a=S,S=e,e=l,l=S,S=n,n=c,c=S}if(l<r){let S=i;i=a,a=S,S=r,r=l,l=S,S=o,o=c,c=S}let u=dt(0,Math.ceil(e)),d=oe(this.h,Math.ceil(l));if(u>=d)return;let f=l-e,p=(a-t)/f,g=(c-n)/f,m=i-t-p*(r-e);if(Lt(m)<.016)return;let x=(o-n-g*(r-e))/m,v=t+(u-e)*p,y=n+(u-e)*g,_=(i-t)/(r-e),M=(a-i)/(l-r),w=this.w,T=this.colour,E=this.depth,b=this.light.ids;for(let S=u;S<d;S++,v+=p,y+=g){let A=S<r?t+_*(S-e):i+M*(S-r),I=dt(0,Math.ceil(oe(v,A))),N=oe(w,Math.ceil(dt(v,A))),k=y+x*(I-v),O=S*w+N;for(let B=S*w+I;B<O;B++,k+=x)k>E[B]&&(E[B]=k,T[B]=h,b[B]=this.tag)}}clipped(t,e,n,i,r){let o=this.source,a=this.cuts,l=0;for(let c=0;c<3;c++){let h=c===0?n:c===1?t:e,u=c===0?t:c===1?e:n,d=o[h+2],f=o[u+2];if(d>i!=f>i){let p=(i-d)/(f-d),g=a[l++];g.x=Xt(o[h],o[u],p)/i,g.y=Xt(o[h+1],o[u+1],p)/i,g.z=1/i}if(f>i){let p=a[l++];p.x=o[u+4],p.y=o[u+5],p.z=1/f}}for(let c=2;c<l;c++){let h=a[0],u=a[c-1],d=a[c];this.scan(h.x,h.y,h.z,u.x,u.y,u.z,d.x,d.y,d.z,r)}}geometry(t){let e=this.shot,n=e.f.u,i=t.material,r=i.uniforms;if(!r?.pigment||r.image||!t.geometry?.attributes?.position)return;let o=r.finish?.value,a=o?.w;if(a===7)return;let l=r.pigment.value||Yb,c=this.light.register(i,t)<<24,h=t.isInstancedMesh?t.count:1,u=t.geometry,d=u.attributes.position,f=u.attributes.normal;if(!f)return;let p=d.count,g=u.index?.array,m=g?g.length:p;p*10>this.source.length&&(this.source=new Float32Array(p*10));let x=d.array,v=f.array,y=this.source,_=this.w*.5,M=this.h*.5,w=e.camera.projectionMatrix.elements[5]*M,T=t.instanceColor?.array,E=i.userData?.print,b=u.attributes.uv?.array,S=n.sunVec.value,A=e.camera.near,I=e.camera.far,N=n.haze.value,k=n.sunLux.value,O=n.skyLux.value,B=n.fogLight.value,q=Vi(B.r+.007),W=Vi(B.g+.013),at=Vi(B.b+.021),st=o?.z||0;u.boundingSphere||u.computeBoundingSphere();let ft=u.boundingSphere,Nt=ft.center;this.calls++;for(let Kt=0;Kt<h;Kt++){let se=t.matrixWorld;t.isInstancedMesh&&(this.local.fromArray(t.instanceMatrix.array,Kt*16),se=this.world.multiplyMatrices(t.matrixWorld,this.local));let Ot=this.m.multiplyMatrices(this.sceneVP,se).elements,nt=Nt.x,lt=Nt.y,Pt=Nt.z,Rt=Ot[3]*nt+Ot[7]*lt+Ot[11]*Pt+Ot[15],V=se.getMaxScaleOnAxis()*ft.radius;if(Rt+V<A||Rt-V>I)continue;let ht=Ot[0]*nt+Ot[4]*lt+Ot[8]*Pt+Ot[12],Vt=Ot[1]*nt+Ot[5]*lt+Ot[9]*Pt+Ot[13];if(Lt(ht)>Rt+V*(1+e.camera.projectionMatrix.elements[0])||Lt(Vt)>Rt+V*(1+e.camera.projectionMatrix.elements[5]))continue;let D=V*w/dt(.001,Rt);if(D<.34)continue;let tt=l.r*(T?T[3*Kt]:1),Q=l.g*(T?T[3*Kt+1]:1),K=l.b*(T?T[3*Kt+2]:1);a===5&&(tt=.039,Q=.073,K=.09),r.typeplate&&this.labels.push({image:r.typeplate.value.image,X:ht,Y:Vt,W:Rt,m:Ot.slice(0),w:D});let $=Math.exp(-dt(0,Rt)*N.x*1.078),et=e.fx.exposure,ct=O.r*.815+st,xt=O.g*.815+st,te=O.b*.815+st,ie=se.elements;if(Rt<24)for(let vt=0;vt<4;vt++){let wt=n.lamps.value[vt];if(wt.w<0)continue;let Ft=n.power.value[vt],yt=.29/((ie[12]-wt.x)**2+(ie[13]-wt.y)**2+(ie[14]-wt.z)**2+wt.w**2+.008);ct+=yt*Ft.r,xt+=yt*Ft.g,te+=yt*Ft.b}let L=$*Vi(tt*et*(ct+k.r*.181)),R=$*Vi(Q*et*(xt+k.g*.181)),X=$*Vi(K*et*(te+k.b*.181)),j=q*(1-$),bt=W*(1-$),rt=at*(1-$);if(st>1.1&&Rt>0&&D>1.6&&this.luminous.length<78&&this.luminous.push([(1+ht/Rt)*_,(1-Vt/Rt)*M,oe(D*1.31,21),L,R,X]),D<1.17&&Rt>0){let vt=Math.round((1+ht/Rt)*_),wt=Math.round((1-Vt/Rt)*M);if(vt>=0&&wt>=0&&vt<this.w&&wt<this.h){let Ft=wt*this.w+vt;this.depth[Ft]<1/Rt&&(this.colour[Ft]=Hi(L+j,R+bt,X+rt),this.depth[Ft]=1/Rt,this.light.ids[Ft]=0)}continue}this.triangles+=m/3;let Yt=this.normalMatrix.getNormalMatrix(se).elements;for(let vt=0,wt=0;vt<p*3;vt+=3,wt+=10){let Ft=x[vt],yt=x[vt+1],zt=x[vt+2],ne=Ot[3]*Ft+Ot[7]*yt+Ot[11]*zt+Ot[15],kt=_*(ne+Ot[0]*Ft+Ot[4]*yt+Ot[8]*zt+Ot[12]),Et=M*(ne-Ot[1]*Ft-Ot[5]*yt-Ot[9]*zt-Ot[13]);y[wt]=kt,y[wt+1]=Et,y[wt+2]=ne,y[wt+4]=kt/ne,y[wt+5]=Et/ne,y[wt+6]=1/ne;let ae=v[vt],H=v[vt+1],Mt=v[vt+2],At=Yt[0]*ae+Yt[3]*H+Yt[6]*Mt,Ht=Yt[1]*ae+Yt[4]*H+Yt[7]*Mt,St=Yt[2]*ae+Yt[5]*H+Yt[8]*Mt,pt=1/Ne(dt(1e-12,At*At+Ht*Ht+St*St)),qt=pt*(At*S.x+Ht*S.y+St*S.z),ce=st>1?1:.609+.126*pt*Ht+.62*dt(0,qt)+.083*qt;if(a===5&&u.attributes.uv){let Ce=u.attributes.uv.array[2*vt/3+1];Ce>.301&&Ce<.699&&(ce*=2.07)}y[wt+3]=ce,y[wt+7]=pt*At,y[wt+8]=pt*Ht,y[wt+9]=pt*St}for(let vt=0;vt<m;vt+=3){let wt=g?g[vt]*10:vt*10,Ft=g?g[vt+1]*10:wt+10,yt=g?g[vt+2]*10:Ft+10,zt=oe(y[wt+2],y[Ft+2],y[yt+2]),ne=y[wt+4],kt=y[wt+5],Et=y[Ft+4],ae=y[Ft+5],H=y[yt+4],Mt=y[yt+5];if(zt>A&&(dt(ne,Et,H)<0||oe(ne,Et,H)>=this.w||dt(kt,ae,Mt)<0||oe(kt,ae,Mt)>=this.h))continue;let At=(y[wt+3]+y[Ft+3]+y[yt+3])*.347,Ht=Hi(L*At+j,R*At+bt,X*At+rt),St=y[wt+7]+y[Ft+7]+y[yt+7],pt=y[wt+8]+y[Ft+8]+y[yt+8],qt=y[wt+9]+y[Ft+9]+y[yt+9],ce=127/Ne(St*St+pt*pt+qt*qt+1e-9);if(this.tag=c|(St*ce+127.5|0)|(pt*ce+127.5|0)<<8|(qt*ce+127.5|0)<<16,b&&E==="mask"){let Ce=Lt(b[2*wt/10]-.5)*2,Ee=b[2*wt/10+1]*2-1;(Ce-.42)**2+((Ee-.12-.28*(Ce-.4))*3.4)**2<.075?Ht=Hi(29,20,17):(Ce-.57)**2+(Ee+.12)**2<.037||Ce<.32&&Lt(Ee+.52)<.066?Ht=Hi(169,36,14):Ee>.688&&(Ht=Hi(194,138,69))}zt<=A?dt(y[wt+2],y[Ft+2],y[yt+2])>A&&this.clipped(wt,Ft,yt,A,Ht):this.scan(ne,kt,y[wt+6],Et,ae,y[Ft+6],H,Mt,y[yt+6],Ht)}}}finish(t){let{w:e,h:n,colour:i,depth:r}=this,o=t.water?.position.y,a=o===void 0?0:t.camera.position.y-o,[l,c,h]=this.rays;for(let d=n-1;d>=0;d--){let f=d/n-.5;for(let p=0;p<e;p++){let g=p+d*e,m=i[g],x=m&255,v=m>>8&255,y=m>>16&255,_=p*l+d*c+h;if(a>0&&_<0&&-_>a*r[g]&&c<-1e-5){let T=li(p*.023,d*.298+t.t*.58),E=li(p*.112-t.t*.43,d*.96+t.t*.341),b=T+E-1,S=1-1/(1-_*7),A=Le(d-2*_/c+.036*b*S*n),I=Le(p+.017*n*S*(E-.5)),N=i[dt(0,oe(e-1,I))+dt(0,oe(n-1,A))*e],k=.59+.39*b,O=(p-this.sunPixel)/n,B=dt(0,b-.28)*oe(1,t.f.u.sunLux.value.r*.3)*(18+422/(1+O*O*103));x=13+k*(N&255)+B,v=22+k*(N>>8&255)+B*.84,y=29+k*(N>>16&255)+B*.63}let M=Bi[g*53+g%53&65535]*8-4,w=(t.fx.fade||.01)*(.992-.96*((p/e-.5)**2+f*f));i[g]=Hi(x*w+M,v*w+M,y*w+M)}}this.light.lens(this,t);let u=this.g;u.putImageData(this.pixels,0,0);for(let{image:d,X:f,Y:p,W:g,m}of this.labels){if(g<=0||!d)continue;let x=e*(1+f/g)*.5,v=n*(1-p/g)*.5,y=e*.5*m[0]/g,_=n*.5*m[5]/g;Lt(y)>e*1.51||Lt(y)<3||Lt(_)>n||u.drawImage(d,x-Lt(y)*.5,v-Lt(_)*.5,Lt(y),Lt(_))}u.globalCompositeOperation="lighter";for(let[d,f,p,g,m,x]of this.luminous){let v=u.createRadialGradient(d,f,0,d,f,p);v.addColorStop(0,"rgba("+g+","+m+","+x+",.093)"),v.addColorStop(1,"rgba("+g+","+m+","+x+",0)"),u.fillStyle=v,u.fillRect(d-p,f-p,p*2,p*2)}for(let d of this.light.layers)d.isMesh?this.light.halo(this,t,d):this.light.particles(this,t,d);u.globalCompositeOperation="source-over"}render(t,e){return this.shot=e,this.calls=0,this.triangles=0,this.depth.fill(0),this.labels.length=0,this.luminous.length=0,this.light.clear(),this.horizon(e),t.updateMatrixWorld(!0),this.sceneVP.multiplyMatrices(e.camera.projectionMatrix,e.camera.matrixWorldInverse),t.traverseVisible(n=>{n.isPoints||n.isLineSegments||n.material?.uniforms?.streak?this.light.layers.push(n):n.isMesh&&this.geometry(n)}),this.light.shade(this,e),this.finish(e),{calls:this.calls,triangles:this.triangles}}};function zm(s){let t=s?64:512,e=t*t*(s?t:1),n=new Uint8Array(4*e),i=new Float32Array(e),r=Bt(s?30683:92016),o=1;for(let l=0;l<=(s?4:6);l++){let c=4<<l,h=c-1,u=c*c,d=new Float32Array((s?c:1)*u);for(let g=0;g<d.length;g++)d[g]=r();let f=Tt(t,g=>{let m=g*c/t;return[Le(m),Le(m)+1&h,Yu(Nn(m))]}),p=0;for(let g=0;g<(s?t:1);g++){let[m,x,v]=f[g];for(let y=0;y<t;y++){let[_,M,w]=f[y],T=m*u+_*c,E=m*u+M*c,b=x*u+_*c,S=x*u+M*c;for(let A=0;A<t;A++,p++){let I=f[A],N=I[0],k=I[1],O=I[2],B=Xt(Xt(d[T+N],d[T+k],O),Xt(d[E+N],d[E+k],O),w),q=B;s&&(q=Xt(B,Xt(Xt(d[b+N],d[b+k],O),Xt(d[S+N],d[S+k],O),w),v)),i[p]+=(q-.5)*o,l===0&&(n[4*p+1]=q*255),l===2&&(n[4*p+2]=q*255),l===(s?4:6)&&(n[4*p+3]=q*255)}}}o*=.58}for(let l=0;l<e;l++)n[4*l]=dt(0,oe(255,128+i[l]*211));let a=s?new Z.Data3DTexture(n,t,t,t):new Z.DataTexture(n,t,t);return a.wrapS=a.wrapT=a.wrapR=Z.RepeatWrapping,a.magFilter=Z.LinearFilter,a.minFilter=Z.LinearMipmapLinearFilter,a.generateMipmaps=!0,a.needsUpdate=!0,a}function Bm(s=!0){return{clockTime:Gt(0),pulse:Gt(new Z.Vector4),spectrum:Gt(new Z.Vector4),sunVec:Gt(Ct()),sunLux:Gt(jt(0)),skyLux:Gt(jt(0)),groundLux:Gt(jt(0)),fogLight:Gt(jt(0)),haze:Gt(new Z.Vector4),weather:Gt(new Z.Vector4),upperSky:Gt(jt(0)),lowerSky:Gt(jt(0)),cloudBase:Gt(jt(0)),cloudLight:Gt(jt(0)),lamps:Gt(Tt(4,()=>new Z.Vector4(0,0,0,-1))),power:Gt(Tt(4,()=>jt(0))),field:Gt(s?zm(!0):null),grit:Gt(s?zm(!1):null),environment:Gt(null),shadowDepth:Gt(null),sunMatrix:Gt(new Z.Matrix4),shadowSize:Gt(Ct())}}var Vm="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",Hm=`
varying vec2 v;
uniform highp sampler3D field;
uniform sampler2D grit;
float clouds(vec3 p){
  vec3 q=p*vec3(.092,.134,.092);
  vec4 broad=textureLod(field,q+.27,0.).rgba;
  float f=broad.x;
  f+=.34*(textureLod(field,q*3.73+vec3(.239,.46,.85),0.).x-.5);
  f+=.11*(textureLod(field,q*15.56,0.).x-.5);
  float h=abs(p.y-1.38);
  return max(0.,f-.495-.54*h*h);
}
void main(){
  float lon=(v.x-.5)*6.2831853;
  float lat=v.y*1.5707963;
  vec3 ray=vec3(cos(lon)*cos(lat),sin(lat),sin(lon)*cos(lat));
  vec3 light=normalize(vec3(1.,.32,0.));
  float y=ray.y+.115;
  float stepLength=.102/y;
  float trans=1., lit=0., ambient=0.;
  float j=textureLod(grit,v*9.74,0.).a;
  for(int i=0;i<16;i++){
    vec3 p=ray*((.61+(float(i)+.5+(j-.5)*.42)*.102)/y);
    p.y+=.115*length(p);
    float d=clouds(p);
    if(d<.001)continue;
    float m=trans*(1.-exp(-d*stepLength*27.5));
    float shadow=clouds(p+light*.19)*.61+clouds(p+light*.54)*.47;
    float silver=exp(-shadow*11.);
    lit+=m*silver;
    ambient+=m*smoothstep(.52,2.1,p.y);
    trans-=m;
    if(trans<.008)break;
  }
  vec2 cirrus=ray.xz*.229/(y+.13);
  cirrus.x+=.036*texture2D(grit,cirrus).y;
  float veil=texture2D(grit,cirrus*vec2(.38,2.1)).x;
  gl_FragColor=vec4(1.-trans,lit,ambient,veil);
}`,Gm=`
varying vec3 dir;
void main(){
  dir=position;
  vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
  gl_Position=p.xyww;
}`,Wm=cs+`
varying vec3 dir;
void main(){
  vec3 rd=normalize(dir);
  if(haze.w>.01){gl_FragColor=vec4(fogLight,1.);return;}
  vec3 sky=skybox(rd,0.);
  float d=length(rd-sunVec);
  float rim=1.-smoothstep(.012,.015,d);
  sky+=sunLux*(rim*7.5+.133*exp(-d*12.))*weather.y;
  gl_FragColor=vec4(sky,1.);
}`,Zb={storm:[1320247,11784141,1319733,13884895,9283500,16769465,3.5,10665681,.62,5399669,[.57,.27,-.93],.018,.012,.994,.04,.2],gale:[726305,11720670,1121073,13558505,6849689,13363455,2.8,9549527,.46,4673883,[-.76,.44,-.95],.023,.021,1.1,0,-.18],rain:[396835,7770783,661542,9876935,4809593,10474495,1.94,8631516,.54,2438469,[.48,.33,-.8],.051,.03,1,0,.19],night:[527133,4611724,462626,4281733,2439252,9289204,2.32,7511253,.32,2368570,[-.33,.41,-.74],.014,.02,.79,.19,.68],abyss:[4107950,1064538,205882,6201245,674141,7526879,3.72,8701385,.53,1386811,[.26,.96,-.22],.057,.009,.33,0,-.45],deep:[2192523,332587,334625,1197141,533305,6735087,2.21,6329299,.38,792108,[-.23,.84,.12],.081,.008,.18,0,.42],dusk:[3823234,16757898,3749714,16757905,13338483,16755291,5.8,10727882,.53,7294532,[-.51,.19,-.86],.014,.028,.81,.46,.57],salt:[2651267,16769965,5264748,16772557,14334101,16766874,6.2,11255766,.69,12164213,[.7,.45,-.89],.006,.013,.57,.44,-.37],cinder:[2561070,16731159,1774372,16746553,10241580,16746286,6.6,10260637,.42,7418394,[-.3,.36,-.89],.026,.021,.92,.64,.13],hall:[463391,7573144,992053,7247011,3360085,16762772,2.9,9019057,.31,3154982,[-.74,.56,.32],.031,.047,.67,0,.21],dawn:[3495289,16761487,5588582,16762772,16433551,16760439,6.8,14077652,.55,8605760,[.44,.171,-1],.009,.011,.72,.7,-.43],sun:[1394567,11132655,6452886,16774111,11785430,16772031,5.47,13819893,.6,8358023,[-.54,.68,-.49],.006,.016,.72,.46,.42],grass:[4951218,16769441,8943465,16772538,14861725,16768142,5.9,12441323,.64,11704940,[.82,.31,-.5],.009,.008,.42,.48,.87],jade:[1652804,16773051,1847347,16773050,10333602,16773026,5.2,11912396,.54,3166283,[-.44,.53,-.52],.048,.08,.95,.18,.5]};function le(s,t,e={}){let n=s.f.u,[i,r,o,a,l,c,h,u,d,f,p,g,m,x,v,y]=Zb[t];n.sunVec.value.fromArray(e.sun||p).normalize(),n.sunLux.value.setHex(c).multiplyScalar(e.sunlight??h),n.skyLux.value.setHex(u).multiplyScalar(e.ambient??d),n.groundLux.value.setHex(f).multiplyScalar(e.bounce??.29),n.fogLight.value.setHex(e.fog??l).multiplyScalar(e.veil??.76),n.haze.value.set(e.density??g,e.lapse??m,e.sea??0,+(t==="deep"||t==="abyss")),n.weather.value.set(e.cloud??x,e.disc??v,e.rotation??y,e.sky??1),n.cloudBase.value.setHex(o),n.cloudLight.value.setHex(a),n.upperSky.value.setHex(i),n.lowerSky.value.setHex(r),s.fx.exposure=e.ev??1.16,s.fx.bloom=e.bloom??.22,s.fx.shaft=e.rays??.15,s.fx.shadow=e.shadow,s.fx.contrast=e.contrast??1.013,s.fx.warm=e.warm??0}function Qt(s,t,e,n,i,r=.4){let o=s.f.u;e.isObject3D&&(e=e.getWorldPosition(Ct())),e.isVector3&&(e=e.toArray()),o.lamps.value[t].set(...e,r),o.power.value[t].set(n).multiplyScalar(i)}var Rp=`
varying vec2 v;
uniform sampler2D beauty,depthPass;
uniform vec2 clip;
uniform vec2 texel;
float zAt(vec2 uv) {
  float d=texture2D(depthPass,uv).r;
  return clip.x*clip.y/max(clip.y-(clip.y-clip.x)*d,.00001);
}
float luma(vec3 x){return dot(x,vec3(.2126,.7152,.0722));}
float sat(float x){return clamp(x,0.,1.);}
float grain(vec2 uv){
  return fract(52.982*fract(dot(uv,vec2(.06711056,.00583715))));
}
`,Jb=Rp+`
uniform sampler2D source;
uniform vec2 offset;
uniform float cutoff;
vec3 readHDR(vec2 p) {
  vec3 c=min(vec3(24.),texture2D(source,p).rgb);
  if(cutoff<0.)return c;
  float lum=max(max(c.r,c.b),c.g);
  return c*smoothstep(.32,2.,lum);
}
void main(){
  vec2 d=offset;
  vec3 c=readHDR(v)*.227027;
  c+=(readHDR(v+d*1.384615)+readHDR(v-d*1.384615))*.316216;
  c+=(readHDR(v+d*3.230769)+readHDR(v-d*3.230769))*.070270;
  gl_FragColor=vec4(c,1.);
}`,$b=Rp+`
uniform vec3 light;
uniform float gain;
uniform mat4 fromLens, worldToLight;
uniform vec2 invFocus;
uniform vec4 medium;
uniform vec3 sunDirection, radiance, shadowInfo;
uniform sampler2D blocker;
uniform highp sampler3D vapour;
uniform float seconds;
// March only where the camera's ray crosses the lit shadow volume. The
// depth buffer ends the integral at the first surface, even during a dive.
vec3 inScattering(){
  if(shadowInfo.z<.01 || gain<.005 || medium.x<=.0)return vec3(0.);
  vec3 ray=mat3(fromLens)*vec3((2.*v-1.)*invFocus,-1.);
  vec3 start=fromLens[3].xyz;
  vec3 local=(worldToLight*vec4(start,1.)).xyz*.5+.5;
  vec3 slope=mat3(worldToLight)*ray*.5;
  vec3 rec=1./(slope+vec3(1.e-8));
  vec3 ta=(vec3(.004)-local)*rec,tb=(vec3(.996)-local)*rec;
  vec3 lo=min(ta,tb),hi=max(ta,tb);
  float enter=max(0.,max(max(lo.x,lo.y),lo.z));
  float exitAt=min(zAt(v),min(min(hi.x,hi.y),hi.z));
  if(exitAt<=enter)return vec3(0.);
  float stepSize=(exitAt-enter)/28.;
  float distance=enter+stepSize*grain(gl_FragCoord.xy);
  float sum=0.;
  float mu=dot(normalize(ray),sunDirection);
  float phase=.2+.8*pow(max(0.,mu),5.);
  float attenuation=exp(-medium.x*enter*.73);
  float fall=exp(-stepSize*medium.x*.73);
  for(int i=0;i<28;i++){
    vec3 point=local+slope*distance;
    float depth=texture2D(blocker,point.xy).r;
    float light=smoothstep(-.00018,.00018,depth-point.z);
    float boundary=max(abs(point.x-.5),abs(point.y-.5));
    float edge=1.-smoothstep(.38,.5,boundary);
    vec3 world=start+ray*distance;
    vec3 domain=world*.029+vec3(seconds*.019,-seconds*.008,.18);
    float smoke=textureLod(vapour,domain,1.).x;
    sum+=light*edge*attenuation*(.36+smoke*1.33);
    distance+=stepSize;
    attenuation*=fall;
  }
  float density=1.-exp(-sum*stepSize*medium.x*1.28);
  vec3 transmittance=mix(vec3(1.),vec3(.27,.81,.97),medium.w);
  return transmittance*radiance*phase*density*min(.098,gain*.51);
}
void main(){
  vec2 path=light.xy-v;
  vec3 c=vec3(0.);
  if(gain>0.&&light.z>0.){
    float factor=1.;
    float h=grain(gl_FragCoord.xy);
    vec2 p=v;
    for(int i=0;i<22;i++){
      p=v+path*(float(i)+h)*.036;
      vec3 tap=min(texture2D(beauty,p).rgb,vec3(5.));
      c+=factor*tap*smoothstep(.25,1.8,luma(tap));
      factor*=.946;
    }
    c*=gain*.094*exp(-dot(path,path)*2.);
  }
  gl_FragColor=vec4(c+inScattering(),1.);
}`,Kb=Rp+`
uniform sampler2D bloomSmall,bloomLarge,hazePass;
uniform vec4 film;
uniform vec4 lens;
uniform float fade;
uniform float time;
uniform vec3 tint;
float occlusion(float z){
  float r=clamp(.43/z,.004,.033);
  vec2 stepSize=vec2(texel.x/texel.y,1.)*r;
  float a=0.;
  vec2 d=vec2(.981,.19);
  for(int i=0;i<10;i++){
    float k=(float(i)+1.)*.1;
    d=mat2(-.737369,.67549,-.67549,-.737369)*d;
    float c=zAt(v+d*stepSize*k);
    float b=zAt(v-d*stepSize*k);
    float bound=z*r*k*2.8+.001;
    float p=clamp((z-c)/bound,-1.,1.);
    float q=clamp((z-b)/bound,-1.,1.);
    a+=max(0.,p+q-.085)*(1.-smoothstep(.075,.72,abs(c-b)/z));
  }
  return min(.49,.091*a)*(1.-smoothstep(90.,215.,z));
}
vec3 linearColor(vec2 uv){
  return texture2D(beauty,uv).rgb;
}
vec3 resolve(float z) {
  vec3 centre=linearColor(v);
  vec3 l=linearColor(v-vec2(texel.x,0.)),r=linearColor(v+vec2(texel.x,0.));
  vec3 t=linearColor(v-vec2(0.,texel.y)),b=linearColor(v+vec2(0.,texel.y));
  vec2 diff=vec2(luma(b-t),luma(l-r));
  float w=length(diff);
  vec2 off=texel*diff/(.0006+w);
  if(w>.09){
    vec3 aa=(linearColor(v+off*.56)+linearColor(v-off*.56))*.5;
    centre=mix(centre,aa,.49*smoothstep(.02,.26,w));
  }else{
    centre=max(vec3(0.),centre*1.14-(l+r+t+b)*.035);
  }
  float blur=min(.022,abs(1.-lens.x/max(z,.001))*lens.y);
  if(blur<texel.y*.65)return centre;
  float weights=1.;
  vec3 sum=centre;
  vec2 d=vec2(1.,0.);
  for(int i=0;i<28;i++){
    d=mat2(-.737369,.67549,-.67549,-.737369)*d;
    vec2 pos=v+blur*vec2(texel.x/texel.y,1.)*d*sqrt((float(i)+.5)/28.);
    float other=zAt(pos);
    vec3 c=min(vec3(9.),linearColor(pos));
    float weight=1.+.58*min(3.,luma(c));
    if(z>lens.x&&other<lens.x*.84)weight*=.041;
    sum+=c*weight;weights+=weight;
  }
  vec3 soft=sum/weights;
  return mix(centre,soft,smoothstep(.63,2.15,blur/texel.y));
}
vec3 tone(vec3 x){
  x*=film.x;
  x=mix(x,vec3(luma(x)),.076);
  x=(x*(2.51*x+.03))/(x*(2.43*x+.59)+.14);
  x=pow(max(x,vec3(0.)),vec3(.454545));
  float y=luma(x);
  x+=vec3(-.009,.006,.018)*(1.-y);
  x+=vec3(.058,.012,-.049)*film.w;
  x=mix(vec3(y),x,film.z);
  return clamp((x-.41)*lens.w+.41,.0,1.);
}
void main(){
  float z=zAt(v);
  vec3 c=resolve(z);
  vec2 p=v-.5;float d2=dot(p,p);
  c*=1.-occlusion(z);
  vec3 glow=texture2D(bloomSmall,v).rgb*.46+texture2D(bloomLarge,v).rgb*.64;
  vec3 scatter=texture2D(hazePass,v).rgb;
  c+=glow*film.y+scatter;
  c*=1.-lens.z*smoothstep(.042,.61,d2);
  c=tone(c)*tint;
  float g=grain(gl_FragCoord.xy+floor(time*20.)*.731)-.5;
  c+=g*.023*(1.-.42*smoothstep(.35,1.,luma(c)));
  gl_FragColor=vec4(c*fade,1.);
}
`;function yl(s,t){return new Z.ShaderMaterial({vertexShader:Vm,fragmentShader:s,uniforms:t,depthTest:!1,depthWrite:!1})}var td=class{constructor(t,e){this.r=t;let n=this.screen=new Z.Scene;this.camera=new Z.OrthographicCamera(-1,1,1,-1,0,1);let i=t.getContext();this.hdr=!!i.getExtension("EXT_color_buffer_float");let r=this.hdr?Z.HalfFloatType:Z.UnsignedByteType,o=(l=!1)=>new Z.WebGLRenderTarget(2,2,{type:r,depthBuffer:l,stencilBuffer:!1});this.main=o(!0),this.main.depthTexture=new Z.DepthTexture(2,2,Z.UnsignedIntType),this.mirror=o(!0),this.sky=o(!1),this.sky.texture.generateMipmaps=!0,this.sky.texture.minFilter=Z.LinearMipmapLinearFilter,this.sky.texture.wrapS=Z.RepeatWrapping,this.small=o(),this.large=o(),this.shaft=o(),this.scratch1=o(),this.scratch2=o();let a={beauty:Gt(this.main.texture),depthPass:Gt(this.main.depthTexture),clip:Gt(new Z.Vector2),texel:Gt(new Z.Vector2)};this.blur=yl(Jb,{source:Gt(null),offset:Gt(new Z.Vector2),cutoff:Gt(1)}),this.scatter=yl($b,{...a,light:Gt(Ct()),gain:Gt(.1),fromLens:Gt(new Z.Matrix4),invFocus:Gt(new Z.Vector2),blocker:e.shadowDepth,worldToLight:e.sunMatrix,medium:e.haze,sunDirection:e.sunVec,radiance:e.sunLux,shadowInfo:e.shadowSize,seconds:e.clockTime,vapour:e.field}),this.grade=yl(Kb,{...a,bloomSmall:Gt(this.small.texture),bloomLarge:Gt(this.large.texture),hazePass:Gt(this.shaft.texture),film:Gt(new Z.Vector4),lens:Gt(new Z.Vector4),fade:Gt(1),time:Gt(0),tint:Gt(Ct(1,1,1))}),this.quad=new Z.Mesh(new Z.PlaneGeometry(2,2),this.grade),this.quad.frustumCulled=!1,n.add(this.quad)}resize(t,e,n){let i=this.main;if(i.width===t&&i.height===e&&i.samples===n)return;i.samples!==n&&(i.dispose(),i.samples=n),i.setSize(t,e);let r=(o,a)=>o.setSize(dt(1,Math.ceil(t/a)),dt(1,Math.ceil(e/a)));r(this.mirror,n>0||t*e>=36e5?1.18:1.56),r(this.scratch1,4),r(this.small,4),r(this.shaft,4),r(this.scratch2,12),r(this.large,12),this.grade.uniforms.texel.value.set(1/t,1/e)}pass(t,e){this.quad.material=e,this.r.setRenderTarget(t),this.r.render(this.screen,this.camera)}soften(t,e,n,i,r){let o=this.blur.uniforms;o.offset.value.set(i/e.width,0),o.source.value=t.texture,o.cutoff.value=r?1:-1,this.pass(e,this.blur),o.offset.value.set(0,i/n.height),o.source.value=e.texture,o.cutoff.value=-1,this.pass(n,this.blur)}print(t){let{camera:e,fx:n}=t,i=this.grade.uniforms;i.clip.value.set(e.near,e.far),this.soften(this.main,this.scratch1,this.small,.98,!0),this.soften(this.small,this.scratch2,this.large,1.73,!1);let r=n.light?Ct(...n.light):t.f.u.sunVec.value.clone().multiplyScalar(1500).add(e.position);r.project(e),this.scatter.uniforms.light.value.set(r.x*.5+.5,r.y*.5+.5,r.z<1?1:-1);let o=this.scatter.uniforms;o.gain.value=n.shaft,o.fromLens.value.copy(e.matrixWorld),o.invFocus.value.set(1/e.projectionMatrix.elements[0],1/e.projectionMatrix.elements[5]),this.pass(this.shaft,this.scatter),i.film.value.set(n.exposure,n.bloom,n.saturation,n.warm),i.lens.value.set(n.focus,n.aperture,n.vignette,n.contrast),i.fade.value=n.fade,i.time.value=t.still?0:t.seconds,i.tint.value.fromArray(n.tint),this.pass(null,this.grade)}};var Xm=[[0,"\u706F\u5B88","The keeper","\u5B88\u706F\u4EBA"],[20.43,"\u6C34\u6CA1\u7DDA","The drowned line","\u6C89\u6CA1\u7EBF"],[78.33,"\u6D77\u306E\u5E95","The lower city","\u6D77\u5E95\u4E4B\u57CE"],[138.03,"\u767E\u9B3C\u306E\u5217","Night procession","\u591C\u884C"],[187.53,"\u606F\u7D99\u304E","One breath","\u6362\u6C14"],[207.93,"\u9396\u306E\u5854","The mooring","\u951A\u5854"],[265.53,"\u96E2\u6C34","Liftoff","\u79BB\u6C34"],[313.53,"\u5E30\u8DEF","Homecoming","\u5F52\u9014"]],hi=[[0,"wick","kindle"],[5.13,"wick","lift"],[8.73,"rooftop","island"],[13.53,"rooftop","captive"],[18.33,"hawser","tension"],[20.43,"drum","tutti"],[21.93,"tram","headlights"],[24.33,"tram","viaduct"],[30.33,"carriage","straps"],[33.93,"carriage","reflection"],[39.93,"arcade","awnings"],[45.93,"arcade","paper"],[49.53,"flotilla","oars"],[53.13,"flotilla","confluence"],[59.13,"spire","height"],[66.33,"beacons","relay"],[71.13,"gates","part"],[75.93,"gates","plunge"],[78.33,"soundings","surface"],[83.13,"belfry","abyss"],[87.93,"belfry","clapper"],[90.33,"drift","shoal"],[96.33,"drift","underside"],[102.33,"library","pages"],[105.93,"library","stacks"],[111.93,"medusae","tentacles"],[116.73,"medusae","ascent"],[122.73,"mangrove","roots"],[128.73,"hart","pursuit"],[133.53,"hart","crown"],[138.03,"drum","mallet"],[141.63,"drum","answer"],[145.23,"drum","brass"],[145.98,"silk","gust"],[147.68,"salt","colossi"],[153.68,"salt","footfall"],[157.53,"pilgrims","masks"],[161.13,"pilgrims","ribbon"],[167.13,"kites","flight"],[171.93,"kites","bank"],[176.73,"bridge","precipice"],[181.53,"bridge","run"],[185.13,"bridge","fracture"],[187.53,"fall","inversion"],[193.53,"fall","reach"],[198.33,"breath","recognition"],[204.33,"breath","rescue"],[207.93,"cage","counterweight"],[211.53,"cage","shaft"],[217.53,"furnace","pour"],[222.33,"furnace","hammers"],[227.13,"loom","threads"],[233.13,"loom","shuttle"],[236.73,"circuit","switchyard"],[241.53,"circuit","contact"],[246.33,"sanctum","altar"],[252.33,"sanctum","offering"],[255.93,"cocoon","latch"],[259.53,"cocoon","wings"],[263.13,"cocoon","departure"],[265.53,"shackle","strain"],[270.33,"shackle","hairline"],[272.55,"shackle","release"],[275.13,"rupture","recoil"],[278.73,"inundation","reverse"],[284.73,"breach","leviathan"],[290.73,"breach","flukes"],[294.33,"uplift","cascades"],[299.13,"uplift","among"],[303.93,"firmament","crest"],[308.73,"firmament","fleet"],[313.53,"prairie","poppies"],[318.33,"prairie","path"],[323.13,"seed","relic"],[329.13,"seed","sprout"],[335.13,"titles","afterglow"],[344.067]];function ed(s){let t=0,e=hi.length-1;for(;e-t>1;){let n=t+e>>1;s<hi[n][0]?e=n:t=n}return t}function Ip(s,t){let e=t/200,n=Math.ceil(s.length/e),i=Array.from({length:5},()=>new Float32Array(n));function r(v){let y=Math.tan(Math.PI*v/t),_=1/(1+Math.SQRT2*y+y*y),M=y*y*_,w=2*(y*y-1)*_,T=(1-Math.SQRT2*y+y*y)*_,E=0,b=0;return S=>{let A=S*M,I=A+E;return E=A*2+b-w*I,b=A-T*I,I}}let o=r(100),a=r(315),l=r(1850),c=r(5150),h=0;for(let v=0;v<n;v++){let y=Math.min(s.length,Math.round((v+1)*e)),_=0,M=0,w=0,T=0,E=0;for(;h<y;h++){let b=s[h],S=o(b),A=a(b),I=l(b),N=c(b);_+=S*S,M+=(A-S)*(A-S),w+=(I-A)*(I-A),T+=(N-I)*(N-I),E+=(b-N)*(b-N)}i[0][v]=Math.sqrt(_/e),i[1][v]=Math.sqrt(M/e),i[2][v]=Math.sqrt(w/e),i[3][v]=Math.sqrt(T/e),i[4][v]=Math.sqrt(E/e)}let u=v=>Math.max(0,Math.min(1,v)),d=(v,y)=>Math.max(5e-4,v.slice().sort()[Math.floor(v.length*y)]),f=new Float32Array(n),p=new Float32Array(n),g=new Float32Array(n);for(let v=0;v<i.length;v++){let y=i[v],_=[4,3,2,1,1][v],M=new Float32Array(n),w=0;for(let b=-_;b<n;b++)w+=(y[b+_]||0)-(y[b-_-1]||0),b>=0&&(M[b]=Math.max(0,w/(2*_+1)));let T=d(M,.993),E=0;for(let b=0;b<n;b++){let S=M[b]/T,A=Math.max(0,S-E*1.12-.028);E+=(S-E)*.079,f[b]+=A*[1.15,.72,1.08,1.29,1.45][v],v||(p[b]=A),g[b]+=S*[.27,.24,.26,.14,.09][v],y[b]=u(S)}}let m=[...i,p,f,g],x=new Uint8Array(n*8);for(let v=0;v<8;v++){let y=m[v],_=v>=5?d(y,.991):1,M=[.53,.48,.67,.66,.77,1,1,.18][v],w=[.089,.112,.114,.106,.119,.057,.083,.06][v],T=0;for(let E=0;E<n;E++){let b=u(y[E]/_);T+=(b-T)*(b>T?M:w),x[8*E+v]=Math.round(255*T)}}return x}function nd(){return{first:1.5324,beat:.6,end:344.067,drums:[[32,240,2],[244,308,1],[344,452,2],[456,520,1],[520,566,2]],stops:[240,452],bridge:[308,327],anticipated:[275,487,519]}}function id(s){let t=[],e=(n,i,r,o)=>{let a=s.first+n*s.beat;a<s.end&&t.push({at:a,part:i,role:r,power:o})};for(let[n,i,r]of s.drums)for(let o=n;o<i;o+=r){e(o,"low",r===2?"deep":"march",o%4===0?1:.89);let a=s.anticipated.includes(o);if((o===32||r===1&&(o-n)%8===0||a)&&e(o,"mid","unison",o===n?1:.77),a||e(o+r*.5,"mid",r===2?"answer":"reply",.78),r===2){e(o+.5,"high","open",.91),e(o+1.5,"high","closed",.59);for(let l of[.25,.75,1.25,1.75])e(o+l,"extra","tick",.38)}else{e(o,"high","open",.71);for(let l of[.25,.75])e(o+l,"extra","tick",.44)}}for(let n of s.stops)e(n,"high","open",1);e(s.bridge[0],"low","march",1);for(let n=s.bridge[0];n<s.bridge[1];n++)e(n,"high","open",.78),e(n+.25,"extra","tick",.4),n+1<s.bridge[1]&&(e(n+.5,"extra","spark",.47),e(n+.75,"extra","spark",n%4===1?.23:.4));return t.sort((n,i)=>n.at-i.at)}function _l(s,t,e,n,i){let r={low:[],mid:[],high:[],extra:[],accent:[]},o=V=>Math.min(1,Math.max(0,V)),a=(V,ht=1e4)=>Math.round(V*ht)/ht,l=(V,ht)=>({time:a(V),strength:a(o(ht),1e3)});if(!s){for(let V of n){let ht=V.part==="high"||V.role==="spark"?.018:.004;r[V.part].push(l(V.at+ht,V.power))}return r.accent=r.low.concat(r.mid,r.high).sort((V,ht)=>V.time-ht.time).filter((V,ht,Vt)=>!ht||V.time-Vt[ht-1].time>.08),r}let c=1e3,h=s.length/t,u=Math.ceil(h*c),d=Array.from({length:5},()=>new Float32Array(u)),f=V=>1-Math.exp(-2*Math.PI*V/t),p=f(133),g=f(560),m=f(1810),x=0,v=0,y=0,_=0,M=0,w=0,T=0;for(let V=0;V<u;V++){let ht=0,Vt=0,D=0,tt=0,Q=0,K=T,$=Math.min(s.length,Math.round((V+1)*t/c));for(;T<$;T++){let ct=s[T],xt=ct-M,te=xt-w;M=ct,w=xt,x+=p*(ct-x),v+=p*(x-v),y+=g*(ct-y),_+=m*(ct-_),ht+=v*v,Vt+=(y-v)*(y-v),D+=(_-y)*(_-y),tt+=te*te,Q+=xt*xt}let et=1/Math.max(1,T-K);d[0][V]=Math.sqrt(ht*et),d[1][V]=Math.sqrt(Vt*et),d[2][V]=Math.sqrt(D*et),d[3][V]=Math.sqrt(tt*et),d[4][V]=Math.sqrt(Q*et)}let E=d.map(V=>Math.max(25e-5,V.slice().sort()[Math.floor(.993*u)]||0)),b=[],S=[];for(let V=0;V<5;V++){let ht=[11,6,4,3,3][V],Vt=new Float32Array(u),D=new Float32Array(u),tt=d[V],Q=1/E[V],K=0;for(let $=0;$<u;$++)K+=tt[$]-(tt[$-ht]||0),D[$]=Math.max(0,K*Q/ht);for(let $=0;$<u;$++){let et=Math.min(u-1,$+ht-1),ct=D[et],te=.5*(D[$-1]||0)+.3*(D[$-1-ht]||0)+.2*(D[$-1-2*ht]||0);Vt[$]=Math.max(0,ct-te)*Math.min(1,ct*4.2)}b.push(D),S.push(Vt)}let[A,I,N,k,O]=S,B=new Float32Array(u);for(let V=0;V<u;V++)B[V]=O[V]*.8+k[V]*.49+N[V]*.35;let q=(V,ht,Vt,D)=>{let tt=0;for(let Q=Math.max(0,ht+Vt);Q<=Math.min(u-1,ht+D);Q++)tt=Math.max(tt,V[Q]);return tt},W=(V,ht,Vt)=>{let D=r[V],tt=D[D.length-1];Vt<.004||ht<0||ht>=h||(tt&&ht-tt.time<.074?Vt>tt.strength&&(D[D.length-1]=l(ht,Vt)):D.push(l(ht,Vt)))},at=n.filter(V=>V.role==="deep"&&V.at<260),st=0,ft=0,Nt=0;if(Math.abs(h-e.end)<1.2)for(let V=-240;V<=240;V++){let ht=0;for(let Vt of at){let D=Math.round(Vt.at*c)+V;ht+=(B[D]||0)+.65*(A[D+3]||0)+.31*(I[D+1]||0)}Nt+=ht,ht>ft&&(ft=ht,st=V)}let Kt=ft>0&&ft>1.65*Nt/481;function se(){if(!Kt||!i)return null;let V=n.filter(et=>et.role==="answer"&&et.at<e.end-20);if(V.length<12)return null;let ht=Math.round(.055*t),Vt=new Float32Array(ht),D=et=>Math.round((et+(st+24)/c)*t),tt=et=>i[et]-2*i[et-1]+i[et-2];for(let et of V){let ct=D(et.at);for(let xt=0;xt<ht;xt++)Vt[xt]+=tt(ct+xt)/V.length}let Q=0;for(let et of Vt)Q+=et*et;if(!(Q>1e-5))return null;function K(et){let ct=D(et),xt=0;for(let te=-1;te<=1;te++){let ie=0,L=0;for(let R=0;R<ht;R++){let X=tt(ct+R+te);ie+=X*Vt[R],L+=X*X}ie>.31*Math.sqrt(L*Q)&&(xt=Math.max(xt,ie/Q))}return xt}return V.filter(et=>K(et.at)>.35).length>.83*V.length?K:null}let Ot=se();function nt(V,ht,Vt){let D=d[4],tt=d[3],Q=et=>D[et]*D[et]+.25*tt[et]*tt[et],K=V,$=-1/0;for(let et=Math.max(3,V-ht);et<=Math.min(u-3,V+ht);et++){let ct=(Q(et-3)+Q(et-2)+Q(et-1))/3,xt=(Q(et)+Q(et+1))*.5,te=(Math.sqrt(xt)-Math.sqrt(ct))/(1+.4*((et-V)/ht)**2);te>$&&($=te,K=et)}return $>0?K:Vt}function lt(V,ht,Vt){let D=0;for(let tt=ht;tt<Math.min(u,ht+Vt);tt++)D+=d[V][tt]**2;return Math.sqrt(D/Vt)/E[V]}if(Kt)for(let V of n){let ht=Math.round(V.at*c)+st,Vt=V.part==="low",D=V.part==="mid",tt=V.part==="high",Q=tt||V.role==="spark",K=Q?11:0,$=Q?11:Vt?15:12,et=0,ct=0;for(let j=ht+K-$;j<=ht+K+$;j++){if(j<0||j>=u)continue;let bt=Vt?B[j]+.39*I[j]+.23*(A[j+3]||0):D?1.24*O[j]+.67*N[j]+.29*k[j]:tt?1.57*k[j]+.56*O[j]:O[j]+.37*k[j]+.41*N[j],rt=(j-ht-K)/$,Yt=bt/(1+rt*rt*(tt?1.3:3.8));Yt>et&&(et=Yt,ct=j)}if(!et)continue;let xt=Vt?q(b[0],ct,5,68):D?q(b[4],ct,0,43):tt?q(b[3],ct,0,26):q(b[4],ct,0,14),te=Math.min(1,Math.pow(2,(h-V.at-14)/1.22)),ie=D&&Ot?Ot(V.at):null;if(ie!==null&&ie<.15*te||xt<(Vt?.101:D?.096:tt?.073:.055)*te||!ie&&et<(Vt?.049:D?.032:tt?.05:.021)*te)continue;let R=nt(ht+(Q?7:-7),Q?3:4,ct),X=Vt?1.71*lt(0,R+11,65)+.11*et:D?ie?.71*ie+.29*lt(4,R,49):2.04*lt(4,R,49)+.16*et:tt?2.54*lt(3,R,25):1.34*lt(4,R,17);W(V.part,R/c,X)}else for(let V=0;V<u;V++)A[V]>.26&&A[V]===q(A,V,-37,44)&&I[V]+q(O,V,-12,7)>.074&&W("low",Math.max(0,V-2)/c,Math.sqrt(A[V])),I[V]>.26&&I[V]===q(I,V,-35,35)&&q(O,V,-6,6)>.12&&W("mid",V/c,Math.sqrt(I[V])),k[V]>.24&&k[V]===q(k,V,-36,32)&&W("high",V/c,Math.sqrt(k[V]));let Pt=r.low.map(V=>({...V,rank:3+V.strength}));for(let V of["mid","high"])for(let ht of r[V])(V==="mid"||ht.strength>.59)&&Pt.push({...ht,rank:(V==="mid"?2:1)+ht.strength});if(Kt&&at.length){let V=Math.max(0,Math.min(u,Math.floor(at[0].at*c)+st-65)),ht=new Float32Array(V),Vt=0,D=0,tt=0,Q=-1;for(let K=0;K<V;K++){let $=.59*b[4][K]+.41*b[2][K];Q<0&&$>.004&&q(b[2],K,1,7)>.022&&(Q=K),Vt+=.23*($-Vt),D+=.028*($-D),ht[K]=Math.max(0,Vt-D)/(.086+D),tt=Math.max(tt,ht[K])}Q>0&&Pt.push({time:Q/c,strength:.8,rank:1.1});for(let K=0;K<V;K++){if(ht[K]<Math.max(.07,tt*.24)||ht[K]!==q(ht,K,-93,94))continue;let $=ht[K]/tt;Pt.push({time:Math.max(0,K-6)/c,strength:a(Math.sqrt($),1e3),rank:$})}}for(let V=0;V<u;V++){if(B[V]<.49||B[V]!==q(B,V,-64,64))continue;let ht=o(B[V]);Pt.push({time:V/c,strength:a(Math.sqrt(ht),1e3),rank:ht})}let Rt=new Uint8Array(u);for(let{time:V,strength:ht}of Pt.sort((Vt,D)=>D.rank-Vt.rank)){let Vt=Math.round(V*c);Rt[Vt]||(r.accent.push({time:V,strength:ht}),Rt.fill(1,Math.max(0,Vt-206),Math.min(u,Vt+207)))}return r.accent.sort((V,ht)=>V.time-ht.time),r}var sd=nd(),jb=_l(null,0,sd,id(sd)),qm={low:.117,mid:.082,high:.086,extra:.052,accent:.108};function Qb(s,t,e=.1){let n=0,i=s.length;for(;n<i;){let d=n+i>>>1;s[d].time<=t?n=d+1:i=d}let r=s[n-1],o=s[n],a=r?.time??-1/0,l=o?.time??1/0,c=t-a,h=l-t,u=r?.strength??0;return{time:a,nextTime:l,age:c,due:h,index:n-1,strength:u,nextStrength:o?.strength??0,hit:u*Math.exp(-c/e)}}function t4(s,t,e){let n=t.time>e.time?t.time:e.time,i=t.nextTime<e.nextTime?t.nextTime:e.nextTime,r=l=>(l-sd.first)/sd.beat,o=l=>Math.round(r(l)*2)*.5;if(i-n<1.35&&o(i)>o(n))return o(n)+(o(i)-o(n))*(s-n)/(i-n);let a=s-n<i-s?n:i;return Number.isFinite(a)?r(s)+(o(a)-r(a))*Math.max(0,1-Math.abs(s-a)/.6):r(s)}function Ym(s,t){let e=t||jb,n={measured:!!t};for(let i in qm)n[i]=Qb(e[i],s,qm[i]);return n.beat=t4(s,n.low,n.mid),n}var Pp=nd(),Zm=id(Pp),e4=["low","bass","voice","presence","air","kick","attack","energy"],Er,Dp,bl=0,rd;function Lp(s,t=null){Ml(s?Uint8Array.from(atob(s),e=>e.charCodeAt(0)):null,t)}function Jm(){return Er}function $m(){return Dp}function Ml(s,t=null){Er=s,Dp=s?t:null}function Yo(s,t=!0){return Ym(s,t?Dp:null)}function Sl(s,t=!0){let e=t&&!!Er,n={measured:e},i=Math.max(0,s*200),r=Math.floor(i),o=i-r;if(e){let a=Math.min(r*8,Er.length-8),l=Math.min(a+8,Er.length-8);for(let c=0;c<8;c++)n[e4[c]]=((1-o)*Er[a+c]+o*Er[l+c])/255}else{let a=Yo(s,!1),l=a.accent.hit;Object.assign(n,{low:a.low.hit*.52,bass:l*.69,voice:.42+.16*Math.sin(a.beat*1.7),presence:.5,air:.23+a.high.hit*.25,kick:a.low.hit,attack:l,energy:.44+.16*l})}return n}function Up(){bl++,rd?.(),rd=null,Lp(null)}async function Km(s){Up();let t=bl,n=await new OfflineAudioContext(2,1,22050).decodeAudioData(await s.arrayBuffer());if(bl!==t)return!1;let i=n.getChannelData(0).slice(),r=n.numberOfChannels>1?new Float32Array(i.length):null;if(r){let h=n.getChannelData(1);for(let u=0;u<i.length;u++)r[u]=(i[u]-h[u])*.5,i[u]=(i[u]+h[u])*.5}let o=n.sampleRate;if(typeof Worker!="function")return Ml(Ip(i,o),_l(i,o,Pp,Zm,r)),!0;let a=`
onmessage=({data:d})=>{const a=(`+Ip.toString()+")(d.mono,d.rate);const hits=("+_l.toString()+")(d.mono,d.rate,d.form,d.slots,d.side);postMessage({bytes:a,hits},[a.buffer])}",l=URL.createObjectURL(new Blob([a],{type:"text/javascript"})),c;try{let h=await new Promise((u,d)=>{c=new Worker(l),rd=()=>{c.terminate(),u(null)},c.onmessage=f=>u(f.data),c.onerror=d,c.postMessage({mono:i,side:r,rate:o,form:Pp,slots:Zm},r?[i.buffer,r.buffer]:[i.buffer])});return bl!==t?!1:(Ml(h.bytes,h.hits),!0)}finally{c?.terminate(),URL.revokeObjectURL(l),bl===t&&(rd=null)}}var n4=`
varying vec2 v;
void main(){
  vec4 p=modelViewMatrix*vec4(0.,0.,0.,1.);
  p.xy+=position.xy*vec2(length(modelMatrix[0].xyz),length(modelMatrix[1].xyz));
  gl_Position=projectionMatrix*p;
  v=uv;
}`;function rn(s,t,e,n,i,r,o,a=.36,l=0){let c=new Z.ShaderMaterial({uniforms:{tone:Gt(jt(o)),intensity:Gt(a),streak:Gt(l)},transparent:!0,blending:Z.AdditiveBlending,depthWrite:!1,vertexShader:n4,fragmentShader:`
      varying vec2 v;
      uniform vec3 tone;
      uniform float intensity,streak;
      void main(){
        vec2 a=(v-.5)*2.;
        float d=length(a);
        float e=max(0.,1.-d);
        float light=e*e*e/(.061+d*d*6.);
        float rays=exp(-abs(a.y)*170.)*pow(max(0.,1.-abs(a.x)),4.)*10.;
        gl_FragColor=vec4(tone,(light+rays*streak)*intensity);
      }`}),h=s.mesh(t,s.quad,16777215,c,e,n,i,r);return h.frustumCulled=!1,h.renderOrder=23,h}function be(s,t,e="rain",n={}){let i=e==="rain",r=e==="dust",o=e==="embers",a=e==="snow",l=Bt(5409),c=n.count??(i?2300:1050),h=[],u=[],d=i?2:1;for(let m=0;m<c;m++){let x=l(),v=l(),y=l(),_=l();for(let M=0;M<d;M++)h.push(x,v,y),u.push(_,M)}let f=new Z.BufferGeometry;f.setAttribute("position",new Z.Float32BufferAttribute(h,3)),f.setAttribute("seed",new Z.Float32BufferAttribute(u,2));let p=new Z.ShaderMaterial({uniforms:{...s.u,space:Gt(n.range||26),speed:Gt(n.speed??(i?-16:o?2.84:a?-1.36:.29)),wind:Gt(n.wind??(i?3.6:.58)),scale:Gt(n.size??(r?.021:.034)),tint:Gt(jt(n.tint??(i?12115441:o?16750134:r?13885900:16382975))),opacity:Gt(n.opacity??(i?.24:o?1.2:.61))},transparent:!0,blending:Z.AdditiveBlending,depthWrite:!1,vertexShader:`
    attribute vec2 seed;
    uniform float clockTime,space,speed,scale,wind;
    varying float alpha;
    void main(){
      float k=seed.x;
      vec3 p=position*space;
      vec3 drift=vec3(wind*(.79+k*.4),speed*(.81+k*.4),-.4);
      p+=clockTime*drift;
      p.x+=sin(k*715.+clockTime*1.44)*min(1.,1.45/abs(speed));
      p.z+=.46*cos(k*54.+clockTime*.91);
      p=mod(p-cameraPosition+space*.5,space)-space*.5;
      float fade=1.-smoothstep(.29,.54,length(p)/space);
      p+=drift*seed.y*(.012+k*.016);
      vec4 eye=viewMatrix*vec4(p+cameraPosition,1.);
      float d=max(.1,-eye.z);
      gl_Position=projectionMatrix*eye;
      gl_PointSize=clamp(scale*(240.+600.*k)/d,1.,16.);
      alpha=fade*(.22+k*k*.86)*smoothstep(.13,1.23,d);
    }`,fragmentShader:`
    uniform vec3 tint;
    uniform float opacity;
    varying float alpha;
    void main(){
      float a=alpha;
      #ifndef RAIN
        a*=1.-smoothstep(.03,.5,length(gl_PointCoord-.5));
      #endif
      gl_FragColor=vec4(tint,a*opacity);
    }`,defines:i?{RAIN:1}:{}}),g=i?new Z.LineSegments(f,p):new Z.Points(f,p);return g.frustumCulled=!1,g.layers.set(1),g.renderOrder=27,t.add(g),g}function Me(s,t,e,n=11715267,i=.25,r=.09){let o=new Z.ShaderMaterial({transparent:!0,depthWrite:!1,side:Z.DoubleSide,uniforms:{...s.u,tint:Gt(jt(n)),opacity:Gt(i),speed:Gt(r)},vertexShader:`
      varying vec2 v;
      varying float seed,fade;
      void main(){
        vec4 m=instanceMatrix*vec4(0.,0.,0.,1.);
        vec4 p=modelViewMatrix*m;
        vec2 size=vec2(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz));
        p.xy+=position.xy*size;
        gl_Position=projectionMatrix*p;
        seed=dot(m.xyz,vec3(.142,-.564,.198));
        fade=smoothstep(0.,max(1.,size.y*.67),-p.z);
        v=uv;
      }`,fragmentShader:`
      uniform sampler2D grit;
      uniform float clockTime,speed,opacity;
      uniform vec3 tint;
      varying vec2 v;
      varying float seed,fade;
      void main(){
        vec2 p=v-.5;
        float d=length(p);
        vec2 q=v*.78+vec2(seed-clockTime*speed*.21,-clockTime*speed*.3+seed);
        float a=texture2D(grit,q).r+.43*(texture2D(grit,q*2.6+clockTime*speed*.03).r-.5);
        float f=smoothstep(.0,.47,.48-d+.24*(a-.5));
        float k=f*smoothstep(.13,.73,a);
        gl_FragColor=vec4(tint*(.49+a*.79),k*opacity*fade);
      }`});o.forceSinglePass=!0;let a=new Z.InstancedMesh(s.quad,o,e.length),l=new Z.Object3D;return e.forEach(([c,h,u,d,f],p)=>{We(l,c,h,u,d,f,1).updateMatrix(),a.setMatrixAt(p,l.matrix)}),a.frustumCulled=!1,a.layers.set(1),a.renderOrder=17,t.add(a),a}function xn(s,t,e,n,i,r,o,a=11344908,l=0,c=.16){let h=Ut(44,5,(f,p)=>[f,p,0]),u=s.mesh(t,h,a,"cloth",e,n,i);function d(f,p=1){An(h,44,5,(g,m)=>{let x=f*4.1+l-10*g-.71*m,v=g*r,y=.117*C(x)+.054*C(x*1.8)+.07*z(f*1.23+l-g*5.7);return[v*(.94+.025*C(x)),(m-.5)*o*(1-.31*g)+v*(.047*z(x*.78)-c)+.086*v*C(f*1.56+l),v*y*p+.066*o*C(x*1.43)*m]})}return d(0),{flag:u,blow:d}}function jm(s,t,e,n=1,i=12989721){let r=Bt(3669),o=s.batch(t),a=e.map(([l,c,h,u],d)=>(o.rod([l,c,h],[l,c+u,h],.041*n,4735288,"metal"),o.dot(l,c+u,h,.081*n,13408602,"metal"),xn(s,t,l,c+u-.43*n,h,r(1.75,3.89)*n,r(.18,.77)*n,i,d*1.37,r(.01,.21))));return o.seal(),l=>a.forEach(c=>c.blow(l))}function wl(s,t=1,e=.19){let n="facade/"+t+"/"+e;if(s.tools.has(n))return s.tools.get(n);let i=Se.replace("// HOOK_SURFACE",`
    vec2 q=vec2(abs(n.x)>.63?vRest.z:vRest.x,vRest.y);
    q/=vec2(1.69,2.68)*${t.toFixed(5)};
    vec2 cell=floor(q);
    vec2 a=fract(q);
    vec2 df=fwidth(q);
    float keep=1.-smoothstep(.46,1.45,max(df.x,df.y));
    float r0=hash(cell+floor(vRest.xz*.31));
    float floorID=hash(vec2(cell.y,floor(dot(vRest.xz,n.xz)*.6)));
    float shutter=hash(vec2(cell.x,.34));
    float room=hash(cell*.34+.51);
    float lit=step(1.-${e.toFixed(4)},room*.64+r0*.66-.17);
    float frame=smoothstep(.046,.076,min(a.x,1.-a.x))*smoothstep(.15,.21,min(a.y,1.-a.y));
    frame*=smoothstep(.009,.023,abs(a.x-.51));
    frame*=smoothstep(.003,.017,abs(a.y-.58));
    if(abs(n.y)<.41){
      base*=.81+.33*floorID;
      base*=.56+.44*smoothstep(.0,.08,min(a.y,1.-a.y));
      base*=.7+.3*shutter;
      float wall=step(.13,shutter)*step(.07,floorID);
      float blend=wall*frame*keep;
      vec3 dark=vec3(.025,.04,.05)*(.3+r0);
      vec3 warm=mix(vec3(1.,.375,.086),vec3(.49,.87,1.),step(.82,floorID));
      float blind=.42+.58*step(a.y,r0*.91+.22);
      base=mix(base,mix(dark,warm*blind,lit),blend);
      glow=lit*blend*(1.1+1.94*r0);
      metal=mix(metal,.33,blend);
      rough=mix(rough,.22,blend);
      relief*=.27;
    }
  `),r=ve(s.u,"stone",jt(16777215),{fragmentShader:i});return r.userData.facade={scale:t,light:e},s.tools.set(n,r),r}function Gn(s,t,e,n,i,r,o=5326399,a=!0){let l=i*.077,c=i*.0054,h=6,u=(d,f)=>{let p=[0,2.094,4.189][d%3],g=f/h;return[t+z(p)*l*(1.04-.84*g),e+g*i,n+C(p)*l*(1.04-.84*g)]};for(let d=0;d<h;d++)for(let f=0;f<3;f++)s.rod(u(f,d),u(f,d+1),c,o,"rust",5),s.rod(u(f,d),u(f+1,d),c*.78,o,"metal",5),s.rod(u(f,d),u(f+1,d+1),c*.64,o,"metal",5);if(s.rod([t,e+i*.83,n],[t,e+i*1.24,n],c,o),a&&s.dot(t,e+i*1.2,n,.014*i,16721942,"neon"),r()>.38)for(let d=0;d<4;d++)s.box(t,e+i*(.51+d*.121),n,l*(2-d*.24),.014*i,.026*i,o,"metal")}function Fp(s,t,e,n,i,r,o,a,l=null,c=1,h=0){let u=a.pick([7959922,4541773,6445393,3358528,8354161,4609111,4473149,9142643]),d=a.pick([F.iron,3488318,5196356,3681577,6772040]);t.box(e,h+n*.5,i,r,n,o,u,l||"stone"),t.box(e,h+n,i,r*1.057,.26,o*1.073,d,"paint");let f=a.sign(),p=r*a(.16,.29);if(a()>.24&&(t.box(e+f*.27*r,h+n*.51,i+.16*o,p,n*1.02,o*.77,d,"paint"),c>1))for(let g=-1;g<=1;g++)t.box(e+f*.27*r+g*p*.24,h+n*.51,i+.557*o,.134,n*1.02,.2,2370347,"iron");for(let g=0;g<c+1;g++){let m=a(.13,.34)*r;t.box(e+a(-.31,.31)*r,h+n+.43*m,i+a(-.31,.31)*o,m,.89*m,.78*m,d,"paint")}if(a()<.42){let g=r*a(.51,1.34);t.put(s.cylinder(14,.81),d,"rust",e+r*.23,h+n+g*.46,i-.17*o,.051*r,g,.051*r);for(let m=0;m<4;m++)t.put(s.cylinder(14),4342856,"iron",e+r*.23,h+n+g*(.41+.18*m),i-.17*o,.057*r,.021*g,.057*r)}if(c&&a()<.25&&Gn(t,e-.17*r,h+n,i+.139*o,r*a(.59,2.07),a),c>1){let g=Le(n/4.74);for(let m=1;m<g;m++)(m%3===0||c>2)&&t.box(e,h+3.87*m,i,r*1.033,.187,o*1.047,d,"stone");if(a()>.4)for(let m=0;m<4;m++)t.box(e+.489*r,h+n*.78,i+.15*o*m,.42,.42*n,.52,F.iron,"metal")}}function ls(s,t,e,{windowSize:n=1,light:i=.2,seed:r=7123,detail:o=1,floor:a=-6}={}){let l=s.batch(t),c=Bt(r),h=wl(s,n,i);for(let[u,d,f,p,g,m]of e)Fp(s,l,u,d-a,f,p,g,c,h,m??o,a);l.seal()}function Ei(s,t,{z:e=-48,w:n=320,count:i=50,rows:r=2,h:o=42,y:a=-6,size:l=1,seed:c=182,light:h=.19,gap:u=0,offset:d=0}={}){let f=Bt(c),p=[];for(let g=0;g<r;g++)for(let m=0;m<i;m++){let x=n*((m+f(.08,.91))/i-.5)+d;if(Lt(x-d)<u)continue;let v=n/i*f(.63,1.38),y=o*(.26+.85*f()**2+.18*g);p.push([x,a+y,e+v*f(-.44,.66)-g*n/i*2,v,v*f(.6,1.7),g?0:1])}ls(s,t,p,{windowSize:l,light:h,seed:c*2,floor:a})}function Xe(s,t,e,n,i,r=.038,o=2630948,a=0){let l=Tt(7,c=>{let h=c/6;return[Xt(e[0],n[0],h),Xt(e[1],n[1],h)-4*i*h*(1-h),Xt(e[2],n[2],h)+C(h*G)*a]});return s.cord(t,l,r,o,"rope",6,23)}function Ar(s,t,e,n,i,r,o,a=5322030,l=!0){s.box(t,e+r*.5,n,i,r,o,a,"wood");let c=.43;for(let h of[-1,1]){s.box(t,e+r+o*.125,n+h*o*.279,i*1.23,.09*i,o*.679,2238250,"paint",h*c,0,0),s.box(t,e+r*.63,n+h*o*.504,i*.728,r*.265,o*.019,l?F.light:3028796,l?"lit":"glass");for(let u=-2;u<=2;u++)s.box(t+i*u*.144,e+r*.6,n+h*o*.525,i*.033,r*.4,.048*o,2170922,"wood")}s.box(t,e+r+o*.259,n,i*1.29,.147*i,o*.087,3158068,"glaze")}function Ds(s,t,e,n,i,r=1,o=4){let a=ut(t,e,n,i,0,r),l=s.batch(a),c=s.geo("templeEave",()=>Ut(22,11,(u,d)=>{let f=u*2-1;return[f*(.51+.49*d),.56*(1-d)**2+.14*f**4-.056*d,.51+.49*d]}));for(let u=0;u<o;u++){let d=3.26-u*(1.38/o),f=u*2.57;l.box(0,f+.95,0,d*.87,2.12,d*.87,5777442,"wood");for(let p=0;p<4;p++){l.basis(0,f,0,G*p*.5),l.box(0,1.14,d*.44,d*.8,1.1,.068,16751423,"lit");for(let g=-4;g<=4;g++)l.box(d*g*.106,1.12,d*.457,.081,1.2,.081,4399381,"wood"),g%2===0&&l.box(d*g*.118,.99,d*.532,.124,2.06,.124,6691079,"paint");for(let g=0;g<3;g++)l.box(0,.44+g*.31,d*.465,d,.078,.093,4728354,"wood");l.box(0,1.74,d*.5,d*1.52,.246,.241,5710105,"wood"),l.put(c,2567990,"glaze",0,1.94,0,d,d*.56,d);for(let g=-5;g<=5;g++){let m=g/5;l.rod([m*d,1.937+.078*d*m**4,d],[m*d*.49,1.96+.28*d+.078*d*m**4,.51*d],.039,4536622,"metal",6)}l.box(0,1.865,d,d*1.92,.08,.096,9859910,"metal"),l.reset()}l.box(0,f+1.925,0,d*1.49,.17,d*1.49,3417888,"wood")}let h=o*2.57;l.rod([0,h-.42,0],[0,h+3.6,0],.096,F.brass);for(let u=0;u<8;u++)l.ring(0,h+.42+u*.29,0,.49-u*.043,.152,F.brass,"metal",14,G/2);return l.seal(),a}function Qm(s,t,e,n,{height:i=1.08,radius:r=.029,steps:o=12,color:a=F.rust}={}){let l=s.batch(t),c=(h,u)=>[Xt(e[0],n[0],h),Xt(e[1],n[1],h)+u,Xt(e[2],n[2],h)];for(let h=0;h<=o;h++)l.rod(c(h/o,0),c(h/o,i),r*1.3,a,"paint");for(let h of[.44,1])l.rod(c(0,h*i),c(1,h*i),r,a,"rust");l.seal()}function Zo(s,t,e,n,i,r=.22,o=F.light){return s.orb(t,e,n,i,r,o,"neon"),rn(s,t,e,n,i,r*24,o,.18,.047)}function Rn(s,t,e,n,i,r,o,a,l={}){let{ink:c="#fff3c9",ground:h="#172329",vertical:u=!1,rotation:d=0,light:f=1.8,trim:p=!0}=l,g=["letter",e,c,h,u,f,p,o/a].join(":"),m=s.tools.get(g);if(!m){let x=typeof document>"u"?new OffscreenCanvas(1,1):document.createElement("canvas"),v=o>=a?1024:Math.ceil(1024*o/a),y=a>o?1024:Math.ceil(1024*a/o);x.width=v,x.height=y;let _=x.getContext("2d",{willReadFrequently:!0});if(_.fillStyle=h,_.fillRect(0,0,v,y),_.fillStyle=_.strokeStyle=c,p){_.lineWidth=Math.max(2,.011*oe(v,y));let b=.061*oe(v,y);_.strokeRect(b,b,v-2*b,y-2*b)}let M=Array.from(e),w=oe(u?v*.76:y*.78,u?y/(M.length+.51):v/(M.length+.54));_.font="bold "+w+'px "Noto Serif CJK JP","Yu Mincho",serif',_.textBaseline="middle",_.textAlign="center",M.forEach((b,S)=>{let A=S-(M.length-1)*.5;_.fillText(b,v*.5+(u?0:A*v*.891/M.length),y*.502+(u?A*y*.893/M.length:0))});let T=new Z.CanvasTexture(x);T.colorSpace=Z.SRGBColorSpace;let E=`uniform sampler2D typeplate;
`+Se.replace("// HOOK_SURFACE",`
      vec3 letter=texture2D(typeplate,vUV).rgb;
      base=letter*(.82+.31*w.r);
      glow=${f.toFixed(3)};
    `);m=ve(s.u,"glaze",jt(16777215),{fragmentShader:E}),m.uniforms.typeplate=Gt(T),s.tools.set(g,m)}return s.mesh(t,s.quad,16777215,m,n,i,r,o,a,1,0,d,0)}function Np(s,t,e=!0){let n=ut(t),i=e?"lit":"glaze";s.orb(n,0,0,.095,.056,6040845,"metal",1.1,2.1),s.orb(n,0,.011,.195,.052,15183438,i);for(let o=0;o<10;o++)s.orb(n,0,0,.04-o*.033,.04-o*.0023,o%2?7419666:15907674,i,1,1.38);let r=[];for(let o of[-1,1]){s.cord(n,[[.024*o,0,.192],[.084*o,.049,.277],[.141*o,.097,.283],[.15*o,.104,.267]],.0037,14923361,"metal");for(let a of[!0,!1]){let l=ut(n,.018*o,0,a?.053:.011),c=(u,d)=>{let f=(a?-.08:-1.28)+d*(a?.982:1.41),g=(a?.71+.27*C(d*G*.79)+.024*C(14*d):.43+.203*C(d*G)-.056*z(6*d))*(.45+.56*Math.pow(Math.max(0,C(d*G)),.33)+.018*z(d*39)),m=.06*C(G*u)+.015*z(d*54)*u;return[o*u*g*z(f),m,(a?.129:-.046)+u*g*C(f)]};s.mesh(l,Ut(27,37,c),a?16757546:16219666,i);let h=s.batch(l);for(let u=0;u<=11;u++){let d=u/11;for(let f=0;f<6;f++)h.rod(c(f/6,d),c((f+1)/6,d),.0048-f*52e-5,6960406,"metal",5)}for(let u of[.71,.946,1])for(let f=0;f<42;f++)h.rod(c(u,f/42),c(u,(f+1)/42),.006,u===1?F.cream:10109969,u===1?"neon":"paint",5);for(let u=1;u<14;u++)h.dot(...c(.88,u/14),.014,16768620,"neon");h.seal(),r.push({g:l,d:o,upper:a})}}return{root:n,fly(o,a=1){for(let{g:l,d:c,upper:h}of r)l.rotation.z=(.37+.82*C(o*14+(h?0:-.66)))*c*a+c*(1-a)*1.3,l.rotation.y=c*(h?.01:-.102+.093*z(o*14))}}}function Gi(s,t,{detail:e=!0,inhabitant:n=!1,drops:i=!1}={}){let r=ut(t),o=ut(r),a=ut(r),l=12025921,c=2695196,h=14924141,u=9379851,d=s.geo("lamp-foot",()=>gn([[.001,.004],[.086,.004],[.091,.009],[.091,.016],[.085,.02],[.083,.031],[.075,.042],[.057,.049],[.05,.057],[.071,.063],[.073,.072],[.067,.077],[.001,.077]],64));s.mesh(o,d,l,"metal");let f=s.geo("lamp-top",()=>gn([[.068,.226],[.086,.231],[.087,.239],[.071,.243],[.069,.257],[.043,.272],[.034,.278],[.037,.302],[.051,.31],[.048,.319],[.032,.327],[.001,.329]],64)),p=ut(o);s.mesh(p,f,l,"metal");let g=s.geo("lamp-glass",()=>gn([[.054,.071],[.063,.077],[.073,.098],[.075,.125],[.073,.149],[.061,.19],[.058,.218],[.061,.233]],64)),m=s.mesh(o,g,8875339,"glass");m.renderOrder=20;let x=s.batch(o);for(let[E,b,S,A]of[[.007,.089,.032,c],[.018,.087,.03,h],[.049,.052,.062,c],[.059,.067,.036,h],[.073,.072,.037,u],[.228,.076,.042,c],[.235,.087,.021,h],[.242,.07,.037,u],[.279,.036,.038,c],[.302,.039,.045,h],[.32,.045,.052,c]])x.ring(0,E,0,b,S,A,"metal",44,G/2);for(let E of[-1,1]){s.cord(o,[[.057*E,.03,0],[.096*E,.039,0],[.105*E,.106,0],[.104*E,.208,0],[.097*E,.246,0],[.067*E,.262,0],[.033*E,.277,0]],.0095,l,"metal",12,32),s.drum(o,.101*E,.227,0,.014,.03,c,"metal",24).rotation.z=G/2,s.drum(o,.118*E,.227,0,.009,.006,h,"metal",6).rotation.z=G/2;for(let b of[-1,1])s.cord(o,[[.069*E,.063,0],[.066*E,.098,b*.048],[.045*E,.15,b*.062],[.054*E,.199,b*.041],[.076*E,.232,0]],.00108,c,"metal",6,19)}for(let E=0;E<28;E++){let b=mt*E/28;x.box(.037*C(b),.291,.037*z(b),.0042,.017,.003,c,"paint",0,b,0),x.dot(.074*C(b),.068,.074*z(b),.0017,h)}if(e){let E=ut(o,.043,.035,.052,.7);s.drum(E,0,0,.009,.015,.018,c,"metal").rotation.x=G/2,s.drum(E,0,0,.019,.012,.002,15056772,"bone").rotation.x=G/2,s.rim(E,0,0,.021,.013,.12,h),s.block(E,.002,.002,.021,.0019,.012,.001,u,"paint").rotation.z=-.68;for(let S=0;S<14;S++){let A=mt*S/14;s.block(E,.009*z(A),.009*C(A),.021,.003,7e-4,8e-4,c,"paint").rotation.z=A}let b=ut(o,-.044,.044,.056,-.59);s.drum(b,0,0,.014,.0075,.026,h,"metal").rotation.x=G/2,s.rim(b,0,0,.031,.021,.119,u,"paint");for(let S=0;S<3;S++)s.block(b,0,0,.031,.044,.003,.004,l,"metal").rotation.z=S*G/3;s.orb(b,0,0,.031,.0065,c)}if(i){let E=Bt(937);for(let b=0;b<117;b++){let S=E(-1.56,1.56),A=E(.081,.223),I=E(24e-5,.0016),N=.0745-.015*gt(.135,.2,A)-.012*gt(.106,.077,A);x.dot(N*C(S),A,N*z(S),I,11973798,"glass",E(1.26,2.4),.85)}}x.seal(),a.position.y=.226,s.cord(a,[[.115,0,0],[.119,.083,0],[.097,.191,0],[.051,.248,0],[0,.259,0],[-.051,.248,0],[-.097,.191,0],[-.119,.083,0],[-.115,0,0]],.0026,h,"metal",8,44),s.drum(a,0,.26,0,.007,.076,c,"wood",16).rotation.z=G/2,s.drum(o,0,.081,0,.026,.027,c,"metal"),s.drum(o,0,.095,0,.028,.009,h);let v=s.geo("taper",()=>Ut(20,16,(E,b)=>{let S=Math.pow(Math.max(0,C(G*b)),.48)*(1.3-b);return[S*C(E*mt)+b**3*.37,b*2-1,S*z(E*mt)]})),y=s.mesh(r,v,16742676,"fire",0,.108,0,.0096),_=rn(s,r,0,.139,0,.45,16744729,.35,.07),M=n?Np(s,r):null;M&&(M.root.scale.setScalar(.041),M.root.rotation.x=-1.09);function w(E,b=1){let S=b*(.93+.061*C(E*18)+.049*z(E*31.2));y.scale.set(.011*S,.024*S,.01*S),y.position.y=.098+.024*S,y.rotation.z=.16*C(11*E),_.material.uniforms.intensity.value=.23*S,M&&(M.root.position.set(.013*C(E*4.2),.159+.014*C(E*2.5),.019*z(E*3.1)),M.root.rotation.y=.29*C(E*2),M.fly(E*.69,.24+.59*gt(0,1,S)))}function T(E,b=0,S=1,A=.065){Qt(E,b,_,16746278,A*S*S,.052*S)}return{root:r,handle:a,lampBody:o,roof:p,glassMesh:m,light:_,critter:M,wick:y,burn:w,illuminate:T}}function kp(s,t,e=1,n=!1){let i=ut(t),r=3218971;s.orb(i,0,0,0,.049,r,"leather",1.18,.81);for(let o=0;o<4;o++){let a=ut(i,0,-.006,.013-(o-1)*.022);a.rotation.y=.057*o;let l=.029+.008*C(o),c=Ct(-e*.019,-l,0),h=n?Ct(-e*.013,-l*2.32,.008*(1-o)):Ct(e*.021,-l-.025,0);n&&(a.position.set((o-1.5)*.022,-.028,0),a.rotation.z=(o-1.5)*.159,c.set(0,-.047,.012),h.set(.003,-.057-l*.944,-.006)),s.rod(a,Ct(n?0:-e*.037,.007,0),c,.0116,r,"leather"),s.rod(a,c,h,.0119,r,"leather"),s.orb(a,...c.toArray(),.012,r,"leather"),s.orb(a,...h.toArray(),.011,r,"leather")}return s.orb(i,e*.036,-.011,.029,.018,r,"leather",1.94,.95).rotation.x=.38,n&&(i.scale.setScalar(1.19),s.rod(i,[.034,.023,.006],[.079,-.038,.018],.012,r,"leather"),s.orb(i,.074,-.041,.018,.015,r,"leather")),s.drum(i,0,.047,0,.049,.035,5254430,"leather"),s.drum(i,0,.058,0,.051,.009,F.brass),i}var i4=Se.replace("// HOOK_SURFACE",`
  float hem=1.-smoothstep(.0,.006,abs(vUV.y-.046));
  hem+=1.-smoothstep(.0,.0023,abs(vUV.y-.069));
  float braid=sin(vUV.x*212.);
  hem+=(1.-smoothstep(.001,.006,abs(vUV.y-.102-.013*braid)))*.74;
  float line=1.-smoothstep(.002,.007,abs(vUV.x-.5));
  base=mix(base,vec3(.59,.251,.069),sat(hem+line*.66));
  metal+=sat(hem)*.48;
  base*=.71+.29*smoothstep(.08,.19,vUV.y);
  float canvas=texture2D(grit,vUV*vec2(11.7,6.8)).b-.5;
  float seam=1.-smoothstep(.0005,.0038,abs(vUV.x-.5));
  height+=.047*canvas+.46*seam;
  base*=1.+.34*canvas;
  rough-=.095*max(0.,canvas+.18);
`);function s4(s,t,e){let r=Ut(68,22,(f,p)=>[f,p,0]),o=ve(s.u,"cloth",jt(e),{fragmentShader:i4}),a=s.mesh(t,r,16777215,o),l=Tt(69,f=>{let p=(f/68-.5)*mt;return{a:p,c:z(p),d:C(p),fold:.055*C(15*p)+.021*C(23*p)}}),c=Tt(23,f=>{let p=f/22;return Cn([[.385,.32,.025],[.346,.282,.02],[.283,.229,.022],[.202,.178,.016],[.215,.151,.025],[.284,.176,.021],[.118,.125,0]],p)});function h(f,p,g,m,x,v){let y=f.y-p.y,_=f.x*m+f.z*x,M=_-(p.x*m+p.z*x),w=g+v*M/Math.sqrt(y*y+M*M+1e-12),T=hn((f.y-w)/dt(1e-4,y)),E=f.y-T*y-g;return Lt(E)>v?-1:_-T*M+Ne(dt(0,v*v-E*E))}function u(f,p,g,m){return dt(h(f.hip,f.knee,p,g,m,.115),h(f.knee,f.ankle,p,g,m,.108))}function d(f,p,g,m,x){An(r,68,22,(v,y,_,M)=>{let{a:w,c:T,d:E,fold:b}=l[_],[S,A]=c[M],I=Pe(1-y,2.6),N=C(f*3.4+y*7.1+2.2*E),k=(1-T)*.5*I,O=1+b*1.41+.154*I*C(w*8+N)+.018*C(f*1.9+17*y),B=S*E*O+I*(.101*N+.052*z(f*2))*g,q=A*T*O-(.25+g*.42+.09*N)*k+.194*m*p*E*I,W=-.698+y*1.289+(.048*N+.058*C(7*w+f*2.42)+.089*g)*k+.015*C(11*w)*I;if(!x||W>.094)return[B,W,q];let st=dt(u(x[0],W,E,T),u(x[1],W,E,T))-(B*E+q*T),ft=.5*(st+Ne(st*st+47e-5))*(1-gt(.032,.094,W));return[B+ft*E,W,q+ft*T]})}return d(0,0,1,0),d}function r4(s,t,e,n){let i=ut(t,0,.667,.029),r=s.geo("pilgrimHood",()=>Ut(54,34,(a,l)=>{let c=(a-.5)*mt,h=z(c),u=C(c),d=Xt(.146,.174,gt(.32,0,l))+.004*z(13*c+l*4),f=Ne(dt(1e-5,1-Pe(gt(.49,1,l),1.62))),p=gt(.74,.98,l);return[d*f*u,-.173+.407*l+.048*h*(1-l),.164*h*f-.03+.091*h*gt(.45,.7,l)-p*.061]}));s.mesh(i,r,e,"cloth"),s.orb(i,0,.014,.104,.11,855312,"cloth",1.39,.76);let o=s.geo("hood-seam",()=>Ut(62,7,(a,l)=>{let c=a*mt,h=l*mt;return[(.114+.012*z(h))*C(c),.011+(.166+.014*z(h))*z(c),.144+.057*z(c)+.012*C(h)]}));if(s.mesh(i,o,e,"cloth"),n){let l=function(c,h){return Math.exp(-(c*c*3610+h*h*17))*.022},a=s.geo("pilgrim-mask",()=>Ut(40,30,(c,h)=>{let u=(c-.5)*G,d=h*2-1,p=Ne(dt(0,1-d*d))*(.089+.013*d)*C(u),g=l(p,d);return[p,.013+d*.124,.142+.052*z(u)*(1-.44*d*d)+g+.012*d]}));s.mesh(i,a,15984326,"bone");for(let c of[-1,1])s.orb(i,c*.039,.038,.19,.023,1314579,"leather",.12,.21).rotation.z=.23*c,s.orb(i,c*.061,.011,.184,.006,e,"glaze",1.8,.94)}return s.mesh(i,s.geo("cowl",()=>gn([[.19,-.168],[.19,-.142],[.14,-.125],[.174,-.112],[.122,-.1]],42)),6428694,"cloth"),i}function o4(s,t,e){let n=ut(t),i=(c,h,u,d)=>{let f=z(c),p=C(c),g=Math.sign(p)*Pe(Lt(p),.79),m=Math.sign(f)*Pe(Lt(f),.87);return[g*h*(.93+.075*f+.05*z(3*c)),d+u*m]},r=s.geo("boot-vamp",()=>Ut(40,28,(c,h)=>{let u=c*mt,[d,f,p,g]=Cn([[.072,-.083,.151,.054],[.074,-.059,.15,.055],[.072,-.033,.146,.054],[.068,-.012,.133,.039],[.064,.004,.105,.021],[.064,.026,.076,.001],[.068,.046,.072,-.007],[.069,.068,.073,-.006],[.074,.084,.076,-.006]],h),m=.0037*C(h*47+C(3*u))*gt(.2,.71,h),[x,v]=i(u,d+m,p+m,g);return[x,f,v]})),o=s.geo("boot-sole",()=>Ut(40,9,(c,h)=>{let u=.935+.066*gt(0,.3,h)*(1-gt(.71,1,h)),[d,f]=i(c*mt,.076*u,.154*u,.055),p=.011*dt(0,1-Lt(f-.015)*24);return[d,-.104+.031*h+p*(1-h)+.014*gt(.135,.21,f),f]}));s.mesh(n,r,3678747,"leather"),s.mesh(n,o,1512985,"paint");let a=s.geo("boot-welt",()=>Ut(44,7,(c,h)=>{let[u,d]=i(c*mt,.074+.003*z(mt*h),.152+.003*z(mt*h),.055);return[u,-.073+.004*C(mt*h)+.009*gt(.135,.21,d),d]}));s.mesh(n,a,9920826,"leather");let l=s.geo("boot-tread",()=>Ut(40,2,(c,h)=>{let[u,d]=i(c*mt,.072*h,.15*h,.055);return[u,-.102+.013*gt(.135,.21,d),d]}));return s.mesh(n,l,1446422,"leather"),s.drum(n,0,.048,-.006,.073,.026,5649440,"leather",30,1.015),s.block(n,e*.073,.05,-.005,.008,.032,.041,F.brass,"metal"),s.block(n,e*.079,.05,-.005,.004,.018,.03,3612700,"leather"),s.cord(n,[[-.008,.027,-.072],[0,.08,-.084],[0,.108,-.074],[0,.089,-.063]],.007,4662810,"leather",5,12),n}function tg(s,t,e,n){let i=s.geo(n?"sleeve-lower":"sleeve-upper",()=>Ut(32,26,(r,o)=>{let a=r*mt,l=2.73*C(a+.62)+1.55*z(a*3+.24),c=.23+.77*(n?gt(.35,1,o):1-gt(0,.63,o)),h=.073*C(31*o+l)+.052*z(43*o+2.07*l)+.04*C(5*a+o*3.5),u=(n?1+.32*o:1.02+.112*o)+c*h+.068*C(o*G);return[C(a)*u,o-.5,z(a)*u]}));return s.mesh(t,i,e,"cloth")}function eg(s,t,e,n=1){let i=s.clone().lerp(t,.5),r=Ct().subVectors(s,t).normalize(),o=Ct(0,0,n),a=o.clone().addScaledVector(r,-r.dot(o)).normalize();return i.addScaledVector(a,Ne(dt(.0012,e*e-.25*s.distanceToSquared(t))))}function Ve(s,t,{tint:e=12850700,carry:n=!0,ceramic:i=!1,scarf:r=!0}={}){let o=ut(t),a=ut(o),l=r4(s,a,e,i),c=s4(s,a,e),h=3614244,u=s.batch(a),d=4727577;for(let M of[-1,1])s.cord(a,[[.121*M,.529,-.09],[.163*M,.418,-.164],[.119*M,.293,-.2],[.167*M,.114,-.168]],.019,d,"leather");let f=ut(a,-.074,.213,-.194);s.block(f,0,0,0,.244,.187,.103,6173212,"leather",!0),s.block(f,0,.036,-.051,.252,.119,.031,6567456,"leather",!0),s.block(f,0,-.009,-.071,.04,.113,.018,4267799,"leather"),s.block(f,0,-.026,-.081,.062,.035,.008,F.brass,"metal");for(let M of[-1,1])s.block(f,M*.089,-.011,-.079,.013,.157,.012,4531217,"leather"),s.orb(f,M*.089,-.046,-.09,.008,F.brass);let p=s.batch(f);for(let M of[-1,1]){for(let w=0;w<4;w++)p.dot(.093*M,-.044+w*.035,-.089,.0037,13011257);p.dot(.109*M,.069,-.071,.0063,14657369),s.cord(f,[[.115*M,-.069,-.047],[.127*M,.023,-.043],[.119*M,.082,-.033]],.0035,10444853,"leather")}for(let M=0;M<19;M++)p.box((M-9)*.0119,-.013,-.0675,.0066,.0019,.0016,13277797,"cloth");p.box(0,-.026,-.088,.049,.024,.008,4596762,"leather"),p.box(0,-.023,-.093,.007,.024,.004,F.brass,"metal"),p.seal();for(let M=0;M<5;M++)u.dot(.006,.436-M*.081,.174-M*.002,.012,F.brass);u.ring(0,.097,0,.221,.114,3547161,"leather",36,G/2),u.box(0,.101,.199,.086,.053,.019,F.brass,"metal"),u.box(0,.101,.211,.064,.032,.008,3615265,"leather"),u.put(s.soft,5255974,"leather",-.216,.038,.071,.143,.154,.095,.14,-.22,-.12),u.put(s.soft,9197122,"leather",-.227,.073,.11,.145,.072,.035,.14,-.22,-.12);for(let M of[-1,1])u.rod([.071*M,.52,.076],[.135*M,.07,.154],.011,6502442,"leather"),u.rod([.1*M,.51,.079],[.03*M,.361,.186],.0034,F.brass,"metal",5);u.dot(0,.357,.186,.031,F.brass),u.dot(0,.357,.207,.021,3899788,"glaze"),u.seal();let g=r?xn(s,a,.04,.572,-.106,1.44,.139,e,.7,.222):null;g&&(g.flag.rotation.y=G/2);let m=[-1,1].map(M=>{let w=o4(s,o,M),T=kp(s,o,M,!n&&M===1),E=(b,S,A=16,I=.88)=>s.mesh(o,s.cylinder(A,I),b,S);return{d:M,boot:w,hand:T,thigh:E(2106412,"cloth"),shin:E(h,"leather",16,1.222),knee:s.orb(o,0,0,0,.076,h,"leather"),shoulder:s.orb(o,0,0,0,.09,e,"cloth"),sleeve:tg(s,o,e,!1),elbow:s.orb(o,0,0,0,.091,e,"cloth"),cuff:tg(s,o,e,!0),strap:E(4860185,"leather",18,1)}}),x=n?Gi(s,o,{detail:!1}):null,v=new Z.Matrix4,y=m.map(()=>({hip:Ct(),knee:Ct(),ankle:Ct()}));function _(M,w=0,{stride:T=0,wind:E=.6,lean:b=0,raise:S=.11,look:A=0,nod:I=0,reach:N=null,arms:k=0,glow:O=1}={}){let B=w*mt,q=z(B),W=.928+.045*T*C(B)**2+.007*z(M*2.72);a.position.set(.038*C(B)*T,W,.008),a.rotation.set(b+.088*T,.14*q*T,-.053*C(B)*T),l.rotation.set(I+.044*z(M*1.47),A-.12*T*q,.026*z(M*1.76)),a.updateMatrix(),v.copy(a.matrix).invert(),g?.blow(M,E);for(let at of m){let st=at.d,ft=((w+(st<0?.5:0))%1+1)%1,Nt=(ft-.5)*2,Kt=ft<.5?0:C(G*Nt),se=Ct(.116*st,W,0),Ot=Ct(.124*st,.104+Kt*.195*T,(ft<.5?.323-1.292*ft:(Nt-.5)*.646-.08*C(mt*Nt))*T),nt=eg(se,Ot,.423+.029*Lt(T)),lt=y[st<0?0:1];lt.hip.copy(se).applyMatrix4(v),lt.knee.copy(nt).applyMatrix4(v),lt.ankle.copy(Ot).applyMatrix4(v),Oe(at.thigh,se,nt,.084),Oe(at.shin,Ot,nt,.066),at.knee.position.copy(nt),at.boot.position.copy(Ot),at.boot.rotation.set(Kt*(.51-.76*Nt)*T,.094*st,0);let Pt=Ct(.233*st+a.position.x,W+.457,.02+b*.34-.032*st*T*q),Rt=x&&st===1,V=Rt?Ct(.414,W-.052+S,.322-.136*T*q):Ct(st*(.319+.29*k),W-.082+Lt(q)*.037*T+k*.41,.049-.39*st*q*T);N&&st===1&&(V=Ct(...N));let ht=eg(Pt,V,.337,-1);ht.x+=.041*st,at.hand.position.copy(V),at.shoulder.position.copy(Pt),at.elbow.position.copy(ht),Oe(at.sleeve,ht,Pt,.086);let Vt=V.clone().lerp(ht,.212);if(Oe(at.cuff,Vt,ht,.067),Oe(at.strap,V,V.clone().lerp(ht,.255),.064),Rt){let D=.136*q*T+.035*C(M*1.8);x.root.rotation.set(D,.166*C(M),.021*z(M)),x.root.position.copy(V).sub(Ct(0,.489,0).applyEuler(x.root.rotation)),x.burn(M,O)}}c(M,q,E,T,y)}return _(0),{root:o,head:l,body:a,limbs:m,light:x,move:_}}function Op(s,t=!1){return s.geo("chain-link"+t,()=>{let e=t?16:7,n=Tt(e*2,i=>{let r=i%e/(e-1)*G+(i>=e?G:0);return[.269*z(r),.269*C(r)+(i>=e?-.301:.301),0]});return xl(n,.089,t?12:6,t?46:19,!0)})}function Ai(s,t,e,n,i=F.iron,r=!1){let o=Op(s,r),a=new Z.InstancedMesh(o,s.material("iron",i),e);a.frustumCulled=!1,t.add(a);let l=new Z.Object3D;function c(h,u,d=0,f=0,p=0){let g=m=>Ct(Xt(h[0],u[0],m)+p*C(G*m)*z(f+m*3),Xt(h[1],u[1],m)-4*d*m*(1-m),Xt(h[2],u[2],m)+p*C(m*G)*C(f+m*5));for(let m=0;m<e;m++){let x=g(m/e),v=g((m+1)/e),y=Ct().subVectors(v,x);l.position.copy(x).lerp(v,.5),l.scale.set(n,y.length(),n),l.quaternion.setFromUnitVectors(Ep,y.normalize()),l.rotateY(m%2*G/2+.34+.4*C(m*1.13+f*.27)),l.updateMatrix(),a.setMatrixAt(m,l.matrix)}a.instanceMatrix.needsUpdate=!0}return{mesh:a,stretch:c}}function vn(s,t,e,n=15129547,i=129){let r=s.geo("seabird-wings",()=>Ut(10,4,(d,f)=>{let p=C(d*G)**.56;return[d*.66,.11*p-.051*d*d,(-.093+.203*f)*(.75*p+.39)-.22*d*d]})),o=new Z.InstancedMesh(r,s.material("paper",n),e*2),a=new Z.InstancedMesh(s.dot,s.material("paper",n),e);t.add(o,a),o.frustumCulled=a.frustumCulled=!1;let l=Bt(i),c=Tt(e,d=>({a:l(0,mt),r:l(.42,1.6),h:l(-1,1),p:l(.69,1.18),size:l(.46,1.12)})),h=new Z.Object3D,u=new Z.Object3D;return h.add(u),(d,f,p,g,m,x,v,y=1,_=.23)=>{for(let M=0;M<e;M++){let w=c[M],T=w.a+d*_*w.p;We(h,f+C(T)*m*w.r,p+w.h*x+C(1.65*T)*x*.38,g+z(T)*v*w.r,y*w.size,y*w.size,y*w.size,.09*C(d*1.5+w.a),T+G*.5,-.34+.23*C(1.27*T)),h.updateMatrixWorld();let E=.14+.42*C(d*5.2*w.p+w.a);for(let b=0;b<2;b++){let S=b?1:-1;u.scale.set(S,1,1),u.rotation.z=S*E,u.updateMatrixWorld(),o.setMatrixAt(M*2+b,u.matrixWorld)}We(u,0,0,0,.043,.054,.21),u.updateMatrixWorld(),a.setMatrixAt(M,u.matrixWorld)}o.instanceMatrix.needsUpdate=a.instanceMatrix.needsUpdate=!0}}function ng(s,t,{length:e=200,z:n=-52,y:i=0,x:r=0,width:o=1.21,bridge:a=!0}={}){let l=s.batch(t);for(let c of[-1,1])l.box(r+c*o,i,n,.089,.121,e,F.silver,"metal"),l.box(r+c*o,i-.061,n,.164,.058,e,F.rust,"rust"),a&&(l.box(r+c*(o+.65),i-.42,n,.244,.624,e,7093798,"paint"),l.box(r+c*(o+.65),i-.711,n,.359,.097,e,F.iron,"metal"));for(let c=-e/2;c<e/2;c+=.71)l.box(r,i-.168,n+c,o*2+.68,.161,.221,4800824,"wood");if(a)for(let c=-e/2;c<e/2;c+=11.36){l.box(r,i-1.07,n+c,o*3.77,.734,.81,F.rust,"paint"),l.box(r,i-12.37,n+c,1.15,22.43,1.26,6575436,"stone");for(let h of[-1,1])l.rod([r,i-4.28,n+c],[r+1.78*h,i-.89,n+c],.17,F.iron),l.rod([r+1.83*h,i-.67,n+c],[r+1.83*h,i-2.02,n+c+5.68],.096,F.rust),l.rod([r+1.83*h,i-.67,n+c+11.36],[r+1.83*h,i-2.02,n+c+5.68],.096,F.rust)}l.seal()}function ig(s,t,e,n,i,r=1,o=12915719){let a=ut(t,e,n,i,0,r),l=ut(a,.081,1.166,0),c=s.cord(a,[[0,0,0],[-.033,.42,.014],[.124,.807,-.032],[.081,1.151,0]],.0081,4217875,"leaf",7,17),h=Tt(3,g=>{let m=s.geo("seedling-leaf",()=>Ut(12,24,(v,y)=>{let _=Pe(dt(0,C(G*y)),.687);return[y*.486,.167*y-.063*C(y*G*.78)-.024*Lt(v-.5)*_,(v-.5)*_*.154*(.87+.136*C(y*51))]})),x=s.mesh(a,m,7049499,"leaf",g*.041,.25+g*.214,0);return x.rotation.y=g*2.419,x}),u=s.geo("poppy",()=>Ut(26,14,(g,m)=>{let x=(g-.5)*2.021,v=C(m*G*.84),y=.011*C(x*8.2+2.34*m)+.007*z(x*19-2.36*m)+.003*C(x*31);return[C(x)*(.23*v+.057*m),.036*m+.067*m*m+y*m,z(x)*(.226*m)+.073*C(m*G*.86)]})),d=ve(s.u,"leaf",jt(o),{fragmentShader:Se.replace("// HOOK_SURFACE",`
    float vein=.62+.37*smoothstep(.0,.43,abs(sin(vUV.x*66.+w.x*.31)));
    base=mix(vec3(.036,.025,.016),base,smoothstep(.07,.26,vUV.y+.06*w.r));
    base*=vein*(.78+.58*w.r+.29*vUV.y);
    wrap=.29;
    glow=.238;
    rough=.491;
  `)}),f=Tt(7,g=>{let m=s.mesh(l,u,16777215,d);return m.rotation.order="YXZ",m.rotation.y=g*2.39,m.scale.setScalar(1-g*.058),m}),p=s.batch(l);p.dot(0,.046,0,.047,6509337,"leaf",1.31);for(let g=0;g<43;g++){let m=g*2.399,x=.046+.024*Lt(C(m*2.16)),v=.064+.032*Lt(z(g*.679));p.rod([0,0,0],[x*C(m),v,x*z(m)],.0014,2300175,"wood",4),p.dot(x*C(m),v,x*z(m),.005,1576984,"leather",1.47)}return p.seal(),{g:a,head:l,move(g,m=1,x=0){let v=gt(0,.719,m);c.scale.y=dt(.001,v),l.position.y=1.149*v,l.scale.setScalar(.024+.976*gt(.33,.816,m)),a.rotation.z=.086*C(g*2.144+e)+.06*z(g*1.467),a.rotation.x=-.019+.041*z(g*2.131+e),l.rotation.x=.867+.186*z(2.717*g)+.268*x,f.forEach((y,_)=>{y.rotation.x=-.877+_*.019+gt(.592,1,m)*(.821-_*.039)+.036*C(2*g+_)}),h.forEach((y,_)=>{y.scale.setScalar(dt(.001,gt(.076+_*.11,.611+_*.06,m))),y.position.y=(.25+_*.214)*v,y.rotation.z=.884*(1-v)+.184*C(g*2.19+_*5)})}}}function zp(s,t,{near:e=!1,sunset:n=!1}={}){let i=Bt(784679),r=(p,g)=>gt(1.3,9,Lt(p)+Lt(g)*.3)*(.67*C(p*.216)+.89*z(g*.163)+1.16*sn(p*.21,g*.093,3))+gt(6,52,-g)*(2.3+1.328*C(p*.39)),o=Ut(123,142,(p,g)=>{let m=181*(p-.5),x=110*(.21-g);return[m,r(m,x)-.056,x]});s.mesh(t,o,n?10052920:7766833,"stone");let a=s.geo("field-grass",()=>Ut(1,3,(p,g)=>[(p-.5)*(.044-.043*g),g,.147*g*g])),l=s.geo("field-flower",()=>Ut(16,3,(p,g)=>{let m=p*mt;return[.081*g*z(m),.781+g*.067+g*.017*C(5*m),g*.081*C(m)]},!0)),c=as.replace("  vW=(modelMatrix",`
    float wind=sin(p.x*.93+p.z*1.46-2.41*clockTime)+.71*cos(p.x*2.78-clockTime*3.6);
    p.x+=(.116+.496*wavePower)*vUV.y*vUV.y*wind;
    p.z+=.071*sin(p.x*1.882+clockTime*2.134)*vUV.y;
    vW=(modelMatrix`.replace("wavePower","spectrum.w*.34")),h=ve(s.u,"leaf",jt(16777215),{vertexShader:c}),u=s.batch(t),d=n?[11236655,8409636,7952673,11898428]:[5795873,4548894,10004270,6585374,3491089];for(let p=0;p<(e?12437:31581);p++){let g=i(),m=i(-1,1)*(1.861+g*g*33.72),x=i(-1,1)*(1.936+g*g*19.4)-g*g*14.3;if(e&&(m*m+x*x<.95||x>-.13&&Lt(m)<1.08)||!e&&(Lt(m-.91*C(x*.37))<i(.21,.626)||x>-.28&&x<4.2&&Lt(m-.776)<1.381))continue;let v=r(m,x)-.06,y=i(.24,.61)*(1+g*.616);if(u.put(a,i.pick(d),h,m,v,x,y*1.41,y,y,i(-.16,.34),i(0,mt),i(-.23,.13)),p%16===0){let _=y*1.15;u.put(l,i.pick([14882565,15152905,11340548,16766099]),h,m,v,x,_,_,_,i(-.021,.041),i(-.132,.136)),u.rod([m,v,x],[m,v+_*.79,x],.004,2704390,"leaf",4)}}if(!e)for(let p=0;p<896;p++){let g=i(-14,2.61),m=.91*C(g*.37)+i(-.61,.61),x=i(.014,.135);u.put(s.geo("pumice",()=>new Z.IcosahedronGeometry(1)),i.pick([8149048,8414534,11766353]),"stone",m,r(m,g)-.039,g,x,.5*x,x*1.48,i(-.26,.24),i(0,G))}u.seal();let f=s.batch(t);for(let p=0;p<3;p++){let g=Ut(194,9,(m,x)=>{let v=246*(m-.5),y=2+(5+7*p)*(.51+sn(m*18,1,6+p)*.633)+sn(m*28,7,p)*7+sn(m*119,3,p)*2.1;return[v,-2+x*y,-39-p*23+sn(m*16,3.7*x,p)*9.16-7*x]});s.mesh(t,g,p?3360596:4612438,"cliff")}Me(s,t,Tt(23,()=>[i(-69,67),i(3.7,8.73),i(-61,-27),i(19,48),i(3,7.1)]),13292746,.47);for(let p=0;p<8;p++){let g=-6-1.133*p,m=3-p*7.01,x=r(g,m);f.rod([g,x-.31,m],[g,x+5.11,m],.11,4667690,"wood"),f.box(g,x+4.75,m,2.13,.129,.145,F.iron,"metal");for(let v of[-1,1])f.dot(g+v*.764,x+4.87,m,.078,F.iron,"glaze",1.486),p>0&&Xe(s,t,[g+v*.764,x+4.931,m],[g+1.133+v*.764,r(g+1.133,m+7.01)+4.931,m+7.01],.98,.014)}return f.seal(),be(s,t,"dust",{tint:16771240,opacity:.69,speed:.69,wind:1.449,size:.023,count:724}),{level:r}}function sg(s,t){let e=zp(s,t),n=Ve(s,t,{carry:!1}),i=vn(s,t,71,2762014),r=Bt(1497),o=Tt(11,l=>ig(s,t,l?.427+r(1.04,4.12)*r.sign():.897,0,l?r(-3.81,-.047):.491,l?r(.39,.86):.82,r.pick([15148041,11471107,15286793]))),a=xn(s,t,-5.898,4.47,2.9,2.16,.133,15152138,.5,.23);return l=>{let{t:c,shot:h}=l,u=2.132-.924*c,d=.91*C(u*.37);n.root.position.set(d,e.level(d,u),u),n.root.rotation.y=G+.219*z(u*.37),n.move(c,l.beat*.5,{stride:.79,wind:.74,nod:.053}),o.forEach((f,p)=>{let g=l.eventsAt(l.seconds-.021*p).low,m=g.age<1.15?g.strength*C(g.age*10.6)*Be(-g.age*4.5):0;f.move(c+p,1,m*(l.still?.21:1))}),a.blow(c),i(c,1,10,-36,15,3.16,12,.77,.317),le(l,"sun",{sun:[.765,.441,-.941],shadow:[d,.51,u,5],density:.021,ev:.86,ambient:.51,lapse:.009,rays:.084,veil:.553,sunlight:4.87,bloom:.11}),h==="poppies"?It(l,39,[[1.213,.941,1.481,.893,.973,.478,.057],[.914,.826,1.842,.887,.929,.452,-.061],[1.56,1.064,2.741,.61,1.051,-1.617,-.011]],.018,.995+l.u*.694+gt(.29,.81,l.u)*3.2):It(l,44,[[.37,1.007,2.74,-.316,1.36,-6.59,-.027],[2.663,1.566,3.438,-2.61,2.164,-9.14,0],[7.611,3.466,4.136,-2.468,2.335,-10.34,.014]],.0016)}}function rg(s,t){zp(s,t,{near:!0});let e=Gi(s,t,{detail:!0});e.root.position.set(-.177,.013,-.13),e.root.rotation.z=.241,e.handle.rotation.x=.413,e.glassMesh.visible=!1,e.light.visible=!1,e.burn(0,0);let n=ig(s,t,.033,.003,.089,.277,14034699);s.mesh(t,Ut(39,37,(a,l)=>[1.621*(a-.5),-.036+.044*sn(a*7,l*8),1.471*(.5-l)]),4470050,"stone");let i=s.batch(t),r=Bt(71361),o=s.geo("ruby",()=>new Z.OctahedronGeometry(1));for(let a=0;a<470;a++){let l=r(-.68,.62),c=r(-.47,.63),h=r(.001,.029);i.put(o,r.pick([8611645,5390899,7426106,11246446]),"stone",l,-.008,c,h,h*.881,h*1.572,r(0,G),r(0,mt))}for(let a=0;a<31;a++)i.put(o,6905666,"glass",r(-.175,.091),.003,r(-.043,.146),r(.003,.031),.007,r(.004,.042),.136,r(0,G));for(let a=0;a<323;a++){let l=r(-.821,.689),c=r(-.671,.417);c>-.21&&Lt(l)<.271||i.put(s.geo("seed-grass",()=>Ut(1,4,(h,u)=>[(h-.5)*.076*(1-u),u,.272*u*u])),5603879,"leaf",l,-.01,c,.071,r(.074,.226),.142,r(-.37,.4),r(0,mt))}return i.seal(),a=>{let{t:l,u:c,shot:h}=a;le(a,"grass",{sun:[.43,.318,-1],density:.054,shadow:[0,.163,0,.52],ev:.777,veil:.517,bloom:.191,ambient:.56,sunlight:5.83}),a.camera.near=.007;let u=a.rhythm.mid,d=u.age<1.15?u.strength*C(u.age*11)*Be(-u.age*3.16):0;n.move(l,gt(1.214,10.316,l),d*(a.still?.21:1)),h==="relic"?It(a,32,[[.326,.253,.719,-.116,.267,-.08,-.094],[.189,.189,.614,-.146,.166,-.033,.062],[.054,.071,.528,-.032,.139,0,.033]],.013):It(a,28,[[.211,.184,.533,.051,.156,.068,-.021],[.146,.282,.511,.047,.313,.089,.02],[-.052,.247,.693,.063,.314,.076,0]],.021)}}function og(s,t){zp(s,t,{near:!0,sunset:!0});let e=ut(t,0,1.362,0,-.021);s.block(e,0,0,0,3.44,1.13,.082,2238762,"paint",!0);for(let r of[-1,1]){s.block(e,r*1.394,-.739,-.07,.093,2.71,.129,3023904,"rust"),s.block(e,0,.555*r,.06,3.467,.031,.061,F.brass,"metal");for(let o of[-.49,.49])s.drum(e,r*1.624,o,.074,.022,.027,F.brass,"metal",8).rotation.x=G/2}Rn(s,e,"\u30D1\u30EC\u30FC\u30C9",0,.133,.049,2.658,.618,{ground:"#122126",ink:"#f5e1b4",trim:!1,light:.467}),Rn(s,e,"\uFF30\uFF21\uFF32\uFF21\uFF24\uFF25",0,-.311,.05,1.33,.143,{ground:"#122126",ink:"#d9933a",trim:!1,light:.598});let n=xn(s,e,1.512,.336,.107,1.632,.117,11934477,.37,.18),i=vn(s,t,21,3548439);return r=>{le(r,"dusk",{sun:[.739,.223,-.91],shadow:[0,1.38,0,4.16],density:.018,ev:.813,veil:.51,bloom:.116}),n.blow(r.t*.71),i(r.t,3,7,-32,10,2.3,8,1.43,.236),Qt(r,0,[.26,3.28,.81],16761715,.61,.42),r.fx.fade=1-.83*gt(.691,1,r.u),It(r,34,[[.439,1.092,3.76,0,1.334,.061,.046],[0,1.39,4.383,0,1.38,.031,0]],.0072)}}var ag=`
uniform vec4 sea;
float swell(vec2 p) {
  float a=clockTime*sea.w;
  return sin(p.x*.77+p.y*.43+a*1.21)*.56+cos(p.y*.33-p.x*.48+a*.93)*.53
    +sin(p.x*1.319+p.y*1.563-a*1.36)*.2+sin(p.y*3.75-p.x*.48+a*2.1)*.11;
}`,a4=`
uniform float clockTime;
varying vec3 here;
varying float depthZ;
`+ag+`
void main(){
  vec4 p=modelMatrix*vec4(position,1.);
  p.y+=sea.x*swell(p.xz);
  here=p.xyz;
  vec4 eye=viewMatrix*p;depthZ=-eye.z;
  gl_Position=projectionMatrix*eye;
}`,c4=cs+ag+`
uniform mat4 reflected;
uniform float level;
uniform sampler2D image;
uniform vec3 pigment;
varying vec3 here;
varying float depthZ;
float circles(vec2 p) {
  vec2 cell=floor(p);
  float t=fract(hash(cell+23.)+clockTime*1.56);
  vec2 o=(vec2(hash(cell),hash(cell-43.))-.5)*.25;
  float d=length(fract(p)-.5-o);
  float delta=d-t*.36;
  return cos(delta*94.)*exp(-abs(delta)*42.)*sin(t*PI);
}
float ripples(vec2 p){
  vec2 scroll=vec2(clockTime*sea.w*.046,-clockTime*sea.w*.024);
  float d=texture2D(grit,p*vec2(.067,.263)+scroll).r;
  d+=texture2D(grit,vec2(.118,.63)*p.yx*.72-scroll*.6).g*.87;
  d+=texture2D(grit,p*vec2(.32,1.1)-scroll).b*.22;
  return d;
}
void main(){
  vec3 view=normalize(cameraPosition-here);
  vec2 p=here.xz;
  float k=.04;
  float center=swell(p);
  vec2 grad=(vec2(swell(p+vec2(k,0.)),swell(p+vec2(0.,k)))-center)/k*sea.x;
  float r=ripples(p);
  if(sea.z>.01 && depthZ<56.) r+=sea.z*(circles(p*2.12)+circles(p*1.37+.23))*(1.-smoothstep(21.,48.,depthZ));
  vec3 n=normalize(vec3(-grad.x,1.,-grad.y));
  n=bump(n,here,r,sea.y*.039);
  vec3 mirrorDir=reflect(-view,n);
  vec4 ref=reflected*vec4(here.x,level,here.z,1.);
  vec2 uv=ref.xy/ref.w*.5+.5;
  uv+=vec2(n.x*.062,n.z*.158)*clamp(1.-view.y*.32,.5,1.);
  vec3 reflection=texture2D(image,clamp(uv,.001,.999)).rgb;
  float edge=min(min(uv.x,uv.y),min(1.-uv.x,1.-uv.y));
  reflection=mix(skybox(mirrorDir,.23),reflection,smoothstep(-.02,.015,edge));
  float fresnel=pow(1.-sat(dot(view,n)),3.8);
  float sh=shadeAt(here,n);
  float foam=smoothstep(1.18,1.72,center+.16*r)*min(1.,sea.x*3.);
  vec3 base=pigment*(.25+skyLux)*(.69+.33*r+.31*sh);
  vec3 col=mix(base,reflection,.32+.66*fresnel)+foam*(.12+.68*skyLux);
  float spec=max(0.,dot(sunVec,mirrorDir));
  col+=sunLux*(pow(spec,346.)*.64+pow(spec,64.)*.069)*sh;
  for(int j=0;j<4;j++){
    vec4 light=lamps[j];
    if(light.w<0.)continue;
    vec3 l=light.xyz-here;
    vec3 gleam=power[j]/(light.w*light.w+dot(l,l));
    col+=gleam*(.036+.29*pow(max(0.,dot(normalize(l),mirrorDir)),27.));
  }
  gl_FragColor=vec4(fogged(col,here,depthZ),1.);
}`;function yn(s,t,{y:e=0,range:n=550,wave:i=.14,ripple:r=.82,rain:o=0,color:a=1791838,speed:l=1,x:c=0,z:h=0}={}){let u="ocean"+n,d=m=>Math.sign(m)*n*(.024*Math.abs(m)+.976*Math.pow(Math.abs(m),2.9)),f=s.geo(u,()=>Ut(146,146,(m,x)=>[d(2*m-1),0,d(1-2*x)])),p=new Z.ShaderMaterial({vertexShader:a4,fragmentShader:c4,uniforms:{...s.u,reflected:Gt(new Z.Matrix4),image:Gt(null),sea:Gt(new Z.Vector4(i,r,o,l)),pigment:Gt(jt(a)),level:Gt(e)},side:Z.DoubleSide}),g=new Z.Mesh(f,p);return t.add(g),g.layers.set(2),g.frustumCulled=!1,g.position.set(c,e,h),g.renderOrder=3,m=>(m.water=g,g)}function l4(s,t,e){let n=ut(t,0,.29,0),i=s.batch(n),r=Bt(8352);n.scale.y=.81;let o=wl(s,.065,.39),a=[4867392,8021586,3487288,4145987,5521717],l=ut(n);for(let h=0;h<(e?137:67);h++){let u=r(0,mt),d=Ne(r()),f=1.08+z(u)*d*5.2,p=C(u)*d*1.58,g=r(.22,.74),m=r(.46,1.77)+r(.57,3.56)*(1-d),x=1.38-.31*f*f/24-.13*Lt(p),v=r.pick(a);i.box(f,x+m/2,p,g,m,g*.91,v,o),i.box(f,x+m,p,g*1.053,.063,g*.984,2170140,"metal"),h%3===0&&(i.put(s.cylinder(10,.49),F.rust,"rust",f,x+m+.341,p,g*.166,.73,g*.166),i.dot(f,x+m+.721,p,.016,F.amber,"neon")),h%6===0&&i.box(f,x+m-.31,p,g*1.16,.062,g*1.07,F.brass,"paint"),h%10===0&&Gn(i,f,x+m,p,r(.43,1.62),r,5457206)}for(let h=0;h<19;h++){let u=r(-3.82,5.88),d=r.pick([-1.28,1.25])+r(-.21,.21);Ar(i,u,1.22-.26*u*u/23,d,r(.37,.69),r(.46,.89),.39,r.pick(a),!0)}for(let h of[-2.21,3.51])for(let u=0;u<4;u++){let d=(u-1.5)*.386,f=1.59+C(u+6*h)*.45;i.put(s.cylinder(17,.9),4666921,"metal",h,3.5+f/2,d,.11,f,.11);for(let p=0;p<4;p++)i.put(s.cylinder(12),3218451,"metal",h,3.88+.113*p,d,.127,.064,.127);i.put(s.cylinder(18),10513204,"metal",h,3.51+f,d,.139,.068,.139)}i.box(.7,2.2,0,8.89,.226,3.28,3749172,"paint");for(let h=0;h<=52;h++){let u=-3.57+h*.168;i.box(u,2.29,1.673,.029,.344,.055,F.iron,"paint"),h%2===0&&i.dot(u,2.196,1.69,.029,16751928,"neon")}for(let h of[-1,1])for(let u=0;u<2;u++)i.box(.701,2.34+u*.117,h*1.668,8.9,.028,.04,F.brass,"iron");i.box(.92,3.38,-.02,1.57,2.32,1.47,4405042,o),Ds(s,n,.91,4.35,-.04,.326,4),Gn(i,-1.02,3.31,-.15,2.66,r),Gn(i,4.73,2.21,.28,1.844,r);for(let h of[-1,1])for(let u=0;u<3;u++){let d=h===-1?-3.1:4.83;Xe(s,n,[.9,7.18-u*.33,0],[d,3.32-u*.36,.48+h*.3],.79,.016,F.dark,.096),Xe(s,n,[.8,5.43-u*.29,.02],[d,2.34,1.48],.55+u*.19,.011,F.dark)}i.seal();let c=[];for(let h=0;h<9;h++){let u=[-3.62,-2.21,-.87,.9,1.42,2.84,3.86,4.73,5.41][h],d=[2.89,5.05,4.866,7.89,4.76,4.423,4.96,4.45,3.15][h],f=h%3*.29+.029;s.rod(n,[u,d-.833,f],[u,d+.13,f],.016,F.brass);let p=xn(s,n,u,d,f,r(.59,1.26),r(.076,.168),12591882,h,.145);p.flag.rotation.y=G,c.push(p)}return h=>c.forEach(u=>u.blow(h,.8))}var Bp=[[.043,.076,.034],[.063,1.36,1.61],[.084,1.771,2.173],[.08,1.986,2.38],[0,2.213,2.567],[-.033,2.326,2.68],[-.073,2.269,2.54],[-.17,2.094,2.33],[-.218,1.896,1.9],[-.29,1.6,1.54],[-.309,1.298,1.16],[-.328,.984,.81],[-.251,.699,.541],[-.129,.54,.38],[.012,.432,.327],[.144,.053,.049]],h4=Se.replace("// HOOK_SURFACE",`
  float u=vUV.x,a=vUV.y*6.2831853;
  float line=cos(a)+.254-.154*smoothstep(.15,.36,u)+.039*sin(21.*u);
  float boundary=line+.076*(w.g-.5)+.037*(grit3.r-.5);
  float cream=1.-smoothstep(-.116,.013,boundary);
  float spot=texture(field,p*1.48).g;
  float marks=smoothstep(.68,.77,spot+.159*patchValue);
  vec3 blue=vec3(.015,.046,.061)*(.54+.63*w.r+.73*patchValue);
  blue+=vec3(.046,.065,.074)*marks;
  float age=texture(field,p*.52).g;
  blue+=.067*smoothstep(.67,.8,age+.11*pits);
  base=mix(blue,vec3(.52,.51,.423)*(.84+pits*.47+f*.48),cream);
  float seam=cos(a)+.189+.051*sin(u*17.24)+.047*smoothstep(.14,.29,u);
  float corner=1.-smoothstep(.216,.273,u);
  float lip=exp(-abs(seam)*36.)*corner;
  base=mix(base,vec3(.0018,.0032,.0052),lip);
  base+=vec3(.061,.081,.079)*exp(-abs(seam+.071)*31.)*corner;
  float pleat=sin(a*71.+.33*sin(u*26.));
  float ribs=cream*(1.-smoothstep(.34,.68,u));
  base*=1.-ribs*(.16+.29*smoothstep(.23,.85,pleat));
  height=(w.g+.28*grit3.r)+.971*pleat*ribs-14.*lip;
  rough=.26+.19*f+.07*cream;
  relief=.026;
`.replaceAll("patchValue","texture(field,p*.059).y"));function Ls(s,t,{city:e=!0,detail:n=!0,bridle:i=!1,baby:r=!1}={}){let o=ut(t),a=ut(o),l=n?108:68,c=n?60:36,h=Ut(l,c,(I,N)=>[I,N,0]),u=s.mesh(a,h,16777215,ve(s.u,"skin",jt(1328210),{fragmentShader:h4})),d=Tt(l+1,I=>{let N=I/l,[k,O,B]=Cn(Bp,N),q=Ne(dt(0,N/.094)),W=gt(.034,.094,N);return[k,Xt(.078+1.48*q,O,W),Xt(.026+1.83*q,B,W)]}),f=Tt(c+1,I=>({a:mt*I/c,c:z(mt*I/c),s:C(mt*I/c)})),p=ut(a),g="leviathan-iris-v3";if(!s.tools.has(g)){let I=Se.replace("// HOOK_SURFACE",`
      vec2 offset=vec2(-cos(vUV.x*2.*PI)*sin(PI*vUV.y),-cos(PI*vUV.y))-.021;
      float r=length(offset);
      float a=atan(offset.y,offset.x);
      vec2 polar=vec2(.5+a*.15915,r);
      float fibres=texture2D(grit,polar*vec2(5.16,.18)).b;
      float filaments=texture2D(grit,polar*vec2(9.71,.39)+fibres*.009).r;
      float furrow=sin(174.*a+7.*r+fibres);
      float root=smoothstep(.71,.94,r);
      float iris=smoothstep(.0,.61,r);
      float ring=exp(-abs(.58+.026*sin(a*21.)-r)*39.);
      float tint=fibres*.62+.68*filaments+.15*furrow;
      base=mix(vec3(.96,.469,.07),vec3(.146,.051,.009),iris);
      base*=max(.036,tint+.8*ring);
      base=mix(base,vec3(.007,.012,.016),root);
      vec2 pupil=offset-vec2(-.036,.028);
      float centre=length(pupil*vec2(.92,1.39));
      base=mix(vec3(.001,.002,.003),base,smoothstep(.435,.472,centre));
      glow=.56+.27*ring;
      height=.0;
      metal=.016;
      rough=.139;
    `).replace("// HOOK_SHADE",`
      float catchLight=length((offset-vec2(-.295,.367))*vec2(.79,1.21));
      col+=vec3(1.06,1.46,1.76)*exp(-22.*catchLight)*5.;
      col+=vec3(.63,.81,.91)*.28*exp(-49.*abs(offset.y-.38+.24*offset.x*offset.x))*exp(-1.7*length(offset));
      col+=vec3(.31,.117,.024)*max(.0,1.-length(offset-vec2(.37,-.216))*2.86);
    `);s.tools.set(g,ve(s.u,"glaze",jt(6240025),{fragmentShader:I})),s.tools.get(g).userData.print="iris"}let m=[],x=[],v=ut(a,-10,0,0),y=s.batch(p),_=Bt(231),M=s.geo("whale-wing",()=>Ut(35,24,(I,N)=>{let k=mt*N,O=Ne(dt(0,C(I*G)))**.82,B=(1.18-.42*I)*O*(1+.078*C(I*G*13));return[-3.85*I+z(k)*B+.661*O,-.47*I+.161*O+.209*O*C(k),5.087*I]},!0)),w=s.geo("whale-fluke",()=>Ut(40,21,(I,N)=>{let k=mt*N,B=1.294*C(I*G)**.66+.57*(1-I);return[-.16-I*2.217+.392*C(I*6.8)+z(k)*B,.119*(1-I)+.1*C(G*I)+C(k)*(.32-.212*I)*Ne(1-I),I*4.19]}));for(let I of[-1,1]){let N=ut(a,2.66,-.85,I*1.896),k=ut(v),O=s.mesh(N,M,6057068,"skin");O.scale.z=I,s.mesh(k,w,1916492,"skin").scale.z=I,x.push({wing:N,fluke:k,d:I});let B=ut(p,5.77,-.016,I*2.418,I<0?G:0);B.rotation.y+=I*.113,s.orb(B,0,0,0,.418,729123,"skin",.68,.385);let q=s.orb(B,.007,.002,.071,.154,1514008,"glaze",.89,.88);if(s.mesh(B,s.ball,16777215,s.tools.get(g),.002,.011,.173,.111,.094,.057),s.cord(B,[[-.234,-.056,.11],[-.084,-.122,.156],[.056,-.132,.158],[.173,-.096,.149],[.269,-.027,.098]],.029,2372664,"skin"),n)for(let at=0;at<4;at++){let st=-.44+at*.021,ft=-.067-at*.061;s.cord(B,[[st,ft,.004],[st+.219,ft-.052,.116],[st+.36,ft-.137,.137],[st+.617,ft-.062,.09]],.011,1454391,"skin")}let W=s.cord(B,[[-.302,-.02,.103],[-.184,.122,.137],[-.03,.159,.164],[.119,.129,.173],[.25,.014,.136]],.048,2110264,"skin");if(m.push({eye:B,eyelid:W}),n)for(let at=0;at<123;at++){let st=_(.045,.31),ft=_(.76,2.12),[Nt,Kt,se]=Cn(Bp,st),Ot=_(.008,.041);y.dot(10.87-21.78*st,Nt+z(ft)*Kt,I*(se+.012)*C(ft),Ot,_.pick([8360075,2372661,3754832]),"skin",.66,.66)}}y.seal();let T=s.mesh(a,s.geo("dorsal",()=>Ut(17,12,(I,N)=>{let k=1-N;return[(I-.5)*2.56*k-1.26*N*N,.87*N+.62*C(G*N*.67),.165*C(G*I)*k]})),1652545,"skin",-4.96,1.03,0),E=ut(o),b=[];if(i)for(let I of[-2.03,3.83]){let N=ut(E,I,.01,0),[,k,O]=Cn(Bp,(10.87-I)/21.78);for(let B of[-1,0,1])s.rim(N,B*.169,0,0,1,.034,B?F.brass:F.iron,"metal",72).scale.set(O*1.08,k*1.054,1.5),N.children.at(-1).rotation.y=G/2;for(let B of[-1,1])s.block(N,0,-.22,B*(O*1.072),.69,.46,.126,F.brass,"paint",!0),s.rim(N,0,-.284,B*(O*1.103),.153,.28,F.iron,"metal",22);b.push(N)}let S=e?l4(s,o,n):null;function A(I,N=1,k=0,O=0){let B=st=>gt(.39,1,st)*(1.89*C(I*1.136-st*6.21)*N+.58*k),q=st=>gt(.49,.97,st)*.68*C(I*.819-st*4.18)*N,W=1+.018*C(I*1.4)+.038*k,at=d.map(([st,ft,Nt],Kt)=>[st+B(Kt/l),ft*W,Nt,q(Kt/l)]);An(h,l,c,(st,ft,Nt,Kt)=>{let{c:se,s:Ot}=f[Kt],[nt,lt,Pt,Rt]=at[Nt];return[10.87-21.78*st,nt+lt*se,Rt+Pt*Ot]}),v.position.set(-10.11,B(.962),q(.962)),v.rotation.z=-.38*z(I*1.136-5.76)*N,T.position.y=1.03+B(.725);for(let{wing:st,fluke:ft,d:Nt}of x)st.rotation.x=Nt*(.53+.31*C(1.25*I+.78)*N+.141*k),st.rotation.y=Nt*(.051+.137*C(I*1.25)*N),ft.rotation.x=-Nt*(.093+.119*C(I*1.136-.3)*N);for(let{eyelid:st}of m)st.position.y=-.11*(1-gt(.016,.26,Lt((I+1)%8-5.8)));for(let[st,ft]of b.entries())ft.position.y=-O*O*48,ft.rotation.z=(st?1:-1)*O*1.54,ft.scale.set(1,1+O*1.62,1+O),ft.visible=O<1;S?.(I)}return A(0),{root:o,tube:a,eyes:m,tail:v,swim:A,gear:E}}function Vp(s,t,e,n,i,r,o,a=1){let l=s.geo("cascade"+a,()=>Ut(15,25,(u,d)=>{let f=d*d;return[(u-.5)*(1+d*.51)+.034*C(21*u+d*3+a),-f,.127*C(u*21)+d*.91+.32*f]})),c=new Z.ShaderMaterial({uniforms:{...s.u},side:Z.DoubleSide,transparent:!0,depthWrite:!1,vertexShader:as.replace("vW=(modelMatrix",`
      p.x+=vUV.y*vUV.y*.261*sin(3.1*vUV.y+clockTime*1.73);
      p.x+=.051*sin(vUV.y*14.-clockTime*5.1+vUV.x*31.)*vUV.y;
      p.z+=(.186*sin(clockTime*1.7+vUV.y*11.)+.18*pulse.x)*vUV.y;
      vW=(modelMatrix`),fragmentShader:cs+`
      varying vec2 vUV;
      varying vec3 vW;
      varying float vD;
      uniform vec3 pigment;
      void main(){
        vec2 u=vUV;
        vec2 q=u*vec2(3.8,.78)-vec2(0.,clockTime*.81);
        float a=texture2D(grit,q).g*.48+texture2D(grit,q*.42).r*.61;
        float b=texture2D(grit,q*vec2(.83,1.416)).r;
        float edge=smoothstep(.0,.171,min(u.x,1.-u.x));
        float veins=texture2D(grit,vec2(u.x*4.6,u.y*1.91-clockTime*1.788)).b;
        float foam=smoothstep(.341,.84,a+.12*b+.23*(veins-.5));
        float brightness=.44+foam*.93+.26*b;
        vec3 water=vec3(.66,.94,.98)*brightness;
        float spray=texture2D(grit,vec2(u.x*2.9,u.y*.29-clockTime*.47)).g;
        float thread=texture2D(grit,vec2(u.x*8.3,u.y*.736-clockTime*1.024)).r;
        float f=edge*max(.18,foam+spray*.51+thread*.43-.32)*(1.-smoothstep(.23,.99,u.y))*.82;
        water*=.67+.54*thread+.23*veins+.137*pulse.z;
        gl_FragColor=vec4(fogged(water,vW,vD),f);
      }`});c.forceSinglePass=!0;let h=s.mesh(t,l,16777215,c,e,n,i,r,o,r);return h.renderOrder=11,h}function u4(s,t,e){let n=Bt(7195),i=new Z.Float32BufferAttribute(new Float32Array(e*3),3),r=new Z.BufferGeometry;r.setAttribute("position",i);let o=Tt(e,()=>[n(-1,1),n(0,mt),n(.11,1),n(.3,1.1),n()]),a=new Z.Points(r,new Z.ShaderMaterial({transparent:!0,depthWrite:!1,vertexShader:`
      varying float alpha;
      void main(){
        vec4 p=modelViewMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*p;
        gl_PointSize=clamp(96./max(1.,-p.z),1.,20.);
        alpha=smoothstep(-.13,.41,position.y)*(.47+.39*sin(position.z*7.49+position.x*21.));
      }`,fragmentShader:`varying float alpha;
      void main(){float w=1.-smoothstep(.04,.5,length(gl_PointCoord-.5));gl_FragColor=vec4(.91,1.,1.,alpha*w);}`}));return a.layers.set(1),a.frustumCulled=!1,a.renderOrder=18,t.add(a),(l,c,h,u)=>{for(let d=0;d<o.length;d++){let[f,p,g,m,x]=o[d],v=Nn(x+l*.594),y=h*(.56+m*.43+v*.91),_=v*(1-v)*4*(u*g+1.17);i.setXYZ(d,c+h*f*1.71+z(p)*y,_-.071,C(p)*y)}i.needsUpdate=!0}}function lg(s,t){let e=Ls(s,t,{city:!0,detail:!0}),n=yn(s,t,{range:830,wave:.319,color:739403,ripple:1.339,speed:1.2}),i=u4(s,t,6921),r=Bt(31593),o=Me(s,t,Tt(44,()=>[r(-12,12),r(-.71,3.96),r(-7,7),r(5,19),r(3,9)]),10012911,.657,.357),a=Tt(16,c=>Vp(s,t,0,0,0,r(.661,3.001),r(14,26),c+1)),l=vn(s,t,163,990767);return Ei(s,t,{w:441,count:54,z:-126,h:41,y:-10,light:.17,rows:1}),be(s,t,"rain",{range:39,count:1471,opacity:.193,speed:-14}),c=>{let{t:h,shot:u}=c,d=u==="flukes",f=17.21-h*5.393,p=-10.641+3.716*h,g=.49+.306*C(h*.411);le(c,"storm",{density:.0038,sunlight:4.8,sun:[-.161,.343,-1],ev:.684,shadow:[0,14,0,42],rays:.099,veil:.276,bloom:.193}),s.u.sunLux.value.setHex(16764299).multiplyScalar(6.71),s.u.lowerSky.value.setHex(16757633),s.u.cloudBase.value.setHex(1454916),We(e.root,h*1.11-2.51,p,-1.7,2.813,2.813,2.813,-.095,.213,g);let m=((c.beat-472)*mt/8+.962*6.21-G/2)/1.136;e.swim(m,1.12,.18+.21*c.audio.voice),a.forEach((y,_)=>{let M=_/15,w=Xt(-9.77,8.773,M),T=(_%2?1:-1)*(1.311+1.22*C(G*M));y.position.copy(e.root.localToWorld(Ct(w,-.37,T))),y.visible=y.position.y>0,y.scale.y=1.73*dt(.13,y.position.y)+1.166,y.scale.x=(.49+1.58*Lt(C(18*M)))*(.918+.213*z(h*2.63+_)),y.scale.z=y.scale.x*(_%2?1:-1)});let x=c.rhythm.low,v=x.age<.57?x.strength*C(9.1*x.age)*Be(-x.age*5.7)*(c.still?.14:1):0;i(h,f,7.1,4.39+1.23*c.hit+2.91*v),o.position.x=f,o.scale.y=.82+.23*c.kick+.49*v,l(h,3,11+h*1.94,3,39,7,14,.95,.156),n(c),d?It(c,59,[[-48.1,6.431,20,-19,3.18,1,-.121],[-41,3.41,17.768,-18,5.38,1.33,-.162],[-33.673,5.51,19.16,-12,14.28,-3,-.349]],.0014):It(c,53,[[14,.94,24,17,3,-.17,-.123],[19.151,1.41,32,8.71,9.607,.018,.068],[17.91,5.13,38,5.81,15.83,-.711,.213],[-3.5,11.71,38.4,2.45,18.72,0,.046]],.0012)}}function cg(s,t=16777215){let e="uplift-basalt-"+t;if(s.tools.has(e))return s.tools.get(e);let n=ve(s.u,"cliff",jt(t),{fragmentShader:Se.replace("// HOOK_SURFACE",`
      vec3 saddle=p;
      saddle.y+=.038*p.x-.054*p.z+.368*f+.079*pits;
      vec4 beds=texture(field,saddle*vec3(.094,.741,.071));
      vec4 flutes=texture(field,(p+.147*w.yzx)*vec3(.361,.038,.361));
      float laminae=texture(field,saddle*vec3(.31,2.4,.33)).r;
      float vein=saddle.y*.77+.118*beds.r-.11*flutes.r;
      float line=abs(fract(vein)-.5);
      float split=1.-smoothstep(.009,.041+.024*grit3.r,line);
      split*=1.-smoothstep(.03,.26,fwidth(vein));
      float gully=1.-smoothstep(.073,.376,flutes.r+.18*pits);
      float runoff=smoothstep(.45,.817,flutes.g+.18*w.b);
      float lichen=smoothstep(.25,.91,n.y+.54*f+.47*pits+.58*flutes.b);
      vec3 shale=mix(vec3(.57,.663,.714),vec3(1.31,1.04,.811),beds.r);
      base*=shale*max(.14,.34+.78*laminae+.59*flutes.b+.34*pits);
      base*=1.-.59*gully-.224*runoff;
      base=mix(base,vec3(.046,.089,.022)*(.71+.53*grit3.b),lichen*.873);
      base*=1.-.69*split;
      height=.51*w.g+.21*grit3.g+.22*beds.g+.148*laminae-.33*split-.56*gully;
      rough=mix(.89,.337,runoff*(1.-lichen));
      relief=.126;
    `)});return s.tools.set(e,n),n}function d4(s,t,e){return s.geo("outcrop-"+t+"-"+e,()=>Ut(e?17:9,e?9:4,(n,i)=>{let r=n*mt,o=z(r),a=C(r),l=sn(3.73*o,3.73*a,t)-.5,c=sn(11.6*o+i*2.1,11.6*a-3.1*i,t+17)-.5,h=Pe(dt(0,C(G*i)),.293),u=h*(.916+.323*l+.22*c+.068*C(i*19+t));return[o*u+.16*(i-.5),i-.5+h*(.049*l+.043*c+.051*o),a*u]},!0))}function f4(s,t,e,n=1){let i=Bt(5921+e),r=ut(t),o=e<6,a=cg(s),l=Ut(o?154:52,o?49:16,(d,f)=>{let p=d*mt,g=z(p),m=C(p),x=sn(g*6,m*6,e*1.75)-.5,v=sn(g*15+f*.9,m*15-f,e+8)-.5,y=.162*C(61*f+1.47*g+2.12*m)+.19*sn(g*3+f*21,m*4+f*9,e+4),_=(7.09-4.51*Pe(1-f,1.489)+.429*z(5*p)+.81*x+.72*v+y)*gt(0,.19,f),M=-11.11*(1-f)+C(f*G)*(1.56*x+.294*v);return[_*g+.316*C(5*f),M,_*m]},!0);s.mesh(r,l,16777215,cg(s,7363146));let c=Tt(5,d=>d4(s,d,o)),h=s.batch(r);h.put(s.cylinder(33),5133105,"cliff",0,-.28,0,7.336,.66,7.336);for(let d=0;d<46;d++){let f=i(0,mt),p=i(5.21,7.4),g=i(.921,6.116);h.put(c[d%5],6443845,a,p*z(f),-g*.49,p*C(f),i(.38,.78),g,i(.49,.96),i(-.12,.114),f,i(-.15,.15)),h.put(c[(d+1)%5],4477740,"leaf",p*z(f),.168,p*C(f),.58,.783,.593)}let u=s.geo("island-vine",()=>Ut(3,19,(d,f)=>[(d-.5)*.039*(1-f)*(.87+.33*z(49*f))+.031*C(11*f),-f*1.52,.041*z(f*4)]));for(let d=0;d<(o?133:29);d++){let f=c[d%5],p=i(0,mt),g=i(0,.961),m=7.16-Pe(g,1.5)*4.51,x=i(.331,1.39),v=z(p)*m,y=C(p)*m,_=-g*9.8;if(h.put(f,i.pick([7890778,5526362,8155495,5325624]),a,v,_,y,x,x*i(1.7,4.18),x*i(.72,1.36),i(-.23,.21),p),e<6&&d%5===0&&(h.rod([v,_,y],[v+i(-1.41,.93),_-i(1.94,9.1),y+i(-1.21,1.21)],i(.026,.12),6636340,"rust",6),h.put(c[(d+3)%5],6444616,a,v,-1.89,y,.526,i(3.4,8.1),.513,.086,p)),d<64){let M=7.28*z(p),w=7.28*C(p);h.put(f,i.pick([6449185,3563833,8357177]),"leaf",M,.116,w,.876,i(.367,1.186),.77,0,p),h.put(u,4349219,"leaf",M,-.31,w,3.321,i(1.16,3.6),3.18,.26,p,.19)}}if(o){let d=Bt(688+e);for(let f=0;f<51;f++){let p=mt*f/51,g=z(p),m=C(p),x=d(1.93,6.81),v=[g*6.82,.034,m*6.82],y=d(.028,.089);for(let w=1;w<=7;w++){let T=w/7,E=7.72-.44*T+.251*C(T*6.27+f),b=[g*E+.213*C(T*4.7),-x*T*T,m*E+.136*z(T*8+f)];h.rod(v,b,y*(1.11-T),4995880,"wood",6),w<5&&h.put(u,4215588,"leaf",...b,2.47,d(.38,1.87),2.3,.097,p),v=b}if(f%3)continue;let _=[6.07*g,0,6.07*m],M=[6.57*g,d(1.27,2.73),6.57*m];h.rod(_,M,.068,4010278,"wood",7);for(let w=0;w<7;w++){let T=.42+.58*w/7,E=w*2.397+f,b=[Xt(_[0],M[0],T),M[1]*T,Xt(_[2],M[2],T)],S=[b[0]+.556*z(E),b[1]+.186,b[2]+.566*C(E)];h.rod(b,S,.031,3616290,"wood",5),h.put(c[w%5],d.pick([2905138,1521699,3560243]),"leaf",...S,.463,.356,.375,0,E)}}}for(let d=0;d<(e<3?19:7);d++){let f=i(0,mt),p=i(2.1,5.63),g=z(f)*p,m=C(f)*p;e%3===1?Fp(s,h,g,i(2.1,12.1),m,i(.87,2.13),i(.99,1.763),i,wl(s,.142,.23),0):Ar(h,g,.031,m,i(.913,1.81),i(.81,2.11),i(.811,1.071),6435883,i()>.61)}if(e%3!==1&&e<8?Ds(s,r,0,0,0,.681,e%2?4:5):Gn(h,.08,0,-.76,9.36,i),e<6){for(let d=0;d<3;d++){let f=d*2.1+i(.46,1.452),p=Vp(s,r,7.91*z(f),.017,7.91*C(f),i(1.11,2.86),i(29,63),d*6+e);p.rotation.y=G/2-f;let g=Vp(s,r,7.86*z(f+.137),-.09,7.86*C(f+.137),i(.37,.813),i(19,37),111+e*4+d);g.rotation.y=G/2-f}for(let d=0;d<17;d++){let f=i(0,mt);Xe(s,r,[4.71*z(f),-3,4.71*C(f)],[5.02*z(f),-i(8,19),6.51*C(f)],1.41,.049,F.dark,1.26)}}return h.seal(),r.scale.setScalar(n),r}function hg(s,t,e=0,n=944){let i=Bt(n),r=s.batch(t),o=Ut(134,123,(c,h)=>{let u=620*(c-.5),d=620*(h-.5),f=sn(u*.014,d*.014,714)*17.619+sn(u*.041,d*.044,n)*6.42;return[u,e-20+f,d]},!0),a=ve(s.u,"paper",jt(15266286),{fragmentShader:Se.replace("// HOOK_SHADE",`
    float cloudNoise=w.x+.242*grit3.r;
    vec3 cloudShadow=vec3(.212,.29,.39);
    vec3 cloudSun=vec3(1.18,1.01,.87);
    col=mix(cloudShadow,cloudSun,smoothstep(.016,1.3,n.y*.4+.174*dot(n,sunVec)+cloudNoise*.51));
  `)});s.mesh(t,o,16777215,a);let l=[];for(let c=0;c<114;c++){let h=i(-174,165),u=i(-179,78),d=i(-11,4),f=i(19,54);l.push([h,e+d,u,f*2.11,f*.76])}Me(s,t,l,16772571,.746,.036),Me(s,t,Tt(31,c=>[i(-136,129),e+i(0,11),i(-103,28),i(16,66),i(9,24)]),16775401,.52,.027)}function ug(s,t){let e=Bt(98434),n=Tt(21,o=>{let a=f4(s,t,o,o===0?1.571:o<3?1.22:e(.476,1.348)),l=o===0?-9:o===1?23:o===2?-42:e(-112,106),c=o<3?[8,16,7][o]:e(3,31),h=o<3?[-11,-28,-39][o]:e(-124,-43);return{set:a,x:l,y:c,z:h}}),i=vn(s,t,137,3691366);hg(s,t,-23.7);let r=[];for(let o=0;o<4;o++)r.push(Xe(s,t,[-5,16,-16],[22,18,-28],12+o*.941,.079,3748920,.832*o));return o=>{let{t:a}=o;le(o,"sun",{sun:[.877,.506,.236],density:.0063,shadow:[-9,12,-11,27],ev:.861,rays:.137,veil:.33,cloud:.64,bloom:.196});let l=2.36*a-8.91;n.forEach(({set:c,x:h,y:u,z:d},f)=>{let p=o.eventsAt(o.seconds-.029*f).low,g=p.age<.58?C(p.age*9.3)*Be(-p.age*5)*p.strength:0;c.position.set(h+.679*C(a*.49+f),u+l+.88*z(a*.72+f)+.74*g,d),c.rotation.set(.027*z(a*.812+f),f*.428+.103*C(a*.23+f),.041*z(a*.46+f))}),r.forEach(c=>c.position.y=l),i(a,0,12+l,-8,43,9,7,1.26,.19),o.shot==="cascades"?It(o,53,[[2.81,-12.576,11.21,-3.51,-.86,-17,.187],[-9.84,-6.27,21.643,3.32,7.78,-16.876,-.077],[8.61,8.28,10.69,-5,14.17,-10.45,-.189]],.0017):It(o,58,[[3.87,11.766,8.44,3,16.77,-18.71,.19],[6.78,29.55,-7.77,-6.72,12.456,-20.87,.593],[15.44,53,-13.47,-23.26,13.15,-46.67,-.388]],.0011)}}function dg(s,t){let e=Ls(s,t,{city:!0}),n=Tt(6,r=>Ls(s,t,{detail:!1,city:!1,baby:!0})),i=vn(s,t,184,8727063);return hg(s,t,0,1285),r=>{let{t:o}=r;le(r,"dawn",{sun:[-.29,.182,-1],density:.0057,ev:.749,veil:.204,lapse:.004,shadow:[0,18,0,28],disc:.671,rays:.17,cloud:.71,bloom:.246});let a=o*4.618-6.49,l=15+3.27*C(.678*o);We(e.root,a,l,-4.93,1.928,1.928,1.928,-.056,-.188,.031+.127*z(.678*o));let c=((r.beat-504)*mt/8+.962*6.21-G/2)/1.136;e.swim(c,1,.18*r.audio.voice),n.forEach(({root:h,swim:u},d)=>{let f=1.24+.42*C(d*16);We(h,a-21-14.5*d,14.87+6.1*C(o*.56+d*2.731),-24.33-13.16*(d%3),f,f,f,.16,.12,.224*C(o*.43+d)),u(c-.69*(d+1),1.23)}),i(o,a+12,19,4,37,6.64,27,.763,.341),r.shot==="crest"?It(r,48,[[a-11.356,l+10.71,-5.233,a+9.47,l+4.83,-5.16,.07],[a+3.71,l+9.77,6.36,a+.517,l+5.309,-7.59,-.14],[a+15.45,l+8.294,21.76,a-7.546,l+3.36,-4.19,-.384]],.0027):It(r,41,[[a+18,10.31,34,a-12,17,-14,-.11],[a+5.41,18.86,59,a-21,17,-17,.019],[a-18,31.88,78,a-41.96,15.68,-21.71,.012]],83e-5)}}function fg(s,t){let e=ut(t),n=[],i=[],r=Gt(0);for(let c of[-1,1]){let h=ve(s.u,"rust",jt(5259320),{fragmentShader:`uniform float heat;
`+Se.replace("// HOOK_SURFACE",`
        float a=texture(field,p*1.47).x-.5;
        float fracture=abs(p.y-.037*sin(9.*p.z)-.14*(w.x-.5)-.043*sin(p.x*21.)-.12*a-.028*pits);
        float core=exp(-39.*fracture/max(.015,heat));
        float cells=abs(texture(field,p*.144).b-.49);
        float network=exp(-56.*cells)*smoothstep(.26,.87,heat)*exp(-.96*fracture);
        float heated=core+network*.61;
        base=mix(base,vec3(.98,.159,.002),sat(heated*4.31));
        glow=heated*heat*7.38;
        height+=heated;
        rough=.646;
      `)});h.uniforms.heat=r;let u=Tt(39,g=>{let m=g/38,x=gt(.182,.818,m)*G,v=1.076*z(x),y=1.076*C(x)+oe(1,oe(m,1-m)*5.56)*1.289;return[v,c*y,0]}),d=s.mesh(e,xl(u,.339,24,86),16777215,h);d.name=c===1?"upper-forging":"lower-forging";let f=Ai(s,t,8,3.99,6308906,!0),p=[-1,1].map(g=>s.drum(d,g*1.076,0,0,.329,.013,16736530,"neon",33));for(let g=0;g<3;g++){let m=2*g+(c<0?1:0),x=(.79-g*.293)*c,v=ut(d,1.076,x,.322);s.rim(v,0,0,.014,.116,.158,F.brass,"metal",33);let y=s.drum(v,0,0,.012,.106,.032,16730128,"neon",20);y.rotation.x=G/2;let _=ut(v);_.name="retainer-"+m,s.drum(_,0,0,.082,.107,.123,F.iron,"iron",6).rotation.x=G/2,s.drum(_,0,0,.131,.077,.054,F.gold,"metal",6).rotation.x=G/2,s.block(_,0,0,.159,.109,.026,.008,F.dark,"iron"),s.drum(_,0,0,-.059,.052,.218,F.silver,"metal",14).rotation.x=G/2,i[m]={pin:_,d:c,core:y}}n.push({link:d,d:c,tether:f,plug:p})}let o=Np(s,t),a=ut(t),l=s.batch(a);for(let c of[-1,1]){for(let h=0;h<7;h++){let u=c*(2.96+h*.438);l.rod([u,-24,-9.68],[u,21,-9.68],.058,F.iron),l.box(u,0,-9.8,.057,15,.123,16741413,"lit"),l.box(u,-4.617,-9.774,.639,.189,.561,10648138,"metal")}l.box(c*7,0,-9,2,44,5,2570561,"iron")}return l.seal(),Me(s,t,[[3,.41,-8,17,8],[-3,6,-8,12,14],[.05,-4.88,-5.59,20,6]],2584983,.613,.12),be(s,t,"embers",{range:12,speed:.79,opacity:1.37,size:.015}),c=>{let{t:h,shot:u}=c,{low:d,mid:f}=c.rhythm,p=c.eventsAt(c.start+7.1).high.nextTime,g=c.seconds-(p<c.start+7.44?p:c.start+7.22),m=.031*gt(0,.079,g)+.969*gt(.09,2.38,g),x=0,v=c.eventsAt(c.start-.04).low;for(let[E,{pin:b,d:S,core:A}]of i.entries()){let I=v.nextTime,N=c.seconds-I,k=N>=0&&I<c.start+7.1;k&&x++,A.visible=k;let O=k?oe(N,.68):0;b.visible=O<.68,b.position.set((E%3===0?-1:1)*O*(1.43+.331*E),S*1.75*O-4.905*O*O,1.29*O),b.rotation.set(S*12.07*O,O*(5.67+E*.66),S*8.379*O),b.scale.setScalar(1-gt(.48,.68,O)),Number.isFinite(I)&&(v=c.eventsAt(I).low)}let y=.09*x+.58*gt(4.34,7.29,h),_=d.age<.57?d.strength*C(51*d.age)*Be(-d.age*9.1):0,M=f.age<.47?f.strength*C(37*f.age)*Be(-f.age*9):0;r.value=.017+y*(.82+.47*c.audio.low+.496*c.hit);let w=(.079*_-.039*M)*(c.still?.21:1);le(c,"hall",{density:.083,ev:.931,shadow:[0,0,0,4.21],veil:.42,sunlight:2.31,sky:.18,bloom:.413});for(let{d:E,tether:b,link:S,plug:A}of n){let I=E*(.794*m+3.61*m*m);S.position.set(w,I,.063*_-.023*M),S.rotation.z=E*m*.18,b.stretch([0,E*1.74+I,0],[0,E*33+I,1],0,.3*h,.17),b.mesh.rotation.y=G/2,A.forEach(N=>{N.visible=g>=0})}let T=1-gt(0,5.14,h);o.root.position.set(1.076+T*(1.76*z(2.09*h)-.84),.71*T*C(h*3.47),.416+1.143*T),o.root.scale.setScalar(.173*(1-.988*gt(5.16,6.436,h))),o.root.rotation.set(-1.311,h*.31,.231*C(h*2.1)),o.fly(h*.63),Qt(c,0,[1.14,.017,.436],16738059,.024+y*.106+.218*c.kick,.17),Qt(c,1,[-1.632,1.551,1.741],6862591,7.82,.276),Qt(c,2,[1.797,2.023,1.22],16761975,4.36,.216),u==="strain"?It(c,39,[[2.79,-1.839,4.11,-.267,.428,-.81,.321],[1.96,1.74,5.431,.32,.11,0,.096],[.471,1.042,2.24,1.014,.082,.13,-.113]],.007):u==="hairline"?It(c,37,[[1.871,.281,.91,.99,.027,.33,-.261],[1.171,.023,1.31,1.121,.011,.314,.115],[.94,.052,.714,1.114,.014,.305,.35]],.005):It(c,46,[[-.419,.13,3.071,.02,0,0,-.171],[-.139,.92,7.8,0,0,0,.263]],.0017)}}function pg(s,t){let e=Bt(662);Ei(s,t,{z:-168,w:533,count:44,h:72,y:-41,rows:2,light:.15});let n=ut(t),i=s.batch(n);for(let h=0;h<6;h++){let u=mt*h/6,d=z(u)*4.2,f=C(u)*4.2;i.box(d,-19,f,1.964,33,1.791,7555890,"rust",0,-u,0),i.rod([d,-2,f],[d,9,f],.34,F.iron);for(let p=0;p<9;p++)i.box(d,-3.28-p*2.36,f,2.117,.427,2.59,2697e3,"metal",0,-u,0)}i.seal();let r=Tt(406,h=>{let u=e(0,mt),d=h%13===0?.793:e(.067,.637),f=e(2.4,6.18),p=Ct(z(u)*f,e(-1.9,11.937),C(u)*f),g=Ct(z(u)*e(1.31,8.82),e(3.119,11.02),C(u)*e(1.31,8.32));return{a:u,h:d,v:p,impulse:g,spin:e(-2.76,2.76),delay:e(0,.827)}}),o=new Z.InstancedMesh(s.box,s.material("rust"),r.length),a=new Z.Object3D;t.add(o),o.frustumCulled=!1,r.forEach((h,u)=>o.setColorAt(u,jt(e.pick([4338994,6903114,7498069,2763564]))));let l=Tt(19,h=>s.mesh(t,Op(s),6181449,"iron")),c=Me(s,t,Tt(32,()=>[e(-7,7),e(-5,12),e(-4,3),e(5,15),e(5,13)]),12812354,.79,.237);return rn(s,t,0,4,0,31,16742428,.41,.19),be(s,t,"embers",{count:2162,range:51,speed:5.261,size:.094,opacity:1.427,wind:4.72}),h=>{let u=h.t;le(h,"dusk",{density:.018,ev:.85,shadow:[0,1,0,21.6],sun:[-.19,.36,-1],rays:.49,bloom:.35}),c.scale.set(1+u*.61,1+u*.19,1+u*.213);let d=[h.start,h.start+.3,h.start+.6].map((f,p)=>{let g=h.eventsAt(f-.067)[p===1?"mid":"low"];return g.due<.18?g.nextTime:f});r.forEach(({v:f,impulse:p,spin:g,delay:m,h:x},v)=>{let y=dt(0,h.seconds-d[v%3]-.142*m),_=f.clone().addScaledVector(p,y);_.y-=4.231*y*y,We(a,_.x,_.y,_.z,x*2.16,x*1.636,x*1.32,y*g,.3+g+2*y,y*g*.324),a.updateMatrix(),o.setMatrixAt(v,a.matrix)}),o.instanceMatrix.needsUpdate=!0,l.forEach((f,p)=>{let g=p*14.235,m=4.429+u*(3.12+.33*p);We(f,C(g)*m,3.81+7.341*u-2.9*u*u+4*C(p),z(g)*m,3.52,3.84,3.61,g+u,5.36*u-p,C(p)*u)}),Qt(h,0,[0,4.31,2],16739346,461.17+224*h.kick,2.246),It(h,52,[[3.13,.51,12.64,-1.46,3.91,0,-.23],[-8.29,8.76,24.91,1.82,4.52,0,.179],[-21.613,24.44,33.33,0,6.96,-.74,.58]],.0022)}}function p4(s,t,e,n=!0){let i=ut(t),r=s.geo("parasol",()=>Ut(56,6,(a,l)=>{let c=mt*a,h=.056+.844*l;return[h*z(c),.38*(1-Pe(l,1.54))+.019*l*z(c*14),h*C(c)]}));s.mesh(i,r,e,"cloth");let o=s.batch(i);if(o.rod([0,-.904,0],[0,.51,0],.019,4334875,"wood",7),o.ring(0,.157,0,.649,.023,F.brass,"metal",36,G/2),n)for(let a=0;a<14;a++){let l=mt*a/14;o.rod([0,.362,0],[.5*z(l),.22,.5*C(l)],.009,3416346),o.rod([.5*z(l),.219,.5*C(l)],[.9*z(l),.011,.9*C(l)],.011,4400153),o.rod([0,-.07,0],[.46*z(l),.218,.46*C(l)],.011,F.iron)}return o.seal(),s.cord(i,[[0,-.83,0],[0,-1,0],[.06,-1.07,0],[.16,-1.04,0],[.161,-.96,0]],.024,F.hemp,"wood",7),i}function mg(s,t){let e=Bt(7364),n=[];for(let a of[-1,1])for(let l=0;l<14;l++)n.push([a*e(11,17),e(8,34),8-6.263*l,e(7,10),e(5,7),2]);ls(s,t,n,{light:.193,windowSize:.716});let i=s.batch(t);for(let a=0;a<7;a++){let c=3.73-a*10.36;i.rod([-4.88,-1,c],[-4.88,8,c],.083,F.iron),i.box(-4.88,7.381,c,2.139,.09,.14,5850174,"wood");for(let h=0;h<4;h++){let u=-5.591+.476*h;i.dot(u,7.51,c,.071,F.iron,"glaze"),a!==6&&Xe(s,t,[u,7.563,c],[u,7.563,c-10.36],.544+h*.071,.018)}}i.seal(),Rn(s,t,"\u81E8\u6642\u505C\u8ECA\u5834",4.576,5.28,-23.14,1.88,6.31,{vertical:!0,ink:"#fde6ba",ground:"#721613"});let r=yn(s,t,{y:0,wave:.13,color:2183254,ripple:.76,rain:1}),o=Tt(86,a=>{let l=p4(s,t,a?e.pick([15059083,12787472,3811367,14117408,2249052]):F.red,a<15),c=a?e(-58,1.21):-21.31;return{g:l,x:a?e(-6.1,6.1):1.031,y:a?e(.027,8.53):.01,z:c,rot:e(-1.47,1.43),k:a?e(.477,1.62):1.36}});return be(s,t,"rain",{speed:12.27,wind:-.63,opacity:.47,count:2781,range:22}),a=>{let{t:l}=a;le(a,"gale",{sun:[.158,.62,-1],sunlight:5.11,shadow:[0,6,-26,18],density:.021,rays:.46,ev:.87,veil:.396}),r(a),o.forEach(({g:c,x:h,y:u,z:d,rot:f,k:p},g)=>{let m=u+(l*.61+l*l*.152)*p;We(c,h+C(l*1.66+g)*.81,m,d,p,p,p,f+C(l+p)*.41,l*.871+f,.32*l*f)}),It(a,54,[[.442,.182,1.85,-.174,1.63,-7,-.071],[-1.641,1.129,-8,1.71,3.49,-16,.173],[1.27,4.47,-17.73,.23,6.19,-22,-.1],[-.13,7.13,-20.7,-.13,14,-23.18,-.954]],.0035)}}function m4(s,t,e){let n=ut(t),i=ve(s.u,"metal",jt(12353857),{fragmentShader:Se.replace("// HOOK_SURFACE",`
    float oxidation=smoothstep(.49,.79,w.x+grit3.x*.21);
    base=mix(vec3(.421,.192,.047)*(.71+.36*grit3.x),vec3(.027,.105,.099),oxidation);
    rough=.29+.33*oxidation;
    metal=.86-.51*oxidation;
    float crack=1.-smoothstep(.0,.006,abs(w.y-.531+.18*pits));
    base+=vec3(.61,.391,.12)*crack;
    glow=.66*crack;
    relief=.031;
  `)}),r=Ut(36,41,(l,c)=>{let[h,u,d,f,p]=Cn([[.16,-2.217,-6.44,1.526,1.217],[.14,-1.078,-3.249,1.139,.927],[0,-.346,-1.711,1.116,.852],[-.108,.031,-.809,1.511,.886],[-.13,.089,.58,1.974,.669],[-.08,.079,1.519,1.769,.549],[0,.127,1.839,1.21,.27]],c),g=mt*l;return[h+f*z(g),u+p*C(g)+.33*c*Pe(Lt(z(g)),2),d]},!0);s.mesh(n,r,16777215,i);for(let l=0;l<4;l++){let c=[-1.357,-.474,.42,1.219][l],h=[2.417,2.867,2.642,2.039][l],u=[.412,.476,.432,.374][l],d=(l-1.21)*.083,f=Tt(25,g=>Cn([[c*.89,.176,1.26,.997],[c,.272,1.636,1.029],[c+d,.311,1.24+.351*h,.89],[c+d*1.43,.472,1.24+.526*h,.939],[c+d*1.53,.726+.131*l,1.24+.739*h,.789],[c+d*1.26,1.17+.109*l,1.24+.876*h,.779],[c+d*.75,1.719+.061*l,1.27+.962*h,.657],[c+d*.738,1.986+.079*l,1.262+.986*h,.021]],g/24)),p=Ut(17,24,(g,m,x,v)=>{let[y,_,M,w]=f[v],T=g*mt,[E,b,S]=f[dt(0,v-1)],[A,I,N]=f[oe(24,v+1)],k=Math.atan2(I-b,N-S),O=w*u;return[y+z(T)*O,_+C(T)*O*z(k),M-C(T)*O*C(k)]},!0);if(s.mesh(n,p,16777215,i),l===1||l===3){let[g,m,x,v]=f[9];s.rim(n,g,m,x,v*u*1.018,.128,F.brass,"polish",36,-.267)}}let o=Ut(16,24,(l,c)=>{let[h,u,d,f]=Cn([[-1.036,.274,-.564,.756],[-1.538,.522,-.209,.669],[-1.991,1.142,.121,.499],[-2.161,1.779,.819,.447],[-2.031,2.211,1.184,.349],[-1.934,2.431,1.38,.03]],c),p=l*mt;return[h+f*C(p),u+f*z(p)*.734,d-f*z(p)*.721]});s.mesh(n,o,16777215,i);for(let l=0;l<5;l++){let c=s.rim(n,.064,-.593-.138*l,-2.03-.371*l,1.317,.052,13536311,"metal",51,-.346);c.scale.y*=.846}let a=s.batch(n);for(let l=0;l<27;l++){let c=l*mt/27;a.dot(.062+1.331*z(c),-.806+.99*C(c),-2.77-.33*C(c),.112,l%3?F.gold:5810083,l%3?"metal":"glaze")}return a.seal(),n.scale.x=e,n}function gg(s,t){let e=s.mesh(t,s.geo("altar",()=>gn([[.7,0],[.71,.093],[.58,.12],[.51,.164],[.41,.43],[.54,.7],[.621,.721],[.65,.76],[.641,.84],[.021,.841]],52)),3026995,"stone");for(let[i,r]of[[.11,.612],[.151,.568],[.691,.549],[.76,.661],[.839,.634]])s.rim(t,0,i,0,r,.023,F.brass,"metal",76,G/2);let n=s.batch(t);for(let i=0;i<127;i++){let r=mt*i/127;n.box(.581*z(r),.848,.581*C(r),.01,.006,i%5?.047:.104,F.gold,"metal",0,G/2-r)}return n.seal(),e}function xg(s,t){let e=Ve(s,t),n=s.batch(t),i=Bt(754),r=[-1,1].map(o=>({d:o,o:m4(s,t,o)}));gg(s,t);for(let o=0;o<8;o++)n.box(0,-.193-o*.417,-1.29,5.871+o*.814,.367,9.741+o*.614,2630441,"wet");for(let o=-3;o<=3;o++)n.box(.631*o,-.113,7.338,.624,.236,13.38,3483169,"wet"),n.box(.632*o-.32,.001,7.338,.024,.019,13.38,F.gold,"metal");for(let o of[-1,1]){for(let a=-6;a<=6;a++){let l=4.26*a;n.put(s.cylinder(10,.729),2105641,"stone",10*o,10,l,1.481,40,1.481);for(let c=0;c<6;c++)n.put(s.cylinder(21),F.brass,"metal",10*o,c*.351-1.231,l,1.386,.046,1.386);n.box(8.674*o,11.34,l,.082,19.72,.081,16751159,"lit"),n.rod([8.61*o,22.341,l],[.247*o,27.03,l],.287,F.brass)}for(let a=0;a<41;a++)n.put(s.cylinder(8),F.gold,"metal",o*1.846,.061,.27*a,.049,.121,.049),n.dot(o*1.846,.164,.27*a,.024,16756804,"neon",1.721)}for(let o=-33;o<=33;o++){let a=o*.041;n.rod([3*C(a),2.275+3*z(a),-8.93],[22*C(a),1+22*z(a),-12.5],.039,F.brass),o%3===1&&n.dot(14*C(a),1+14*z(a),-10.71,.139,F.light,"neon")}return n.seal(),Me(s,t,Tt(19,()=>[i(-11,14),i(-4,1),i(-12,5),i(8,18),i(2,5)]),8680845,.281),be(s,t,"dust",{range:13,tint:16176537,speed:.24,size:.021,count:1293}),o=>{let{shot:a,t:l,u:c}=o,h=gt(.24,6.37,l),u=gt(6.403,7.264,l);le(o,"hall",{sun:[.23,.47,-1],sunlight:6.51,ev:.86,shadow:[0,1.9,-1.08,9.44],density:.019,ambient:.344,rays:.276,bloom:.261,sky:.814});for(let{d,o:f}of r)f.position.set(d*(4.97-h*.51),2.31+1.467*h,-4.69),f.rotation.set(-.365-h*.106,-d*(.29+h*.134),d*(.307+.314*h)),f.scale.set(-d*1.462,1.462,1.462);e.root.position.set(.437,.024,Xt(7.483,.95,h)+gt(7.56,9.41,l)*.729),e.root.rotation.y=G,e.move(l,o.beat*.5,{stride:1-gt(4.71,6.36,l),wind:.51,raise:.54,lean:.137*u,nod:.187}),e.light.root.position.lerp(e.root.worldToLocal(Ct(0,.849,0)),u),e.light.root.rotation.x*=1-u,e.light.illuminate(o,0,1,.439+u*.54),Qt(o,1,[1.24,5.47,1.33],16760435,89,1.221),Qt(o,2,[-3,1,-4.216],15432744,68,.776),Qt(o,3,[.343,7.37,-7.027],4120311,89,1.286),a==="altar"?It(o,55,[[1.21,.391,11.34,.21,3.45,-1.311,.067],[-1.096,1.06,9.28,.36,4.76,-4.91,0],[-2.41,3.341,6.36,1.1,3.39,-2.916,-.086]],.0027):It(o,40,[[-1.513,1.09,1.689,.071,1.269,.117,.029],[-1.139,.989,.08,.087,1.226,.133,-.054],[-.21,1.161,-.927,.02,1.116,0,.03]],.011)}}function vg(s,t){let e=Gi(s,t,{detail:!0,inhabitant:!0});gg(s,t),e.root.position.y=.847;let n=ut(e.root,.058,.226,0);s.block(n,.013,0,.012,.06,.026,.021,F.gold,"polish",!0),s.rim(n,.043,0,.011,.02,.18,F.brass,"metal",26);let i=s.batch(t),r=Bt(5321);for(let o=0;o<189;o++){let a=r(0,mt),l=r(1.31,6.03);i.dot(z(a)*l,r(.151,3.61),C(a)*l,r(.016,.047),r.pick([16748355,8446972,16761668]),"lit")}for(let o=0;o<24;o++){let a=o*mt/24;i.box(10*C(a),16,10*z(a),1.126,38,1.61,987419,"paint",0,a),i.box(8.941*C(a),16,8.941*z(a),.06,38,.11,1198694,"lit",0,a)}return i.seal(),be(s,t,"embers",{range:5.1,size:.006,speed:.36,opacity:.617,count:941}),o=>{let{t:a,shot:l}=o;o.camera.near=.003;let c=o.eventsAt(o.start+2.19).low,h=c.due<.45?c.nextTime-o.start:2.4,u=gt(h-1.18,h,a),d=gt(h,h+1.86,a);le(o,"night",{shadow:[0,1,0,.59],ev:.882,veil:.231,density:.236,sky:.47,sunlight:.72,rays:0,bloom:.27}),e.burn(a,.64*(1-d)),n.rotation.z=1.623*u,e.roof.position.y=.146*u,e.roof.rotation.z=-1.31*u,e.glassMesh.scale.y=1-.936*u,e.glassMesh.position.y=.066*u,e.handle.rotation.x=-1.432*u;let f=e.critter,p=gt(5.621,9.514,a),g=d*G*2+.726*a;f.root.position.set((.018+.184*p)*C(g),.144+.044*C(a*3.4)*d+d*.267+p*3.311,.023+.021*z(a*2)+.119*d),f.root.scale.setScalar(.043+.038*d),f.root.rotation.set(-1.38+.14*z(a),.221*C(g),.42*C(a*2.1));let m=(o.beat-424)*mt-G/2;f.fly(m/14,.194+.79*d),e.light.position.copy(f.root.position),e.light.material.uniforms.intensity.value=.053+.037*o.hit,Qt(o,0,e.light,16748844,.011+.02*d,.043),Qt(o,1,[.224,1.29,.23],7450111,.082,.13);let[x,v,y]=f.root.getWorldPosition(Ct()).toArray();l==="latch"&&It(o,31,[[.281,1.081,.173,.109,1.076,.019,-.083],[.341,1.029,.011,.052,1.13,.064,.16],[.302,1.133,.18,.024,1.121,.043,.25]],.019),l==="wings"&&It(o,31,[[.186,v+.048,y+.314,x,v,y,.129],[.03,v-.029,y+.261,x,v,y,.05],[-.077,v-.044,y+.262,x,v,y,-.29]],.022),l==="departure"&&It(o,52,[[-.113,v-.061,y+.29,x,v,y,-.33],[.128,v-.293,y+.253,x,v,y,-.73],[.064,v-.773,y+.187,x,v,y,-1.026]],.0067)}}var Cr=3490892,od=2497307,Jo=7685682;function Hp(s,t,e,n,i,r,o){let a=(e[0]-t[0])/r,l=(e[1]-t[1])/r,c=(e[2]-t[2])/r,h=(u,d)=>[t[0]+a*u+(l?n*d:0),t[1]+l*u+(l?0:n*d),t[2]+c*u];for(let u of[-1,1])s.rod(h(0,u),h(r,u),i,o,"paint",6);for(let u=0;u<r;u++)s.rod(h(u,-1),h(u+1,1),i*.76,o,"paint",5),s.rod(h(u,1),h(u+1,-1),i*.76,o,"paint",5)}function _g(s,t){let e=ut(t),n=s.batch(e),i=s.batch(t),r=Bt(137);n.box(0,-.16,0,3.651,.304,3.413,4270882,"metal"),n.box(0,3.1,0,3.726,.311,3.523,Cr,"iron");for(let c=0;c<18;c++)n.box(0,.009,-1.64+c*.189,3.31,.023,.167,5327426,"wet"),n.box(-1.63+c*.198,1.58,-1.63,.041,3.01,.061,F.brass,"metal");for(let c of[-1,1]){for(let h of[-1,1]){let u=c*1.76,d=h*1.572;n.box(u,1.46,d,.128,3.48,.174,Jo,"rust"),n.rod([u,3.1,d],[.16*c,5.122,.186*h],.056,F.iron,"iron"),n.rod([c*.146,4.76,h*.159],[.143*c,59,.16*h],.044,F.silver,"metal"),i.box(c*2.116,17.2,h*1.563,.149,98,.196,4608346,"metal")}for(let h=-7;h<=7;h++)n.box(c*1.74,1.49,h*.211,.05,2.93,.049,3880745,"paint");n.box(c*1.741,.91,0,.095,.109,3.15,F.brass,"metal"),n.box(c*1.644,2.826,0,.082,.071,2.89,16760682,"neon"),n.box(c*.761,1.091,1.621,1.664,.075,.045,F.iron,"paint")}for(let c=0;c<12;c++){let h=-14+6.4*c;for(let u of[-1,1]){i.box(u*5.43,h,.54,3.39,4.171,11.7,2633777,"paint"),Hp(i,[-8.2,h,u*5.78],[8.2,h,u*5.78],.641,.081,17,5451555);for(let d=0;d<6;d++){let f=r(.092,.441);i.put(s.cylinder(12),r.pick([Jo,F.iron,Cr]),"rust",-7.3+2.56*d,h,u*6.47,f,7.4,f),i.box(-6.17+d*2.29,h-1.44,u*6.022,.071,1.46,.1,8645119,"lit")}i.box(u*3.91,h+2.1,-1.72,.14,.11,3.68,16737313,"neon")}Rn(s,t,String(c+1).padStart(2,"0"),-2.31,h,-5.61,1.892,1.197,{ink:"#ffe796",ground:"#481703",light:2.196})}i.seal(),n.seal();let o=[-1,1].map(c=>{let h=ut(t,2.969*c,4,0);for(let u=0;u<15;u++)s.block(h,0,-.13*u,0,.678,.104,1.376,Cr,"iron");for(let u of[-1,1])s.rod(h,[0,-31,.563*u],[0,61,.563*u],.036,F.silver);return h}),a=Ve(s,e);a.root.rotation.y=-.83;let l=ut(t,0,50,.1);for(let c=-3;c<=3;c++)s.rim(l,.266*c,0,0,2.64,.04,F.brass,"metal",48).rotation.y=G/2;for(let c=0;c<22;c++)s.block(l,0,0,0,.641,.079,5.19,Cr,"paint").rotation.x=c*G/22;return be(s,t,"dust",{range:15,opacity:.44,speed:-1.19}),c=>{let h=3.627*c.t;e.position.y=h,o.forEach((u,d)=>u.position.y=30.167+d*6.244-h),l.rotation.x=1.714*c.t,a.move(c.t,0,{wind:1.67,nod:-.31,look:.41*C(c.t),raise:.21}),a.light.illuminate(c,0,1,.236),Qt(c,1,[0,h+2.57,0],16755030,1.331+.35*c.kick,.316),Qt(c,2,[1.3,h-1.607,1.764],4249339,5,.53),le(c,"hall",{shadow:[0,h,0,6],density:.048,ev:.981,bloom:.283,sun:[-.31,.96,-.1],veil:.417}),c.shot==="counterweight"?It(c,46,[[.564,h+1.014,4.21,-.63,h+1.621,0,.044],[-.78,h+.39,3.107,.317,h+1.41,0,.164],[-1.439,h+.517,1.37,.591,h+1.491,-.081,-.069]],.004):It(c,64,[[1.812,h+6.63,2.32,-.71,h,.25,-.472],[-.61,h+12.047,-.581,.42,h,.13,.43],[1.613,h+4.741,-.643,-.16,h,.119,1.85]],.003)}}function g4(s,t,e,n,i,r,o){let a=ve(s.u,"lit",jt(16731396),{fragmentShader:Se.replace("// HOOK_SURFACE",`
      vec2 pos=vec2(vUV.x*1.31,vUV.y*.46-clockTime*.47);
      float plume=texture2D(grit,pos).b+texture2D(grit,pos*vec2(4.,.61)).r;
      base=mix(vec3(.56,.023,.001),vec3(1.,.676,.119),smoothstep(.63,1.69,plume));
      glow=2.57+plume*2.39+pulse.x*.47;
    `)}),l=Ut(16,31,(g,m)=>[(g-.5)*(.471-.22*m)+.036*C(m*8+o),-m*m*3.319,m*.711+.046*z(g*13)]),c=s.mesh(t,l,16777215,a,e,n,i,r),h=new Z.BufferGeometry,u=Bt(o),d=Tt(512,()=>[u(-1.56,1.56),u(1.36,4.839),u(-1.72,2.47),u()]),f=new Z.Float32BufferAttribute(new Float32Array(d.length*3),3);h.setAttribute("position",f);let p=new Z.Points(h,new Z.PointsMaterial({color:new Z.Color(7,1.62,.061),size:.023,transparent:!0,opacity:.9,depthWrite:!1}));return p.frustumCulled=!1,p.layers.set(1),t.add(p),p.position.set(e,n-3.19*r,i+.721*r),g=>{for(let m=0;m<d.length;m++){let[x,v,y,_]=d[m],M=Nn(g.t*1.736+_);f.setXYZ(m,x*M*r,(v*M-5.29*M*M)*r,y*M*r)}f.needsUpdate=!0,c.scale.x=r*(.93+.24*g.rhythm.high.hit*(g.still?.24:1))}}function bg(s,t,e,n){let i=1-Pe(dt(0,1-s.due/t),2.2),r=1-Pe(dt(0,1-dt(0,s.age-n)/e),3);return i*r}function x4(s,t,e,n,i){let r=Bt(i),o=Tt(96,()=>[r(0,mt),r(1.8,6.9),r(.31,4.8),r(.128,.55),r(.008,.037)]),a=new Z.BufferGeometry,l=new Z.Float32BufferAttribute(new Float32Array(o.length*6),3);a.setAttribute("position",l);let c=new Z.LineSegments(a,new Z.LineBasicMaterial({color:new Z.Color(9,2.13,.235),transparent:!0,depthWrite:!1,blending:Z.AdditiveBlending}));return c.frustumCulled=!1,c.layers.set(1),c.position.set(t,e,n),s.add(c),({age:h,index:u,strength:d},f)=>{if(c.visible=h<.55&&d>0,!c.visible)return;let p=(.46+.54*d)*f;c.material.opacity=p*(1-gt(.055,.55,h)),o.forEach(([g,m,x,v,y],_)=>{let M=g+u*2.4;for(let w=0;w<2;w++){let T=dt(0,h-(h<v?w:0)*y),E=.706+T*m*p;l.setXYZ(2*_+w,E*z(M),T*(x*p-4.905*T),E*C(M))}}),l.needsUpdate=!0}}function Mg(s,t){let e=s.batch(t),n=Bt(785),i=[],r=[];for(let o=0;o<7;o++){let a=-o*4.67,l=ut(t,a,0,-.92),c=s.geo("press-head",()=>gn([[0,0],[.72,0],[.84,.12],[.84,.61],[.66,.74],[.62,1.86],[.72,1.99],[.251,2.08]],39));s.mesh(l,c,4011060,"iron").name="forge-die-"+o,s.drum(l,0,6.1,0,.36,8.5,F.silver,"metal");for(let f=0;f<7;f++)s.rim(l,0,.228+f*.211,0,f<3?.834:.621,.042,f===1?F.amber:F.rust,f===1?"lit":"rust",38,G/2);for(let f of[-1,1])e.put(s.cylinder(21),Cr,"iron",a+1.54*f,4,-.92,.281,11,.281),e.put(s.cylinder(19),Jo,"rust",a+1.54*f,6,-.92,.46,2.01,.46),e.box(a+1.84*f,6.85,-1,.136,.159,3.061,16735510,"lit");e.box(a,7.66,-.93,3.729,1.71,2.691,od,"paint"),e.box(a,-.76,-.88,3.163,1.51,1.87,od,"iron");let h=ve(s.u,"lit",jt(16730883)),u=s.block(t,a,.074,-.92,1.69,.158,1.479,16777215,h);u.name="forge-billet-"+o;let d=u.position.y+u.scale.y/2;i.push({g:l,top:d,heat:h,spray:x4(t,a,d,-.92,785+o)}),e.box(a,-1.253,0,4.932,.331,2.854,Jo,"paint"),e.box(a+1.836,2.135,-3.9,1.319,.663,9.614,Jo,"rust"),e.box(a+1.836,2.482,-3.943,.671,.055,9.715,16728326,"neon"),r.push(g4(s,t,a+1.836,2.476,.821,1.09,511+o))}e.box(-12,-1.39,1.61,39,.257,2.541,5839882,"metal"),e.box(-12,-1.174,1.441,38,.042,1.379,16733703,"lit"),e.box(-10,-2.021,0,61,.293,36,3415069,"wet");for(let o=0;o<13;o++){let a=4.7-2.781*o;e.box(a,3,-5.141,.19,24,.341,Cr,"iron"),Hp(e,[a,10,-6],[a,10,8],.6,.086,11,od)}return e.seal(),Me(s,t,Tt(34,()=>[n(-30,7),n(-1,7),n(-8,1),n(3,13),n(3,10)]),8860193,.39,.185),be(s,t,"embers",{range:23,tint:16734727,opacity:2.1,speed:2.11,count:1764}),o=>{let a=o.shot==="hammers",l=o.u*8,c=a?-4.67*(o.still?2.5:l-.5*Pe(dt(0,l-5.5),2)):1.74,h=o.still?.36:1;le(o,"cinder",{density:.041,sunlight:1.16,sky:.18,ev:.819,bloom:.438,rays:.086,shadow:[c,1,0,6]}),i.forEach(({g:u,top:d,heat:f,spray:p},g)=>{let m=g%2===1,x=m?o.rhythm.mid:o.rhythm.low,v=m?.18:.28,y=(m?1.68:2.64)+1.14*x.nextStrength*gt(v+.21,v,x.due);u.position.y=d+h*y*bg(x,v,m?.29:.44,.044),f.uniforms.finish.value.z=3.3+h*8.6*x.strength*Be(-x.age*8),p(x,h)}),r.forEach(u=>u(o));for(let u=0;u<3;u++){let d=oe(4,dt(0,Math.round(-c/4.67)-1))+u,f=d%2?o.rhythm.mid:o.rhythm.low;Qt(o,u,[-4.67*d,.39,.039],16734227,4.3+h*14*f.hit,.58)}Qt(o,3,[c,-.34,1.86],16732691,8.3,.62),a?It(o,57,[[c+1.72,1.389,4.53,c-.52,1.37,-.92,.13],[c+.85,2.441,4.12,c-.38,1.32,-.92,-.083],[c-3.1,4.9,7.78,c+1.01,1.82,-.92,-.21]],.002):It(o,42,[[-.84,1.943,4.1,.88,.97,.71,-.172],[1.9,.4,3.47,.93,.44,.63,.137],[3.556,-.546,5.721,.047,.64,0,.066]],.005)}}function Sg(s,t){let e=s.batch(t);for(let u of[-1,1]){Hp(e,[-28,u*6,-16],[28,u*6,-16],.42,.069,36,Jo);for(let d=-21;d<=21;d+=3)e.rod([d,-12,u*15],[d,12,u*15],.157,F.iron),e.put(s.cylinder(25),8734760,"metal",d,u*4.22,-12.26,1.041,2.713,1.041,0,0,G/2)}e.seal();let n=[],i=4.11,r=9.12;for(let u of[-1,1]){let d=ut(t,0,0,-7.43),f=s.batch(d),p=ut(t,0,u*4.21,-11.77),g=ut(t,0,-.03,i),m=s.batch(p),x=s.batch(g);for(let y=-32;y<=32;y++){let _=y*.228+.057*u,M=y%5?u>0?16367444:9090748:16343061;for(let[w,T]of[[p,m],[g,x]])T.rod([_,0,0],[_,0,d.position.z-w.position.z],y%7?.013:.021,M,y%4?"metal":"lit",6);f.box(_,0,0,.083,.229,.132,F.brass,"metal"),f.rod([_,-3.19,0],[_,3.19,0],.018,F.iron,"iron",5)}f.box(0,u*3.19,0,15,.134,.12,F.brass,"metal"),f.seal(),m.seal(),x.seal(),n.push({d:u,rack:d,feed:p,front:g});let v=u*(r+(u>0?1.46:1.476)+.093);s.block(t,v,.067,-1.046,.186,.912,.91,F.brass,"metal").name="shuttle-stop-"+u,s.block(t,v+.47*u,.067,-1.046,.79,1.12,.82,od,"iron",!0)}s.block(t,0,-.224,-1.046,21.23,.106,.137,F.brass,"metal");let o=ut(t);for(let u of[-.71,-.14])s.block(o,0,-.612,u,15.61,.174,.112,F.brass,"metal"),s.block(o,0,.53,u,15.61,.11,.116,F.iron,"metal");s.block(o,0,-.03,-.058,15.12,.082,.116,F.brass,"metal").name="loom-reed";let a=s.batch(o);for(let u=-65;u<=65;u++)a.box(.114*u,-.042,-.134,.023,1.093,.023,12618055,"metal"),a.dot(.114*u,.092,-.134,.028,F.light,"lit");a.seal();let l=ut(t);s.mesh(l,gn([[.02,-1.46],[.181,-.967],[.238,-.451],[.233,.72],[.132,1.071],[.017,1.476]],16),10698264,"glaze").rotation.z=G/2,l.name="loom-shuttle";for(let u of[-.86,.86])s.rim(l,u,0,0,.182,.118,F.gold,"lit").rotation.y=G/2;let c=Ut(71,16,(u,d)=>[14.82*(u-.5),-.03-d*(.184+.023*C(13*u)),i+9*d]),h=ve(s.u,"cloth",jt(11603466),{fragmentShader:`uniform float feed;
`+Se.replace("// HOOK_SURFACE",`
    vec2 st=vUV*vec2(96.,28.);
    st.y-=feed;
    float a=abs(fract(st.x)-.5)+abs(fract(st.y)-.5);
    float b=abs(cos(st.x*4.)+sin(st.y*4.));
    base=mix(base,vec3(.91,.467,.12),step(.043,abs(a-.5))*.05+(1.-smoothstep(.03,.13,abs(a-.5)))*.89);
    base*=.79+.17*cos(91.*st.x);
    glow=b*.074;
  `)});return h.uniforms.feed=Gt(0),s.mesh(t,c,16777215,h).name="loom-cloth",be(s,t,"dust",{count:1742,range:18,tint:16756586}),u=>{let{accent:d,mid:f,high:p}=u.rhythm,g=u.still?.35:1,m=u.shot==="shuttle";le(u,"hall",{ev:.88,density:.046,shadow:[0,0,-3,9],sun:[-.31,.96,.32],bloom:.412,rays:.08,ambient:.306});let x=d.age+d.due,v=Number.isFinite(x)?d.age/x:d.index<0?dt(0,1-d.due/.4):oe(.21,d.age),y=d.index%2?-1:1,_=gt(0,.21,v);n.forEach(({rack:T,d:E,feed:b,front:S})=>{T.position.y=E*y*(2*_-1)*(2.36+.31*g*f.hit);for(let A of[b,S]){let I=(T.position.y-A.position.y)/(T.position.z-A.position.z);A.rotation.x=-Math.atan(I),A.scale.z=Ne(1+I*I)}}),o.position.z=i-g*(1.16+.54*d.nextStrength)*bg(d,.113,.11,.042),h.uniforms.feed.value=.114*dt(0,d.index+gt(.008,.104,d.age));let M=dt(0,(v-.21)/.79),w=r*y*(1-2*M*M*(2-M));l.position.set(w,.067,-1.046),Qt(u,0,[w,.227,-.646],16750642,4.28+g*d.hit*6,.141),Qt(u,1,[-6,2.1,-5],16682019,22+g*f.hit*12,.51),Qt(u,2,[6,-1.661,-3],6742015,41+g*p.hit*25,.843),Qt(u,3,[0,2.34,5.774],16766323,43,.763),m?It(u,65+26*dt(0,1.68-u.camera.aspect),[[-1.28,8.51,-9.21,.19,.001,-1.036,.096],[.13,11.6,-4.39,0,.04,-.512,.031],[1.38,11.42,-6.31,-.14,-.06,-1.01,-.116]],.004):It(u,49,[[-5.17,2.931,9.214,0,-.24,3.78,-.166],[3.36,2.65,8.8,1.91,.03,3.54,.33],[9.33,4.2,7.3,2.81,.1,3.66,.12],[7.95,.91,4.88,1.63,.01,3.86,-.236]],.005)}}function yg(s,t,e,n,i,r,o){let a=Bt(i),l=Tt(27,f=>Ct()),c=s.mesh(t,Ut(26,5,(f,p)=>[f,p,0]),8448767,"fire");c.name="arc-"+r+"-"+i;let h=a(0,9),u=Ct(n[2]-e[2],0,e[0]-n[0]).normalize(),d=r==="low"?.19:r==="mid"?.14:.094;return f=>{let p=f.rhythm[r];if(c.visible=p.age<d&&p.strength>0&&p.index%2===o,!c.visible)return;let g=1-gt(.024,d,p.age),m=p.strength*g*(f.still?.26:1),x=h+p.index*2.4+p.age*(f.still?.41:3.1);for(let v=0;v<l.length;v++){let y=v/(l.length-1),_=C(y*G)*(.19+.32*m),M=_*C(2.13*v+x*3.21);l[v].set(Xt(e[0],n[0],y)+u.x*M,Xt(e[1],n[1],y)+_*(z(1.29*v+x*2.36)+.91),Xt(e[2],n[2],y)+u.z*M)}An(c.geometry,26,5,(v,y,_)=>{let M=l[_],w=.004*g+.032*m,T=w*C(y*mt);return[M.x+u.x*T,M.y+w*z(y*mt),M.z+u.z*T]})}}function wg(s,t){let e=s.batch(t),n=Bt(460),i=[],r=[],o=s.geo("valve",()=>gn([[.49,.063],[.589,.131],[.619,.517],[.619,2.462],[.561,2.617],[.407,2.779],[.197,2.871],[.071,2.94],[.041,3.06],[.013,3.079]],41));for(let u=0;u<7;u++){for(let d of[-1,1]){let f=d*2.731,p=10-u*4.09;e.box(f,-.281,p,3.291,.529,3.967,3351326,"wood"),e.put(s.cylinder(24),2763055,"metal",f,.281,p,.781,.581,.781),e.put(s.cylinder(26),F.brass,"metal",f,.517,p,.791,.096,.791),e.put(o,7634823,"glass",f,.391,p,1.18,1.18,1.18),e.put(s.cylinder(16),F.brass,"metal",f,1.191,p,.129,1.592,.129);for(let v=0;v<6;v++){let y=mt*v/6;e.rod([f+.372*z(y),.513,p+.372*C(y)],[f+.372*z(y),3.173,p+.372*C(y)],.029,8548193,"metal",6),e.ring(f,1.441+v*.311,p,.389,.061,F.gold,"metal",23,G/2)}e.dot(f,4.123,p,.158,6987194,"metal");let g=s.mesh(t,s.cylinder(17),16738840,"neon",f,2.196,p,.263,1.514,.263),m=rn(s,t,f,2.278,p,5.12,16737308,.147,.04);i.push({hot:g,aura:m,j:u,d});let x=5.351*d;e.put(s.cylinder(22),Cr,"iron",x,2,p,.163,4.61,.163);for(let v=0;v<13;v++)e.put(s.cylinder(17,.657),10396046,"glaze",x,.832+.26*v,p,.481,.143,.481);e.dot(x,4.23,p,.341,F.brass),u&&Xe(s,t,[x,4.21,p],[x,4.21,p+4.09],.614,.051,F.brass),u<6&&r.push(yg(s,t,[f,4.141,p],[f,4.141,p-4.09],u*9+55+d,d<0?"high":"mid",u%2))}u%2&&r.push(yg(s,t,[-2.731,4.141,10-u*4.09],[2.731,4.141,10-u*4.09],419+u,"low",Le(u/2)%2))}for(let u=0;u<76;u++){let d=n(-23,22),f=n(-31,14);Lt(d)<6||(e.put(s.cylinder(10,.831),1583412,"iron",d,4,f,.672,18,.672),e.put(s.cylinder(12),676726,"lit",d,8.13,f,.723,.106,.723))}e.box(0,-.073,0,35,.144,61,1317412,"wet"),e.seal();let a=ut(t,0,.071,-5),l=ut(a,.471,.5,0);s.block(a,0,.211,0,2.33,.41,1.91,6370082,"wood",!0);let c=[];for(let u of[-1,1])s.block(l,-.91,0,.41*u,1.89,.119,.132,F.brass,"metal").name="switch-blade-"+u,s.block(a,-.629,.59,.414*u,.218,.432,.229,F.gold,"metal").name="switch-post-"+u,c.push(rn(s,a,-.508,.809,.414*u,.92,12646655,0,.12));let h=Math.atan2(.306,.991)+Math.asin(.0595/Math.hypot(.306,.991));return s.drum(l,-1.82,0,0,.142,1.36,9117718,"paint").rotation.x=G/2,be(s,t,"embers",{speed:.81,size:.022,tint:9091839,count:532}),u=>{let{t:d}=u,f=9-3.13*d,p=u.shot==="contact";le(u,"night",{density:.068,ev:.96,shadow:[0,1.12,p?-5:f,7.1],sun:[.34,.71,-.83],sunlight:1.71,rays:0,bloom:.416,veil:.476});let{low:g,mid:m,high:x}=u.rhythm,v=u.still?.29:1,y=u.start+5.2,_=g.index>=0&&g.time>=y,M=g.nextTime>=y?Pe(dt(0,1-g.due/.46),2.1):0,w=_&&g.time<y+1.36?v*g.hit:0;l.rotation.z=-Xt(1.22,h,_?1:M),c.forEach(T=>{T.material.uniforms.intensity.value=.49*w}),i.forEach(({hot:T,aura:E,j:b,d:S})=>{let A=S<0?x:m,I=A.index%2===b%2?A.hit:0,N=.74+v*(I*.49+g.hit*.19);T.scale.y=1.37*N,E.material.uniforms.intensity.value=N*.094}),r.forEach(T=>T(u));for(let T=0;T<3;T++)Qt(u,T,[T%2?2.69:-2.69,1.78,p?-1.36-T*4:f+3-3.16*T],16737815,5.19+v*6.3*(T%2?m:x).hit,.51);p?Qt(u,3,[-.45,1.02,-4.58],7985407,.47+w*3.7,.41):Qt(u,3,[0,3.84,f-3.1],6281471,9.6+v*17*g.hit,.751),p?It(u,38,[[.52,1.14,-2.38,-.291,1.15,-5,-.161],[-1.8,1.04,-3.43,-.42,.847,-5.03,.045],[-1.37,3.14,-6.88,-.38,.88,-4.96,1.21]],.008):It(u,55,[[-1.945,2.29,f,1.567,2.21,f-6.44,.28],[.519,3.36,f,-.481,3.83,f-5.55,-.12],[1.62,4.96,f,-1.79,3.717,f-4.31,-.41]],.0031)}}var v4={low:{hold:.046,rise:.158,fall:.129,rest:.32,peak:.906,depth:.044},mid:{hold:.043,rise:.102,fall:.089,rest:.294,peak:.751,depth:.034},high:{hold:.044,rise:.064,fall:.051,rest:.101,peak:.289,depth:.013},extra:{hold:.042,rise:.048,fall:.036,rest:.074,peak:.185,depth:.011}},y4={time:-1/0,index:-1,age:1/0,due:1/0,strength:0,nextStrength:0};function Gp(s,t,e){let{age:n,due:i,time:r,index:o}=s,a=v4[t],l=Number.isFinite(n)&&n>=0,c=Number.isFinite(i)&&i>=0,h=l?hn(s.strength):0,u=c?hn(s.nextStrength):0,d=n+i,f=oe(a.hold,dt(.001,d*.31)),p=l&&n<=f,g=p?a.depth*(.38+.62*h)*C(G*n/f)**2:0,m=dt(0,n-f),x=dt(.001,m+i),v=oe(a.rise,x*.53),y=oe(a.fall,x*.47),_=l?1-gt(v,a.rise*2.36,m):0,M=c?1-gt(y,a.fall*2.39,i):0,w=Xt(a.rest,a.peak*(.46+.54*h)*.87,_),T=Xt(w,a.peak*(.53+.47*u),M),E=Xt(.32,1,hn(x/(a.rise+a.fall))),b=p?0:C(.5*G*hn(m/v))*C(.5*G*hn(i/y)),S=p?0:T*b*E;return{time:r,index:o,strength:h,contact:p,age:n,gap:S*e,compression:g*e,energy:l?h*Be(-n/(a.rise*.74)):0}}function _4(s,t,e){let r=Ut(84,43,(f,p)=>[p*z(mt*f),0,p*C(mt*f)]),o=Gt(-1),a=Gt(0),l=Gt(1),c=Gt(0),h=ve(s.u,"leather",jt(e==="low"?14064470:13940631),{fragmentShader:`uniform float impactRadius, force, gap, centre;
`+Se.replace("// HOOK_SURFACE",`
      float r=vUV.y;
      float a=vUV.x*6.2831853;
      float scar=texture2D(grit,vec2(cos(a),sin(a))*r*.74).x;
      float warp=.0045*(scar-.5);
      float wear=.74+.18*scar+.18*w.r;
      float stripe=1.-smoothstep(.004,.008,abs(r+warp-.868));
      stripe+=1.-smoothstep(.001,.003,abs(r+warp-.898));
      stripe+=smoothstep(.955,.98,r);
      float ring=1.-smoothstep(.01,.017,abs(r+.026*sin(a*3.)-.744));
      float mark=step(.12,sin(a*3.-r*13.))*ring;
      base*=wear*mix(1.,.68,smoothstep(.65,1.,r));
      base=mix(base,vec3(.119,.013,.008),sat(stripe+mark)*.85);
      float scuff=(1.-smoothstep(.065,.32,r+warp))*(.64+.36*scar);
      base*=1.-.31*scuff;
      float footprint=length(vec2(r*cos(a)-centre,r*sin(a)));
      base*=1.-.61*exp(-gap*11.-43.*footprint*footprint);
      height=.22*grit3.y+.09*scar;relief=.0035;
      float shock=exp(-76.*abs(r-impactRadius));
      float ping=force*(shock*1.91+2.13*exp(-5.*r*r));
      glow+=ping;
      base+=vec3(.275,.056,.005)*ping;
      rough=.73+.15*scar;
    `)});Object.assign(h.uniforms,{impactRadius:o,force:a,gap:l,centre:c});let u=s.mesh(t,r,16777215,h);u.name=e+"-head";let d=r.attributes.position;return d.setUsage(Z.DynamicDrawUsage),r.boundingSphere=new Z.Sphere(Ct(),1.016),(f,p,g,m,x)=>{let v=f.age,y=v<.43;o.value=y?v*5.17:-1,a.value=f.energy*(x?.24:1),l.value=g,c.value=m;for(let _=0;_<=43;_++){let M=_/43,w=v-M*.069,E=(y&&w>=0?.027*f.strength*C(mt*15.1*w)*Be(-14.1*w)*gt(.14,.31,M)*(1-M*M):0)-p*(1-gt(.048,.58,M));for(let b=_*85;b<(_+1)*85;b++)d.setY(b,E)}d.needsUpdate=!0,r.computeVertexNormals()}}function b4(s,t,e,n){let i=Bt(e==="low"?62371:62039),r=Tt(n,()=>[i(.066,.848),i(0,mt),i(.61,3.43),i(.019,.46),i(0,.026),i()]),o=new Z.BufferGeometry,a=new Z.Float32BufferAttribute(new Float32Array(n*3),3);a.setUsage(Z.DynamicDrawUsage),o.setAttribute("position",a),o.setAttribute("weight",new Z.Float32BufferAttribute(r.map(u=>u[5]),1));let l=Gt(0),c=Gt(1),h=new Z.Points(o,new Z.ShaderMaterial({uniforms:{amp:l,size:c},transparent:!0,depthWrite:!1,vertexShader:`
      attribute float weight;
      uniform float amp,size;
      varying float intensity;
      void main(){
        vec4 eye=modelViewMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*eye;
        gl_PointSize=clamp(size*(.9+weight*2.75)/max(.02,-eye.z),1.,10.);
        intensity=(.31+.67*weight)*(.26+amp*1.44);
      }`,fragmentShader:`
      varying float intensity;
      void main(){
        float a=1.-smoothstep(.02,.5,length(gl_PointCoord-vec2(.5)));
        gl_FragColor=vec4(2.38,1.113,.37,a*intensity);
      }`}));return h.name=e+"-grains",h.layers.set(1),h.frustumCulled=!1,t.add(h),(u,d,f)=>{l.value=u.energy*(d?.14:1),c.value=f/780;let p=u.age<.77;for(let g=0;g<n;g++){let[m,x,v,y,_]=r[g],M=p?dt(0,u.age-m*.069-_):0,w=v*(.43+.57*u.strength)*(d?.47:1),T=dt(0,M*(w-4.905*M)),E=m+y*T*(.81+.17*z(u.index+17*g));a.setXYZ(g,E*z(x),.004+T,E*C(x))}a.needsUpdate=!0}}function M4(s,t,e){let n=s.batch(t),i=s.geo("lacquer-shell",()=>gn([[.004,-1.676],[.813,-1.676],[.95,-1.64],[1.046,-1.577],[1.14,-1.22],[1.19,-.815],[1.14,-.41],[1.046,-.088],[1.01,-.017]],72));s.mesh(t,i,e?1588294:8460818,"glaze");for(let r of[-.024,-1.613]){n.ring(0,r,0,1.018,.034,3348758,"leather",68,G/2),n.ring(0,r<=-1?r+.153:r-.153,0,1.089,.029,13211718,"metal",68,G/2),n.ring(0,r<=-1?r+.191:r-.191,0,1.096,.012,14728049,"metal",58,G/2);for(let o=0;o<63;o++){let a=mt*o/63;n.dot(1.02*z(a),r+.025,1.02*C(a),.023,o%3===0?11893555:2891032,"metal",.73)}}for(let r=0;r<29;r++){let o=mt*r/29,a=(l,c,h)=>[h*z(l),c,h*C(l)];n.rod(a(o,-.172,1.095),a(o+.094,-.821,1.215),.014,F.hemp,"rope",6),n.rod(a(o+.094,-.821,1.215),a(o+.197,-1.476,1.093),.014,F.hemp,"rope",6),n.dot(...a(o+.094,-.821,1.218),.032,14854227),n.dot(...a(o,-.114,1.061),.039,2300186)}n.put(s.cylinder(26,.79),3745322,"iron",0,-2.79,0,.619,2.469,.619),n.ring(0,-1.693,0,.833,.063,F.brass,"metal",48,G/2),n.ring(0,-1.935,0,.611,.039,F.gold,"metal",48,G/2),n.ring(0,-2.063,0,.583,.021,F.brass,"metal",48,G/2),n.seal()}function Tg(s,t,e,n,i,r,o,a,l){let c=e==="mid",h=ut(t,n,i,r);h.rotation.x=a;let u=ut(h,0,0,0,o,l),d=_4(s,u,e),f=b4(s,u,e,c?367:973);M4(s,u,c);let p=1.58,g=.711,m=c?.164:.198,x=Math.hypot(p,g-m),v=ut(u,p,g,0);v.name=e+"-arm";let y=s.batch(u);for(let k of[-1,1])y.box(p,-.684,k*.173,.114,2.795,.086,5515545,"paint"),y.rod([p,.013,k*.173],[p+.62,-1.34,k*.173],.042,F.rust,"metal"),y.rod([p,-.23,k*.173],[.72,-1.85,k*.173],.047,F.iron,"iron"),y.ring(p,g,k*.209,.146,.23,F.brass,"metal",33),y.ring(p,g,k*.226,.082,.22,F.iron,"iron",27),y.dot(p,g,k*.245,.058,F.gold,"metal",1,.56);y.rod([p,g,-.21],[p,g,.21],.121,F.brass,"metal",32),y.box(1.928,-1.336,0,.984,.183,.522,4725015,"paint"),y.box(1.503,-1.778,0,1.93,.183,.523,F.iron,"iron"),y.seal();let _=s.batch(v);_.rod([-x+.044,0,0],[.599,0,0],.058,12818268,"wood",26);for(let[k,O,B,q,W]of[[-x+.184,.14,.089,F.brass,"metal"],[-x+.29,.061,.067,4205600,"leather"],[-.403,.325,.072,11413266,"cloth"],[.381,.26,.132,F.iron,"iron"],[.378,.094,.136,F.brass,"metal"]])_.rod([k-O/2,0,0],[k+O/2,0,0],B,q,W,22);for(let k=0;k<9;k++){let O=-.56+k*.039;_.ring(O,0,0,.073,.065,k%3===0?F.gold:4790293,"rope",22,0,G/2)}_.seal();let M=s.mesh(v,s.geo("bachi-ball",()=>new Z.SphereGeometry(1,48,32)),c?15847585:15648659,"wood",-x,0,0,m);M.name=e+"-mallet";let w=ut(M);s.rim(w,0,.426,0,.913,.064,6494224,"leather",48,G/2),s.rim(w,0,.537,0,.85,.046,F.gold,"metal",48,G/2),s.rim(w,0,.635,0,.779,.044,6101777,"leather",48,G/2);let T=s.mesh(u,s.cylinder(23),F.silver,"polish"),E=s.mesh(u,s.cylinder(21),6824731,"paint"),b=Ct(p+.591,-1.213,0),S=s.orb(v,.583,0,0,.098,F.brass,"metal"),A=Ct(),I=Ct(),N=rn(s,u,0,.078,.11,1.62,c?7722219:16756299,0);return(k,O,B)=>{let q=Gp(k,e,l),W=q.compression/l,at=q.gap/l,st=Math.asin((g-m+W-at)/x);v.rotation.z=st,M.rotation.z=-st,v.updateMatrix(),A.copy(S.position).applyMatrix4(v.matrix),I.copy(b).lerp(A,.61),Oe(T,b,A,.047),Oe(E,b,I,.103);let ft=p-x*z(st);return d(q,W,at,ft,O),f(q,O,B),N.material.uniforms.intensity.value=q.energy*(O?.015:.113),q}}function S4(s,t){let n=ut(t,1.93,.511,-.383,0,.788);n.rotation.x=.192;let i=s.batch(n);i.put(s.cylinder(25),8675389,"metal",0,-1.19,0,.043,4.91,.043),i.put(s.cylinder(31),6431775,"paint",0,-2.279,0,.087,3.48,.087),i.put(s.cylinder(32),2365204,"leather",0,-.283,0,.157,.132,.157);for(let u of[-.47,-.795,-1.872])i.ring(0,u,0,.108,.23,F.gold,"metal",27,G/2);for(let u=0;u<3;u++){let d=u*mt/3;i.rod([.007,-1,0],[.671*z(d),-3.57,.671*C(d)],.036,F.iron,"iron",10)}i.seal();let r=s.geo("beaten-brass",()=>gn([[.061,.232],[.124,.235],[.185,.22],[.231,.158],[.317,.119],[.467,.091],[.601,.059],[.762,.036],[.947,.015],[1,0],[1,.013],[.976,.026],[.741,.055],[.558,.091],[.373,.119],[.271,.145],[.207,.231],[.162,.25],[.061,.251]],92)),o=Gt(0),a=ve(s.u,"metal",jt(15246919),{fragmentShader:`uniform float gleam;
`+Se.replace("// HOOK_SURFACE",`
      float r=length(p.xz);
      float engrave=.5+.5*cos(r*381.);
      height+=.18*engrave;
      relief=.0019;
      base*=.82+.23*engrave;
      rough=.28+.076*pits;
      glow=gleam*(.073+.96*smoothstep(.709,.78,r));
    `)});a.uniforms.gleam=o;let l=s.mesh(n,r,16777215,a),c=s.mesh(n,r,16777215,a);l.name="high-top",c.name="high-bottom",c.rotation.x=G;let h=ut(n);return s.drum(h,0,.343,0,.097,.183,4137502,"leather"),s.drum(h,0,.411,0,.128,.039,F.gold,"metal"),s.drum(h,0,.458,0,.094,.061,F.iron,"iron"),(u,d)=>{let f=Gp(u,"high",.788),p=f.age,g=p<.3?.031*C(p*94)*Be(-13*p):0,m=f.gap/.788,x=g*gt(0,.056,m)*f.strength;return l.rotation.z=x,l.position.y=m+Lt(C(x)),l.scale.y=1-f.compression*4,h.position.y=l.position.y-.24*f.compression*4,o.value=f.energy*(d?.18:.94),f}}function w4(s,t){let e=ut(t,-.841,.879,-2.392,.153),n=ut(e),i=ve(s.u,"metal",jt(13363455)),r=.026,o=.048,a=s.rod(n,[-.354,0,0],[.354,0,0],r,16777215,i,24);a.name="extra-bar",s.cord(n,[[.352,0,0],[.392,.021,0],[.385,.081,0],[.232,.346,0],[.058,.624,0],[0,.657,0],[-.058,.624,0],[-.223,.35,0],[-.378,.098,0]],r,16777215,i,12,58),s.rim(e,0,.69,0,.079,.115,F.gold,"metal",24,0).rotation.y=G/2,s.rod(e,[0,.76,0],[0,1.33,0],.011,F.hemp,"rope"),s.rod(e,[0,-3.321,-.466],[0,1.33,-.466],.046,F.iron,"iron"),s.rod(e,[0,1.32,-.466],[0,1.32,.09],.036,F.brass,"metal"),s.rod(e,[0,-.619,-.466],[0,-.619,0],.059,F.iron,"iron"),s.drum(e,0,-.579,0,.086,.49,6495506,"paint"),s.drum(e,0,-.35,0,.091,.064,F.brass,"metal");let l=ut(e);s.drum(l,0,-.17,0,.019,.34,F.silver,"metal");let c=s.orb(l,0,0,0,o,F.gold,"metal");return c.name="extra-mallet",(h,u)=>{let d=Gp(h??y4,"extra",1);n.position.y=d.compression;let f=d.age;return n.rotation.y=f<.31?.139*d.strength*C(56*f)*Be(-12*f)*(u?.3:1):0,l.position.y=n.position.y-r-o-d.gap,i.uniforms.finish.value.z=d.energy*(u?.38:2.64),d}}function T4(s,t){let e=s.batch(t),n=Bt(8224);e.put(s.cylinder(102),3086874,"wood",0,-2.52,0,6.44,.412,6.44);for(let i=0;i<5;i++)e.ring(0,-2.293,0,2.51+i*.61,.011,F.brass,"metal",84,G/2),e.ring(0,-2.286,0,2.61+i*.61,.008,7412242,"paint",84,G/2);for(let i=0;i<96;i++){let r=mt*i/96;e.box(4.72*z(r),-2.279,4.72*C(r),.182,.049,.72,i%3?F.iron:F.brass,"iron",0,-r+.07)}for(let i=0;i<27;i++){let r=i*G/26,o=6.316*z(r),a=-5.33*C(r)-1.976,l=n(3.69,8.1);e.put(s.cylinder(24),i%2?6497046:8865572,"metal",o,l*.5-3,a,.131,l,.131);for(let c=0;c<3;c++)e.ring(o,l-3-.157*c,a,.144,.145,F.gold,"metal",27,G/2);if(i%3===0){e.box(o,.71,a-.72,.346,11.7,.346,4461840,"wood");let c=n(1.017,3.36);e.put(s.cylinder(18,.91),9450253,"lit",o,c,a+.419,.236,.81,.236),e.box(o,c+1.1,a+.419,.029,2.07,.029,F.iron,"iron");for(let h of[-1,1])e.put(s.cylinder(20),3479065,"iron",o,c+h*.396,a+.419,.236,.066,.236)}}for(let i=-2;i<3;i++)e.ring(0,.26,-4.77,3.089+i*.119,.011,i%2?F.brass:5642263,"metal",106);for(let i=0;i<59;i++){let r=G*i/58;e.box(3.33*z(r),.26+3.33*C(r),-4.74,.054,.29,.077,i%3?10249003:11093512,i%3?"metal":"ember",0,0,r-G/2)}e.seal(),Me(s,t,Tt(17,()=>[n(-9,9),n(-3,2),n(-13,-4),n(5,11),n(2,6)]),7544846,.44,.196),be(s,t,"embers",{size:.024,wind:.48,opacity:.82,speed:1.96,count:413,range:13})}function Wp(s,t){T4(s,t);let e=Tg(s,t,"low",0,0,.228,1.123,.158,1.133),n=Tg(s,t,"mid",-1.72,.544,-1.279,G-.47,.237,.764),i=S4(s,t),r=w4(s,t);return o=>{let{shot:a,still:l}=o,c=e(o.rhythm.low,l,o.height),h=n(o.rhythm.mid,l,o.height),u=i(o.rhythm.high,l),d=r(o.rhythm.extra,l);o.impact=t.userData.impact={low:c,mid:h,high:u,extra:d};let f=l?.23:1,p=c.energy*f,g=h.energy*f,m=u.energy*f;le(o,"night",{shadow:[0,.26,-.411,4.3],density:.053,fog:5514795,veil:.527,ambient:.533,ev:.977,rays:.116,bloom:.254,sun:[-.36,.57,-.62],disc:0,sky:.36});let x=s.u;x.sunLux.value.setHex(16761735).multiplyScalar(3.97),x.skyLux.value.setHex(9152724).multiplyScalar(.545),Qt(o,0,[-.38,.611,.622],16756553,.414+p*2.26,.341),Qt(o,1,[-1.54,1.223,-.896],6340863,1.13+3.451*g,.317),Qt(o,2,[1.611,1.63,-.37],16764270,1.535+m*.86,.21),Qt(o,3,[.19,1.697,-3.26],16728860,6.71+1.67*p,.471),a==="mallet"?It(o,39,[[-.746,.832,2.878,0,.566,.147,.059,41.5],[-.964,1.39,3.573,-.19,.386,-.13,-.09,39],[.321,2.412,3.8,0,.283,-.163,.054,39]],.009):a==="tutti"?It(o,46,[[-1.639,1.11,3.862,-.311,.284,-.21,-.162],[.442,1.374,3.391,.031,.343,-.079,.136]],.008):a==="brass"?It(o,39,[[3.317,.882,.938,1.741,.485,-.264,.126],[2.617,1.429,1.868,1.511,.421,-.175,-.073]],.008):It(o,50,[[1.42,1.746,3.339,-.188,.31,-.269,.112],[-.333,3.32,3.056,-.373,.247,-.308,-.136],[-1.193,1.37,2.971,-.568,.481,-.416,.089]],.004)}}var Ag=(s,t)=>-.035+.64*gt(8,61,Lt(t))*(1+C(s*.072+t*.114));function Eg(s,t){let e=5.090909090909091,n=s/e,i=-t/e,r=Le(n),o=Le(i),a=Nn(n),l=Nn(i),c=(h,u)=>Ag(e*h,-e*u);return a+l<=1?c(r,o)*(1-a-l)+c(r+1,o)*a+c(r,o+1)*l:c(r+1,o)*(1-l)+c(r,o+1)*(1-a)+c(r+1,o+1)*(a+l-1)}function Rr(s,t,e=1271,n=!1){let i=s.batch(t),r=Bt(e),o=s.geo("salt-floor",()=>Ut(110,110,(c,h)=>{let u=560*(c-.5),d=560*(.5-h);return[u,Ag(u,d),d]})),a=ve(s.u,"wet",jt(15128781),{fragmentShader:Se.replace("// HOOK_SURFACE",`
    vec2 q=vW.xz*.311;
    q+=.086*vec2(w.x,grit3.r);
    q.y*=1.154701;
    vec2 pt=fract(q),tile=floor(q);
    vec2 neighbours=vec2(8.,9.);
    for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++){
      vec2 other=vec2(float(x),float(y));
      vec2 offset=vec2(hash(tile+other),hash(tile+other+71.))*.69+.155;
      vec2 dist=other+offset-pt;
      float delta=dot(dist,dist);
      neighbours=vec2(min(neighbours.x,delta),min(neighbours.y,max(neighbours.x,delta)));
    }
    float crack=(1.-smoothstep(.0,.049,neighbours.y-neighbours.x))*(.48+.72*grit3.r)*exp(-vD*.014);
    base*=.69+.42*w.r-crack*.79;
    rough=clamp(.21+.51*w.y+.3*crack,.14,.78);
    relief=.032;
    height+=crack;
  `)});n||s.mesh(t,o,16777215,a);let l=s.geo("salt-stack",()=>Ut(13,22,(c,h)=>{let u=c*mt,d=(1-.76*h**3)*(1+.151*C(u*8+.74*C(h*12))+.092*C(h*58)+.131*z(h*17))*(1+.12*C(u*21));return[z(u)*d+h**3*.61,h,C(u)*d]},!0));for(let c=0;c<111;c++){let h=r(0,mt),u=r(62,187),d=r(3,19),f=r(21,93),p=u*z(h),g=u*C(h);i.put(l,r.pick([10978149,8671293,6704969,9849142]),"cliff",p,-3,g,d,f,d*r(.48,1.1),r(-.136,.132),h,r(-.139,.169))}i.seal(),Me(s,t,Tt(28,()=>[r(-151,151),r(.19,11),r(-140,-39),r(36,97),r(5,16)]),14203286,.61)}function E4(s,t,e,n,i,r,o){let a=Ut(52,10,(c,h)=>[c,h,0]),l=ve(s.u,"cloth",jt(r),{fragmentShader:Se.replace("// HOOK_SURFACE",`
    float d=min(vUV.y,1.-vUV.y);
    float gilt=1.-smoothstep(.0,.007,abs(d-.073));
    gilt+=1.-smoothstep(.0,.003,abs(d-.091));
    float zig=1.-smoothstep(.003,.012,abs(d-.141-.026*cos(149.*vUV.x)));
    base=mix(base,vec3(.94,.472,.149),sat(gilt+zig*.78));
    wrap=.34;
  `)});return s.mesh(t,a,16777215,l),c=>An(a,52,10,(h,u)=>{let d=6.78*h-2.76*c+e,f=.281*C(2.33*d+.37*u)+.081*z(4.31*d+u);return[h*n,i*(u-.5)+h*.71*z(d)+.127*C(d*3.4),i*h*(.49*C(d)+f)+.113*u]})}function Cg(s,t){let e=Bt(936),n=[];for(let i=0;i<11;i++){let r=e(-4,-2),o=-1.29-i*2.93,a=e(2.411,3.35);s.drum(t,r,.36,o,.062,10.95,F.rust,"wood");let l=ut(t,r,a,o,e(-.151,.118));n.push(E4(s,l,i,11,3.6,i%3?10029061:11803401)),s.orb(t,r,5.813,o,.14,F.gold)}return Rr(s,t),i=>{le(i,"salt",{shadow:[0,3,0,8],density:.012,ev:.93,sunlight:6.19,rays:.19}),n.forEach((r,o)=>r(i.t*.78+o)),It(i,47,[[-.43,3.21,2.2,1.32,3.021,-1.5,.02],[2.67,3.74,3.72,-1.61,2.81,-1.64,-.41],[10.61,4.71,3.33,2.33,2.94,-5.34,-.71]],.0056)}}function Xp(s,t,e=!1,n=e){let i="lacquer-mask",r=s.tools.get(i);r||(r=ve(s.u,"bone",jt(16378835),{fragmentShader:Se.replace("// HOOK_SURFACE",`
      vec2 q=(vUV-.5)*2.;
      float x=abs(q.x),y=q.y;
      float eyes=y-.113-.27*(x-.4);
      float pupil=length(vec2((x-.419)*3.87,eyes*18.4));
      float stroke=length(vec2((x-.416)*2.93,(eyes-.04)*6.2));
      float brow=abs(y-.444-.159*(x-.24)+.234*sin(x*5.73));
      float red=smoothstep(.017,.01,brow)*step(.296,x)*step(x,.89);
      red+=1.-smoothstep(.148,.169,length(vec2(x-.581,y+.121)));
      red+=1.-smoothstep(.79,.91,stroke);
      red+=1.-smoothstep(.94,1.01,length(vec2(x*3.46,(y+.528-.032*cos(18.*x))*14.1)));
      vec3 lacquer=vec3(.53,.018,.007);
      base=mix(base,lacquer,sat(red));
      base=mix(base,vec3(.007,.006,.011),1.-smoothstep(.84,1.,pupil));
      base=mix(base,vec3(.018,.011,.01),smoothstep(.027,.0,abs(y+.509))*step(x,.18));
      float gold=1.-smoothstep(.072,.091,length(vec2(x,y-.506)));
      gold+=smoothstep(.711,.725,y+.051*cos(q.x*10.));
      gold+=1.-smoothstep(.004,.014,abs(y-.681+.049*cos(q.x*10.)));
      base=mix(base,vec3(.88,.424,.061),sat(gold));
      metal=.31*sat(gold);
      rough=.34;
      relief=.0016;
    `.replace("smoothstep(.017,.01,brow)","(1.-smoothstep(.01,.017,brow))").replace("smoothstep(.027,.0,abs(y+.509))","(1.-smoothstep(.0,.027,abs(y+.509)))"))}),r.userData.print="mask",s.tools.set(i,r));let o=s.geo("ceramic"+n,()=>Ut(n?58:15,n?54:16,(l,c)=>{let h=(c-.5)*2,u=(l-.5)*2,d=Ne(dt(0,1-h*h)),f=.172*Math.exp(-u*u*56-(h+.093)**2*9),p=.053*Math.exp(-((Lt(u)-.48)**2)*14-(h+.242)**2*24),g=.084*Math.exp(-((Lt(u)-.41)**2)*15-(h-.116)**2*144),m=.071*Math.exp(-u*u*9-(h+.506)**2*66);return[d*C(u*1.43)*(.74+h*.122),h,d*.598*z(1.38*u)+f+p+m-g]}));if(s.mesh(t,o,16777215,r),s.orb(t,0,.066,-.151,.752,2104349,"leather",1.37,.66),!e)return;let a=s.batch(t);for(let l=-18;l<=18;l++){let c=l*.078,h=C(c),u=z(c),d=1.169+.281*z(c*4)+.039*(l%2);a.rod([h*.52,.473+u*.32,-.183],[h*d,.41+u*d,-.293],.017,F.gold),a.box(h*d,.41+u*d,-.293,.038,.349,.031,l%2?7750688:14924653,"metal",0,0,-c),a.dot(h*d,.41+u*d,-.238,.032,F.amber,"lit")}for(let l of[-1,1]){a.ring(.714*l,-.097,.129,.167,.061,F.gold);for(let c=0;c<8;c++)a.dot(.71*l,-.256-c*.086,.129,.031,14654550);a.put(s.cylinder(9,.19),11738123,"cloth",.714*l,-1.016,.123,.101,.401,.101);for(let c=0;c<9;c++)a.box(l*(.71+c*.046),.162,-.221,.061,1.62+.3*z(c),.134,1381401,"wood",0,0,-l*.116)}a.seal()}function A4(s,t,e){let n=Bt(e),i=s.batch(t),r=new Z.Object3D,o=s.geo("salt-crystal",()=>new Z.OctahedronGeometry(1)),a=Tt(134,()=>(i.put(o,n.pick([14465179,15319701,16775145,16768430]),"wet",0,0,0,1),[n(0,mt),n(1.04,5.9),n(.4,2.39),n(.008,.046),n(-17,17)])),[l]=i.seal();l.name="foot-salt",l.layers.set(1),l.frustumCulled=!1;let c=Me(s,t,Tt(9,h=>[.96*z(mt*h/9),.175,.96*C(mt*h/9),n(1.35,2.83),n(.39,.94)]),16240290,.54,.3);return(h,u)=>{if(l.visible=c.visible=h>=0&&h<.538&&u>.03,!l.visible)return;c.material.uniforms.opacity.value=.47*u*gt(0,.041,h)*(1-gt(.089,.534,h));let d=0;for(let[f,p,g,m,x]of a){let v=h*(g*(.68+.36*u)-4.905*h);if(v<0)continue;let y=.51+h*p*(.42+.58*u);r.position.set(y*z(f),v+m+.0225,y*C(f)),r.scale.set(m,.66*m,.39*m),r.rotation.set(x*h,f,x*h*.82),r.updateMatrix(),l.setMatrixAt(d++,r.matrix)}l.count=d,l.instanceMatrix.needsUpdate=!0}}function C4(s,t,e=!0,n=0){let i=ut(t),r=ut(i),o=ut(r,0,2.92,.691);if(o.scale.setScalar(2.666),Xp(s,o,!0),n){let h=o.children[0].material,u="lacquer-colourway-"+n%2,d=s.tools.get(u);if(!d){let f=h.fragmentShader.replace("metal=.31*sat(gold);",n%2?"base=mix(base*vec3(.032,.047,.059),vec3(.91,.39,.029),sat(gold+red));metal=.61;":"base=mix(base*vec3(.79,.09,.036),vec3(.026,.009,.004),sat(red));metal=.27;");d=ve(s.u,"bone",h.uniforms.pigment.value,{fragmentShader:f}),d.userData.print="mask",s.tools.set(u,d)}o.children[0].material=d;for(let f of[-1,1])s.cord(o,[[f*.59,.49,.02],[f*.95,.79,-.23],[f*1.32,1.21,-.13],[f*1.19,1.74,.16]],.057,F.brass,"metal"),s.cord(o,[[f*.94,.82,-.21],[f*1.52,.916,-.31],[f*1.71,1.37,-.14]],.032,F.iron,"metal")}let a=s.batch(r);a.box(0,0,0,7.41,.564,4.47,6438193,"wood"),a.box(0,-.18,0,7.87,.184,4.74,F.brass,"metal"),a.box(0,.261,0,7.77,.178,4.66,11605771,"paint");for(let h=-12;h<=12;h++)a.box(h*.304,0,2.28,.086,.51,.167,F.brass,"metal"),a.put(s.cylinder(12),16740123,"lit",h*.304,-.536,2.223,.107,.406,.117);let l=[];for(let h of[-1,1])for(let u=0;u<4;u++){let d=h*(3.627-u*.44),f=5.34+u*.473;if(a.rod([d,-.227,-u*.596],[d,f,-u*.596],.046,F.brass),a.dot(d,f,-u*.596,.109,F.gold),u<2||e){let p=xn(s,r,d,f-.56,-u*.596,5.3+u,.864,11674381,h+u,.288);p.flag.rotation.y=G*.54,l.push(p)}a.rod([d,.27,-u*.596],[d*.736,f*.556,-u*.596-1.17],.061,5452322)}a.seal();let c=[];for(let h=-1;h<=1;h++)for(let u of[-1,1]){let d=ut(i),f=s.mesh(d,s.cylinder(10,.67),7094567,"wood"),p=s.mesh(d,s.cylinder(11,1.54),4596763,"wood"),g=s.mesh(d,s.cylinder(9),F.brass,"metal"),m=s.orb(d,0,0,0,.274,9186326,"paint"),x=Tt(5,T=>s.mesh(d,s.cylinder(14),T%2?F.brass:F.iron,"metal")),v=s.mesh(d,s.cylinder(11),F.brass,"metal"),y=s.mesh(d,s.cylinder(20),3290680,"iron"),_=ut(d),M=s.drum(_,0,.146,0,.533,.247,F.iron,"iron",14,.71);M.name="sole",s.drum(_,0,.281,0,.354,.019,F.gold),s.drum(_,0,.437,0,.237,.44,F.rust,"metal");let w=e?A4(s,_,391+73*h+u):null;c.push({g:d,foot:_,shin:p,femur:f,tendon:g,cap:m,d:u,i:h,collars:x,servo:v,joint:y,scatter:w})}return{root:i,body:r,move(h,u,d,f){let p=d.age<.55&&d.age>=0?d.strength*C(d.age*25)*Be(-d.age*8):0,g=6.284+Eg(i.position.x,i.position.z)+.176*C(u*G)**2-.48*p;r.position.y=g,r.rotation.set(.033*z(u*G*.5)-.037*p,.036*C(h),.047*C(u*G)),o.rotation.y=.131*C(h*1.24),o.rotation.x=.078+.126*z(h*.42)+.087*p,l.forEach(m=>m.blow(h,1.38));for(let{foot:m,shin:x,femur:v,tendon:y,cap:_,d:M,i:w,collars:T,servo:E,joint:b,scatter:S}of c){let A=Nn(u*.5+(w===0?0:.5)+(M>0?0:.5)),I=dt(0,A-.5)*2,N=A<.5?1-4*A:-1+2*gt(0,1,I),k=Ct(w*2.679,g,M*1.781),O=Ct(w*3.67,0,M*2.88+N*.765);O.y=Eg(i.position.x+O.x,i.position.z+O.z)-.0225+C(I*G)*1.27;let B=Ct(w*3.49+C(h)*.34,(g+O.y)*.51+.119,M*4.367+N*.498);m.position.copy(O),_.position.copy(B),m.rotation.x=.213*C(I*mt),S?.(A<.5?d.age:1/0,d.strength*(f?.18:1)),O.y+=.377,Oe(x,O,B,.131),Oe(v,B,k,.196),Oe(E,B.clone().add(Ct(-.231,0,0)),O.clone().add(Ct(-.211,.312,0)),.046),Oe(b,B.clone().add(Ct(-.338,0,0)),B.clone().add(Ct(.338,0,0)),.171),T.forEach((q,W)=>{let at=[.092,.16,.714,.755,.896][W];Oe(q,O.clone().lerp(B,at),O.clone().lerp(B,at+.029),.206)}),Oe(y,B.clone().add(Ct(.23,0,0)),k.clone().add(Ct(.38,-.23,0)),.048)}}}}function Rg(s,t){Rr(s,t);let e=Tt(5,a=>C4(s,t,!a,a)),n=Ve(s,t);e[0].root.name="lead-platform";let i=vn(s,t,67,2759706),r=Bt(7634),o=Me(s,t,Tt(32,()=>[r(-11,12),r(0,1.51),r(-8,8),r(2.46,8),r(1.54,4.16)]),14862500,.49,.21);return be(s,t,"dust",{range:36,count:601,size:.06}),a=>{let{t:l,beat:c}=a,h=a.rhythm.low,u=a.eventsAt(a.start).low.index+1,f=h.index<u?-oe(1,h.due/.6):h.index-u+h.age/(h.age+h.due),p=f*1.53-6.2,g=a.shot==="footfall";le(a,"salt",{density:.0072,ev:.741,sun:[.94,.39,.471],shadow:[0,5,p,18],rays:.08,veil:.53});for(let[m,x]of e.entries())x.root.position.set(m?(m%2?1:-1)*13.756*Math.ceil(m/2):0,0,p-m*9.67),x.move(l+m*.426,f+m%2,h,a.still);o.position.z=p,o.material.uniforms.opacity.value=.42+.29*a.kick,i(l,6,14,p,19,3,8,1.21,.174),n.root.position.set(-4.918,0,p+6),n.move(l,c*.5,{stride:.93,wind:1.4}),Qt(a,0,[-2,6,p+4.11],16742963,17,2),g?It(a,48,[[3.316,.345,p+7,.92,1,p+3,.092],[1.71,.653,p+2.87,-2.36,.62,p+2.39,.186],[-.62,.16,p-.926,-3.81,1.493,p-2.87,-.083]],.0034):It(a,44,[[11.083,2.36,p+23.62,-1.63,6.14,p+2,.049],[-4.216,4.121,p+20.363,-1.83,6.896,p-.87,-.048],[-12.694,7.233,p+7.441,-1.179,6.849,p-1,-.087]],.0019)}}function Ig(s,t){let e=Bt(85166);Rr(s,t,263,!0);let n=yn(s,t,{y:-21,wave:.447,color:734529}),i=s.batch(t),r=u=>u*u*.0058,o=[];for(let u=-91;u<=91;u++){let d=u*.441,f=e(2.08,2.319),p=e.pick([8672565,4797473,8674366,7689021]);if(Lt(d)<6.88){let g=s.block(t,0,r(d)-.06,d,f,.116,.401,p,"wood");u===-3&&(g.name="keystone"),o.push({p:g,z:d,delay:e(0,.26),seed:e(-1.2,1.2)})}else i.box(0,r(d)-.06,d,f,.116,.402,p,"wood",-.01159*d);for(let g of[-1,1]){let m=g*.912;Lt(d)>6.88&&i.dot(m,r(d),d,.034,2300955,"metal",.44),u%4===0&&Lt(d)>2&&(i.rod([m,r(d)-.212,d],[1.041*g,r(d)+1.19,d],.056,F.hemp,"rope"),i.put(s.cylinder(9),7093027,"wood",1.046*g,r(d)+1.01,d,.082,.41,.082),u%12===0&&i.dot(1.047*g,1.317+r(d),d,.079,F.amber,"neon"))}}for(let u of[-1,1])for(let d of[-1,1]){let f=u*1.058,p=Tt(19,g=>g*2.131+2.68);for(let g of[1.146,.56,-.226])s.cord(t,p.map(m=>[f,r(m)+g,d*m]),.047,F.hemp,"rope",7,47);i.box(u*1.379,11.14,38*d,.621,9,.613,F.rust,"paint"),i.box(u*6.66,-12.65,47.88*d,15,44,13.32,6308657,"cliff"),Gn(i,u*5.82,9.21,46.11*d,12,e)}i.seal();let a=Tt(2,u=>Ai(s,t,16,.09,F.hemp)),l=Ve(s,t),c=Me(s,t,Tt(47,()=>[e(-38,31),e(-18,-4),e(-45,45),e(14,50),e(6,16)]),10324073,.42,.18);be(s,t,"dust",{range:24,count:1431,wind:7.01,speed:-2.4});let h=[];for(let u=0;u<8;u++){let d=-13+u*4.91,f=xn(s,t,1,1.09+r(d),d,2.89,.278,12984586,u,.397);f.flag.rotation.y=.32,h.push(f)}return u=>{let{t:d,shot:f,beat:p}=u,g=.126*C(5.12*d),m=19.13-2.109*d,x=u.eventsAt(u.start+10.1).low,v=x.age<.79?x.time:u.start+9.6,y=u.seconds-v,_=dt(0,y),M=r(m)-4.63*_*_,w=gt(-.05,.73,y);a.forEach((T,E)=>{let b=E?1.058:-1.058;T.mesh.visible=y<.21,T.stretch([b,1.177,-2.681],[b,1.177,2.681],.12+.43*gt(-.9,0,y)+4.29*gt(0,.21,y))}),l.root.position.set(g,M,m),l.root.rotation.set(-.171*w,G+.64*w,.61*w),l.move(d,p,{stride:1.008,wind:1.67,lean:.199,arms:w,raise:.14+.623*w}),l.light.illuminate(u,0,1,.346),h.forEach(T=>T.blow(d,1.47));for(let{p:T,z:E,delay:b,seed:S}of o){let A=T.name==="keystone"?0:Lt(E+1.323)*.108+b*.51,I=dt(0,y-A),N=u.rhythm.low.age-.052*Lt(E+1.323),k=N>0&&N<.46?.109*C(N*27)*Be(-N*7)*u.rhythm.low.strength:0;T.position.set(S*I*1.73,r(E)-.067-I*I*4.84-.32*I-k,E+I*S*.52),T.rotation.set(-E*.0116+I*(1.78-.51*S),I*S*2.1,I*S*1.68)}le(u,"dusk",{sun:[-.362,.31,-1],density:.011,ev:.934,shadow:[g,M,m,8.2],rays:.163,veil:.521}),n(u),f==="precipice"?It(u,61,[[18,18.337,26,0,-.551,6,.341],[8,9.67,m+6.1,0,-1,m-5.14,.27],[.98,4.11,m+3.6,0,1,m-4.19,.029]],9e-4):f==="run"?It(u,62,[[-.38,M+.27,m+2.71,.22,M+.48,m-.53,.082],[.16,M+.76,m+3,.27,1.16,m-.322,-.066],[-.183,M+1.661,m+2,0,.87,m-1.77,.246]],.003):It(u,53,[[1.436,3.541,m-1.374,0,1,m,-.327],[2.546,M+1.516,m+.748,0,M+.94,m,-1.26],[1.304,M+1.086,m+3.871,0,M+.854,m,-2.91]],.0042)}}function Pg(s,t){let e=s.batch(t),n=Bt(22134);for(let r=0;r<377;r++){let o=n(-6,6),a=n(-7,7),l=n(-7,5);e.put(s.dot,9613774,"glass",o,a,l,n(.009,.082),n(.011,.061),n(.008,.069))}let i=e.seal();return be(s,t,"dust",{tint:9099519,count:861,wind:-.044,range:12,size:.017,opacity:.45}),r=>i.forEach(o=>{o.position.y=r*.243})}function Dg(s,t){let e=Ve(s,t,{carry:!1}),n=Gi(s,t,{inhabitant:!0}),i=Pg(s,t),r=Bt(9476),o=ut(t);for(let c=0;c<32;c++){let h=r(-11,12),u=r(-8,8);s.block(o,u,r(1.8,5.92),h,2.37,.093,.34,6044704,"wood").rotation.set(r(-1,1),r(0,3),r(-3,3))}let a=Tt(6,c=>xn(s,t,r(-4,3),r(-.87,3.73),r(-8,-4),r(1.71,4.12),.21,F.red,c,0)),l=rn(s,t,.712,10.01,-4.53,19.8,9890559,.41);return Me(s,t,Tt(26,()=>[r(-12,9),r(5,12),r(-15,-6),r(5,13),r(5,8)]),3780292,.363),c=>{let{t:h,u,shot:d}=c,f=-.14*h;le(c,"deep",{density:.061,shadow:[0,0,0,3.12],sun:[.21,.94,-.14],ev:.93,rays:.39,bloom:.335}),o.rotation.y=.137*h,o.position.y=.29*h,e.root.position.set(-.42,f,0),e.root.rotation.set(.15+.411*C(h*.61),.71*z(h*.46),Xt(-1.89,.671,gt(0,9.14,h))),e.move(h,h*.27,{stride:.318,wind:1.67,reach:[.812,1.33,.117],arms:.92,nod:-.156});let p=e.limbs[1].hand.getWorldPosition(Ct()),g=1-gt(3.08,9.96,h);n.root.position.copy(p).add(Ct(.28+.62*g,-.269-.91*g,.008));let m=n.root.position.clone().sub(p).normalize().applyQuaternion(e.root.quaternion.clone().invert());e.limbs[1].hand.quaternion.setFromUnitVectors(Ct(0,-1,0),m),n.root.rotation.set(.279*z(h),-1.06*h,.71+.74*C(h*.732));let x=c.rhythm.high.hit*(c.still?.15:1),v=c.rhythm.extra.hit*(c.still?.15:1);n.burn(h,.529+.38*x),n.illuminate(c,0,1,.296+.217*x),Qt(c,1,[.38,2.86,-1.27],5160191,8+4.34*v,.394),Qt(c,2,[.74,.92,1.36],16745286,.461,.294),a.forEach(({flag:y,blow:_},M)=>{y.rotation.z=h*.54+M,_(h*.224,.9)}),i(h),d==="inversion"?It(c,45,[[.01,-3.561,3.71,.144,.152,0,2.11],[1.159,-2.87,4.667,.031,.07,0,1.134],[-.447,-1.117,3.673,-.113,-.18,.12,.036]],.0051):It(c,42,[[p.x+1.339,p.y+.112,p.z+1.61,p.x+.11,p.y-.31,p.z,.07],[p.x+.251,p.y+.23,p.z+1.18,p.x+.19,p.y-.091,p.z,.299],[p.x-.278,p.y-.172,p.z+.934,p.x+.167,p.y-.013,p.z,.13]],.021)}}function Lg(s,t){let e=Ls(s,t,{city:!1,detail:!0}),n=Ve(s,t),i=Pg(s,t),r=5.321;e.root.scale.setScalar(r),e.root.position.set(-5.77*r,0,-2.63*r);let o=rn(s,t,-1.34,5.69,-6,11,7004908,.15);return a=>{let{t:l,u:c,shot:h}=a,u=h==="recognition",d=gt(5.81,9.23,l);le(a,"abyss",{sun:[.42,.73,.49],density:.037,veil:.55,ev:.911,rays:.26,shadow:[0,0,0,u?4.23:21]}),e.swim(l*.62,.19,.19*C(l));let f=.28*d;e.root.rotation.x=f,e.root.position.y=-.29+.146*C(.96*l)+7.67*d;let p=e.root.position.y-2.63*r*C(f);n.root.position.set(.76+.25*C(l),p-1.312,1.39+.22*z(l)),n.root.rotation.set(-.093,-1.911,.07+.29*z(l*.579)),n.move(l,l*.11,{stride:.21,wind:1.113,raise:.44,arms:.69,look:-.39}),n.light.illuminate(a,0,1,1.179),Qt(a,1,[.312,p+.67,.64],16750371,1.21,.221),Qt(a,2,[-2.19,3.82,1.39],5360639,31,1.4),i(l),u?It(a,32,[[-.766,p+.31,1.36,-.091,p+.21,.013,-.069],[-1.172,p+.259,2.96,.29,p+.02,.11,-.016],[-1.419,p+.262,4.866,.62,p+.08,.418,.112]],.008):It(a,51,[[-1.78,p+.107,6,.52,p,.77,.117],[-5,p-1.71,9.074,0,p+.041,.38,.548],[-11,p-4.17,17.86,.17,p+1.126,.026,1.161]],.0023)}}function R4(s,t){let e=new Map;for(let i of t)i.rig.traverse(r=>{if(!r.isMesh)return;let o=r.geometry.uuid+"/"+r.material.uuid;e.has(o)||e.set(o,{geo:r.geometry,mat:r.material,links:[]}),e.get(o).links.push(r)});let n=Array.from(e.values());return n.forEach(i=>{let{geo:r,mat:o,links:a}=i,l=i.mesh=new Z.InstancedMesh(r,o,a.length);l.instanceMatrix.setUsage(Z.DynamicDrawUsage),l.frustumCulled=!1,s.add(l),o.userData.noShadow&&l.layers.set(1)}),()=>{t.forEach(i=>i.rig.updateMatrixWorld(!0));for(let{mesh:i,links:r}of n){for(let o=0;o<r.length;o++)i.setMatrixAt(o,r[o].matrixWorld);i.instanceMatrix.needsUpdate=!0}}}var Ug=s=>8.53*C(s*.158),Fg=s=>Math.atan(8.53*.158*z(.158*s));function I4(s,t,e,n){let i=(o,a,l=0)=>{let c=o*mt,h=z(c),u=C(c),d=a*a*(2-a),f=a*(.019*z(14*c+.43*a)+.009*C(7*c+a)),p=u*(.175+.251*d+f+l),g=1.482-.263*a+a*(.028*Lt(u)-.032*h+.011*C(7*c)),m=h*(.179+.173*d+f+l);return[p,g,m]};s.mesh(t,s.geo("mantle"+n,()=>Ut(n?88:36,n?17:6,(o,a)=>i(o,a),!0)),e,"cloth"),s.drum(t,0,1.488,-.007,.089,.143,3677722,"cloth",24,.68);for(let[o,a]of[.829,.933].entries())!n&&!o||s.mesh(t,s.geo("hem"+o+n,()=>Ut(n?96:36,2,(l,c)=>i(l,a+c*(o?.023:.049),.004),!0)),o?F.brass:F.gold,"cloth");if(!n)return;let r=ut(t,0,1.35,.26);s.rim(r,0,.009,0,.041,.116,F.gold,"metal",24),s.mesh(r,s.bead,10361873,"paint",0,.009,-.003,.036,.036,.019);for(let o of[-1,1]){s.cord(t,Tt(27,a=>{let l=a/26;return i(o*.31*l,.412-.316*l,.008)}),.0049,F.brass,"metal",6,32);for(let a=0;a<5;a++)s.mesh(r,s.dot,F.gold,"metal",o*.017,-.036-.019*a,.033+.014*a,.009)}}function P4(s,t){let e=Lt(t-8)<=2,n=ut(null),i=ut(n),r=ut(i,0,1.683,.06),o=[2639434,8732978,11043139,4479604,5716012,8941653,9179920],a=o[t*5%o.length];s.mesh(i,s.geo("overcoat",()=>Ut(19,8,(f,p)=>{let g=mt*f,m=(.176+.217*(1-p)**2+.084*l(p)-.108*gt(.862,1,p))*(1+.096*z(g*9));return[m*C(g),.106+1.367*p,.714*m*z(g)-.121*dt(0,-z(g))*(1-p)]})),a,"cloth");function l(f){return Math.exp(-((f-.87)**2)*68)}s.drum(i,0,.96,0,.237,.118,4728090,"leather",13),s.block(i,0,.968,.242,.074,.071,.018,F.brass,"metal"),I4(s,i,a,e),Xp(s,r,!1,e),s.mesh(r,s.geo("temple-veil"+e,()=>Ut(e?48:16,e?16:7,(f,p)=>{let g=.58+f*(mt-1.16),m=.412+.421*gt(0,.69,p)+.036*p*z(11*g);return[m*C(g),.811-2.425*p,.78*m*z(g)-.205-.332*p]},!0)),a,"cloth"),s.rim(r,0,.784,0,.69,.049,F.brass,"metal",32,G/2);for(let f of[-1,1])s.mesh(r,s.dot,F.gold,"metal",.754*f,-.15,.067,.091),s.rod(r,[.754*f,-.17,.091],[.756*f,-.907,.081],.03,F.brass),s.mesh(r,s.dot,11867403,"cloth",.754*f,-1.069,.074,.079,.266,.085);r.scale.setScalar(.176),t%3!==2&&(s.drum(r,0,1.161,0,t%3?.961:2.32,t%3?1.561:1.091,t%3===1?1316899:10581834,t%3?"cloth":"wood",16,t%3?.746:.063),s.rim(r,0,.631,0,t%3?.94:2.26,.049,F.brass,"metal",16,G/2));let c=ut(i,.3,1.322,0);s.rod(c,[0,0,0],[.101,-.267,.124],.092,a,"cloth",8),s.rod(c,[.101,-.267,.124],[.114,-.19,.431],.089,a,"cloth",8),s.mesh(c,s.dot,F.dark,"leather",.111,-.187,.461,.079);let h=ut(c,.117,-.191,.463);s.drum(h,0,.182,0,.021,2.113,F.hemp,"wood",7),s.rod(h,[0,1.194,0],[0,1.194,.351],.023,F.iron),s.rod(h,[0,1.194,.317],[0,.979,.317],.007,F.brass),s.mesh(h,s.bead,t%3?16552998:16764548,"lit",0,.871,.317,.153,.196,.153);for(let f of[.69,1.05])s.drum(h,0,f,.317,.081,.058,F.iron,"metal",9);let u=s.rod(i,[-.23,1.361,0],[-.263,.938,.163],.096,a,"cloth",9),d=[-1,1].map(f=>s.mesh(n,s.dot,F.coal,"leather",.117*f,.087,.042,.081,.089,.173));return{rig:n,move(f,p,g,m){let x=G*(p+t%2),v=n.rotation.y,y=n.position.z;d.forEach((_,M)=>{let w=M?1:-1,T=Nn((p+t+M)*.5)*2,E=dt(0,T-1),b=y+.588*(.5-T+2*gt(0,1,E)),S=Fg(b),A=Ug(b)-n.position.x+w*.117*z(S),I=b-y-w*.117*C(S);_.position.set(A*z(v)-I*C(v),.054+.155*C(G*E),A*C(v)+I*z(v)),_.rotation.set(.351*C(mt*E),S-v,0)}),i.position.y=.057*C(x)**2-.031*g,i.rotation.set(.049,.057*z(x),.038*C(x)),c.rotation.x=.053*C(x)-.209*m,h.rotation.x=.113*z(x*.55)-.11+.136*m,r.rotation.y=-.646+.173*C(.81*f+t),r.rotation.x=.064*z(x*2)+.041+.19*g}}}function Ng(s,t){let e=Tt(63,l=>P4(s,l)),n=R4(t,e),i=Ve(s,t,{ceramic:!1});Rr(s,t,774);let r=Bt(19812),o=jm(s,t,Tt(33,l=>[11.4*C(l*.273)+r(3,7),0,26-l*2.14,r(2.84,6.76)]),.89),a=Me(s,t,Tt(16,l=>[9*C(l*.63),r(.11,.34),22-l*4,r(5,11),r(1.9,4)]),16410929,.34);return be(s,t,"embers",{range:25,count:824,wind:2.16,speed:1.3,size:.029}),l=>{let{t:c,beat:h,shot:u,u:d}=l,f=u==="masks",p=h-260,g=T=>p*.588+15-T*1.09,m=Ug,{low:x,mid:v}=l.rhythm,y=x.age<.56?x.strength*C(x.age*19)*Be(-x.age*6):0,_=v.age<.53?v.strength*C(v.age*9)*Be(-v.age*4):0;for(let T=0;T<e.length;T++){let E=e[T],b=g(T);E.rig.position.set(m(b),0,b),E.rig.rotation.y=Fg(b),E.move(c,p,y,_)}let M=g(8),w=m(M);i.root.visible=!f,i.root.position.set(m(M+2)-2.16,0,M+2),i.root.rotation.y=Math.atan(1.35*z(.158*(M+2))),i.move(c,h*.5,{wind:.96,stride:1,raise:.46}),n(),o(c),le(l,"dusk",{density:.016,shadow:[w,0,M,f?4:19],sun:[-.62,.139,-1],ev:.814,veil:.354,bloom:.439,sky:.39,ambient:.228,rays:.131});for(let T=0;T<4;T++){let E=g(T+6);Qt(l,T,[m(E)-.367,2.11,E+.452],16742439,1.21+.86*v.hit*(l.still?.12:1),.276)}f?It(l,36,[[w-1.94,1.32,M+.721,w+.174,1.667,M-.11,-.068],[w-1.17,1.687,M+.595,w,1.715,M,.011],[w-.681,1.865,M+.916,w-.066,1.686,M+.094,.071]],.018):It(l,47,[[w-3.57,2.32,M+6.66,w-1.62,1.82,M-3.31,-.07],[-4.31,10.47,M+13,.1,.39,-4.76,.286],[-1.98,31,2.33,-.631,.89,-1.246,1.03]],.002)}}function D4(s,t,e,n,i){let r=ut(t,0,0,0,0,e),o=[],a=[n,F.paper,12727572,1460065,14980654],l=s.batch(r);l.rod([0,.01,-1.58],[0,.21,1.79],.027,F.hemp,"wood");for(let c of[-1,1]){l.rod([0,-.702,0],[c*1.61,.154,.36],.008,F.hemp,"rope",5);let h=ut(r),u=[[0,0,1.81],[.527*c,.38,.91],[1.89*c,.226,.631],[2.49*c,.236,.113],[1.391*c,-.23,-.248],[.61*c,-.042,-.776],[.24*c,-.146,-1.63],[0,.229,-1.071],[0,.009,.25],[1.273*c,.13,.221]],d=[[0,1,8],[8,1,9],[1,2,9],[2,3,9],[3,4,9],[9,4,5],[9,5,8],[8,5,7],[5,6,7]];for(let[p,g]of d.entries()){let m=s.geo("swallow"+c+"/"+p,()=>{let x=new Z.BufferGeometry;return x.setAttribute("position",new Z.Float32BufferAttribute(g.flatMap(v=>u[v]),3)),x.setAttribute("uv",new Z.Float32BufferAttribute([0,0,0,1,1,1],2)),x.computeVertexNormals(),x});s.mesh(h,m,a[[0,1,2,0,1,4,0,3,1][p]],"paper")}for(let p=0;p<6;p++)s.rod(h,u[p],u[p+1],.016,F.iron,"wood",6);let f=xn(s,r,.217*c,-.147,-1.613,4.69,.176,c===1?F.red:F.paper,i+c,.078);f.flag.rotation.y=G/2,o.push({h,d:c,tail:f})}return l.seal(),{g:r,move(c,h,u){for(let{h:d,d:f,tail:p}of o)d.rotation.z=(.124*C(c*2.67+i)-.41*h+.26*u)*f,p.blow(c,.712+.43*u)}}}function kg(s,t){Rr(s,t,738);let e=Bt(6676),n=Tt(39,o=>{let a=D4(s,t,o?e(.47,1.42):1.46,e.pick([14760988,1321266,16768635,2712916]),o),l=o?e(-19,19):0,c=o?e(8,24):14.31,h=o?e(-37,18):0;return{...a,a:o&&Lt(l)<7&&Lt(h)<10?l<0?-9:9:l,b:c,z:h,k:e(.7,1.63)}}),i=Me(s,t,Tt(38,()=>[e(-96,91),e(5,15),e(-99,21),e(13,52),e(8,17)]),15911861,.63),r=vn(s,t,97,1318691);return o=>{let{t:a,shot:l}=o;le(o,"sun",{sun:[-.448,.566,-1],ev:.913,density:.013,bloom:.161,shadow:[0,14,1,19],rays:.32});for(let d=0;d<n.length;d++){let{g:f,a:p,b:g,z:m,k:x,move:v}=n[d],{low:y,mid:_}=d?o.eventsAt(o.seconds-.0071*Lt(p)-.0023*Lt(m)):o.rhythm,M=E=>E.age<.5?E.strength*C(E.age*13.3)*Be(-E.age*6.2)*(o.still?.25:1):0,w=M(y),T=M(_);f.position.set(p+1.261*C(d+a*x),g+.65*z(a*1.541+d)+.5*w,m+2.99*a),f.rotation.set(.154+.19*C(a*1.51+d),.176*z(a+d),.36*z(a*1.161+d)),v(a,w,T)}let{x:c,y:h,z:u}=n[0].g.position;r(a,0,17,u-6,26,9,19,1.61,.24),l==="flight"?It(o,61,[[c+1.042,h-4.91,u+6.79,c-.76,h,u-.84,.266],[c-3.12,h-2.56,u+3.15,c+.88,h,u+.312,.578],[c-4.972,h+.726,u-5.64,c,h,u,1.26]],.0023):It(o,59,[[c-3.84,h+3.22,u-5.73,c,h,u+1.11,1.28],[c,h+4.45,u-1.22,c+1.179,h,u+.18,2.24],[c+5.176,h+7.48,u+3,c,h-4.88,u-1.18,3.11],[c+9.72,h+6,u+4.16,c+.92,h-7,u-2.05,6.24]],.002)}}function Og(s,t,{y:e=0,size:n=68,tint:i=4479275,seed:r=139,slope:o=0}={}){let a=Bt(r),l=Ut(98,98,(d,f)=>{let p=(d-.5)*n,g=(.5-f)*n,m=sn(p*.16,g*.13)*.71+sn(p*.86,g*.42)*.144;return[p,e+m*gt(1.26,6.12,Lt(g))+o*p,g]});s.mesh(t,l,i,"stone");let c=s.batch(t),h=s.geo("moss-rock",()=>new Z.DodecahedronGeometry(1,0)),u=s.geo("sedge",()=>Ut(1,3,(d,f)=>[(d-.5)*(.84-.79*f)*.19,f,.33*f*f]));for(let d=0;d<4813;d++){let f=a(-24,24),p=a(-13,14),g=sn(f*.16,p*.13)*.71+sn(f*.86,p*.42)*.144,m=e+g*gt(1.26,6.12,Lt(p))+o*f;if(d%13===0&&Lt(p)>1){let x=a(.1,.9);c.put(h,a.pick([3622701,3491382,6910264]),"stone",f,m,p,x,x*a(.3,.83),x*a(.64,1.6),a(-.3,.3),a(0,mt))}else{let x=a(.09,.42);c.put(u,a.pick([7112493,5924388,3689755,9802800]),"leaf",f,m-.02,p,x,x,x,a(-.37,.37),a(0,mt))}}c.seal()}function qp(s,t,{dense:e=51,seed:n=82,roots:i=!1,open:r=5,xShift:o=0,fall:a=!1}={}){let l=s.batch(t),c=Bt(n),h=s.geo("branch-tree",()=>Ut(19,17,(p,g)=>{let m=p*mt,x=m+.13*C(g*13+3*m),v=(.37+.78*(1-g)+.71*(1-g)**11)*(1+.134*z(6*x)+.088*C(13*x+g*7));return[v*z(m)+g*g*.72,g,v*C(m)+C(5.76*g)*.33]},!0)),u=ve(s.u,"wood",jt(16777215),{fragmentShader:Se.replace("// HOOK_SURFACE",`
    vec2 at=vec2((vRest.x+vRest.z)*.621,vRest.y*.043);
    vec3 cracks=texture2D(grit,at+w.rg*.041).rgb;
    float gash=smoothstep(.24,.88,cracks.g*.57+cracks.r*.91);
    float moss=smoothstep(.41,.69,w.x+.29*f+.23*pits);
    base=base*(.27+.92*gash)*(.73+.59*cracks.b);
    base=mix(base,vec3(.097,.152,.018)*(.32+grit3.g),moss*.77);
    height=cracks.g*.27+cracks.b*.13+w.x+.081*grit3.b;
    rough=.85;
    relief=.19;
  `)}),d=s.geo("willow",()=>Ut(2,1,(p,g)=>[p-.5,(.55-Lt(p-.5))*(g-.5),.19*C(G*p)])),f=s.geo("mangrove",()=>Ut(9,18,(p,g)=>{let m=mt*p,x=.034+.132*(1-g);return[.81*(1-z(G*g))*.5+x*z(m),1-g+.136*C(g*mt),x*C(m)+.17*C(g*5)]}));for(let p=0;p<e;p++){let g=o+c(-54,54),m=p%9?c(-7,-39):a?c(27,43):c(7,33),x=c(.37,1.47),v=c(16,49),y=c.pick([3617831,4075816,2765093,3945259,2827802]);l.put(h,y,u,g,-1,m,x,v,x*.89,c(-.094,.08),c(0,mt),c(-.073,.042));for(let _=0;_<6;_++){let M=c(0,mt),w=v*c(.29,.81),T=c(3.72,7.82),E=Ct(g+T*z(M),w+3,m+T*C(M));l.rod([g,w-.76,m],E,x*.257,y,"wood",7),l.rod([g,w+.366,m],E,x*.182,y,"wood",6),i&&l.put(f,y,u,g,2.89,m,x*c(2,6),4.69,x*2.61,0,M,0);let b=a?c.pick([14038794,10695431,14840087,9512715]):c.pick([3694122,10528306,6650653,3430692]);for(let S=0;S<72;S++){let A=c(.13,1.02);l.put(d,b,"leaf",E.x+c(-3.6,3.6),E.y+c(-1.29,1.61),E.z+c(-3.46,3.46),A*1.93,A*2.42,A,c(-1,1),c(-G,G),c(-G,G))}}}l.seal()}function zg(s,t){let e=ut(t),n=ut(e),i=ut(n,.651,.114,0),r=(v,y=27,_=18)=>Ut(y,_,(M,w)=>{let[T,E,b,S]=Cn(v,M),A=mt*w;return[T,E+b*z(A),S*C(A)]},!0),a=ve(s.u,"leather",jt(7750187),{fragmentShader:Se.replace("// HOOK_SURFACE",`
    float m=texture(field,vRest*3.06).x;
    float spots=smoothstep(.655,.762,m)*smoothstep(-.06,.081,vRest.y);
    base=mix(base,vec3(.81,.657,.383),spots*.81);
    base*=.55+.82*texture2D(grit,vec2(vUV.x*1.2,vUV.y*16.)).r;
    base+=vec3(.35,.32,.28)*(1.-smoothstep(-.346,-.129,vRest.y));
    height+=texture2D(grit,vec2(vUV.x*.72,vUV.y*3.17)).g;
    relief=.006;
    wrap=.113;
  `)});s.mesh(n,r([[-1.21,.072,.06,.05],[-1.06,.096,.251,.271],[-.78,.023,.399,.342],[-.41,-.021,.342,.301],[.14,-.09,.383,.339],[.691,-.043,.456,.38],[1.006,.011,.309,.218],[1.082,.167,.051,.096]]),16777215,a),s.orb(n,-1.106,.213,-.016,.113,15851701,"cloth",1.72,.73).rotation.z=.739;let l=Ut(31,26,(v,y)=>{let[_,M,w,T]=Cn([[-.216,-.18,.43,.348],[.193,.157,.341,.295],[.412,.573,.227,.179],[.553,.931,.157,.127],[.59,1.113,.047,.071]],y),E=mt*v;return[_+z(E)*w,M-C(G*y)*.076*z(E),C(E)*T]},!0);s.mesh(i,l,16777215,a);let c=ut(i,.584,.944,0);s.mesh(c,r([[-.276,.034,.112,.103],[-.127,.043,.232,.201],[.037,.046,.216,.197],[.181,0,.172,.134],[.307,-.048,.144,.118],[.461,-.091,.103,.11],[.538,-.091,.051,.069]]),16777215,a),s.orb(c,.493,-.066,0,.103,1708304,"leather",.747,1.111);let h=ut(c),u=s.batch(h),d=Bt(8462),f=[],p=[];for(let v of[-1,1]){s.orb(c,.123,.083,v*.157,.061,3350808,"leather",.76,.61),s.orb(c,.138,.081,v*.182,.039,1117191,"glaze",.72,.493),s.orb(c,.153,.093,v*.199,.008,16704969,"lit"),s.orb(c,.019,.168,v*.107,.032,15458749,"cloth",.73,1.37),s.cord(c,[[.193,.143,.133*v],[.129,.178,v*.157],[.052,.186,.16*v]],.011,14662019,"cloth"),s.cord(c,[[.503,-.12,v*.086],[.43,-.149,v*.084],[.31,-.142,v*.091]],.01,2299665);let y=ut(c,-.094,.178,v*.104);y.rotation.x=1.03*v,y.rotation.z=.591,s.mesh(y,Ut(14,16,(w,T)=>{let E=w*mt,b=Pe(dt(0,C(G*T)),.83);return[.051*b*z(E),.446*T,.122*b*C(E)]}),7951160,"leather"),s.orb(y,.036,.197,.009,.016,14592390,"cloth",11,4.9);let _=[[-.075,.157,v*.103],[-.223,.431,v*.229],[-.362,.726,v*.417],[-.563,.881,v*.673],[-.659,1.011,v*.891],[-.562,1.247,v*1.13],[-.387,1.461,v*1.23]],M=(w,T,E)=>{let b=Ct(...w),S=Ct(...T),A=Ct().subVectors(S,b),I=new Z.Object3D;Oe(I,b,S,E),I.updateMatrix(),u.add(s.cylinder(11,.71),12426344,"bone",I.matrix),u.dot(...w,E*1.069,12227929,"bone")};for(let w=0;w<6;w++)if(M(_[w],_[w+1],.066-w*.0076),w){let[T,E,b]=_[w],S=[T+.237,E+.286,b-.103*v];if(M(_[w],S,.043-w*.0036),M(S,[T+.406,E+.621-w*.039,b-.082*v],.022),w%2===0){let A=ut(c,T,E,b),I=.277+.031*w;s.rod(A,[0,0,0],[0,-I,0],.0047,F.brass),s.orb(A,0,-I-.041,0,.048,F.cream,"lit",1.45,1.01),s.drum(A,0,-I+.019,0,.038,.026,F.brass),rn(s,A,0,-I,0,.516,16750351,.053),p.push(A)}}for(let w of[-1,1]){let T=w*.721,E=Ut(12,28,(S,A)=>[S,A,0]);s.mesh(e,E,16777215,a);let b=ut(e);s.orb(b,0,0,0,.067,2629914,"leather",1,.92),s.orb(b,.062,-.011,0,.059,2299922,"leather",.84,.96),f.push({step:w,d:v,skinMesh:E,toe:b})}}u.seal();let g=s.rim(i,.424,.598,0,.211,.151,11017228,"cloth",43,G/2);g.rotation.z=-.29,s.orb(i,.626,.546,0,.068,F.gold,"metal",1.24,.89);let m=xn(s,i,.377,.627,.134,1.672,.089,F.red,.74,.173);m.flag.rotation.y=G;function x(v,y,_=1,M=0){n.position.y=1.222+.079*_*C(y*mt),i.rotation.z=.019*C(v*2)-M*.786,c.rotation.z=-.122+.036*z(v*2.12)-M*.231,c.rotation.y=.137*z(v*.816),m.blow(v,1.41),p.forEach((w,T)=>{w.rotation.z=.293*_*C(4.98*v+.61*T)+M*.72});for(let w of f){let{d:T,step:E}=w,b=y*G+(T===-1?G:0)+(E===1?0:G*.64),S=E*.727,A=T*.242,I=Ct(S,n.position.y-.14,A),N=Ct(S+.43*z(b)*_,.074+.224*dt(0,C(b))*_,A),k=Ct(Xt(S,N.x,.326)+.163*E,n.position.y*.623,A+.042*T),O=Ct(N.x-(E===1?.049:.18),N.y+.249,A),B=I.clone().lerp(k,.48),q=[[S,I.y+.433,A,.06,.058],[S,I.y+.233,A,.246,.144],[I.x,I.y,A,.258,.15],[B.x,B.y,A,.197,.127],[k.x,k.y,A,.105,.078],[Xt(k.x,O.x,.4),Xt(k.y,O.y,.39),A,.08,.057],[O.x,O.y,A,.064,.057],[Xt(O.x,N.x,.54),Xt(O.y,N.y,.53),A,.046,.041],[N.x,N.y,A,.052,.049]],W=Tt(29,at=>Cn(q,at/28));An(w.skinMesh,12,28,(at,st,ft,Nt)=>{let[Kt,se,Ot,nt,lt]=W[Nt];return[Kt+nt*z(at*mt),se,Ot+lt*C(at*mt)]}),w.toe.position.copy(N)}}return{root:e,move:x,head:c}}function Bg(s,t){let e=Bt(1567),n=yn(s,t,{y:.04,wave:.046,ripple:.4,color:2119491});qp(s,t,{dense:39,roots:!0});let i=s.batch(t);for(let a=0;a<13;a++){let l=(a%2===0?-1:1)*e(4.16,9.712),c=6.8-2*a;i.put(s.cylinder(21,.44),4139040,"wood",l,13,c,e(1,2.45),31,e(1,2.44),e(-.11,.11),0,e(-.11,.11));for(let h=0;h<11;h++){let u=mt*h/11,d=e(2.29,4.13),f=Tt(9,p=>{let g=p/8,m=(1-z(g*G))*.51;return[l+z(u)*d*m,(1-g)*3.79-.64+.226*C(g*8+h),c+C(u)*d*m]});s.cord(t,f,e(.124,.336),e.pick([4796966,3682090,3159327]),"wood",8,13)}for(let h=0;h<3;h++){let u=e(4.87,12.66),d=l+e(-1.93,1.837),f=u*e(.06,.4),p=Tt(9,g=>[d+.16*z(g*.674),Xt(u,f,g/8),c+.126*C(g*.6)]);s.cord(t,p,.032,2965281,"rope",5,12);for(let[g,m,x]of p)i.put(s.dot,6523438,"leaf",g,m,x,.17,.34,.063,-.329,0,e(-.4,.4))}}let r=s.geo("water-lily",()=>new Z.CircleGeometry(1,17,.17,mt-.34));for(let a=0;a<439;a++){let l=e(-5.31,6.91),c=e(-11.6,7.13);if(Math.abs(l)<.811)continue;let h=e(.09,.44);if(i.put(r,e.pick([4754486,7241778,6194500]),"leaf",l,e(.108,.127),c,h,h*.814,h,G/2,e(0,mt),0),a%12===0){for(let u=0;u<11;u++){let d=mt*u/11;i.put(s.dot,16769981,"paper",l+z(d)*.084,.206,c+C(d)*.084,.052,.118,.041,.016,-d,-.877)}i.dot(l,.237,c,.06,F.light,"lit")}}i.seal();let o=Ve(s,t);return be(s,t,"embers",{range:17,count:910,size:.029,opacity:.85,tint:14350935}),Me(s,t,Tt(29,()=>[e(-33,31),e(1,4),e(-29,1),e(7,31),e(1,7)]),6912851,.39,.066),a=>{le(a,"jade",{density:.038,shadow:[0,2,-3,9.29],sun:[.264,.606,-1],ev:.78,veil:.26,rays:.49,bloom:.28});let l=a.t;o.root.position.set(.04,-.21,2.8-l*.694),o.root.rotation.y=G,o.move(l,a.beat*.5,{stride:.76,wind:.216,raise:.19}),o.light.illuminate(a,0,1,.43),Qt(a,1,[.47,5.17,-6.644],11987362,52,2.36),n(a),It(a,52,[[1.683,.284,3.89,.819,.52,.96,-.119],[.679,.77,4.181,-.123,1.166,-2.22,-.026],[-1.848,2.734,3.91,.563,2.294,-3,.058],[.426,4.98,2.93,.743,4.388,-2.3,.115]],.0047)}}function Vg(s,t){let e=zg(s,t),n=Bt(7413);e.root.scale.setScalar(3.17);let i=Ve(s,t);Og(s,t,{size:111,tint:5464121}),qp(s,t,{dense:57,seed:774,fall:!0});let r=s.batch(t);for(let u=0;u<16;u++){let d=u*5-32,f=-3.55-n(0,12);r.put(s.cylinder(16,.531),n.pick([4140074,4272165]),"wood",d,12,f,n(.24,.96),27,n(.498,1.29),0,0,n(-.18,.17))}r.seal();let o=vn(s,t,62,2564127),a=s.geo("maple",()=>Ut(7,3,(u,d)=>[u-.5,.47*(d-.5)*C(G*u),.09*z(u*3.1)+.026*C(d*21)])),l=new Z.InstancedMesh(a,s.material("leaf"),733),c=new Z.Object3D,h=Tt(l.count,u=>(l.setColorAt(u,jt(n.pick([14168582,16420120,9642251,16147721]))),[n(-24,21),n(.01,1),n(-13,8),n(.065,.28),n(-4,7)]));return l.frustumCulled=!1,t.add(l),Me(s,t,Tt(24,()=>[n(-39,34),n(1.78,8.71),n(-31,-4),n(12,53),n(4.6,21)]),13543803,.34,.026),u=>{let d=u.t,f=1-gt(2.79,5.36,d),p=-10.81+3.761*oe(d,3.5)+1.514*gt(3.52,5.43,d),g=gt(4.8,7.48,d)*(1-gt(8.12,9.63,d));e.root.position.set(p,.008,-.27),e.move(d,u.beat*.49,f,g),i.root.position.set(10.246,0,.14),i.root.rotation.y=-G/2,i.move(d,0,{wind:1.62,raise:.45,nod:-.44}),i.light.illuminate(u,0,1,2.88),le(u,"dawn",{density:.012,shadow:[p,4,0,14],sun:[.63,.56,.412],rays:.11,bloom:.16,veil:.42,ev:.846}),Qt(u,1,[p+6.97,6.424,4.2],16765863,18,1.33);for(let m=0;m<h.length;m++){let[x,v,y,_,M]=h[m];We(c,x+1.86*d+1.18*C(d+M),((v-d*.071)%1+1)%1*11,y+C(d*2+M)*.89,_,_,_,d*1.94+M,.45*C(d*2),M*33+d),c.updateMatrix(),l.setMatrixAt(m,c.matrix)}l.instanceMatrix.needsUpdate=!0,o(d,p-7,5+1.27*d,-6,9,5,9,.91,.41),u.shot==="pursuit"?It(u,49,[[p+1.619,1.3,14.54,p+2.115,4.56,0,.081],[p+6.89,3.3,15.191,p+.94,5.119,0,-.052],[p+9.641,1.46,10.42,p+2.59,4.15,0,.012]],.0024):It(u,41,[[11.612,5.632,4.62,8.173,7.636,0,.043],[12.06,3.31,4.77,9.127,4.73,.13,-.217],[12.14,2.14,5.737,9.327,4.18,0,.029],[13.77,3.32,8.893,7.922,5.843,0,0]],.004)}}function Hg(s,t=!1){return s.geo("market-lantern"+t,()=>Ut(t?58:12,t?73:9,(e,n)=>{let i=e*mt,r=(.47+.53*Pe(dt(0,C(G*n)),.46))*(1+.036*z(n*G*57));return[r*z(i),2.39*n-1.19,r*C(i)]},!0))}function Yp(s,t,e,n,i,r,o,a="lit",l=14826770){e.put(Hg(s),l,a,n,i,r,o);for(let c of[-1,1])e.put(s.cylinder(11),2431511,"wood",n,i+c*o*1.232,r,o*.565,o*.25,o*.565);e.rod([n,i-o,r],[n,i-o*2.1,r],o*.059,12727561,"cloth",5)}function Gg(s,t){let e=yn(s,t,{y:-.11,wave:.03,ripple:.43,rain:.37,color:1716792}),n=Bt(9678),i=s.batch(t),r=ve(s.u,"lit",jt(16777215),{fragmentShader:Se.replace("// HOOK_SURFACE",`
      float lit=smoothstep(-2.,.4,vRest.z+3.65*(clockTime-39.93));
      glow*=lit*1.27;
      base*=mix(.32,1.,lit)*(.89+.11*sin(vUV.y*173.));
    `)});for(let c of[-1,1])for(let h=0;h<9;h++){let u=c*5.83,d=7.81-h*5.43,f=n.pick([5521460,5521713,5720637]);Ar(i,u,0,d,4.7,n(5.17,8),5.24,f),i.box(c*3.16,1.61,d,.098,3.21,5.39,5452316,"wood"),i.box(c*3.05,1.76,d,.064,2.32,4.71,c===1?15300391:16728868,"ember");for(let g=0;g<11;g++)i.box(c*2.961,1.76,d-2.44+g*.492,.086,2.65,.052,4205081,"wood");for(let g=0;g<4;g++)i.box(c*2.954,.63+.667*g,d,.091,.053,5.39,2564382,"wood");let p=n.pick([1851719,8197139,6762031,11350814,2175560]);i.box(c*2.617,2.954,d,1.854,.113,5.49,p,"cloth",0,0,c*.31);for(let g=0;g<9;g++)i.box(c*1.796,2.459,d-2.39+.607*g,.029,n(.422,.623),.54,p,"cloth",n(-.096,.096),0,c*.027),i.box(c*1.8,2.36,d-2.39+.607*g,.047,.041,.54,15258527,"paper");i.box(c*2.39,.038,d,1.85,.186,5.61,6371108,"wet");for(let g=0;g<4;g++){let m=d-2.04+g*1.296;i.rod([c*1.78,-.71,m],[c*1.78,.929,m],.061,3023388,"wood"),Yp(s,t,i,c*1.966,1.99,m,.162,r);let x=n(.34,.69);i.box(c*2.59,.14+x/2,m,.62,x,.58,7885629,"wood")}if(h%2){let g=n.pick(["\u6F6E\u898B\u901A\u308A","\u591C\u5E02","\u5FA1\u71C8","\u85AC","\u5927\u65C5\u9928","\u822A\u8DEF"]);Rn(s,t,g,c*2.28,4.97,d,.89,3.71,{vertical:!0,ink:"#ffe8ab",ground:h===5?"#142a39":"#711607",rotation:-c*.58,light:1.41})}}for(let c=0;c<14;c++){let h=3.294-c*3.13,u=n(3.39,4.918);Xe(s,t,[-4,u,h],[4,u+.363,h],1.087,.019);for(let d=-2;d<=2;d++){let f=1.34*d+.125,p=u-.98+Pe(d/2,2)*.44-.21;Yp(s,t,i,f,p,h,n(.189,.264),r,n.pick([16724748,16544289,16759123]))}}i.seal();let o=Tl(s,t,{hero:!0,reach:.525}),a=ut(t,1.028,1.64,-20.36);s.mesh(a,Hg(s,!0),16738084,"lit",0,0,0,.341);for(let c of[-1,1])s.drum(a,0,c*.421,0,.187,.075,2892068,"glaze");s.rod(a,[0,.46,0],[0,2.54,0],.013,2170650),s.cord(a,[[0,-.41,0],[.04,-.52,0],[.093,-.59,.015]],.013,F.red);let l=Rn(s,a,"\u706F",0,.006,0,1,1,{ink:"#240e08",ground:"#fa7011",trim:!1,light:1.55});l.geometry=Ut(33,24,(c,h)=>{let u=(c-.5)*1.56,d=(h-.5)*.53,f=.349-.033*d*d/.066+.009*z((d/.815+.5)*G*57);return[C(u)*f,d,z(u)*f+.009]});for(let c=0;c<23;c++){let h=c/22,u=.399*(2*h-1);s.rim(a,0,u,0,.35*(.47+.53*dt(0,C(G*h))**.46),.008,6300944,"metal",32,G/2)}return be(s,t,"embers",{range:10,count:197,opacity:.43,speed:.44}),c=>{let{t:h,u,shot:d}=c,f=-3.37*h+3;le(c,"night",{density:.045,ev:.78,sun:[-.8,1,-.24],veil:.87,shadow:[0,1,f,5.51],bloom:.32,rays:.09}),e(c),o.move(c,(p,g)=>{p.position.set(0,.024,3-3.37*g),p.rotation.y=G}),o.hero.light.illuminate(c,0,1,.186),a.rotation.z=.137*C(h*2.71),Qt(c,1,[1.07,1.66,-19.9],16740888,1.86,.36),Qt(c,2,[-1.94,2.27,f-2.56],16735768,5,.6),Qt(c,3,[.23,3.49,f-.453],16761465,4.9,.61),d==="awnings"?It(c,53,[[-.11,.31,f+2.51,0,1.37,f-.63,0],[-.8,.91,f+3.76,.36,1.449,f-.34,.078],[.04,2.26,f+3.44,-.12,1.79,f-3.01,-.11]],.004):It(c,34,[[.23,1.34,-18.77,1.26,1.56,-20.18,-.13],[1.17,1.619,-19.14,.986,1.57,-20.333,.054],[1.53,1.79,-19.534,.787,1.71,-20.919,.027]],.026,Xt(1.29,4.17,gt(.34,.93,u)))}}function Zp(s,t,e){if(!s)return()=>5;let n=s.geometry.attributes.position,i=Math.sqrt(n.count),r=s.material.uniforms.sea.value,o=t*(e?.12:1)*r.w,a=new Map;function l(h){if(a.has(h))return a.get(h);let u=n.getX(h)+s.position.x,d=n.getZ(h)+s.position.z,f=s.position.y+r.x*(C(u*.77+d*.43+o*1.21)*.56+z(d*.33-u*.48+o*.93)*.53+C(u*1.319+d*1.563-o*1.36)*.2+C(d*3.75-u*.48+o*2.1)*.11);return a.set(h,f),f}function c(h){let u=0,d=i-1;for(;d-u>1;){let f=u+d>>1;h<n.getX(f)?d=f:u=f}return u}return(h,u)=>{h-=s.position.x,u-=s.position.z;let d=c(h),f=c(-u),p=f*i+d,g=(h-n.getX(d))/(n.getX(d+1)-n.getX(d)),m=(u-n.getZ(p))/(n.getZ(p+i)-n.getZ(p));return g+m<=1?(1-g-m)*l(p)+g*l(p+1)+m*l(p+i):(g+m-1)*l(p+i+1)+(1-g)*l(p+i)+(1-m)*l(p+1)}}function L4({low:s,mid:t},e){let n=s.time>t.time,i=n?s:t,r=n?t:s,o=i.age+r.due;if(!Number.isFinite(o)||o>1.12){let u=gt(.39,0,s.due);return{sweep:u*.35,lift:.17*(1-u),feather:0,beat:null}}let a=i.age/o,l=(n?.62:0)*a+(n?.38:1)*gt(0,1,a),c=e?.237:.385,h=C(G*a);return{sweep:c*(n?1:-1)*(1-2*l),lift:(n?-.295:.214)*(.63+.52*i.strength)*h*(e?.71:1),feather:n?0:h*h*1.13,beat:i,pull:n}}function U4(s,t,e){let n=Bt(35843+e),i=ut(t);i.name="oar-splash-"+e;let r=s.mesh(i,Ut(52,2,(c,h)=>[c,h,0]),16777215,new Z.MeshBasicMaterial({color:13104363,transparent:!0,depthWrite:!1,side:Z.DoubleSide})),o=Tt(61,()=>[n(-1.56,1.56),n(.68,2.7),n(-1.88,.71),n(.003,.018)]),a=new Z.InstancedMesh(s.dot,s.material("glaze",9884370),o.length);a.layers.set(1),a.frustumCulled=!1,i.add(a);let l=new Z.Object3D;return(c,h,u,d)=>{if(i.visible=!!h,!h)return;i.position.copy(h);let{age:f,strength:p,index:g}=c.beat,m=(.46+.54*p)*(c.pull?1:.74)*(d?.46:1),x=1-gt(.13,.54,f);r.material.opacity=.82*m*x,An(r.geometry,52,2,(v,y)=>{let _=v*mt,M=.046+f*(1+m*.57)+.028*y+.014*C(9*_+g),w=z(_)*M,T=C(_)*M*.82;return[w,u(h.x+w,h.z+T)-h.y+.008,T]},!1),o.forEach(([v,y,_,M],w)=>{l.position.set(f*m*(v+.37*e),f*(y*m-4.905*f),f*m*(_+.27*C(g+w)));let T=M*x*m;l.scale.set(T,T*(1+Lt(y*m-9.81*f)*.87),T),l.updateMatrix(),a.setMatrixAt(w,l.matrix)}),a.instanceMatrix.needsUpdate=!0}}function F4(s,t,e,n,i,r){let o=ut(t,.688*n,.49,.02);o.scale.x=r,s.drum(t,.688*n,.393,.02,.054,.201,F.brass),s.orb(t,.688*n,.49,.02,.084,7754041,"metal"),s.rod(o,[-.491*n,0,0],[1.36*n,0,0],.036,9792324,"wood"),s.rod(o,[-.51*n,0,0],[-.34*n,0,0],.043,F.brass,"metal");let a=s.block(o,1.499*n,0,0,.673,.196,.043,7483160,"wood");a.name="oar-blade-"+n,s.block(o,1.716*n,0,0,.055,.182,.047,F.brass,"metal");let l=Ct(.294*n,.459,.682),c=Ct();s.orb(t,...l.toArray(),.061,F.brass),s.orb(o,-.422*n,0,0,.055,F.brass);let h=s.mesh(t,s.cylinder(14),F.silver,"polish"),u=s.mesh(t,s.cylinder(17),7950638,"metal"),d=i?U4(s,e,n):null,f=new Z.Matrix4,p=Ct(),g=Ct();function m(x,v,y,_){let M=-.58,w=1.19,T=.218;for(let E=0;E<20;E++){o.rotation.set(v*n,-x*n,-T*n,"YZX"),o.updateMatrix(),f.multiplyMatrices(t.matrixWorld,o.matrix);let b=1/0,S=0;for(let I=0;I<8;I++){let N=1.499+(I&1?.3365:-.3365);p.set(N*n,I&2?.098:-.098,I&4?.0215:-.0215).applyMatrix4(f);let k=p.y-_(p.x,p.z);k<b&&(b=k,g.copy(p),S=N)}if(Lt(b-y)<1e-6)break;b>y?M=T:w=T;let A=T+(b-y)/(t.scale.x*r*S*z(T));T=A>M&&A<w?A:(M+w)*.5}return c.set(-.422*n,0,0).applyMatrix4(o.matrix),Oe(h,l,c,.022),Oe(u,l,c.sub(l).setLength(.361).add(l),.041),g}return{set:m,spray:d}}function Tl(s,t,{hero:e=!1,sail:n=!1,cloth:i=12465447,reach:r=1}={}){let o=ut(t),a=s.geo("ark",()=>Ut(36,24,(p,g)=>{let m=Ne(dt(0,C(p*G))),x=(g-.5)*G,v=.19*Lt(2*p-1)**4;return[.697*C(x)*m,.32-.637*z(x)*m+v,5.482*(p-.5)]}));s.mesh(o,a,4665637,"wood");let l=s.batch(o);for(let p=0;p<26;p++){let g=(p+.5)/26,m=Ne(dt(.004,C(G*g)));l.box(0,.247+.16*Lt(2*g-1)**6,5.31*(g-.5),1.28*m,.043,.177,6309174,"wood")}for(let p of[-1,1]){let g=Tt(22,m=>{let x=m/21;return[p*.693*Ne(dt(0,C(G*x))),.341+.19*Lt(2*x-1)**4,(x-.5)*5.482]});s.cord(o,g,.048,7489330,"wood",6,27),l.box(p*.653,.234,0,.048,.19,2,1971474,"wood")}let c=[-1,1].map(p=>F4(s,o,t,p,e,r));l.box(0,.367,.79,.846,.212,.279,4142641,"iron");for(let p=-3;p<=3;p++)l.box(p*.087,.487,.8,.028,.027,.211,F.brass,"metal");l.rod([0,.304,2.046],[0,1.691,2.046],.026,F.brass),l.rod([0,1.689,2.046],[0,1.702,2.366],.033,6701866),Yp(s,o,l,0,1.453,2.357,.141,"lit",16743466),l.seal();let h=s.geo("wake",()=>Ut(37,6,(p,g)=>[.34+.372*C(G*p)+1.09*p*p+.29*g,0,2.32-p*7.46]));if(!s.tools.has("wake")){let p=new Z.ShaderMaterial({uniforms:s.u,transparent:!0,depthWrite:!1,side:Z.DoubleSide,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform sampler2D grit;uniform float clockTime;
      void main(){float n=texture2D(grit,vec2(v.x*2.73-clockTime*.45,v.y*.35)).r;
        gl_FragColor=vec4(.76,.91,.91,sin(v.y*3.14159)*sin(v.x*3.14159)*smoothstep(.18,.75,n)*.83);
      }`});p.forceSinglePass=!0,s.tools.set("wake",p)}for(let p of[-1,1])s.mesh(o,h,16777215,s.tools.get("wake"),0,.109,0,p,1,1);let u=e?Ve(s,o):null;if(u&&u.root.position.set(0,.279,-.724),n){s.rod(o,[0,0,-.642],[0,4.679,-.642],.043,4535593);let p=s.geo("boat-sail",()=>Ut(12,14,(g,m)=>[(g-.5)*(2-m*1.52),1.017+m*3.567,-.615+.56*C(m*G)+g*.541]));s.mesh(o,p,i,"cloth"),Xe(s,o,[0,4.3,-.64],[0,.54,2.48],.18,.014)}function d(p,g,m){if(p){p(o,g);let{x,z:v}=o.position,y=o.rotation.y,_=z(y),M=C(y);o.position.y+=m(x,v);let w=(m(x-2*M,v-2*_)-m(x+2*M,v+2*_))*.25,T=(m(x+_,v-M)-m(x-_,v+M))*.34;o.rotation.set(w,y,T,"YXZ")}o.updateWorldMatrix(!0,!1)}function f(p,g=null,m=Zp(p.water,p.seconds,p.still)){let x=L4(p.rhythm,p.still);if(u){let v=g&&x.beat?.age<.54?x.beat:null,y=v&&Zp(p.water,v.time,p.still);v&&d(g,p.t-v.age,y);for(let _ of c){let M=v&&_.set((x.pull?1:-1)*(p.still?.237:.385),0,0,y);_.spray(x,M,m,p.still)}u.move(p.t,0,{raise:.367,wind:.624,lean:.12*x.sweep})}d(g,p.t,m);for(let v of c)v.set(x.sweep,x.feather,x.lift,m)}return{root:o,move:f,hero:u}}function Wg(s,t){let e=yn(s,t,{wave:.076,color:1333092,ripple:.85,speed:.86}),n=Bt(227),i=Tt(31,o=>{let a=o%2?1:-1,l=o===0,c=Tl(s,t,{hero:l,sail:!l&&o%4!==0,cloth:n.pick([8656150,14851903,1264207,14797227])}),h=l?0:a*(6+Le(o/8)*6.14),u=l?0:18-o%8*7+n(-2.4,2.4);return l&&(c.root.name="lead-boat"),{...c,route(d,f){let p=.061*h*C(f*.274);d.position.set(h+p,0,u-3.16+f*1.672),d.rotation.y=-.027*p}}}),r=s.batch(t);for(let o=0;o<48;o++){let a=o*mt/48,l=n(35,48),c=l*z(a),h=l*C(a);Ar(r,c,0,h,5.4,n(2.96,10),5.11),o%8===0&&Ds(s,t,c,2,h,.74)}return r.seal(),Ei(s,t,{z:-84,h:32,rows:1,light:.39,w:246}),Me(s,t,Tt(16,()=>[n(-48,47),n(.1,.76),n(-33,0),n(11,31),n(1.6,3.31)]),10266246,.46),o=>{let a=-3.16+o.t*1.672;le(o,"jade",{density:.019,ev:.94,shadow:[0,1,a,9.56],sun:[-.52,.22,-1],bloom:.21});let l=Zp(e(o),o.seconds,o.still);for(let c of i)c.move(o,c.route,l);i[0].hero.light.illuminate(o,0,1,.22),Qt(o,1,[0,1.37,a+2.38],16742195,.91,.14),o.shot==="oars"?It(o,48,[[3.92,.52,a+2.8,1.73,.21,a+.27,.06],[3.8,.91,a-.17,1.66,.26,a+.12,-.04],[3.82,1.36,a-2.14,1.27,.36,a+.25,0]],.005):It(o,49,[[6,6,a+8.7,-3,1.78,a-1.25,.074],[5,16,a+6.1,.1,0,a-.9,-.54],[1.217,34,a-6.71,0,0,a-3,-1.41]],4e-4)}}function Xg(s,t){let e=s.batch(t),n=Bt(734),i=yn(s,t,{y:-26,wave:.231,color:808290});Ei(s,t,{z:-103,h:47,y:-30,w:412,count:45,rows:1}),Ei(s,t,{z:82,h:39,y:-30,w:412,count:31,rows:1});let r=(l,c)=>[c*C(.146*l),l*.199,c*z(.146*l)];s.drum(t,0,-6.2,0,2.36,42,6638395,"rust",65,.85),s.drum(t,0,15.25,0,2.78,.63,4404002,"metal",49);for(let l=-7;l<5;l++)e.ring(0,l*3.11,0,2.289,.041,F.rust,"metal",52,G/2);for(let l=-130;l<75;l++)if(e.box(...r(l,3.023),.49,.074,1.72,l%5?5324596:8541234,"paint",0,.146*l,0),l%2===0){let c=r(l,3.884),h=c.slice();h[1]+=1.078;let u=r(l+2,3.884);u[1]+=1.078,e.rod(c,h,.036,F.iron),e.rod(h,u,.031,F.iron),l%6===0&&e.dot(...h,.079,16740379,"neon")}for(let l=0;l<22;l++){let c=n(-59,51),h=n(-69,65),u=n(8,56);Lt(c)+Lt(h)<21||(e.put(s.cylinder(18,.67),5656134,"stone",c,-27+u*.5,h,2.46,u,2.46),e.ring(c,u-26.67,h,1.79,.085,6574650,"metal",34,G/2),u>19&&(Xe(s,t,[0,12.5,0],[c,u-26.7,h],6.31,.048),e.dot(c,u-26.4,h,.146,F.amber,"neon")))}e.seal();let o=Ve(s,t),a=vn(s,t,69,15656907);return Me(s,t,Tt(28,()=>[n(-58,48),n(-19,-4),n(-38,42),n(14,42),n(4,11)]),8560040,.46),l=>{let c=l.t*1.68,h=.146*c,u=r(c,3.083);o.root.position.set(...u),o.root.rotation.y=G/2+h,o.move(l.t,l.beat*.5,{stride:.83,wind:1.29,lean:.24,nod:-.169,raise:.19}),o.light.illuminate(l,0,1,.34),a(l.t,0,1,0,9,5.3,12,.91,.42),le(l,"salt",{density:.014,ev:.912,shadow:[...u,6.34],sun:[-.241,.281,.624],rays:.11}),i(l);let d=(f,p,g,m,x,v)=>[g*C(f+h),u[1]+p,g*z(f+h),u[0]+m,u[1]+x,u[2],v];It(l,46,[d(.763,1.84,5.1,0,1.19,-.116),d(.291,3.63,7.31,0,.68,.33),d(-.396,8.83,6.28,-.49,-.78,.91),d(-1.42,12.46,4.21,-1,-4,1.81)],.0031)}}function qg(s,t){let e=s.start-.045;return Tt(t,()=>{if(!Number.isFinite(e))return{time:1/0,strength:0};let{low:n,mid:i}=s.eventsAt(e),r=n.nextTime<i.nextTime?n:i;return e=r.nextTime,{time:e,strength:r.nextStrength}})}function Yg(s,t){let e=s.batch(t),n=Bt(6796),i=[];for(let r=0;r<21;r++){let o=-5.71+3.42*r,a=-3-.87*r-4.3*C(r*.46),l=C(r*.57)*2,c=ut(t,o,l,a);e.put(s.cylinder(12),F.iron,"paint",o,l-5.86,a,.077,11.73,.077),e.box(o,l-.45,a,.34,.72,.19,4997954,"paint");let h=ut(c,0,0,.11);s.block(h,.794,0,0,2.1,.36,.082,13184523,"paint").name="semaphore-"+r,s.block(c,.386,.239,.11,.141,.118,.16,F.brass,"metal").name="signal-stop-"+r,s.rod(c,[0,-.07,-.05],[.386,.239,.036],.052,F.iron),s.block(h,1.43,.016,.048,.31,.319,.013,16050619,"paint"),s.drum(h,0,0,.086,.17,.19,F.iron,"metal",18).rotation.x=G/2,s.drum(c,0,-.58,.165,.269,.17,1778214,"metal").rotation.x=G/2;let u=Zo(s,c,0,-.58,.251,.188,16740649),d=c.children.at(-2);d.name="signal-"+r,i.push({lever:h,light:u,bulb:d,bank:[1,2,3,5,7,10,14,21].findIndex(f=>r<f)}),r<20&&Xe(s,t,[o,l-.82,a],[o+3.42,C((r+1)*.57)*2-.82,-3-.87*(r+1)-4.3*C((r+1)*.46)],.417,.019)}return e.seal(),s.block(t,21,-8.361,0,410,1.07,410,3359569,"wet"),Me(s,t,Tt(16,()=>[n(-23,65),n(-7.47,-5.03),n(-51,-4),n(9,30),n(4,7)]),13406309,.53,.081),Ei(s,t,{w:340,count:48,h:22,z:-65,y:-9,light:.367,rows:1}),be(s,t,"dust",{range:17}),r=>{le(r,"dusk",{ev:.767,density:.024,sun:[-.624,.033,-1],veil:.61,rays:.077,bloom:.46});let o=qg(r,8);i.forEach(({lever:a,light:l,bulb:c,bank:h})=>{let{time:u,strength:d}=o[h],f=r.seconds-u,p=Pe(dt(0,1+oe(0,f)/.227),2.3);a.rotation.z=-1.23*(1-p),l.visible=c.visible=f>=0;let g=d*(r.still?.28:1)*Math.exp(-dt(f,0)*8.7);l.material.uniforms.intensity.value=.18+.22*g}),It(r,31,[[-5.42,-.126,1.39,-4.46,-.15,-3.13,0,31],[2.32,1.081,-.08,4.61,1.37,-8,.018,31],[8.7,2.891,-.697,20.1,.36,-10.63,.084,36],[16.3,5,-6.51,33,-.41,-13,.286,34]],.011)}}function Zg(s,t){let e=yn(s,t,{color:2047051,wave:.286,speed:1.32}),n=s.batch(t),i=[],r=[],o=Bt(541);for(let c of[-1,1]){let h=ut(t,12*c,-1,0),u=ut(h);u.name="gate-leaf-"+c;let d=s.batch(u);d.box(-5.94*c,12,-.03,11.86,34,1.16,8737336,"rust");for(let f=0;f<10;f++){let p=f*2.66;d.box(-5.93*c,p,.68,11.807,.238,.471,3684666,"iron");for(let g=1;g<=11;g++)d.dot(-g*c,p,.953,.106,F.brass);d.rod([c*-11.79,p,.67],[c*-.26,p+2.71,.67],.132,F.rust)}for(let f=0;f<4;f++)d.box((-11.69+f*3.739)*c,12,.688,.318,34,.363,3290679,"paint");d.box(-11.86*c,12,.894,.098,28,.12,16752955,"lit");for(let f=0;f<4;f++){let p=13.26-f*3.11;for(let x of[-1,1])d.box(-10.94*c,p+x*.403,1.225,1.016,.19,1.12,F.iron,"metal"),d.dot(-10.94*c,p+x*.403,1.83,.117,F.brass,"metal");if(d.box(-10.94*c,p,1.831,1.016,.654,.127,F.rust,"paint"),(f%2?1:-1)!==c)continue;let g=ut(u,-12*c,p,1.421);s.block(g,.584*c,0,0,3.77,.544,.564,F.brass,"metal").name="sluice-bolt-"+f,s.block(g,2.17*c,0,0,.33,.541,.59,5641233,"paint"),d.box(-7.884*c,p,1.285,.264,1.19,1.11,F.iron,"iron");let m=rn(s,u,-7.968*c,p,1.914,3.24,16758068,0,.083);r.push({bar:g,d:c,diode:m,i:f})}d.seal(),i.push({wall:u,d:c}),n.box(c*20.5,9,0,17.04,45,8.71,5328980,"stone"),n.box(c*18.74,30,0,14,7.21,6.53,3749173,"metal"),Gn(n,c*16,31.46,.615,9.657,o);for(let f=0;f<6;f++)n.box(c*(12.8+f*2.094),9.55,4.7,.62,43.12,.812,3156781,"paint");for(let f=0;f<9;f++)n.box(c*11.892,f*3.46,1.46,.491,1.37,1.97,F.rust,"paint");for(let f=0;f<5;f++)n.box(c*12.79,f*6+1,4.41,1.47,1.109,.258,16744738,"neon");Rn(s,t,c===1?"\u6C34\u9580":"\u7B2C\u4E03",c*17.061,15,5.16,3.84,10.44,{vertical:!0,light:.45,ground:"#7d2417"})}n.seal();let a=Tl(s,t,{hero:!0}),l=Me(s,t,Tt(28,()=>[o(-11,11),o(.1,2.1),o(-4,2),o(3,11),o(1.6,6.1)]),10796478,.46,.37);return be(s,t,"rain",{wind:-7.76,range:21,opacity:.19}),c=>{let h=19.2-2.57*c.t,u=qg(c,10);r.forEach(({bar:f,d:p,diode:g,i:m})=>{let x=u[m+1],v=c.seconds-x.time,y=Pe(dt(0,1+oe(0,v)/.301),2.2);f.position.x=(-12+1.515*y)*p,g.material.uniforms.intensity.value=v<0?0:.44*x.strength*Math.exp(-v*9.7)*(c.still?.28:1)});let d=0;if(Number.isFinite(u[9].time)){d=.68*gt(u[4].time,u[9].time,c.seconds);for(let f=5;f<=9;f++)d+=.064*gt(u[f-1].time,u[f].time,c.seconds)}le(c,"storm",{sun:[.09,.41,-1],density:.02,ev:.88,shadow:[.1,2,h,14],rays:.31,cloud:.86,bloom:.211}),i.forEach(({d:f,wall:p})=>{p.rotation.y=-1.256*d*f}),l.material.uniforms.opacity.value=.08+.43*d,e(c),a.move(c,(f,p)=>{f.position.set(0,.036,19.2-2.57*p),f.rotation.y=G}),a.hero.light.illuminate(c,0,1,.283),c.shot==="part"?It(c,59,[[.71,.621,h+5,0,4.86,-1,.036],[-2.061,2.51,h+5.3,0,6.42,-1,0],[-3.31,2.074,h+2.36,0,3.74,-2,-.096]],.0016):It(c,61,[[.16,1.97,h-.74,0,1.28,-3,0],[-.71,1.424,-1.014,0,.079,-4.11,.29],[.33,.12,-6,0,-.284,-6.48,.92]],.001)}}function El(s,t,e=14,n=9283){let i=Bt(n),r=new Z.ShaderMaterial({uniforms:{...s.u},side:Z.DoubleSide,vertexShader:as,fragmentShader:cs+`
    varying vec3 vW;
    varying float vD;
    void main(){
      vec3 view=normalize(vW-cameraPosition);
      vec2 p=vW.xz*.031;
      vec2 flow=vec2(clockTime*.0134,clockTime*-.028);
      vec3 a=texture2D(grit,p+flow).rgb;
      vec3 b=texture2D(grit,p*vec2(1.31,2.467)-flow+a.xy*.34).rgb;
      float pattern=abs(a.x-.47+b.y*.33-.13);
      vec3 normal=normalize(vec3((a.x-b.r)*.76,1.,(b.g-a.g)*.86));
      float fres=pow(1.-sat(dot(normal,view)),2.);
      float sparkle=pow(sat(dot(normal,normalize(view-sunVec+vec3(0.,1.08,0.)))),29.);
      vec3 c=fogLight*(.36+.93*a.x)+skyLux*.46;
      c+=sunLux*(sparkle*.66+.37*exp(-pattern*33.));
      c*=1.-.54*fres;
      gl_FragColor=vec4(mix(fogLight,c,exp(-.035*vD)),1.);
    }`});s.mesh(t,s.quad,16777215,r,0,e,0,286,286,1,-G/2).layers.set(1),be(s,t,"dust",{count:1468,range:19,size:.036,speed:.44,wind:.079,tint:9957375,opacity:.67});let a=s.batch(t);for(let d=0;d<116;d++){let f=i(.013,.073);a.dot(i(-4,5),i(-9,e),i(-9,3),f,7575954,"glass",i(.72,1.22))}let l=a.seal(),c=new Z.ShaderMaterial({uniforms:{...s.u},blending:Z.AdditiveBlending,side:Z.DoubleSide,depthWrite:!1,transparent:!0,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:`
      varying vec2 v;
      uniform sampler2D grit;
      uniform float clockTime;
      uniform vec3 skyLux;
      void main(){
        float w=1.-smoothstep(.051,.48,abs(v.x-.5)/(1.13-.51*v.y));
        float k=texture2D(grit,vec2(v.x*.91+.013*clockTime,v.y*.061+.023*clockTime)).r;
        gl_FragColor=vec4(skyLux*vec3(.47,.92,.94),w*pow(k,1.36)*.67*smoothstep(.0,.84,v.y));
      }`});c.forceSinglePass=!0;let h=new Z.InstancedMesh(s.quad,c,27),u=new Z.Object3D;for(let d=0;d<h.count;d++)We(u,i(-26,23),e-17,i(-28,2),i(.61,4.86),37,1,-.18,.06,-.31+i(-.05,.05)).updateMatrix(),h.setMatrixAt(d,u.matrix);return h.layers.set(1),h.renderOrder=24,t.add(h),d=>l.forEach(f=>f.position.y=d*.326)}function $g(s,t,e=-9,n=3801){let i=Bt(n),r=s.batch(t);r.box(0,e-.56,0,270,1,270,3758688,"stone");let o=s.geo("reef-rock",()=>new Z.DodecahedronGeometry(1,1));for(let a=0;a<163;a++){let l=i(.36,5.81),c=i(-52,42),h=i(-52,47);Lt(c)<5&&Lt(h)<15||r.put(o,i.pick([5137494,2703172,2307900]),"cliff",c,e-.13,h,l*i(1,1.4),l*i(1.2,4.9),l,i(-.42,.42),i(0,mt),i(-.18,.18))}r.seal()}function $p(s,t,e=321,n=83){let i=Bt(n),r=Tt(e,c=>({d:i(.21,1.16),h:i(-.98,.98),a:i(0,mt),k:i(.57,1.47),s:i(.81,1.08)})),o=s.geo("sardine",()=>Ut(14,6,(c,h)=>{let u=h*mt,d=.116*Pe(dt(0,C(G*c)),.61)*(1-.66*c)+.126*gt(.839,.998,c);return[.5-c+.087*gt(.83,1,c)*z(u)**2,d*C(u),d*z(u)*(.43-.36*gt(.7,.96,c))]})),a=new Z.InstancedMesh(o,s.material("metal",10337209),e);a.frustumCulled=!1,t.add(a);for(let c=0;c<e;c++)a.setColorAt(c,jt(i.pick([3758695,9745059,10798028,4487297])));let l=new Z.Object3D;return(c,h,u,d,f,p,g,m,x)=>{for(let v=0;v<e;v++){let{d:y,h:_,a:M,k:w,s:T}=r[v],E=M*.71+x*c*T,b=_*p+.989*C(E*1.548+_),S=C(E*2.26+_*1.7)*.093,A=m*w;We(l,h+C(E)*f*y,u+b,d+z(E)*g*y,A,A,A,S,E+.07*z(8*c+M),S),l.updateMatrix(),a.setMatrixAt(v,l.matrix)}a.instanceMatrix.needsUpdate=!0}}function Kg(s,t){let e=El(s,t,5),n=Tl(s,t,{hero:!0}),i=$p(s,t,267);n.root.scale.setScalar(1.69);let r=Me(s,t,Tt(12,o=>[1.6*z(o),3.69,.76*o-3.49,3,1.64]),11335166,.319,.42);return o=>{le(o,"abyss",{density:.048,ev:.86,shadow:!1,sun:[-.36,.77,.12],rays:.46,veil:.64}),e(o.t),n.root.position.set(0,4.693,-3.46+o.t*1.62),n.move(o),r.position.z=o.t*1.77-3,i(o.t,0,.1,-2,7,2.56,4.31,.56,-1.14),It(o,69,[[.11,2.283,1.793,0,4.4,-2.1,.57],[-.16,1,1.614,.29,5,-.29,1.39],[.092,-3.9,2.66,0,4.919,-.18,2.82],[.5,-7.81,3.289,0,2.11,-2.67,4.62]],.002)}}function Jg(s,t,e,n,i,r){let o=ut(t,e,n,i,0,r),a=ut(o,0,2.46,0),l=ut(a,0,-2.46,0),c=s.geo("bronze-shell",()=>gn([[.98,-.21],[1.062,-.18],[1.087,-.05],[.981,.015],[.968,1.182],[.921,1.783],[.846,1.978],[.71,2.121],[.384,2.216],[.127,2.269],[.001,2.281]],68)),h=s.mesh(l,c,4812898,"metal");s.drum(l,0,-.162,0,.95,.043,399128,"iron");let u=s.batch(l);for(let p=0;p<18;p++){let g=p*mt/18;for(let m=0;m<3;m++)u.dot(.934*C(g),1.357+.149*m,.934*z(g),.069,10257479,"metal");p%3||u.box(.972*C(g),.741,.972*z(g),.041,1.336,.041,F.brass,"metal",0,g,0)}for(let p of[0,.076,.277,1.218,1.83,1.902])u.ring(0,p,0,.984-.079*gt(1.2,1.81,p),.027,F.brass,"metal",48,G/2);u.seal(),s.rim(l,0,2.43,0,.26,.227,F.brass,"metal",29),Ai(s,o,27,.307,F.brass).stretch([0,2.46,0],[0,12,0]);let f=s.orb(l,0,.74,.97,.199,F.brass,"metal",1,.39);return{pivot:a,boss:f}}function N4(s,t,e){let n=Bt(5887),i=new Z.Object3D,r=Tt(184,()=>[n(0,mt),n(.3,1.6),n(.32,1.18),n(.006,.033),n(.04,.54)]),o=new Z.InstancedMesh(s.bead,s.material("glass",10149853),r.length);return o.name="bell-wake",o.position.copy(e),o.layers.set(1),o.frustumCulled=!1,t.add(o),({age:a,index:l,strength:c},h)=>{if(o.visible=a<1.03&&c>0,!o.visible)return;let u=(.45+.55*c)*h,d=1-Be(-4.8*a);r.forEach(([f,p,g,m,x],v)=>{let y=f+l*2.4,_=.326+d*p*u,M=m*u*(1-gt(.36+m*7,1.03,a));i.position.set(z(y)*_,C(y)*_+g*a*a,x*d+.048),i.scale.set(M,M*(.76+.33*d),M),i.updateMatrix(),o.setMatrixAt(v,i.matrix)}),o.instanceMatrix.needsUpdate=!0}}function jg(s,t){let e=El(s,t,17),n=Bt(219852);$g(s,t,-14);let i=Ds(s,t,-12,-12,-17,1.283,5);i.rotation.z=-.198;let r=[Jg(s,t,0,-1.67,0,2.43)];for(let p=0;p<13;p++)r.push(Jg(s,t,n.sign()*n(4,16),n(-11,8),n(-35,-7),n(.54,1.76)));let o=r[0].boss;o.name="bell-boss";let a=o.localToWorld(Ct(0,0,1)),l=N4(s,t,a),c=ut(t),h=12,u=s.drum(c,0,0,.043,.357,.086,10576701,"wood",64);u.name="bell-striker",u.rotation.x=G/2,s.drum(c,0,0,2.206,.356,4.24,5451552,"wood").rotation.x=G/2;for(let p of[.096,.24,1,2.96,3.92,4.21])s.rim(c,0,0,p,.357,.1,F.brass,"metal");let d=[1,2.96].map(p=>({z:p,anchor:Ct(0,a.y+.341+h,a.z+p),rope:s.mesh(t,s.cylinder(12),F.hemp,"rope")})),f=$p(s,t,213);return p=>{le(p,"abyss",{density:.044,ev:1.09,shadow:[0,0,0,8.84],sun:[-.419,.88,-.264],rays:.27});let{low:g,mid:m,high:x}=p.rhythm,v=p.still?.43:1,y=1-Pe(dt(0,1-g.due/.35),2),_=.043,M=1-Pe(dt(0,1-dt(0,g.age-_)/.43),3),w=v*(1.12+.61*g.nextStrength*gt(.61,.35,g.due))*y*M,T=h-Ne(h*h-w*w);c.position.set(0,a.y+T,a.z+w);for(let{z:E,anchor:b,rope:S}of d)Oe(S,b,Ct(0,c.position.y+.341,c.position.z+E),.042);r.forEach(({pivot:E},b)=>{let S=b===0?g:b%2?m:x,A=b?S.age:dt(0,S.age-_),I=A<1.18?S.strength*Be(-3.8*A)*C(A*(9+b*.93)):0;E.rotation.x=v*I*(b===0?.104*y:.081),E.rotation.z=b?v*I*.051*(b%2?1:-1):0}),l(g,v),Qt(p,0,[0,a.y+.48,a.z+.48],16758614,.96+v*g.hit*4.8,.31),Qt(p,1,[-4,3,-.413],3538920,36+v*x.hit*6,.71),e(p.t),f(p.t,.51,-3,2,4.68,1.13,5,.401,.42),p.shot==="abyss"?It(p,48,[[9.01,5.93,12.13,1.39,.14,-.39,-.22],[10.5,1.12,7.13,0,.44,.52,.105],[8,-4.31,3.4,-1.3,-.04,.36,.29]],.002):It(p,42,[[2.93,.68,3.33,-.12,.21,2.89,-.12],[2.26,-.19,3.92,.08,.14,2.91,.081]],.008)}}function k4(s,t,e,n,i,r){let o=ut(t,e,n,i,0,r),a=Ut(46,22,(c,h)=>[c,h,0]),l=ve(s.u,"skin",jt(3295318),{fragmentShader:Se.replace("// HOOK_SURFACE",`
    float wing=abs(vUV.x-.5)*2.;
    float ripple=sin(128.*wing+24.*vUV.y);
    base*=.91+.091*ripple;
    if(!gl_FrontFacing)base=mix(vec3(.73,.84,.763),base,smoothstep(.14,.42,wing));
    float fleck=smoothstep(.69,.84,texture(field,p*2.61).b);
    base+=vec3(.31,.43,.49)*fleck*smoothstep(.27,.53,wing);
  `)});s.mesh(o,a,16777215,l),s.orb(o,0,.015,0,.517,2506311,"skin",.56,2.4);for(let c of[-1,1]){s.cord(o,[[.28*c,.03,.876],[.439*c,.094,1.22],[.52*c,.12,1.49],[.596*c,.084,1.628]],.096,7904669,"skin",9),s.orb(o,.398*c,.106,.673,.126,1517099,"glaze",.89,1.44);for(let h=0;h<6;h++)s.orb(o,c*.23,-.242,.45-h*.134,.12,1188647,"skin",.29,.174).rotation.y=c*.41}return s.cord(o,[[0,0,-.75],[.02,-.17,-1.73],[-.19,-.23,-2.31],[-.12,-.43,-3.64]],.03,3163986,"skin"),{root:o,swim(c){An(a,46,22,(h,u)=>{let d=2*h-1,f=Lt(d),p=c*1.79-1.36*f+u*.83,g=.147*(1-f)+f**1.48*1.13*C(p)+.076*C(u*G),m=(u-.5)*2.43*(1-f**.73)+.19-.43*f+.249*C(G*f);return[d*(3.44-.28*C(p)),g,m]},!0)}}}function Qg(s,t){let e=El(s,t,14,731),n=$p(s,t,670,111),i=Tt(8,r=>k4(s,t,0,0,0,r?.57+.43*C(r*37)**2:1.63));return $g(s,t,-10,517),r=>{le(r,"abyss",{sun:[-.56,.71,-.531],ev:.84,density:.06,rays:.46,shadow:[0,0,0,10]}),e(r.t);let o=r.t;i.forEach(({root:a,swim:l},c)=>{a.position.set(c?7*C(c*8.12)+.88*z(o):0,c?2.63*C(c*5.16)+1.53:.319*C(o),c?-c*2.51:-.2),a.rotation.z=.116*C(o*1.41+c),l(o+c)}),n(o,0,.8,0,11,3.1,7,.65,.647),r.shot==="shoal"?It(r,52,[[6,.28,9.74,-.13,.4,-1.96,.026],[.538,3.219,6.411,0,.105,-.751,-.22],[-5.51,2.01,2.152,1,.5,-1.1,-.32]],.0029):It(r,69,[[-1.656,-1.17,3,.209,.5,.163,-.33],[.2,-4.716,-.5,0,1,-.13,.55],[1.84,-1.19,-6.37,-.866,.741,.063,1.077]],.0024)}}function Jp(s){let t="waterlogged-paper";if(s.tools.has(t))return s.tools.get(t);let e=typeof document>"u"?new OffscreenCanvas(1,1):document.createElement("canvas");e.width=1024,e.height=1360;let n=e.getContext("2d",{willReadFrequently:!0});n.fillStyle="#fbebbe",n.fillRect(0,0,1024,1360),n.strokeStyle="#826242",n.lineWidth=3,n.strokeRect(51,57,922,1246),n.lineWidth=1.6,n.strokeRect(58,65,908,1231),n.textAlign="center",n.textBaseline="middle";let i=["\u71C8\u53F0\u5B88\u306E\u65E5\u8A8C","\u7B2C\u4E03\u6C34\u9580\u3000\u6E80\u6F6E","","\u4ECA\u671D\u3082\u9BE8\u306E\u58F0\u3067\u76EE\u304C\u899A\u3081\u305F\u3002","\u6628\u6669\u304B\u3089\u306E\u96E8\u306F\u307E\u3060\u6B62\u307E\u306A\u3044\u3002","\u99C5\u524D\u306E\u5BB6\u3005\u306F\u4E8C\u968E\u307E\u3067\u6C88\u3093\u3060\u3002","\u6D77\u4E0A\u7DDA\u306E\u8D64\u3044\u96FB\u8ECA\u306F\u4ECA\u591C\u304C\u6700\u5F8C\u3002","","\u9285\u306E\u71C8\u306B\u4E00\u5339\u306E\u86FE\u304C\u5BBF\u3063\u305F\u3002","\u305D\u306E\u7FC5\u306F\u591C\u660E\u3051\u306E\u8272\u3092\u3057\u3066\u3044\u308B\u3002","\u53E4\u3044\u6D77\u56F3\u3092\u958B\u3044\u3066\u307F\u308B\u3002","\u6C88\u3093\u3060\u66F8\u5EAB\u306E\u5148\u306B\u5869\u306E\u539F\u304C\u3042\u308B\u3002","\u9E7F\u306E\u89D2\u3092\u76EE\u5370\u306B\u6771\u3078\u9032\u3080\u3053\u3068\u3002","","\u591C\u306E\u884C\u5217\u304C\u5CAC\u306B\u7740\u304F\u3053\u308D\u3001","\u9396\u306E\u5854\u306B\u3053\u306E\u706F\u3092\u5C4A\u3051\u3088\u3046\u3002","\u3042\u306E\u5B50\u304C\u7A7A\u3092\u6CF3\u3052\u308B\u3088\u3046\u306B\u3002"];for(let l=0;l<i.length;l++){n.fillStyle=l>1?"#36281d":"#211b19";let c=l===0?58:37;n.font="bold "+c+'px "Noto Serif CJK JP","Yu Mincho",serif',Array.from(i[l]).forEach((h,u)=>n.fillText(h,909-l*49,148+u*53))}n.strokeStyle=n.fillStyle="#932416",n.lineWidth=7,n.strokeRect(119,1094,119,123),n.font='bold 45px "Noto Serif CJK JP",serif',Array.from("\u706F\u5854\u6C34\u5370").forEach((l,c)=>n.fillText(l,154+c%2*51,1127+Math.floor(c/2)*51));let r=new Z.CanvasTexture(e);r.colorSpace=Z.SRGBColorSpace,r.flipY=!1;let o=`uniform sampler2D record;
`+Se.replace("// HOOK_SURFACE",`
    base=texture2D(record,vUV).rgb;
    base*=.57+.48*smoothstep(.0,.12,min(vUV.x,1.-vUV.x));
    base*=.72+.46*w.r;
  `),a=ve(s.u,"paper",jt(16768929),{fragmentShader:o});return a.uniforms.record=Gt(r),s.tools.set(t,a),a}function tx(s,t){let e=Bt(16742),n=El(s,t,15.2),i=s.batch(t),r=[],o=[8141093,5972517,6435869,10245938,3415842,1125937,3155490,12028478];for(let m of[-1,1])for(let x=-3;x<=4;x++){let v=-x*3.6;i.box(4.63*m,5.21,v,.23,15.72,3.57,3483165,"wood"),i.box(4.231*m,5.16,v-1.78,.67,16.16,.214,6109224,"wood"),i.box(4.103*m,5.16,v-1.61,.72,16.31,.134,7423789,"wood");for(let y=-2;y<13;y++){i.box(4.281*m,y,v,.629,.076,3.61,6765860,"wood");let _=-1.49;for(;_<1.532;){let M=e(.07,.248),w=e(.48,.884);e()>.19&&(i.box(4.294*m,y+w*.5,v+_,.463,w,M*.913,e.pick(o),"leather",e(-.068,.068)),y<4&&y>-.5&&i.box(4.051*m,y+.178,v+_,.047,.044,M,14202995,"metal")),_+=M}}if(x%2===0)for(let y of[3.49,7.4]){i.box(3.664*m,y,v,1.53,.164,7.2,4007195,"wood"),i.box(2.936*m,y+1.1,v,.069,.074,7.2,F.brass,"wood");for(let _=-8;_<=8;_++)i.rod([m*2.936,y,v+.411*_],[m*2.936,y+1.1,v+.411*_],.032,F.brass)}i.rod([4*m,9.46,v],[4*m,11.26,v],.088,F.brass),s.cord(t,[[4*m,10.26,v],[3.412*m,11.281,v],[2.313*m,11.926,v],[0,12.37,v]],.18,4537654,"stone",10)}for(let m=-15;m<16;m++)i.box(0,-.064,m*.891,9.91,.121,.884,m%2?2169880:4339242,"wet");i.seal();let a=ut(t),l=Ve(s,a),c=ut(t,-.171,1.482,1.016,.35,.92),h=[];for(let m of[-1,1]){let x=ut(c);s.block(x,m*.272,-.113,0,.564,.037,.796,7219736,"leather",!0),s.block(x,m*.269,-.057,0,.518,.091,.764,14663039,"paper"),s.mesh(x,Ut(23,4,(v,y)=>[v*.534*m,.026*C(G*v)+.011,(y-.5)*.753]),16777215,Jp(s)),x.rotation.z=m*.34}for(let m=0;m<4;m++){let x=ut(c);s.mesh(x,Ut(24,8,(v,y)=>[.526*v,.041+.061*C(G*v)+.023*y,(y-.5)*.748]),16777215,Jp(s)),h.push(x)}let u=s.geo("page",()=>Ut(7,8,(m,x)=>[m-.5,x-.5,.057*z(m*4.91+x*1.87)+.11*x*x])),d=319,f=new Z.InstancedMesh(u,Jp(s),d),p=Tt(d,()=>[e(.17,4.34),e(.12,10),e(-14.3,8.93),e(0,8),e(.157,.48)]),g=new Z.Object3D;return f.frustumCulled=!1,t.add(f),be(s,t,"embers",{range:17,count:352,opacity:.44,size:.017,speed:.481}),m=>{let x=m.t,v=m.shot==="pages";le(m,"abyss",{density:.047,ev:1.02,shadow:[0,1,0,6],rays:.195,veil:.6,sun:[.24,.964,.071]}),n(x),c.rotation.set(.28+.224*z(x),.49*x,.13*C(x*2.5)),c.position.y=1.43+.061*x+.149*z(x*.8),h.forEach((y,_)=>y.rotation.z=.41+2.21*gt(0,1.46,(x+_*.48)%3.6));for(let y=0;y<d;y++){let[_,M,w,T,E]=p[y],b=T+x*(.42+.081*_);We(g,_*z(b),M+.267*x+C(T+2*x)*.37,w+C(b)*_*.76,E,E*1.41,E,C(x+T)*1.224,b*.62,b*1.62),g.updateMatrix(),f.setMatrixAt(y,g.matrix)}f.instanceMatrix.needsUpdate=!0,a.position.set(.641,.008,4.157-x*.622),a.rotation.y=G+.119,l.move(x,m.beat*.5,{stride:.72,wind:1.45,raise:.293,look:C(x)*.451,nod:-.24}),l.light.illuminate(m,0,1,.693),Qt(m,1,[-.63,2.39,1.371],16757597,v?.964:3.71,.36),Qt(m,2,[-3.571,4.21,-3.48],16740903,26,.75),Qt(m,3,[3.14,2.96,3.8],16742442,17,.49),v?It(m,38,[[.428,2.21,1.576,-.21,1.61,1.001,-.21],[-.71,2.26,1.86,-.175,1.522,1.03,.24],[-1.211,1.823,.917,-.21,1.51,1.01,.44]],.016):It(m,57,[[1.89,.711,6.19,-.381,2.011,-2.7,.036],[-1.791,3.32,4.98,.72,2.71,-3,-.18],[-.25,9.34,2.816,1.13,.292,-2.17,-.966]],.0016)}}function O4(s,t,e,n){let i=n==="rose"?[16734094,16749910]:[3787259,6155500],r=ve(s.u,"glass",jt(i[0]),{transparent:!0,depthWrite:!1,vertexShader:as.replace("vW=(modelMatrix",`
      float wobble=sin(clockTime*1.91+vUV.y*3.2);
      p.xz*=1.+wobble*.097;
      p.y-=wobble*.097;
      vW=(modelMatrix`),fragmentShader:Se.replace("// HOOK_SHADE",`
      float rib=abs(cos(56.55*vUV.x+.92*sin(vUV.y*6.28)));
      float vein=pow(rib,28.)*.61+pow(rib,4.)*.16;
      float cell=1.-smoothstep(.02,.08,abs(w.y-.41));
      float edge=.13+.167*cell+pow(1.-nv,2.43)*.754+vein;
      float rim=1.-smoothstep(.0,.14,1.-vUV.y);
      col=base*(edge*2.68+.08)+rim*vec3(.88,.49,.31)*2.;
      alpha=sat(.148+.59*edge+.21*rim);
    `)}),o=s.geo("medusa"+e,()=>Ut(e,19,(u,d)=>{let f=mt*u,p=d*1.89,g=C(p)*(1+.026*z(f*18));return[g*z(f),.79*z(p)+.046*C(18*f)*d,g*C(f)]})),a=s.mesh(t,o,16777215,r);a.layers.set(1),a.renderOrder=21,s.orb(t,0,.16,0,.33,i[1],"lit",.61,.87),rn(s,t,0,.146,0,5.28,i[0],.061);let l=s.geo("filaments"+e,()=>Ut(4,28,(u,d)=>{let f=mt*u,p=.031*(1-d*.884);return[p*z(f),-d*3.46,p*C(f)]})),c=ve(s.u,"lit",jt(i[1]),{vertexShader:as.replace("vW=(modelMatrix",`
      float t=clockTime*1.331+vUV.y*6.674;
      p.x+=.243*sin(t+1.4*p.z)*vUV.y+.046*sin(t*4.)*vUV.y;
      p.z+=.21*cos(t*1.5+p.x*.821)*vUV.y;
      vW=(modelMatrix`),transparent:!0,depthWrite:!1,fragmentShader:Se.replace("// HOOK_SHADE",`
       alpha=.53*(1.-vUV.y*.77);
       col*=.746;
    `)});c.forceSinglePass=!0;let h=s.batch(t);for(let u=0;u<e/2;u++){let d=mt*2*u/e,f=.12+.682*(.5+.5*C(14.23*u));h.put(l,jt(16777215),c,f*C(d),.138,f*z(d),.614+.49*f,.629+.471*C(u*7),1)}h.seal()}function ex(s,t){let e=Bt(8718),n=El(s,t,28),i=Tt(32,r=>{let o=r?e(.24,1.53):1.76,a=ut(t,r?e(-13,14):0,0,r?e(-23,-2):0,e(0,mt),o);return O4(s,a,r?22:78,r%4?"jade":"rose"),{g:a,y:r?e(-13,13):0,p:e(.7,1.286)}});return r=>{let o=r.t;le(r,"deep",{shadow:!1,ev:1.28,density:.058,bloom:.48,rays:.067,ambient:.19,veil:.66}),n(o),i.forEach(({g:l,y:c,p:h},u)=>{l.position.y=c+.256*C(1.93*o+u)+o*.643*h,l.rotation.z=.14*C(.556*o+u)});let a=i[0].g.position.y;r.shot==="tentacles"?It(r,43,[[-1.316,a-1.89,2.859,-.268,a-.92,0,-.336],[1.39,a-.51,3.021,-.533,a+.231,.57,.07],[3.26,a+1.221,.11,.871,a+.18,-.37,.66]],.007):It(r,66,[[7.91,a-1.21,5.791,.183,a,-.98,.07],[-.71,a-4.31,8.96,.816,a,0,.133],[-1.6,a-6.98,.62,.16,a+2,.13,-1.562]],.001)}}var Kp=9311505,nx=2170142,jp=14270095;function z4(s,t,e=3){let n=ut(t),i=s.batch(n),r=Bt(9356);for(let o=0;o<e;o++){let a=-o*12.79-6.06;i.put(s.soft,Kp,"paint",0,1.98,a,2.84,3.11,12.12),i.put(s.soft,2698547,"metal",0,3.54,a,2.811,.27,12.16),i.box(0,1.17,a,2.91,.26,11.87,jp,"paint"),i.box(0,1.91,a,2.91,.042,11.91,F.brass,"metal"),i.box(0,2.48,a,2.91,1.18,11.93,jp,"paint"),i.box(0,3.28,a,2.91,.078,11.98,16366194,"lit"),i.box(0,.588,a,2.33,.42,12.54,1383202,"metal"),o&&i.box(0,1.87,a+6.38,2.197,2.618,.927,2171689,"iron");for(let l=0;l<6;l++){i.box(0,3.726,a-4.8+l*1.97,.82,.192,.474,F.iron,"metal");for(let c of[-1,1])i.box(.533*c,3.745,a-4.8+l*1.97,.089,.13,.379,F.silver,"metal")}for(let l of[-1,1]){for(let c=0;c<12;c++){let h=a-5.378+c*.979;if((c===1||c===2||c===9||c===10)&&i.box(1.467*l,1.833,h,.064,2.456,.971,Kp,"paint"),i.box(1.513*l,2.48,h,.04,1.01,.89,2367529,"iron"),i.box(1.544*l,2.48,h,.033,.909,.79,r.pick([16744492,16760185,16556351]),"lit"),i.box(1.566*l,2.734,h,.024,.036,.814,F.dark,"metal"),r()>.24){let d=r(.17,.46);i.dot(1.584*l,2.073+d,h+.09,.134,nx,"cloth",1.17),i.box(1.586*l,2.04+d*.39,h+.09,.039,d*.92,.361,3285797,"cloth")}c%3===0&&i.box(1.597*l,1.43,h,.027,.074,.199,F.cream,"paint")}for(let c=0;c<2;c++)for(let h=0;h<2;h++){let u=a+(c*2-1)*4.29+(h*2-1)*.57;i.put(s.cylinder(20),F.dark,"metal",1.17*l,.442,u,.408,.18,.408,0,0,G/2),i.put(s.cylinder(14),F.rust,"metal",1.29*l,.442,u,.186,.18,.186,0,0,G/2)}for(let c of[-1,1]){let h=[l*.66,3.73,a+2],u=[l*.63,4.407,a+3.16*c+2],d=[l*.44,5.21,a+2];i.rod(h,u,.043,F.iron),i.rod(u,d,.041,F.iron)}}i.box(0,5.23,a+2,1.922,.084,.203,F.iron,"metal")}i.put(s.soft,Kp,"paint",0,1.79,-.136,2.95,2.83,.38),i.box(0,2.357,.073,2.77,1.64,.113,jp,"paint");for(let o of[-1,1])i.box(.69*o,2.298,.162,1.236,1.136,.059,1580585,"metal"),i.box(.69*o,2.298,.197,1.172,1.01,.044,2572884,"glaze"),i.rod([o*.149,1.821,.239],[o*.919,2.319,.239],.019,F.dark),i.rod([o*.716,1.908,.244],[o*.746,2.663,.244],.028,F.dark),i.put(s.cylinder(26),1316624,"iron",o*.986,1.268,.128,.271,.127,.271,G/2),i.ring(o*.986,1.268,.216,.216,.16,F.brass),Zo(s,n,.986*o,1.267,.26,.19,16769438),i.box(o*1.38,2.11,.126,.052,1.736,.096,F.brass,"metal"),i.box(o*.95,.69,.18,.382,.126,.076,F.iron,"paint");return i.box(0,.421,.07,3.073,.211,.384,nx,"metal"),i.box(0,.61,.364,.287,.428,.877,F.iron,"rust"),i.seal(),Rn(s,n,"\u6C34\u6CA1\u7DDA",0,3.126,.176,1.568,.411,{ground:"#21160e",ink:"#ffcb73",light:4}),Rn(s,n,"\uFF10\uFF17",0,1.226,.201,.697,.316,{ink:"#efe3c4",ground:"#6a1007",light:.48}),n}function ix(s,t){let e=z4(s,t),n=yn(s,t,{y:-8.41,color:1128769,wave:.14,rain:.7}),i=Bt(723);ng(s,t,{length:198,z:0});let r=s.batch(t);for(let a=-4;a<=4;a++){let l=-1+19*a;for(let c of[-1,1])r.box(c*2.62,3.008,l,.164,7.46,.227,F.iron,"rust"),r.rod([c*2.62,4.74,l],[c*.83,6.48,l],.072,F.rust);if(r.box(0,6.53,l,5.68,.279,.244,F.iron,"paint"),r.rod([0,6.62,l],[0,5.25,l],.057,F.iron),a<4){for(let c of[-1,1])Xe(s,t,[2.62*c,6.216,l],[2.62*c,6.216,l+19],.786,.029);r.rod([0,5.3,l],[0,5.3,l+19],.026,F.iron)}}r.seal();let o=[];for(let a of[-1,1])for(let l=0;l<2;l++)for(let c=0;c<21;c++){let h=(a>0?42:14)+l*13+i(-4,6),u=i(7,48);o.push([a*h,u,-146+c*11,i(7,16),i(7,14),l?0:2])}ls(s,t,o,{floor:-12,light:.39});for(let a=0;a<5;a++)Rn(s,t,["\u706F","\u6D77","\u65C5\u9928","\u6C34","\u5E02\u5834"][a],-5.59,6+a,16-a*18,2.7,7.1,{vertical:!0,rotation:G/2+.66,ink:a%2?"#8adeee":"#ff6218",light:3.8});return Me(s,t,Tt(24,()=>[i(-16,20),i(-7,3),i(-54,51),i(9,21),i(2,7)]),4492704,.29),be(s,t,"rain",{range:19,wind:5.6,opacity:.34}),a=>{let{u:l,t:c,shot:h,kick:u}=a,d=-17.8+8.72*(h==="headlights"?3.6*l:c+1.2);e.position.set(.023*C(c*7.9),.008+.028*u,d),e.rotation.z=.017*C(c*4.11)+.014*a.rhythm.mid.hit*(a.still?.14:1),n(a),le(a,"night",{sun:[-.61,.47,-.67],density:.036,shadow:[0,1,d-7,12.63],ev:1.08,veil:.58,bloom:.38,rays:.21});for(let f=0;f<2;f++)Qt(a,f,[f?1:-1,1.22,d+.67],16767621,7+5.21*u,.21);Qt(a,2,[1.71,4.19,d-3],8374527,12,.63),a.fx.light=[0,1.34,d+.42],a.fx.contrast=1.086,h==="headlights"?It(a,42,[[.57,.14,1.45,.032,1.321,-16.31,-.03],[2.16,.416,4.55,.078,1.716,-2.14,-.042],[5.39,2.29,6.41,.054,2.16,11.3,.079]],.003):It(a,44,[[9.61,3.17,d+5.8,0,1.81,d-4,.026],[24,17.24,d-3,0,1,d-8,-.19],[10,23,d-19,0,-.15,d-15,-.94]],6e-4)}}function sx(s,t){let e=s.batch(t),n=Bt(801);e.box(0,-.075,0,3.53,.15,16,5718314,"wet"),e.box(0,2.59,0,3.43,.14,16,11900011,"paint");for(let h=-2;h<=2;h++)e.box(h*.51,-.007,0,.019,.014,16,F.brass,"metal");let i=[];for(let h of[-1,1]){e.box(1.638*h,.523,0,.18,1.07,16,6702389,"wood"),e.box(1.638*h,2.316,0,.18,.41,16,6767398,"paint"),e.box(.71*h,2.343,0,.037,.037,16,F.silver,"metal"),e.box(.421*h,2.439,0,.151,.048,15,16759917,"neon"),e.box(1.328*h,.39,0,.62,.14,16,1394238,"cloth"),e.put(s.soft,1653556,"cloth",1.487*h,.712,0,.16,.66,16,0,0,-.031*h);for(let u=0;u<12;u++){let d=-7.27+u*1.316;e.box(1.656*h,1.54,d,.189,1.47,.19,8473899,"wood"),e.rod([1.065*h,.47,d],[1.065*h,2.33,d],.024,11834987,"metal"),e.box(1.593*h,1.758,d+.71,.036,.044,1.417,F.brass,"metal");let f=ut(t,.71*h,2.343,d+.41);s.block(f,0,-.12,0,.05,.24,.013,5779225,"leather"),s.rim(f,0,-.309,0,.09,.134,15720367,"bone",26),i.push(f),!(!u||u===11)&&e.put(s.quad,2634298,"glass",h*1.637,1.554,d+.66,1.313,1.207,1,0,G/2,0)}for(let u=0;u<14;u++)e.box(h*1.535,.86,-7.53+1.08*u,.068,.044,.817,F.brass,"metal")}e.box(0,1.26,-7.98,3.38,2.6,.19,4665896,"wood"),e.box(0,1.326,-7.81,1.31,2.42,.11,3680288,"paint"),e.box(0,1.586,-7.74,.91,.814,.06,6518665,"lit");for(let h=0;h<15;h++)e.box(0,2.51,-7+h,3.33,.086,.083,4530966,"wood");e.seal(),Rn(s,t,"\u7D42\u70B9\u3000\u706F\u53F0\u524D",0,2.24,-7.747,1.08,.25);let r=ut(t),o=[];for(let h of[-1,1])for(let u=0;u<28;u++)o.push([h*n(6,16),n(3,14),-70+u*3.87,n(4,6),n(3,4),0]);ls(s,r,o,{light:.48,windowSize:.62});let a=Ve(s,t,{ceramic:!1}),l=Ve(s,t,{tint:8462364,ceramic:!1,scarf:!1}),c=s.batch(t);for(let h=0;h<213;h++)c.dot(1.605,n(1.12,2.087),n(-3,-.08),n(.002,.006),14477548,"glass",n(1,3.7));return c.seal(),be(s,t,"dust",{range:7,opacity:.23}),h=>{let{shot:u,t:d,u:f}=h;le(h,"night",{density:.039,ev:.948,shadow:[0,1.3,-2,3.95],bloom:.217,veil:.24,rays:0}),r.position.z=7.3*d;let p=.065*C(d*2.37);i.forEach((g,m)=>{let{low:x,mid:v}=h.eventsAt(h.seconds-m*.017),y=_=>_.age<1.2?_.strength*C(9.47*_.age)*Math.exp(-2.86*_.age)*(h.still?.21:1):0;g.rotation.x=.13*C(d*4.31+m*.28)+.58*y(x),g.rotation.z=p*2.1-.34*y(v)});for(let g of[a,l]){let m=g===l;g.root.position.set(m?2.75:.49,.01,-1.551),g.root.rotation.y=(m?-1:1)*(1.421+.083*C(d*1.58)),g.move(d,0,{wind:.21,raise:.29,look:.19,nod:p,glow:m?.06:1})}a.light.illuminate(h,0,1,.51);for(let g=0;g<3;g++)Qt(h,g+1,[.1,2.28,2.39-g*4.1],16764548,1.15+.29*h.audio.voice,.51);u==="straps"?It(h,47,[[.512,2.171,4.1,.701,1.982,.04,-.14],[.16,1.56,2.95,-.12,1.472,-1.39,.21],[-.12,.873,1.635,.521,1.34,-2.29,-.07]],.022,Xt(.92,4.62,gt(.15,.79,f))):(Qt(h,3,[2.26,1.56,-.94],16745522,1.61,.21),It(h,42,[[.041,1.488,-.809,1.42,1.39,-1.714,-.072],[.49,1.52,-.631,2.37,1.4,-1.64,0],[.884,1.421,-.764,2.61,1.373,-1.55,.039]],.011,1.13+1.08*f))}}function rx(s,t){let e=Gi(s,t,{detail:!0,inhabitant:!0,drops:!0}),n=s.batch(t),i=Bt(3607);for(let c=-16;c<=16;c++){let h=c*.192;n.box(h,-.03+i(-.002,.002),0,.189,.06,2.6,i.pick([4338990,5390908,4471091]),"wet");for(let u of[-1,1])n.dot(h+i(-.06,.06),.001,u*.84,.006,6511702,"iron",.29)}let r=kp(s,t),o=s.mesh(t,s.cylinder(32,1.56),10294285,"cloth"),a=s.mesh(t,s.cylinder(32,1.12),7542548,"cloth"),l=s.mesh(t,s.cylinder(42,.55),10359822,"cloth",-.677,1.12,-.127,.292,1.21,.311);for(let c of[-.052,-.343])s.drum(t,-.599,.409,c,.084,.811,3483434,"leather"),s.block(t,-.527,.07,c,.29,.133,.135,2365980,"leather",!0);ls(s,t,Tt(26,c=>[i(-10,10),i(1.42,8.32),i(-17,-7),i(1.21,3.31),i(1.32,2.39)]),{windowSize:.14,light:.38,detail:2});for(let c=0;c<7;c++)Xe(s,t,[-3,1.61+c*.11,-2.49],[3,.73+c*.1,-2.56],.51+.13*C(c),.006);for(let c=0;c<21;c++){let h=i(-2.1,2.1),u=i(.019,.08);n.rod([h,-1,-1.39],[h,i(.13,2.9),-1.4],u,4207151,"rust")}for(let c=0;c<231;c++){let h=i(-.85,.85),u=i(-.84,.84);n.dot(h,42e-5,u,i(39e-5,.0038),6319215,"glaze",.43)}return n.seal(),s.cord(t,Tt(19,c=>[.43*z(.43*c)-.38,.026+.023*c/18,-.53+.34*C(.43*c)]),.018,6508596,"rope"),be(s,t,"rain",{range:3.2,count:970,opacity:.274,speed:-3.8,wind:.41}),c=>{le(c,"rain",{sun:[-.77,.47,-.61],density:.079,veil:.16,shadow:[0,.22,0,.67],ambient:.25,ev:1.19,rays:0,bloom:.236}),c.camera.near=.006;let h=c.eventsAt(0).accent.nextTime,u=h<3?h:1.5324,d=c.t,f=gt(u-.013,u+.078,d),p=c.rhythm.accent.hit*(c.still?.18:1),g=.04+f*(.46+.29*c.audio.voice+.31*p),m=gt(5.69,8.23,d);e.root.position.set(.06*m,.003+m*.706,-.04*m),e.root.rotation.z=m*.093*C(d*3.32),e.handle.rotation.x=.39*(1-gt(4.91,5.77,d));let x=Ct(0,.489,0).applyEuler(e.root.rotation).add(e.root.position),v=1-gt(5.02,5.81,d);x.x-=.326*v,x.y+=.647*v,r.position.copy(x),r.rotation.z=.54;let y=Ct(-.5,1.094+.458*m,-.062);Oe(o,x,y,.081),Oe(a,x.clone().lerp(y,.096),x.clone().lerp(y,.187),.089),l.rotation.z=-.19*(1-m),r.visible=o.visible=a.visible=d>=5.13,e.burn(d,g),e.illuminate(c,0,1,(.026+.016*p)*g),Qt(c,1,[.48,.49,-.34],10149375,.14,.012),Qt(c,2,[-.85,.21,.23],16743974,.053,.052),c.fx.fade=.006+.994*gt(.14,1.68,d),c.fx.contrast=1.076,c.shot==="kindle"?It(c,31,[[-.112,.142,.157,-.017,.111,.006,.092],[-.065,.121,.183,.004,.146,.002,.04],[.039,.159,.268,-.012,.156,-.012,0]],.013,Xt(.192,.273,gt(.36,.99,c.u))):It(c,34,[[.33,.157,.711,-.082,.232,0,.021],[.48,.276,.96,-.081,.51,0,0],[-.18,.39,.895,.021,.96,0,-.061]],.012)}}function ox(s,t){let e=ut(t),n=s.batch(e),i=Bt(16762);n.box(1.08,-3.44,3.19,4.64,6.73,8.52,5591629,"stone");for(let g=0;g<24;g++){let m=6.88-g*.363,x=i(4.42,4.89);n.box(1.08,-.068,m,x,.122,.361,i.pick([5392961,6444617,3813931]),"wet",0,i(-.009,.009));for(let v of[-1,1])n.dot(1.08+v*2.06,0,m,.022,F.iron,"iron",.34)}for(let g=0;g<167;g++){let m=i(-1.23,3.51),x=i(-1.47,3.89);Math.abs(m-1.19)<1.28&&x>-.48||n.put(s.cylinder(6,.53),i.pick([6775383,5983297,3485740]),"wet",m,.008,x,.083,i(.008,.084),i(.032,.13),i(-.16,.17),i(-2,2),i(-.18,.18))}n.box(1.08,-.311,-1.53,5.04,.36,.23,6510660,"rust");for(let g of[-1,1]){let m=1.08+g*2.37;n.box(m,-.119,3.19,.127,.214,9.32,F.iron,"paint");for(let x=0;x<7;x++){let v=x*1.32-.85;n.put(s.cylinder(14),F.rust,"paint",m,.133,v,.075,.27,.075),n.put(s.cylinder(18),F.iron,"metal",m,.275,v,.107,.044,.107),x<3&&Xe(s,e,[m,.252,v],[m,.252,v+1.32],.143,.023)}Qm(s,e,[m,0,3.14],[m,0,6.82],{steps:5})}n.seal();let r=s.batch(e);Gn(r,-2.66,0,1.41,8.33,i,4470321,!1),r.seal();for(let g=0;g<3;g++)Xe(s,e,[-2.66,5.72+g*.54,1.41],[-12,1.33,-3],1.74+g*.17,.018),Xe(s,e,[-2.66,5.72+g*.54,1.41],[-4,3+g*.21,-24],3.33+g*.156,.024);s.rod(e,[-4,-2,-24],[-4,3.66,-24],.089,F.iron);let o=yn(s,t,{y:-1.36,wave:.21,ripple:.89,rain:1,color:1393750}),a=Ve(s,t),l=Ls(s,t,{bridle:!0});We(l.root,19.36,18.55,-74,2.89,2.89,2.89,-.023,G+.341,.041),ls(s,t,[[-24,6,-33,9,10,2],[-37,23,-49,13,17,3],[49,5,-49,9,8,2],[55,8,-47,8,9,2],[28,0,-43,8,9,2],[19,4,-58,10,11,1],[-17,4,-53,6,6,1],[-10,2,-23,4,6,2],[-18,7,-23,8,7,2],[10,-.4,-39,7,7,2],[0,2,-40,5,6,2]],{windowSize:.33,light:.121}),Ei(s,t,{w:363,h:27,count:39,z:-117,rows:2,light:.12,size:.71});let h=s.batch(t);for(let g=0;g<19;g++){let m=i(-89,97),x=i(-95,-27);if(m>0&&m<37)continue;let v=i(4,14);Gn(h,m,-1.7,x,v,i)}for(let[g,m,x]of[[-12,5,-32],[35,6,-47],[7,2.63,-47]]){h.box(g,m/2-2,x,3.88,m+4,3.59,6115913,"paint");for(let v of[-1,1])h.box(g+.81*v,m+.31,x,.49,1.846,1.41,F.rust,"rust")}h.seal();let u=Ai(s,t,33,1.1),d=Ai(s,t,30,1.15),f=Ai(s,t,24,1.27),p=vn(s,t,43,2368297);return Me(s,t,Tt(23,()=>[i(-77,80),i(-.71,6.12),i(-86,-26),i(19,54),i(4,9)]),6716807,.32),Me(s,t,Tt(14,()=>[i(-74,104),i(22,33),i(-143,-83),i(43,116),i(7,18)]),9152706,.27),be(s,t,"rain",{range:19,count:1670,wind:2.47,opacity:.154}),g=>{let{poster:m,t:x}=g,v=g.shot==="island"&&!m,y=m?.dx||0,_=m?.dy||0;le(g,v?"gale":m?"storm":"gale",{sun:[.48,.33,-1],sunlight:v?3.3:4.7,shadow:[1,.91,.55,4.1],density:v?.015:.00263,veil:v?.59:.45,lapse:.016,disc:.031,rotation:-.062,ev:.92,bloom:.186,rays:.034});let M=v?gt(0,1,g.u):1;a.root.position.set(1.236+.29*(1-M),.009,.14+3.26*(1-M)),a.root.rotation.y=G-.24-.27*gt(3,6,x),a.move(x,g.beat*.5,{stride:v?.925*C(G*g.u):0,wind:1.28,raise:.27+M*.113,look:-.164,nod:-.203});let w=m?0:g.rhythm.accent.hit*(g.still?.12:1);a.light.illuminate(g,0,1,.233+.19*w),Qt(g,1,[.29,1.62,1.208],16748883,.263,.69);let T=m&&g.camera.aspect<1.03;l.root.position.x=m?T?15.46:26.09:19.36,l.root.position.y=(T?25.85:18.66)+.72*C(x*.507),l.root.rotation.z=.038+.018*C(.8*x),l.swim(x*.67,.64);let E=(b,S,A)=>l.root.localToWorld(Ct(b,S,A)).toArray();if(u.stretch(E(3.83,-.22,-2.55),[-12,5,-32],4.07,x,.42),d.stretch(E(-2.03,-.22,-2.49),[35,6,-47],3.19,x,.36),f.stretch(E(3.83,-.22,2.62),[7,2.63,-47],1.36,x,.21),p(x,8.5,19.1,-36,22,3.24,5.47,.89,.138),o(g),g.fx.contrast=1.128,!v){let b=s.u;b.cloudBase.value.setHex(1120298),b.cloudLight.value.setHex(9610931),b.lowerSky.value.setHex(16764319),b.upperSky.value.setHex(1057589),b.sunLux.value.setHex(16765843).multiplyScalar(4.55),b.skyLux.value.setHex(11852799).multiplyScalar(.48),b.groundLux.value.setHex(1778993),b.fogLight.value.setHex(4743274).multiplyScalar(.37),g.fx.warm=-.076}m?T?It(g,39.5,[[1.39+y*.25,.927+_*.13,5.19,1.31,.995,.1]],8e-4):It(g,39.5,[[-.22+y*.38,1.01+_*.16,7.71,-.025,2.073,0]],8e-4):v?It(g,48,[[1.45,5.18,3.66,1.45,.034,3.3,-.32],[-1.73,9.42,4.36,1.51,0,1.06,-.017],[-6.7,15.1,3.27,1.83,-.343,-1.97,.55]],.001):It(g,40,[[-.241,.484,3.79,.878,1.38,-.16,-.164],[.14,.92,6.13,.794,2.106,0,.023],[1.86,1.89,8.93,3.02,2.84,-.2,.03]],.0017)}}function ax(s,t){let e=Ai(s,t,15,1,6902080,!0);Zo(s,t,-2.1,1.5,-3.13,.21,16730897);let n=s.batch(t);for(let i=0;i<14;i++){let r=mt*i/14;n.box(-4+z(r)*2.51,1.3+C(r)*2.51,-.4,.67,.98,1,F.iron,"rust",0,0,r)}n.seal(),s.drum(t,-4,1.3,-.4,2.48,1.42,F.rust,"rust",61).rotation.x=G/2;for(let i=0;i<6;i++)s.block(t,1,-.61-i*.181,-4,21,.16,.24,F.iron,"metal");return be(s,t,"rain",{range:11,count:1580,wind:6.1,opacity:.37}),i=>{le(i,"rain",{sun:[.72,.05,-.375],ev:.98,shadow:[0,0,0,5]});let r=gt(.29,.91,i.u),o=i.rhythm.accent.hit*(i.still?.13:1);e.stretch([-5,1.74,-.4],[7,3.45,-1.34],2.61-1.894*r-.18*o,i.t*3,.18),Qt(i,0,[-1,.3,1.04],16737821,4.78,.18),Qt(i,1,[1.7,3.9,-2.1],9100031,17+11*o,.35),It(i,34,[[.19,.093,2.88,-.635,.291,-.62,.21],[1.41,.56,1.76,-.591,1.82,-.78,-.25]],.008)}}var cx={prairie:sg,seed:rg,titles:og,breach:lg,uplift:ug,firmament:dg,shackle:fg,rupture:pg,inundation:mg,sanctum:xg,cocoon:vg,cage:_g,furnace:Mg,loom:Sg,circuit:wg,bridge:Ig,fall:Dg,breath:Lg,pilgrims:Ng,kites:kg,drum:Wp,silk:Cg,salt:Rg,mangrove:Bg,hart:Vg,library:tx,medusae:ex,soundings:Kg,belfry:jg,drift:Qg,spire:Xg,beacons:Yg,gates:Zg,arcade:Gg,flotilla:Wg,tram:ix,carriage:sx,wick:rx,rooftop:ox,hawser:ax};var B4={tram:[.019,.004],carriage:[.005,-.007],arcade:[.006,.006],spire:[.013,.002],soundings:[.012,.006],drift:[.006,-.002],library:[.004,.003],mangrove:[.006,.001],hart:[.009,-.005],salt:[.024,.007],pilgrims:[.006,.004],kites:[.015,-.009],bridge:[.022,.009],cage:[.016,.004],sanctum:[.009,.001],shackle:[.013,-.004],rupture:[.032,.012],inundation:[.014,-.009],breach:[.012,.005],uplift:[.009,-.003]},V4={rooftop:.16,hawser:.21,tram:.29,carriage:.22,arcade:.41,flotilla:.16,spire:.34,gates:.28,soundings:.25,drift:.12,library:.36,medusae:.43,mangrove:.31,hart:.27,salt:.23,pilgrims:.26,kites:.21,bridge:.27,fall:.28,breath:.08,cage:.29,furnace:.22,loom:.21,sanctum:.27,cocoon:.12,shackle:.24,rupture:.4,inundation:.36,breach:.24,uplift:.29,firmament:.17,prairie:.11,seed:.09},lx=(s,t,e)=>s.age<.68?s.strength*Math.sin(s.age*t)*Math.exp(-s.age*e):0;function hx(s,t){if(s.still||s.poster)return;let{low:e,mid:n,high:i,accent:r}=s.rhythm,o=V4[t];if(o){let m=s.f.u,x=o*(.8*i.hit+.41*r.hit);m.sunLux.value.multiplyScalar(1+x*.67),m.groundLux.value.multiplyScalar(1+o*n.hit),s.fx.bloom*=1+x,s.fx.shaft*=1+x*.57,m.skyLux.value.multiplyScalar(1+o*.44*(s.audio.voice-.42))}let a=B4[t];if(!a)return;let[l,c]=a,h=lx(e,25,10),u=lx(n,22,12),d=e.due<.16?e.nextStrength*Math.sin(Math.PI*e.due/.16)**2:0,f=s.fx.focus,p=f*l*(h-.16*d),g=s.camera;g.translateZ(-p),g.translateX(f*c*u),g.translateY(.24*p),g.rotateZ(-c*(.8*h-1.36*u)),s.fx.focus-=p,g.updateMatrixWorld()}var H4=Z.REVISION,ad=class{constructor(t,e=!1){let n=this.world=new Z.Scene,i=this.camera=new Z.PerspectiveCamera(39,1,.055,2400);i.layers.enable(1),i.layers.enable(2),i.layers.enable(3);let r=Bm(!e);if(this.f=new Zu(r),this.cache=new Map,this.details={},this.current=null,e){this.software=!0,this.cpu=new Qu(t);return}let o=this.renderer=new Z.WebGLRenderer({canvas:t,alpha:!1,antialias:!1,stencil:!1,powerPreference:"high-performance"}),a=o.getContext(),l=a.getExtension("WEBGL_debug_renderer_info");this.software=!!l&&/llvmpipe|swiftshader|software/i.test(a.getParameter(l.UNMASKED_RENDERER_WEBGL)),o.outputColorSpace=Z.LinearSRGBColorSpace,o.info.autoReset=!1,this.reflection=new Z.PerspectiveCamera,this.reflection.layers.enable(1),this.reflection.layers.enable(3);let c=this.lab=new td(o,r);this.target=c.main;let h=new Z.Mesh(new Z.SphereGeometry(1,32,24),new Z.ShaderMaterial({vertexShader:Gm,fragmentShader:Wm,uniforms:r,depthTest:!0,depthWrite:!1,side:Z.BackSide}));h.layers.set(3),h.frustumCulled=!1,h.renderOrder=999,n.add(h),this.atlas=yl(Hm,{field:r.field,grit:r.grit}),c.sky.setSize(2048,768),this.bake();let u=2048,d=this.map=new Z.WebGLRenderTarget(u,u,{depthBuffer:!0});d.depthTexture=new Z.DepthTexture(u,u,Z.UnsignedIntType),this.shadowCamera=new Z.OrthographicCamera(-1,1,1,-1,1,100),this.depthOnly=new Z.MeshDepthMaterial({side:Z.DoubleSide}),this.depthOnly.colorWrite=!1;let f=c.hdr?a.RGBA16F:a.RGBA8,p=m=>Array.from(a.getInternalformatParameter(a.RENDERBUFFER,m,a.SAMPLES)||[]),g=p(a.DEPTH_COMPONENT24);this.levels=p(f).filter(m=>m<=4&&g.includes(m)).sort((m,x)=>x-m),this.maxShadow=oe(4096,a.getParameter(a.MAX_TEXTURE_SIZE)),t.addEventListener("webglcontextlost",m=>{m.preventDefault(),this.lost=!0,this.fence=null}),t.addEventListener("webglcontextrestored",()=>{this.lost=!1,this.bake()})}bake(){this.lab.pass(this.lab.sky,this.atlas),this.f.u.environment.value=this.lab.sky.texture,this.renderer.setRenderTarget(null)}resize(t,e,n=!1){let i=dt(1,Math.round(t)),r=dt(1,Math.round(e));if(this.width=i,this.height=r,this.camera.aspect=i/r,this.cpu){this.cpu.resize(i,r);return}(this.renderer.domElement.width!==i||this.renderer.domElement.height!==r)&&this.renderer.setSize(i,r,!1);let o=i*r>41e5?2:4,a=n&&this.levels.find(c=>c<=o)||0;this.lab.resize(i,r,a);let l=n?this.maxShadow:2048;this.map.width!==l&&this.map.setSize(l,l),this.camera.aspect=i/r}load(t,e=!0){let n=this.cache.get(t);if(!n){let i=ut(null);i.name=t,n={root:i,frame:cx[t](this.f,i)}}if(this.cache.delete(t),this.cache.set(t,n),e&&n!==this.current&&(this.current&&this.world.remove(this.current.root),this.world.add(n.root),this.current=n),this.cache.size>3){let[i,r]=Array.from(this.cache).find(([,a])=>a!==this.current),o=new Set([...this.f.shapes.values(),...this.f.tools.values()]);r.root.traverse(a=>{if(a.isInstancedMesh&&a.dispose(),a.geometry&&!o.has(a.geometry)&&(a.geometry.dispose(),o.add(a.geometry)),a.material&&!o.has(a.material)){for(let l of a.material.userData.privateTextures||[])l.dispose();a.material.dispose(),o.add(a.material)}}),this.cache.delete(i)}return n}prepareNext(t=this.details.shot+1){let e=this.details.shot,n=hi[e]?.[1];for(;hi[t]?.[1]===n;)t++;let i=hi[t]?.[1];if(!i||this.cache.has(i)||this.preparing===i||this.lost)return;this.preparing=i;let r=()=>{if(this.preparing!==i||(this.preparing=null,this.lost||this.details.shot!==e||this.cache.has(i)))return;let o=this.load(i,!1);this.renderer?.compile(o.root,this.camera,this.world)};globalThis.requestIdleCallback?globalThis.requestIdleCallback(r,{timeout:1300}):setTimeout(r,96)}shadows(t){let e=this.f.u,n=t.fx.shadow,i=this.map.width;if(n===!1){e.shadowSize.value.set(1/i,0,0);return}let[r,o,a,l]=n||[...t.aim.toArray(),dt(3,t.fx.focus*1.08)],c=this.shadowCamera,h=Ct(r,o,a);c.position.copy(h).addScaledVector(e.sunVec.value,l*4),c.lookAt(h),Object.assign(c,{left:-l,right:l,top:l,bottom:-l,near:.1,far:8*l}),c.updateProjectionMatrix(),c.updateMatrixWorld(),e.sunMatrix.value.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse),e.shadowSize.value.set(1/i,2*l/i,.975),this.world.overrideMaterial=this.depthOnly,this.renderer.setRenderTarget(this.map),this.renderer.render(this.world,c),this.world.overrideMaterial=null,e.shadowDepth.value=this.map.depthTexture}reflect(t){let e=t.water;if(!e)return;let n=e.material.uniforms,i=e.position.y,r=this.camera,o=this.reflection;o.position.copy(r.position),o.position.y=2*i-o.position.y;let a=r.getWorldDirection(Ct());a.y=-a.y,o.up.set(0,1,0).applyQuaternion(r.quaternion),o.up.y=-o.up.y,o.lookAt(a.add(o.position)),o.projectionMatrix.copy(r.projectionMatrix),o.updateMatrixWorld(),n.reflected.value.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),n.image.value=this.lab.mirror.texture;let l=new Z.Plane(Ct(0,1,0),.025-i).applyMatrix4(o.matrixWorldInverse),c=new Z.Vector4(...l.normal.toArray(),l.constant),h=o.projectionMatrix.elements,u=new Z.Vector4(Math.sign(c.x)/h[0],Math.sign(c.y)/h[5],-1,(1+h[10])/h[14]);c.multiplyScalar(2/c.dot(u)),h[2]=c.x,h[6]=c.y,h[10]=c.z+1,h[14]=c.w,o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),this.renderer.setRenderTarget(this.lab.mirror),this.renderer.render(this.world,o)}ready(){if(!this.fence||this.lost)return!0;let t=this.renderer.getContext();return t.clientWaitSync(this.fence,0,0)===t.TIMEOUT_EXPIRED?!1:(t.deleteSync(this.fence),this.fence=null,!0)}draw(t,e=!1,n=!0,i=null){if(this.lost)return;let r=i?3:ed(t),[o,a,l]=hi[r],c=hi[r+1][0],h=r;for(;h>0&&hi[h-1][1]===a;)h--;let u=hi[h][0],d=this.f.u,f=this.camera,p=this.load(a),g=c-o,m=hn((t-o)/g),x=dt(0,t-u),v=i?4+i.t*.18:x,y=Yo(t,n),_=Sl(t,n),M=y.low.hit*(e?.16:1),w=dt(y.mid.hit,y.high.hit*.79,y.accent.hit*.72,_.attack*.48)*(e?.14:1),T={fade:1,bloom:.2,exposure:1,contrast:1,saturation:1.03,tint:[1,1,1],aperture:0,focus:10,vignette:.39,shaft:.12,light:null,warm:0};d.clockTime.value=i?v:e?t*.12:t,d.pulse.value.set(M,_.voice,w,_.air),d.spectrum.value.set(_.low,_.bass,_.presence,_.energy);for(let A of d.lamps.value)A.w=-1;f.near=.052,f.far=2400;let E={f:this.f,camera:f,fx:T,i:r,shot:l,poster:i,still:e,t:v,span:g,elapsed:x,seconds:t,beat:y.beat,rhythm:y,start:u,local:n,u:m,kick:M,hit:w,audio:_,sample:A=>Sl(dt(0,t+A),n),eventsAt:A=>Yo(A,n),stage:hn((t-o)/g),width:this.width,height:this.height};if(p.frame(E),hx(E,a),this.cpu)return this.details={shot:r,name:a,code:l,measured:_.measured,seconds:t,channels:_,fx:T,rhythm:y,impact:E.impact,revision:Z.REVISION,...this.cpu.render(this.world,E)},this.details;let b=this.renderer;b.info.reset(),this.shadows(E),this.reflect(E),b.info.reset(),b.setRenderTarget(this.lab.main),b.render(this.world,this.camera),this.details={shot:r,name:a,code:l,measured:_.measured,seconds:t,channels:_,fx:T,rhythm:y,impact:E.impact,triangles:b.info.render.triangles,calls:b.info.render.calls,revision:Z.REVISION},this.lab.print(E);let S=b.getContext();return this.fence&&S.deleteSync(this.fence),this.fence=S.fenceSync(S.SYNC_GPU_COMMANDS_COMPLETE,0),S.flush(),this.details}};function ux(s){return s.getContext("webgl2",{alpha:!1,antialias:!1,stencil:!1,powerPreference:"high-performance"})?new ad(s):null}function dx(s){return new ad(s,!0)}function G4(){let s,t,e;function n(i){postMessage({kind:"unavailable",reason:String(i?.message||i)})}globalThis.onmessage=({data:i})=>{try{if(i.kind==="init"){if(e=i.draft,t=new OffscreenCanvas(1,1),s=e?dx(t):ux(t),!s){n("WebGL 2");return}e||t.addEventListener("webglcontextlost",()=>n("context lost")),postMessage({kind:"mounted",software:s.software,hdr:s.lab?.hdr});return}if(i.kind==="score"){Ml(i.bytes,i.hits);return}if(i.kind!=="frame"||!s)return;s.resize(i.w,i.h,i.aa);let r=s.draw(i.seconds,i.still,i.local,i.cover);if(!r){n("no context");return}let o=t.transferToImageBitmap(),a=()=>{try{if(s.lost){o.close();return}if(!e&&!s.ready()){setTimeout(a,1);return}postMessage({kind:"paint",id:i.id,shot:r.shot,triangles:r.triangles,contacts:Object.keys(r.impact||{}).filter(l=>r.impact[l].contact).join(" "),seconds:r.seconds,measured:r.measured,w:i.w,h:i.h,cover:!!i.cover,samples:s.lab?.main.samples,bitmap:o},[o]),!e&&(i.running||i.cover)&&s.prepareNext(i.cover?0:void 0)}catch(l){n(l)}};e?a():setTimeout(a,0)}catch(r){n(r)}}}return Sx(W4);})();
return Theatre; }
var Theatre = createParade();
