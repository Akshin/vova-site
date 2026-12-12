/** Шейдеры карусели работ (WebGL2, GLSL ES 3.00). */

/** Лист обложки: гнётся по ленте, от скорости, от пальца и от баса */
export const RIBBON_VERT = `#version 300 es
precision highp float;in vec2 p;uniform float D,B,T,L,H,P;uniform vec2 F,S;uniform float Cy;out vec2 uv;out vec3 nn;out float au;
const float CAM=2.7,PITCH=1.07;
// лента: плоско в центре, дальше сгибается по дуге и уходит вглубь
vec3 curve(float u){const float a=.5,b=1.02,m=.80;float k=m/(b-a),s=u<0.?-1.:1.,v=abs(u),th=clamp(v-a,0.,b-a)*k,r=max(v-b,0.);
 return vec3(s*(min(v,a)+sin(th)/k+r*cos(m)),0.,-(1.-cos(th))/k-r*sin(m));}
vec3 at(vec2 q){float u=D*PITCH+q.x*(1.+.018*abs(B))+B*.15*(q.y*q.y*4.-.35);vec3 c=curve(u);c.y=q.y*(1.-.035*abs(B));
 c.z+=B*.055*sin(q.x*4.6+q.y*2.4+T*2.6);
 vec2 f=c.xy-F;c.z-=P*.17*exp(-dot(f,f)*8.);
 float ce=1.-smoothstep(0.,.6,abs(D)),r=length(q);c.z+=ce*(L*.13*exp(-r*r*5.)+H*.02*sin(r*24.-T*13.)*exp(-r*2.));return c;}
void main(){vec3 c=at(p),dx=at(p+vec2(.01,0.))-c,dy=at(p+vec2(0.,.01))-c;nn=normalize(cross(dx,dy));uv=p+.5;au=abs(D*PITCH+p.x);
 float w=CAM-c.z;gl_Position=vec4(c.x*S.x*CAM,c.y*S.y*CAM+Cy*w,-c.z*.2*w,w);}`;

/** Обложка (K=0) или сгенерированный свет (K=1, 2), блик и расфокус по краям */
export const RIBBON_FRAG = `#version 300 es
precision highp float;in vec2 uv;in vec3 nn;in float au;out vec4 o;uniform sampler2D M;uniform int K;uniform float T;
const vec3 O=vec3(1.12,.215,.03),I=vec3(.92,.89,.82),BL=vec3(.05,.085,.14);
float g(float d,float w){return exp(-d*d/(w*w));}float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
vec3 light(vec2 u){vec3 c=vec3(.038);
 if(K==1){float d=length(u-vec2(0.,-1.75))-1.5+.012*sin(T*.5);c+=BL*1.5*smoothstep(1.3,0.,d)*step(0.,d);float x=.35+.25*sin(T*.22);c+=O*(d>0.?exp(-d*5.):exp(d*38.))*(.4+.75*g(u.x-x,.6));c+=I*g(d,.02)*g(u.x-x,.45);}
 else{vec2 q=u-vec2(.75+.05*sin(T*.3),.55);float d=length(q);c+=BL*1.3*g(d-.9,.5);c+=mix(O,I,.1)*g(d-.95,.1)*(.35+.65*smoothstep(-.9,.6,-q.y));c+=I*.2*g(d-.45,.2);}
 return min(c,1.)+(h(gl_FragCoord.xy)-.5)*.03;}
void main(){vec2 gx=dFdx(uv),gy=dFdy(uv);float far=smoothstep(.75,2.7,au);vec3 c;
 if(K==0){float l=far*2.4;float m=exp2(l*.75);c=vec3(0.);for(int i=0;i<8;i++){float a=float(i)*2.399,r=sqrt((float(i)+.5)/8.)*l*.0085;c+=textureGrad(M,uv+vec2(cos(a),sin(a))*r,gx*m,gy*m).rgb;}c/=8.;}
 else c=light(uv*2.-1.);
 vec3 n=normalize(nn);float lam=mix(.36,1.,smoothstep(.45,1.,n.z));
 float sp=pow(max(dot(n,normalize(vec3(-.30,.34,1.))),0.),46.)+.7*pow(max(dot(n,normalize(vec3(.42,.18,1.))),0.),60.);
 c=c*lam+vec3(1.,.96,.9)*sp*.2*(1.-far);
 o=vec4(mix(c,vec3(.047,.047,.043),smoothstep(1.25,3.25,au)),1.);}`;

/** Полноэкранный треугольник */
export const POST_VERT = `#version 300 es
in vec2 p;out vec2 uv;void main(){uv=p*.5+.5;gl_Position=vec4(p,0.,1.);}`;

/** Оптика первого экрана (WarpText): шум, линза, рябь, спектральное разложение + название */
export const POST_FRAG = `#version 300 es
precision highp float;in vec2 uv;out vec4 o;uniform sampler2D A,X;uniform vec2 R,Pt;uniform float Pa,T,I,Rv,V,Vs,Q,Hs;uniform vec4 Ck[4],Tr;
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p),u=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),u.x),u.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*noise(p);p*=2.02;a*=.5;}return v;}
vec4 txt(vec2 q){q=(q-Tr.xy)/Tr.zw;if(q.x<0.||q.x>1.||q.y<0.||q.y>1.)return vec4(0.);return texture(X,q);}
void main(){float asp=R.x/R.y,tm=T*.55;vec2 sc=asp<1.?vec2(1.,1./asp):vec2(asp*.62,.62)*1.;
 vec2 nq=uv*sc*1.7;vec2 dr=vec2(tm*.055,-tm*.045);vec2 nz=vec2(fbm(nq*3.1+dr),fbm((nq+32.6)*3.4-dr.yx))-.5;
 vec2 pd=uv-Pt,ad=vec2(pd.x*asp,pd.y);float dist=length(ad),t=clamp(dist/.42,0.,1.),lens=smoothstep(.42,0.,dist)*Pa,bul=t*(1.-t)*(1.-t)*6.75*Pa;
 vec2 dir=dist>1e-4?vec2(ad.x/asp,ad.y)/dist:vec2(0.);
 vec2 bend=dir*(sin(dist*28.-tm*4.2)*.5)*bul*.0016-dir*bul*.0045;
 float sl=0.;for(int i=0;i<4;i++){vec4 c=Ck[i];if(c.w<=0.)continue;vec2 cd=uv-c.xy,ca=vec2(cd.x*asp,cd.y);float d=length(ca),of=(d-c.z*.9)/(.06+c.z*.06),e=exp(-of*of)*(1.-smoothstep(0.,1.6,c.z))*smoothstep(0.,.08,c.z)*c.w;bend-=(d>1e-4?vec2(ca.x/asp,ca.y)/d:vec2(0.))*of*e*.05;sl+=e;}
 // обложки: в покое резкие, в движении текут
 vec2 wa=nz*(I*.18+V*.045);vec2 s1=normalize(wa+bend+vec2(Vs*.06+1e-5,0.))*.00288*(lens*.9+I*3.+V*3.6+sl*1.6+Hs*1.2);
 // название: рассыпается и собирается от положения пальца
 vec2 wt=nz*(.0036+I*.18+Q*Q*.17);vec2 s2=normalize(wt+bend+1e-5)*.00288*(.22+lens*1.5+I*3.+Q*4.);
 vec3 c=vec3(0.),k1=vec3(0.),tc=vec3(0.),ta=vec3(0.);
 float j=hash(gl_FragCoord.xy*.37+fract(T*7.))-.5;bool mv=V+I+lens+sl+Hs>.004,tx=uv.y>Tr.y-.1&&uv.y<Tr.y+Tr.w+.1;
 const int TP=15;for(int i=0;i<TP;i++){float k=clamp(1.-(float(i)+j)/7.,-1.,1.);vec3 b=vec3(max(k,0.),1.-abs(k),max(-k,0.));
  if(mv)c+=texture(A,uv+wa+bend*(1.+.175*k)+s1*k).rgb*b;if(tx){vec4 x=txt(uv+wt+bend*(1.+.175*k)+s2*k);tc+=x.rgb*b;ta+=x.a*b;}k1+=b;}
 if(mv)c/=k1;else c=texture(A,uv).rgb;tc/=k1;ta/=k1;float al=1.-smoothstep(.5,.96,Q);c=c*(1.-ta*al)+tc*al;c+=sl*.018;
 c=mix(vec3(.047,.047,.043),c,Rv);c+=(hash(gl_FragCoord.xy+fract(T))-.5)/255.;o=vec4(c,1.);}`;
