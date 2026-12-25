var _t=(e=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(e,{get:(t,i)=>(typeof require<"u"?require:t)[i]}):e)(function(e){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+e+'" is not supported')});var ka=Object.defineProperty,Wg=Object.getOwnPropertyDescriptor,qg=Object.getOwnPropertyNames,Vg=Object.prototype.hasOwnProperty,Lg=(e=>typeof _t<"u"?_t:typeof Proxy<"u"?new Proxy(e,{get:(t,i)=>(typeof _t<"u"?_t:t)[i]}):e)(function(e){if(typeof _t<"u")return _t.apply(this,arguments);throw Error('Dynamic require of "'+e+'" is not supported')}),V=(e,t)=>()=>(e&&(t=e(e=0)),t),ur=(e,t)=>{for(var i in t)ka(e,i,{get:t[i],enumerable:!0})},Gg=(e,t,i,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let n of qg(t))!Vg.call(e,n)&&n!==i&&ka(e,n,{get:()=>t[n],enumerable:!(r=Wg(t,n))||r.enumerable});return e},Dr=e=>Gg(ka({},"__esModule",{value:!0}),e),jt,ct,Dt,uo,qd,Vd=V(()=>{"use strict";jt=new Map,ct=[],Dt=(e,t,i)=>{if(t&&typeof t.init=="function"&&typeof t.createInferenceSessionHandler=="function"){let r=jt.get(e);if(r===void 0)jt.set(e,{backend:t,priority:i});else{if(r.priority>i)return;if(r.priority===i&&r.backend!==t)throw new Error(`cannot register backend "${e}" using priority ${i}`)}if(i>=0){let n=ct.indexOf(e);n!==-1&&ct.splice(n,1);for(let o=0;o<ct.length;o++)if(jt.get(ct[o]).priority<=i){ct.splice(o,0,e);return}ct.push(e)}return}throw new TypeError("not a valid backend")},uo=async e=>{let t=jt.get(e);if(!t)return"backend not found.";if(t.initialized)return t.backend;if(t.aborted)return t.error;{let i=!!t.initPromise;try{return i||(t.initPromise=t.backend.init(e)),await t.initPromise,t.initialized=!0,t.backend}catch(r){return i||(t.error=`${r}`,t.aborted=!0),t.error}finally{delete t.initPromise}}},qd=async e=>{let t=e.executionProviders||[],i=t.map(d=>typeof d=="string"?d:d.name),r=i.length===0?ct:i,n,o=[],s=new Set;for(let d of r){let c=await uo(d);typeof c=="string"?o.push({name:d,err:c}):(n||(n=c),n===c&&s.add(d))}if(!n)throw new Error(`no available backend found. ERR: ${o.map(d=>`[${d.name}] ${d.err}`).join(", ")}`);for(let{name:d,err:c}of o)i.includes(d)&&console.warn(`removing requested execution provider "${d}" from session options because it is not available: ${c}`);let l=t.filter(d=>s.has(typeof d=="string"?d:d.name));return[n,new Proxy(e,{get:(d,c)=>c==="executionProviders"?l:Reflect.get(d,c)})]}}),Hg=V(()=>{"use strict";Vd()}),Ld,Fg=V(()=>{"use strict";Ld="1.21.0"}),gi,qe,Gd=V(()=>{"use strict";Fg(),gi="warning",qe={wasm:{},webgl:{},webgpu:{},versions:{common:Ld},set logLevel(e){if(e!==void 0){if(typeof e!="string"||["verbose","info","warning","error","fatal"].indexOf(e)===-1)throw new Error(`Unsupported logging level: ${e}`);gi=e}},get logLevel(){return gi}},Object.defineProperty(qe,"logLevel",{enumerable:!0})}),ye,jg=V(()=>{"use strict";Gd(),ye=qe}),Hd,Fd,Kg=V(()=>{"use strict";Hd=(e,t)=>{let i=typeof document<"u"?document.createElement("canvas"):new OffscreenCanvas(1,1);i.width=e.dims[3],i.height=e.dims[2];let r=i.getContext("2d");if(r!=null){let n,o;t?.tensorLayout!==void 0&&t.tensorLayout==="NHWC"?(n=e.dims[2],o=e.dims[3]):(n=e.dims[3],o=e.dims[2]);let s=t?.format!==void 0?t.format:"RGB",l=t?.norm,d,c;l===void 0||l.mean===void 0?d=[255,255,255,255]:typeof l.mean=="number"?d=[l.mean,l.mean,l.mean,l.mean]:(d=[l.mean[0],l.mean[1],l.mean[2],0],l.mean[3]!==void 0&&(d[3]=l.mean[3])),l===void 0||l.bias===void 0?c=[0,0,0,0]:typeof l.bias=="number"?c=[l.bias,l.bias,l.bias,l.bias]:(c=[l.bias[0],l.bias[1],l.bias[2],0],l.bias[3]!==void 0&&(c[3]=l.bias[3]));let m=o*n,g=0,y=m,w=m*2,_=-1;s==="RGBA"?(g=0,y=m,w=m*2,_=m*3):s==="RGB"?(g=0,y=m,w=m*2):s==="RBG"&&(g=0,w=m,y=m*2);for(let $=0;$<o;$++)for(let S=0;S<n;S++){let v=(e.data[g++]-c[0])*d[0],b=(e.data[y++]-c[1])*d[1],k=(e.data[w++]-c[2])*d[2],C=_===-1?255:(e.data[_++]-c[3])*d[3];r.fillStyle="rgba("+v+","+b+","+k+","+C+")",r.fillRect(S,$,1,1)}if("toDataURL"in i)return i.toDataURL();throw new Error("toDataURL is not supported")}else throw new Error("Can not access image data")},Fd=(e,t)=>{let i=typeof document<"u"?document.createElement("canvas").getContext("2d"):new OffscreenCanvas(1,1).getContext("2d"),r;if(i!=null){let n,o,s;t?.tensorLayout!==void 0&&t.tensorLayout==="NHWC"?(n=e.dims[2],o=e.dims[1],s=e.dims[3]):(n=e.dims[3],o=e.dims[2],s=e.dims[1]);let l=t!==void 0&&t.format!==void 0?t.format:"RGB",d=t?.norm,c,m;d===void 0||d.mean===void 0?c=[255,255,255,255]:typeof d.mean=="number"?c=[d.mean,d.mean,d.mean,d.mean]:(c=[d.mean[0],d.mean[1],d.mean[2],255],d.mean[3]!==void 0&&(c[3]=d.mean[3])),d===void 0||d.bias===void 0?m=[0,0,0,0]:typeof d.bias=="number"?m=[d.bias,d.bias,d.bias,d.bias]:(m=[d.bias[0],d.bias[1],d.bias[2],0],d.bias[3]!==void 0&&(m[3]=d.bias[3]));let g=o*n;if(t!==void 0&&(t.format!==void 0&&s===4&&t.format!=="RGBA"||s===3&&t.format!=="RGB"&&t.format!=="BGR"))throw new Error("Tensor format doesn't match input tensor dims");let y=4,w=0,_=1,$=2,S=3,v=0,b=g,k=g*2,C=-1;l==="RGBA"?(v=0,b=g,k=g*2,C=g*3):l==="RGB"?(v=0,b=g,k=g*2):l==="RBG"&&(v=0,k=g,b=g*2),r=i.createImageData(n,o);for(let I=0;I<o*n;w+=y,_+=y,$+=y,S+=y,I++)r.data[w]=(e.data[v++]-m[0])*c[0],r.data[_]=(e.data[b++]-m[1])*c[1],r.data[$]=(e.data[k++]-m[2])*c[2],r.data[S]=C===-1?255:(e.data[C++]-m[3])*c[3]}else throw new Error("Can not access image data");return r}}),$r,jd,Kd,Qd,Zd,Xd,Qg=V(()=>{"use strict";Ta(),$r=(e,t)=>{if(e===void 0)throw new Error("Image buffer must be defined");if(t.height===void 0||t.width===void 0)throw new Error("Image height and width must be defined");if(t.tensorLayout==="NHWC")throw new Error("NHWC Tensor layout is not supported yet");let{height:i,width:r}=t,n=t.norm??{mean:255,bias:0},o,s;typeof n.mean=="number"?o=[n.mean,n.mean,n.mean,n.mean]:o=[n.mean[0],n.mean[1],n.mean[2],n.mean[3]??255],typeof n.bias=="number"?s=[n.bias,n.bias,n.bias,n.bias]:s=[n.bias[0],n.bias[1],n.bias[2],n.bias[3]??0];let l=t.format!==void 0?t.format:"RGBA",d=t.tensorFormat!==void 0&&t.tensorFormat!==void 0?t.tensorFormat:"RGB",c=i*r,m=d==="RGBA"?new Float32Array(c*4):new Float32Array(c*3),g=4,y=0,w=1,_=2,$=3,S=0,v=c,b=c*2,k=-1;l==="RGB"&&(g=3,y=0,w=1,_=2,$=-1),d==="RGBA"?k=c*3:d==="RBG"?(S=0,b=c,v=c*2):d==="BGR"&&(b=0,v=c,S=c*2);for(let C=0;C<c;C++,y+=g,_+=g,w+=g,$+=g)m[S++]=(e[y]+s[0])/o[0],m[v++]=(e[w]+s[1])/o[1],m[b++]=(e[_]+s[2])/o[2],k!==-1&&$!==-1&&(m[k++]=(e[$]+s[3])/o[3]);return d==="RGBA"?new Me("float32",m,[1,4,i,r]):new Me("float32",m,[1,3,i,r])},jd=async(e,t)=>{let i=typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement,r=typeof ImageData<"u"&&e instanceof ImageData,n=typeof ImageBitmap<"u"&&e instanceof ImageBitmap,o=typeof e=="string",s,l=t??{},d=()=>{if(typeof document<"u")return document.createElement("canvas");if(typeof OffscreenCanvas<"u")return new OffscreenCanvas(1,1);throw new Error("Canvas is not supported")},c=m=>typeof HTMLCanvasElement<"u"&&m instanceof HTMLCanvasElement||m instanceof OffscreenCanvas?m.getContext("2d"):null;if(i){let m=d();m.width=e.width,m.height=e.height;let g=c(m);if(g!=null){let y=e.height,w=e.width;if(t!==void 0&&t.resizedHeight!==void 0&&t.resizedWidth!==void 0&&(y=t.resizedHeight,w=t.resizedWidth),t!==void 0){if(l=t,t.tensorFormat!==void 0)throw new Error("Image input config format must be RGBA for HTMLImageElement");l.tensorFormat="RGBA",l.height=y,l.width=w}else l.tensorFormat="RGBA",l.height=y,l.width=w;g.drawImage(e,0,0),s=g.getImageData(0,0,w,y).data}else throw new Error("Can not access image data")}else if(r){let m,g;if(t!==void 0&&t.resizedWidth!==void 0&&t.resizedHeight!==void 0?(m=t.resizedHeight,g=t.resizedWidth):(m=e.height,g=e.width),t!==void 0&&(l=t),l.format="RGBA",l.height=m,l.width=g,t!==void 0){let y=d();y.width=g,y.height=m;let w=c(y);if(w!=null)w.putImageData(e,0,0),s=w.getImageData(0,0,g,m).data;else throw new Error("Can not access image data")}else s=e.data}else if(n){if(t===void 0)throw new Error("Please provide image config with format for Imagebitmap");let m=d();m.width=e.width,m.height=e.height;let g=c(m);if(g!=null){let y=e.height,w=e.width;return g.drawImage(e,0,0,w,y),s=g.getImageData(0,0,w,y).data,l.height=y,l.width=w,$r(s,l)}else throw new Error("Can not access image data")}else{if(o)return new Promise((m,g)=>{let y=d(),w=c(y);if(!e||!w)return g();let _=new Image;_.crossOrigin="Anonymous",_.src=e,_.onload=()=>{y.width=_.width,y.height=_.height,w.drawImage(_,0,0,y.width,y.height);let $=w.getImageData(0,0,y.width,y.height);l.height=y.height,l.width=y.width,m($r($.data,l))}});throw new Error("Input data provided is not supported - aborted tensor creation")}if(s!==void 0)return $r(s,l);throw new Error("Input data provided is not supported - aborted tensor creation")},Kd=(e,t)=>{let{width:i,height:r,download:n,dispose:o}=t,s=[1,r,i,4];return new Me({location:"texture",type:"float32",texture:e,dims:s,download:n,dispose:o})},Qd=(e,t)=>{let{dataType:i,dims:r,download:n,dispose:o}=t;return new Me({location:"gpu-buffer",type:i??"float32",gpuBuffer:e,dims:r,download:n,dispose:o})},Zd=(e,t)=>{let{dataType:i,dims:r,download:n,dispose:o}=t;return new Me({location:"ml-tensor",type:i??"float32",mlTensor:e,dims:r,download:n,dispose:o})},Xd=(e,t,i)=>new Me({location:"cpu-pinned",type:e,data:t,dims:i??[t.length]})}),xt,rr,yi,Yd,Zg=V(()=>{"use strict";xt=new Map([["float32",Float32Array],["uint8",Uint8Array],["int8",Int8Array],["uint16",Uint16Array],["int16",Int16Array],["int32",Int32Array],["bool",Uint8Array],["float64",Float64Array],["uint32",Uint32Array],["int4",Uint8Array],["uint4",Uint8Array]]),rr=new Map([[Float32Array,"float32"],[Uint8Array,"uint8"],[Int8Array,"int8"],[Uint16Array,"uint16"],[Int16Array,"int16"],[Int32Array,"int32"],[Float64Array,"float64"],[Uint32Array,"uint32"]]),yi=!1,Yd=()=>{if(!yi){yi=!0;let e=typeof BigInt64Array<"u"&&BigInt64Array.from,t=typeof BigUint64Array<"u"&&BigUint64Array.from,i=globalThis.Float16Array,r=typeof i<"u"&&i.from;e&&(xt.set("int64",BigInt64Array),rr.set(BigInt64Array,"int64")),t&&(xt.set("uint64",BigUint64Array),rr.set(BigUint64Array,"uint64")),r?(xt.set("float16",i),rr.set(i,"float16")):xt.set("float16",Uint16Array)}}}),Jd,ep,Xg=V(()=>{"use strict";Ta(),Jd=e=>{let t=1;for(let i=0;i<e.length;i++){let r=e[i];if(typeof r!="number"||!Number.isSafeInteger(r))throw new TypeError(`dims[${i}] must be an integer, got: ${r}`);if(r<0)throw new RangeError(`dims[${i}] must be a non-negative integer, got: ${r}`);t*=r}return t},ep=(e,t)=>{switch(e.location){case"cpu":return new Me(e.type,e.data,t);case"cpu-pinned":return new Me({location:"cpu-pinned",data:e.data,type:e.type,dims:t});case"texture":return new Me({location:"texture",texture:e.texture,type:e.type,dims:t});case"gpu-buffer":return new Me({location:"gpu-buffer",gpuBuffer:e.gpuBuffer,type:e.type,dims:t});case"ml-tensor":return new Me({location:"ml-tensor",mlTensor:e.mlTensor,type:e.type,dims:t});default:throw new Error(`tensorReshape: tensor location ${e.location} is not supported`)}}}),Me,Ta=V(()=>{"use strict";Kg(),Qg(),Zg(),Xg(),Me=class{constructor(e,t,i){Yd();let r,n;if(typeof e=="object"&&"location"in e)switch(this.dataLocation=e.location,r=e.type,n=e.dims,e.location){case"cpu-pinned":{let s=xt.get(r);if(!s)throw new TypeError(`unsupported type "${r}" to create tensor from pinned buffer`);if(!(e.data instanceof s))throw new TypeError(`buffer should be of type ${s.name}`);this.cpuData=e.data;break}case"texture":{if(r!=="float32")throw new TypeError(`unsupported type "${r}" to create tensor from texture`);this.gpuTextureData=e.texture,this.downloader=e.download,this.disposer=e.dispose;break}case"gpu-buffer":{if(r!=="float32"&&r!=="float16"&&r!=="int32"&&r!=="int64"&&r!=="uint32"&&r!=="uint8"&&r!=="bool"&&r!=="uint4"&&r!=="int4")throw new TypeError(`unsupported type "${r}" to create tensor from gpu buffer`);this.gpuBufferData=e.gpuBuffer,this.downloader=e.download,this.disposer=e.dispose;break}case"ml-tensor":{if(r!=="float32"&&r!=="float16"&&r!=="int32"&&r!=="int64"&&r!=="uint32"&&r!=="uint64"&&r!=="int8"&&r!=="uint8"&&r!=="bool"&&r!=="uint4"&&r!=="int4")throw new TypeError(`unsupported type "${r}" to create tensor from MLTensor`);this.mlTensorData=e.mlTensor,this.downloader=e.download,this.disposer=e.dispose;break}default:throw new Error(`Tensor constructor: unsupported location '${this.dataLocation}'`)}else{let s,l;if(typeof e=="string")if(r=e,l=i,e==="string"){if(!Array.isArray(t))throw new TypeError("A string tensor's data must be a string array.");s=t}else{let d=xt.get(e);if(d===void 0)throw new TypeError(`Unsupported tensor type: ${e}.`);if(Array.isArray(t)){if(e==="float16"&&d===Uint16Array||e==="uint4"||e==="int4")throw new TypeError(`Creating a ${e} tensor from number array is not supported. Please use ${d.name} as data.`);e==="uint64"||e==="int64"?s=d.from(t,BigInt):s=d.from(t)}else if(t instanceof d)s=t;else if(t instanceof Uint8ClampedArray)if(e==="uint8")s=Uint8Array.from(t);else throw new TypeError("A Uint8ClampedArray tensor's data must be type of uint8");else if(e==="float16"&&t instanceof Uint16Array&&d!==Uint16Array)s=new globalThis.Float16Array(t.buffer,t.byteOffset,t.length);else throw new TypeError(`A ${r} tensor's data must be type of ${d}`)}else if(l=t,Array.isArray(e)){if(e.length===0)throw new TypeError("Tensor type cannot be inferred from an empty array.");let d=typeof e[0];if(d==="string")r="string",s=e;else if(d==="boolean")r="bool",s=Uint8Array.from(e);else throw new TypeError(`Invalid element type of data array: ${d}.`)}else if(e instanceof Uint8ClampedArray)r="uint8",s=Uint8Array.from(e);else{let d=rr.get(e.constructor);if(d===void 0)throw new TypeError(`Unsupported type for tensor data: ${e.constructor}.`);r=d,s=e}if(l===void 0)l=[s.length];else if(!Array.isArray(l))throw new TypeError("A tensor's dims must be a number array");n=l,this.cpuData=s,this.dataLocation="cpu"}let o=Jd(n);if(this.cpuData&&o!==this.cpuData.length&&!((r==="uint4"||r==="int4")&&Math.ceil(o/2)===this.cpuData.length))throw new Error(`Tensor's size(${o}) does not match data length(${this.cpuData.length}).`);this.type=r,this.dims=n,this.size=o}static async fromImage(e,t){return jd(e,t)}static fromTexture(e,t){return Kd(e,t)}static fromGpuBuffer(e,t){return Qd(e,t)}static fromMLTensor(e,t){return Zd(e,t)}static fromPinnedBuffer(e,t,i){return Xd(e,t,i)}toDataURL(e){return Hd(this,e)}toImageData(e){return Fd(this,e)}get data(){if(this.ensureValid(),!this.cpuData)throw new Error("The data is not on CPU. Use `getData()` to download GPU data to CPU, or use `texture` or `gpuBuffer` property to access the GPU data directly.");return this.cpuData}get location(){return this.dataLocation}get texture(){if(this.ensureValid(),!this.gpuTextureData)throw new Error("The data is not stored as a WebGL texture.");return this.gpuTextureData}get gpuBuffer(){if(this.ensureValid(),!this.gpuBufferData)throw new Error("The data is not stored as a WebGPU buffer.");return this.gpuBufferData}get mlTensor(){if(this.ensureValid(),!this.mlTensorData)throw new Error("The data is not stored as a WebNN MLTensor.");return this.mlTensorData}async getData(e){switch(this.ensureValid(),this.dataLocation){case"cpu":case"cpu-pinned":return this.data;case"texture":case"gpu-buffer":case"ml-tensor":{if(!this.downloader)throw new Error("The current tensor is not created with a specified data downloader.");if(this.isDownloading)throw new Error("The current tensor is being downloaded.");try{this.isDownloading=!0;let t=await this.downloader();return this.downloader=void 0,this.dataLocation="cpu",this.cpuData=t,e&&this.disposer&&(this.disposer(),this.disposer=void 0),t}finally{this.isDownloading=!1}}default:throw new Error(`cannot get data from location: ${this.dataLocation}`)}}dispose(){if(this.isDownloading)throw new Error("The current tensor is being downloaded.");this.disposer&&(this.disposer(),this.disposer=void 0),this.cpuData=void 0,this.gpuTextureData=void 0,this.gpuBufferData=void 0,this.mlTensorData=void 0,this.downloader=void 0,this.isDownloading=void 0,this.dataLocation="none"}ensureValid(){if(this.dataLocation==="none")throw new Error("The tensor is disposed.")}reshape(e){if(this.ensureValid(),this.downloader||this.disposer)throw new Error("Cannot reshape a tensor that owns GPU resource.");return ep(this,e)}}}),Ve,tp=V(()=>{"use strict";Ta(),Ve=Me}),Pr,_i,et,Ke,rp=V(()=>{"use strict";Gd(),Pr=(e,t)=>{(typeof qe.trace>"u"?!qe.wasm.trace:!qe.trace)||console.timeStamp(`${e}::ORT::${t}`)},_i=(e,t)=>{let i=new Error().stack?.split(/\r\n|\r|\n/g)||[],r=!1;for(let n=0;n<i.length;n++){if(r&&!i[n].includes("TRACE_FUNC")){let o=`FUNC_${e}::${i[n].trim().split(" ")[1]}`;t&&(o+=`::${t}`),Pr("CPU",o);return}i[n].includes("TRACE_FUNC")&&(r=!0)}},et=e=>{(typeof qe.trace>"u"?!qe.wasm.trace:!qe.trace)||_i("BEGIN",e)},Ke=e=>{(typeof qe.trace>"u"?!qe.wasm.trace:!qe.trace)||_i("END",e)}}),ip,Yg=V(()=>{"use strict";Vd(),tp(),rp(),ip=class ap{constructor(t){this.handler=t}async run(t,i,r){et();let n={},o={};if(typeof t!="object"||t===null||t instanceof Ve||Array.isArray(t))throw new TypeError("'feeds' must be an object that use input names as keys and OnnxValue as corresponding values.");let s=!0;if(typeof i=="object"){if(i===null)throw new TypeError("Unexpected argument[1]: cannot be null.");if(i instanceof Ve)throw new TypeError("'fetches' cannot be a Tensor");if(Array.isArray(i)){if(i.length===0)throw new TypeError("'fetches' cannot be an empty array.");s=!1;for(let c of i){if(typeof c!="string")throw new TypeError("'fetches' must be a string array or an object.");if(this.outputNames.indexOf(c)===-1)throw new RangeError(`'fetches' contains invalid output name: ${c}.`);n[c]=null}if(typeof r=="object"&&r!==null)o=r;else if(typeof r<"u")throw new TypeError("'options' must be an object.")}else{let c=!1,m=Object.getOwnPropertyNames(i);for(let g of this.outputNames)if(m.indexOf(g)!==-1){let y=i[g];(y===null||y instanceof Ve)&&(c=!0,s=!1,n[g]=y)}if(c){if(typeof r=="object"&&r!==null)o=r;else if(typeof r<"u")throw new TypeError("'options' must be an object.")}else o=i}}else if(typeof i<"u")throw new TypeError("Unexpected argument[1]: must be 'fetches' or 'options'.");for(let c of this.inputNames)if(typeof t[c]>"u")throw new Error(`input '${c}' is missing in 'feeds'.`);if(s)for(let c of this.outputNames)n[c]=null;let l=await this.handler.run(t,n,o),d={};for(let c in l)if(Object.hasOwnProperty.call(l,c)){let m=l[c];m instanceof Ve?d[c]=m:d[c]=new Ve(m.type,m.data,m.dims)}return Ke(),d}async release(){return this.handler.dispose()}static async create(t,i,r,n){et();let o,s={};if(typeof t=="string"){if(o=t,typeof i=="object"&&i!==null)s=i;else if(typeof i<"u")throw new TypeError("'options' must be an object.")}else if(t instanceof Uint8Array){if(o=t,typeof i=="object"&&i!==null)s=i;else if(typeof i<"u")throw new TypeError("'options' must be an object.")}else if(t instanceof ArrayBuffer||typeof SharedArrayBuffer<"u"&&t instanceof SharedArrayBuffer){let m=t,g=0,y=t.byteLength;if(typeof i=="object"&&i!==null)s=i;else if(typeof i=="number"){if(g=i,!Number.isSafeInteger(g))throw new RangeError("'byteOffset' must be an integer.");if(g<0||g>=m.byteLength)throw new RangeError(`'byteOffset' is out of range [0, ${m.byteLength}).`);if(y=t.byteLength-g,typeof r=="number"){if(y=r,!Number.isSafeInteger(y))throw new RangeError("'byteLength' must be an integer.");if(y<=0||g+y>m.byteLength)throw new RangeError(`'byteLength' is out of range (0, ${m.byteLength-g}].`);if(typeof n=="object"&&n!==null)s=n;else if(typeof n<"u")throw new TypeError("'options' must be an object.")}else if(typeof r<"u")throw new TypeError("'byteLength' must be a number.")}else if(typeof i<"u")throw new TypeError("'options' must be an object.");o=new Uint8Array(m,g,y)}else throw new TypeError("Unexpected argument[0]: must be 'path' or 'buffer'.");let[l,d]=await qd(s),c=await l.createInferenceSessionHandler(o,d);return Ke(),new ap(c)}startProfiling(){this.handler.startProfiling()}endProfiling(){this.handler.endProfiling()}get inputNames(){return this.handler.inputNames}get outputNames(){return this.handler.outputNames}}}),Hr,Jg=V(()=>{"use strict";Yg(),Hr=ip}),ey=V(()=>{"use strict"}),ty=V(()=>{"use strict"}),ry=V(()=>{"use strict"}),iy=V(()=>{"use strict"}),ay={};ur(ay,{InferenceSession:()=>Hr,TRACE:()=>Pr,TRACE_FUNC_BEGIN:()=>et,TRACE_FUNC_END:()=>Ke,Tensor:()=>Ve,env:()=>ye,registerBackend:()=>Dt});var Qe=V(()=>{"use strict";Hg(),jg(),Jg(),tp(),ey(),ty(),rp(),ry(),iy()}),Ca=V(()=>{"use strict"}),np={};ur(np,{default:()=>sp});var wi,bi,sp,ny=V(()=>{"use strict";df(),Et(),Ia(),wi="ort-wasm-proxy-worker",bi=globalThis.self?.name===wi,bi&&(self.onmessage=e=>{let{type:t,in:i}=e.data;try{switch(t){case"init-wasm":Ea(i.wasm).then(()=>{ja(i).then(()=>{postMessage({type:t})},r=>{postMessage({type:t,err:r})})},r=>{postMessage({type:t,err:r})});break;case"init-ep":{let{epName:r,env:n}=i;Ka(n,r).then(()=>{postMessage({type:t})},o=>{postMessage({type:t,err:o})});break}case"copy-from":{let{buffer:r}=i,n=Gr(r);postMessage({type:t,out:n});break}case"create":{let{model:r,options:n}=i;Qa(r,n).then(o=>{postMessage({type:t,out:o})},o=>{postMessage({type:t,err:o})});break}case"release":Za(i),postMessage({type:t});break;case"run":{let{sessionId:r,inputIndices:n,inputs:o,outputIndices:s,options:l}=i;Xa(r,n,o,s,new Array(s.length).fill(null),l).then(d=>{d.some(c=>c[3]!=="cpu")?postMessage({type:t,err:"Proxy does not support non-cpu tensor location."}):postMessage({type:t,out:d},Ja([...o,...d]))},d=>{postMessage({type:t,err:d})});break}case"end-profiling":Ya(i),postMessage({type:t});break;default:}}catch(r){postMessage({type:t,err:r})}}),sp=bi?null:e=>new Worker(e??Ne,{type:"module",name:wi})}),op={};ur(op,{default:()=>up});var $i,vi,up,lo,sy=V(()=>{"use strict";vi=($i=import.meta.url,async function(e={}){var t,i,r=e,n=new Promise((a,u)=>{t=a,i=u}),o=typeof window=="object",s=typeof WorkerGlobalScope<"u",l=s&&self.name?.startsWith("em-pthread");r.mountExternalData=(a,u)=>{a.startsWith("./")&&(a=a.substring(2)),(r.Bd||(r.Bd=new Map)).set(a,u)},r.unmountExternalData=()=>{delete r.Bd};var d=globalThis.SharedArrayBuffer??new WebAssembly.Memory({initial:0,maximum:0,shared:!0}).buffer.constructor;let c=()=>{let a=(p,h,f)=>(...x)=>{let T=Xe,A=h?.();x=p(...x);let R=h?.();return A!==R&&(p=R,f(A),h=f=null),Xe!=T?new Promise((q,G)=>{ui={resolve:q,reject:G}}):x},u=p=>async(...h)=>{try{if(r.Cd)throw Error("Session already started");let f=r.Cd={be:h[0],errors:[]},x=await p(...h);if(r.Cd!==f)throw Error("Session mismatch");r.Dd?.flush();let T=f.errors;if(0<T.length){let A=await Promise.all(T);if(A=A.filter(R=>R),0<A.length)throw Error(A.join(`
`))}return x}finally{r.Cd=null}};r._OrtCreateSession=a(r._OrtCreateSession,()=>r._OrtCreateSession,p=>r._OrtCreateSession=p),r._OrtRun=u(a(r._OrtRun,()=>r._OrtRun,p=>r._OrtRun=p)),r._OrtRunWithBinding=u(a(r._OrtRunWithBinding,()=>r._OrtRunWithBinding,p=>r._OrtRunWithBinding=p)),r._OrtBindInput=a(r._OrtBindInput,()=>r._OrtBindInput,p=>r._OrtBindInput=p),c=void 0};r.jsepInit=(a,u)=>{if(c?.(),a==="webgpu"){[r.Dd,r.Rd,r.Vd,r.Hd,r.Ud,r.hc,r.Wd,r.Zd,r.Sd,r.Td,r.Xd]=u;let p=r.Dd;r.jsepRegisterBuffer=(h,f,x,T)=>p.registerBuffer(h,f,x,T),r.jsepGetBuffer=h=>p.getBuffer(h),r.jsepCreateDownloader=(h,f,x)=>p.createDownloader(h,f,x),r.jsepOnCreateSession=h=>{p.onCreateSession(h)},r.jsepOnReleaseSession=h=>{p.onReleaseSession(h)},r.jsepOnRunStart=h=>p.onRunStart(h),r.$d=(h,f)=>{p.upload(h,f)}}else if(a==="webnn"){[r.Dd,r.Yd,r.Id,r.jsepEnsureTensor,r.Jd,r.jsepDownloadTensor]=u,r.jsepReleaseTensorId=r.Id,r.jsepUploadTensor=r.Jd;let p=r.Dd;r.jsepOnRunStart=h=>p.onRunStart(h),r.jsepOnRunEnd=p.onRunEnd.bind(p),r.jsepRegisterMLContext=(h,f)=>{p.registerMLContext(h,f)},r.jsepOnReleaseSession=h=>{p.onReleaseSession(h)},r.jsepCreateMLTensorDownloader=(h,f)=>p.createMLTensorDownloader(h,f),r.jsepRegisterMLTensor=(h,f,x,T)=>p.registerMLTensor(h,f,x,T),r.jsepCreateMLContext=h=>p.createMLContext(h),r.jsepRegisterMLConstant=(h,f,x,T,A)=>p.registerMLConstant(h,f,x,T,A,r.Bd),r.jsepRegisterGraphInput=p.registerGraphInput.bind(p),r.jsepIsGraphInput=p.isGraphInput.bind(p),r.jsepCreateTemporaryTensor=p.createTemporaryTensor.bind(p)}};var m,g,y=Object.assign({},r),w=(a,u)=>{throw u},_="";(o||s)&&(s?_=self.location.href:typeof document<"u"&&document.currentScript&&(_=document.currentScript.src),$i&&(_=$i),_=_.startsWith("blob:")?"":_.slice(0,_.replace(/[?#].*/,"").lastIndexOf("/")+1),s&&(g=a=>{var u=new XMLHttpRequest;return u.open("GET",a,!1),u.responseType="arraybuffer",u.send(null),new Uint8Array(u.response)}),m=async a=>{if(pe(a))return new Promise((p,h)=>{var f=new XMLHttpRequest;f.open("GET",a,!0),f.responseType="arraybuffer",f.onload=()=>{f.status==200||f.status==0&&f.response?p(f.response):h(f.status)},f.onerror=h,f.send(null)});var u=await fetch(a,{credentials:"same-origin"});if(u.ok)return u.arrayBuffer();throw Error(u.status+" : "+u.url)});var $=console.log.bind(console),S=console.error.bind(console),v=$,b=S;Object.assign(r,y),y=null;var k,C,I,E,z,M,W,H,Y,te,P,j,re,F=r.wasmBinary,de=!1,pe=a=>a.startsWith("file://");function K(){return k.buffer!=E.buffer&&Oe(),E}function ce(){return k.buffer!=E.buffer&&Oe(),z}function U(){return k.buffer!=E.buffer&&Oe(),M}function L(){return k.buffer!=E.buffer&&Oe(),W}function B(){return k.buffer!=E.buffer&&Oe(),H}function ee(){return k.buffer!=E.buffer&&Oe(),Y}function ve(){return k.buffer!=E.buffer&&Oe(),te}function Re(){return k.buffer!=E.buffer&&Oe(),re}if(l){let a=function(u){try{var p=u.data,h=p.yd;if(h==="load"){let f=[];self.onmessage=x=>f.push(x),self.startWorker=()=>{postMessage({yd:"loaded"});for(let x of f)a(x);self.onmessage=a};for(let x of p.Od)r[x]&&!r[x].proxy||(r[x]=(...T)=>{postMessage({yd:"callHandler",Nd:x,args:T})},x=="print"&&(v=r[x]),x=="printErr"&&(b=r[x]));k=p.he,Oe(),xe(p.ie)}else if(h==="run"){Sf(p.xd),ci(p.xd,0,0,1,0,0),ln(),si(p.xd),tt||(is(),tt=!0);try{kf(p.de,p.Fd)}catch(f){if(f!="unwind")throw f}}else p.target!=="setimmediate"&&(h==="checkMailbox"?tt&&pr():h&&(b(`worker: received unknown command ${h}`),b(p)))}catch(f){throw as(),f}};var Ie=a,xe,tt=!1;b=function(...u){u=u.join(" "),console.error(u)},self.alert=function(...u){postMessage({yd:"alert",text:u.join(" "),fe:wr()})},self.onunhandledrejection=u=>{throw u.reason||u},self.onmessage=a}function Oe(){var a=k.buffer;r.HEAP8=E=new Int8Array(a),r.HEAP16=M=new Int16Array(a),r.HEAPU8=z=new Uint8Array(a),r.HEAPU16=W=new Uint16Array(a),r.HEAP32=H=new Int32Array(a),r.HEAPU32=Y=new Uint32Array(a),r.HEAPF32=te=new Float32Array(a),r.HEAPF64=re=new Float64Array(a),r.HEAP64=P=new BigInt64Array(a),r.HEAPU64=j=new BigUint64Array(a)}function lr(){l?startWorker(r):D.Bb()}l||(k=new WebAssembly.Memory({initial:256,maximum:65536,shared:!0}),Oe());var Fr,qt=0,Vt=null;function tn(){if(--qt==0&&Vt){var a=Vt;Vt=null,a()}}function rt(a){throw b(a="Aborted("+a+")"),de=!0,a=new WebAssembly.RuntimeError(a+". Build with -sASSERTIONS for more info."),i(a),a}function rn(){return{a:{Ta:xf,Va:vf,W:Tf,la:Cf,b:Ef,u:zf,R:Af,Za:Of,d:Rf,pb:hn,g:If,T:gn,Ga:yn,lb:wn,nb:bn,Ha:$n,Ea:vn,wb:xn,Da:Sn,pa:kn,mb:Tn,jb:Cn,Fa:In,kb:En,Ma:Bf,za:Mf,eb:Df,cb:Uf,ya:qf,V:Vf,N:Lf,db:Gf,ma:Xf,fb:Yf,zb:Jf,hb:em,qb:tm,ab:rm,Aa:im,yb:si,Ja:am,S:nm,Wa:sm,$:lm,G:dm,E:cm,m:ii,H:hm,B:gm,X:ym,J:_m,v:wm,O:bm,D:$m,t:vm,A:xm,z:Sm,w:km,r:Tm,tb:Cm,ub:Im,vb:Em,rb:Ln,sb:Gn,bb:Hn,Oa:Am,La:Bm,y:Nm,ja:Mm,Ba:Dm,Ka:Om,qa:Pm,Ia:Um,ib:Wm,U:zm,fa:qm,Sa:Vm,gb:Lm,Qa:Gm,Pa:Hm,Ab:Qn,Ca:Zn,ob:Xr,aa:Xn,oa:Yn,xb:Jn,na:es,$a:_g,ia:Ag,sa:Mg,ga:gg,da:Sg,ua:Bg,p:fg,e:Ym,c:Zm,ea:vg,f:Jm,n:tg,k:dg,Y:ig,ka:pg,j:mg,wa:$g,Ra:Ug,ca:Eg,Ua:Pg,P:xg,K:ng,_:Ig,Q:yg,Z:Og,x:ag,l:Xm,va:Cg,i:Qm,h:rg,ra:Dg,ta:Ng,o:eg,q:sg,s:ug,I:lg,C:hg,L:cg,xa:bg,_a:wg,F:zg,Ya:kg,ba:Rg,M:og,Xa:Tg,ha:jm,a:k,Na:Zr}}}var jr={1319426:()=>typeof wasmOffsetConverter<"u",1319483:(a,u,p,h,f)=>{if(r===void 0||!r.Bd)return 1;if((a=Se(Number(a>>>0))).startsWith("./")&&(a=a.substring(2)),!(a=r.Bd.get(a)))return 2;if(u=Number(u>>>0),p=Number(p>>>0),h=Number(h>>>0),u+p>a.byteLength)return 3;try{let x=a.subarray(u,u+p);switch(f){case 0:ce().set(x,h>>>0);break;case 1:r.$d(h,x);break;default:return 4}return 0}catch{return 4}},1320198:(a,u,p)=>{r.Jd(a,ce().subarray(u>>>0,u+p>>>0))},1320261:()=>r.Yd(),1320302:a=>{r.Id(a)},1320338:()=>{r.Sd()},1320369:()=>{r.Td()},1320398:()=>{r.Xd()},1320423:a=>r.Rd(a),1320456:a=>r.Vd(a),1320488:(a,u,p)=>{r.Hd(Number(a),Number(u),Number(p),!0)},1320551:(a,u,p)=>{r.Hd(Number(a),Number(u),Number(p))},1320608:a=>{r.hc("Abs",a,void 0)},1320659:a=>{r.hc("Neg",a,void 0)},1320710:a=>{r.hc("Floor",a,void 0)},1320763:a=>{r.hc("Ceil",a,void 0)},1320815:a=>{r.hc("Reciprocal",a,void 0)},1320873:a=>{r.hc("Sqrt",a,void 0)},1320925:a=>{r.hc("Exp",a,void 0)},1320976:a=>{r.hc("Erf",a,void 0)},1321027:a=>{r.hc("Sigmoid",a,void 0)},1321082:(a,u,p)=>{r.hc("HardSigmoid",a,{alpha:u,beta:p})},1321161:a=>{r.hc("Log",a,void 0)},1321212:a=>{r.hc("Sin",a,void 0)},1321263:a=>{r.hc("Cos",a,void 0)},1321314:a=>{r.hc("Tan",a,void 0)},1321365:a=>{r.hc("Asin",a,void 0)},1321417:a=>{r.hc("Acos",a,void 0)},1321469:a=>{r.hc("Atan",a,void 0)},1321521:a=>{r.hc("Sinh",a,void 0)},1321573:a=>{r.hc("Cosh",a,void 0)},1321625:a=>{r.hc("Asinh",a,void 0)},1321678:a=>{r.hc("Acosh",a,void 0)},1321731:a=>{r.hc("Atanh",a,void 0)},1321784:a=>{r.hc("Tanh",a,void 0)},1321836:a=>{r.hc("Not",a,void 0)},1321887:(a,u,p)=>{r.hc("Clip",a,{min:u,max:p})},1321956:a=>{r.hc("Clip",a,void 0)},1322008:(a,u)=>{r.hc("Elu",a,{alpha:u})},1322066:a=>{r.hc("Gelu",a,void 0)},1322118:a=>{r.hc("Relu",a,void 0)},1322170:(a,u)=>{r.hc("LeakyRelu",a,{alpha:u})},1322234:(a,u)=>{r.hc("ThresholdedRelu",a,{alpha:u})},1322304:(a,u)=>{r.hc("Cast",a,{to:u})},1322362:a=>{r.hc("Add",a,void 0)},1322413:a=>{r.hc("Sub",a,void 0)},1322464:a=>{r.hc("Mul",a,void 0)},1322515:a=>{r.hc("Div",a,void 0)},1322566:a=>{r.hc("Pow",a,void 0)},1322617:a=>{r.hc("Equal",a,void 0)},1322670:a=>{r.hc("Greater",a,void 0)},1322725:a=>{r.hc("GreaterOrEqual",a,void 0)},1322787:a=>{r.hc("Less",a,void 0)},1322839:a=>{r.hc("LessOrEqual",a,void 0)},1322898:(a,u,p,h,f)=>{r.hc("ReduceMean",a,{keepDims:!!u,noopWithEmptyAxes:!!p,axes:h?Array.from(B().subarray(Number(h)>>>0,Number(f)>>>0)):[]})},1323073:(a,u,p,h,f)=>{r.hc("ReduceMax",a,{keepDims:!!u,noopWithEmptyAxes:!!p,axes:h?Array.from(B().subarray(Number(h)>>>0,Number(f)>>>0)):[]})},1323247:(a,u,p,h,f)=>{r.hc("ReduceMin",a,{keepDims:!!u,noopWithEmptyAxes:!!p,axes:h?Array.from(B().subarray(Number(h)>>>0,Number(f)>>>0)):[]})},1323421:(a,u,p,h,f)=>{r.hc("ReduceProd",a,{keepDims:!!u,noopWithEmptyAxes:!!p,axes:h?Array.from(B().subarray(Number(h)>>>0,Number(f)>>>0)):[]})},1323596:(a,u,p,h,f)=>{r.hc("ReduceSum",a,{keepDims:!!u,noopWithEmptyAxes:!!p,axes:h?Array.from(B().subarray(Number(h)>>>0,Number(f)>>>0)):[]})},1323770:(a,u,p,h,f)=>{r.hc("ReduceL1",a,{keepDims:!!u,noopWithEmptyAxes:!!p,axes:h?Array.from(B().subarray(Number(h)>>>0,Number(f)>>>0)):[]})},1323943:(a,u,p,h,f)=>{r.hc("ReduceL2",a,{keepDims:!!u,noopWithEmptyAxes:!!p,axes:h?Array.from(B().subarray(Number(h)>>>0,Number(f)>>>0)):[]})},1324116:(a,u,p,h,f)=>{r.hc("ReduceLogSum",a,{keepDims:!!u,noopWithEmptyAxes:!!p,axes:h?Array.from(B().subarray(Number(h)>>>0,Number(f)>>>0)):[]})},1324293:(a,u,p,h,f)=>{r.hc("ReduceSumSquare",a,{keepDims:!!u,noopWithEmptyAxes:!!p,axes:h?Array.from(B().subarray(Number(h)>>>0,Number(f)>>>0)):[]})},1324473:(a,u,p,h,f)=>{r.hc("ReduceLogSumExp",a,{keepDims:!!u,noopWithEmptyAxes:!!p,axes:h?Array.from(B().subarray(Number(h)>>>0,Number(f)>>>0)):[]})},1324653:a=>{r.hc("Where",a,void 0)},1324706:(a,u,p)=>{r.hc("Transpose",a,{perm:u?Array.from(B().subarray(Number(u)>>>0,Number(p)>>>0)):[]})},1324830:(a,u,p,h)=>{r.hc("DepthToSpace",a,{blocksize:u,mode:Se(p),format:h?"NHWC":"NCHW"})},1324963:(a,u,p,h)=>{r.hc("DepthToSpace",a,{blocksize:u,mode:Se(p),format:h?"NHWC":"NCHW"})},1325096:(a,u,p,h,f,x,T,A,R,q,G,J,oe,_e,Ue)=>{r.hc("ConvTranspose",a,{format:R?"NHWC":"NCHW",autoPad:u,dilations:[p],group:h,kernelShape:[f],pads:[x,T],strides:[A],wIsConst:()=>!!K()[q>>>0],outputPadding:G?Array.from(B().subarray(Number(G)>>>0,Number(J)>>>0)):[],outputShape:oe?Array.from(B().subarray(Number(oe)>>>0,Number(_e)>>>0)):[],activation:Se(Ue)})},1325529:(a,u,p,h,f,x,T,A,R,q,G,J,oe,_e)=>{r.hc("ConvTranspose",a,{format:A?"NHWC":"NCHW",autoPad:u,dilations:Array.from(B().subarray(Number(p)>>>0,2+(Number(p)>>>0)>>>0)),group:h,kernelShape:Array.from(B().subarray(Number(f)>>>0,2+(Number(f)>>>0)>>>0)),pads:Array.from(B().subarray(Number(x)>>>0,4+(Number(x)>>>0)>>>0)),strides:Array.from(B().subarray(Number(T)>>>0,2+(Number(T)>>>0)>>>0)),wIsConst:()=>!!K()[R>>>0],outputPadding:q?Array.from(B().subarray(Number(q)>>>0,Number(G)>>>0)):[],outputShape:J?Array.from(B().subarray(Number(J)>>>0,Number(oe)>>>0)):[],activation:Se(_e)})},1326190:(a,u,p,h,f,x,T,A,R,q,G,J,oe,_e,Ue)=>{r.hc("ConvTranspose",a,{format:R?"NHWC":"NCHW",autoPad:u,dilations:[p],group:h,kernelShape:[f],pads:[x,T],strides:[A],wIsConst:()=>!!K()[q>>>0],outputPadding:G?Array.from(B().subarray(Number(G)>>>0,Number(J)>>>0)):[],outputShape:oe?Array.from(B().subarray(Number(oe)>>>0,Number(_e)>>>0)):[],activation:Se(Ue)})},1326623:(a,u,p,h,f,x,T,A,R,q,G,J,oe,_e)=>{r.hc("ConvTranspose",a,{format:A?"NHWC":"NCHW",autoPad:u,dilations:Array.from(B().subarray(Number(p)>>>0,2+(Number(p)>>>0)>>>0)),group:h,kernelShape:Array.from(B().subarray(Number(f)>>>0,2+(Number(f)>>>0)>>>0)),pads:Array.from(B().subarray(Number(x)>>>0,4+(Number(x)>>>0)>>>0)),strides:Array.from(B().subarray(Number(T)>>>0,2+(Number(T)>>>0)>>>0)),wIsConst:()=>!!K()[R>>>0],outputPadding:q?Array.from(B().subarray(Number(q)>>>0,Number(G)>>>0)):[],outputShape:J?Array.from(B().subarray(Number(J)>>>0,Number(oe)>>>0)):[],activation:Se(_e)})},1327284:(a,u)=>{r.hc("GlobalAveragePool",a,{format:u?"NHWC":"NCHW"})},1327375:(a,u,p,h,f,x,T,A,R,q,G,J,oe,_e)=>{r.hc("AveragePool",a,{format:_e?"NHWC":"NCHW",auto_pad:u,ceil_mode:p,count_include_pad:h,storage_order:f,dilations:x?Array.from(B().subarray(Number(x)>>>0,Number(T)>>>0)):[],kernel_shape:A?Array.from(B().subarray(Number(A)>>>0,Number(R)>>>0)):[],pads:q?Array.from(B().subarray(Number(q)>>>0,Number(G)>>>0)):[],strides:J?Array.from(B().subarray(Number(J)>>>0,Number(oe)>>>0)):[]})},1327854:(a,u)=>{r.hc("GlobalAveragePool",a,{format:u?"NHWC":"NCHW"})},1327945:(a,u,p,h,f,x,T,A,R,q,G,J,oe,_e)=>{r.hc("AveragePool",a,{format:_e?"NHWC":"NCHW",auto_pad:u,ceil_mode:p,count_include_pad:h,storage_order:f,dilations:x?Array.from(B().subarray(Number(x)>>>0,Number(T)>>>0)):[],kernel_shape:A?Array.from(B().subarray(Number(A)>>>0,Number(R)>>>0)):[],pads:q?Array.from(B().subarray(Number(q)>>>0,Number(G)>>>0)):[],strides:J?Array.from(B().subarray(Number(J)>>>0,Number(oe)>>>0)):[]})},1328424:(a,u)=>{r.hc("GlobalMaxPool",a,{format:u?"NHWC":"NCHW"})},1328511:(a,u,p,h,f,x,T,A,R,q,G,J,oe,_e)=>{r.hc("MaxPool",a,{format:_e?"NHWC":"NCHW",auto_pad:u,ceil_mode:p,count_include_pad:h,storage_order:f,dilations:x?Array.from(B().subarray(Number(x)>>>0,Number(T)>>>0)):[],kernel_shape:A?Array.from(B().subarray(Number(A)>>>0,Number(R)>>>0)):[],pads:q?Array.from(B().subarray(Number(q)>>>0,Number(G)>>>0)):[],strides:J?Array.from(B().subarray(Number(J)>>>0,Number(oe)>>>0)):[]})},1328986:(a,u)=>{r.hc("GlobalMaxPool",a,{format:u?"NHWC":"NCHW"})},1329073:(a,u,p,h,f,x,T,A,R,q,G,J,oe,_e)=>{r.hc("MaxPool",a,{format:_e?"NHWC":"NCHW",auto_pad:u,ceil_mode:p,count_include_pad:h,storage_order:f,dilations:x?Array.from(B().subarray(Number(x)>>>0,Number(T)>>>0)):[],kernel_shape:A?Array.from(B().subarray(Number(A)>>>0,Number(R)>>>0)):[],pads:q?Array.from(B().subarray(Number(q)>>>0,Number(G)>>>0)):[],strides:J?Array.from(B().subarray(Number(J)>>>0,Number(oe)>>>0)):[]})},1329548:(a,u,p,h,f)=>{r.hc("Gemm",a,{alpha:u,beta:p,transA:h,transB:f})},1329652:a=>{r.hc("MatMul",a,void 0)},1329706:(a,u,p,h)=>{r.hc("ArgMax",a,{keepDims:!!u,selectLastIndex:!!p,axis:h})},1329814:(a,u,p,h)=>{r.hc("ArgMin",a,{keepDims:!!u,selectLastIndex:!!p,axis:h})},1329922:(a,u)=>{r.hc("Softmax",a,{axis:u})},1329985:(a,u)=>{r.hc("Concat",a,{axis:u})},1330045:(a,u,p,h,f)=>{r.hc("Split",a,{axis:u,numOutputs:p,splitSizes:h?Array.from(B().subarray(Number(h)>>>0,Number(f)>>>0)):[]})},1330201:a=>{r.hc("Expand",a,void 0)},1330255:(a,u)=>{r.hc("Gather",a,{axis:Number(u)})},1330326:(a,u)=>{r.hc("GatherElements",a,{axis:Number(u)})},1330405:(a,u)=>{r.hc("GatherND",a,{batch_dims:Number(u)})},1330484:(a,u,p,h,f,x,T,A,R,q,G)=>{r.hc("Resize",a,{antialias:u,axes:p?Array.from(B().subarray(Number(p)>>>0,Number(h)>>>0)):[],coordinateTransformMode:Se(f),cubicCoeffA:x,excludeOutside:T,extrapolationValue:A,keepAspectRatioPolicy:Se(R),mode:Se(q),nearestMode:Se(G)})},1330846:(a,u,p,h,f,x,T)=>{r.hc("Slice",a,{starts:u?Array.from(B().subarray(Number(u)>>>0,Number(p)>>>0)):[],ends:h?Array.from(B().subarray(Number(h)>>>0,Number(f)>>>0)):[],axes:x?Array.from(B().subarray(Number(x)>>>0,Number(T)>>>0)):[]})},1331110:a=>{r.hc("Tile",a,void 0)},1331162:(a,u,p)=>{r.hc("InstanceNormalization",a,{epsilon:u,format:p?"NHWC":"NCHW"})},1331276:(a,u,p)=>{r.hc("InstanceNormalization",a,{epsilon:u,format:p?"NHWC":"NCHW"})},1331390:a=>{r.hc("Range",a,void 0)},1331443:(a,u)=>{r.hc("Einsum",a,{equation:Se(u)})},1331524:(a,u,p,h,f)=>{r.hc("Pad",a,{mode:u,value:p,pads:h?Array.from(B().subarray(Number(h)>>>0,Number(f)>>>0)):[]})},1331667:(a,u,p,h,f,x)=>{r.hc("BatchNormalization",a,{epsilon:u,momentum:p,spatial:!!f,trainingMode:!!h,format:x?"NHWC":"NCHW"})},1331836:(a,u,p,h,f,x)=>{r.hc("BatchNormalization",a,{epsilon:u,momentum:p,spatial:!!f,trainingMode:!!h,format:x?"NHWC":"NCHW"})},1332005:(a,u,p)=>{r.hc("CumSum",a,{exclusive:Number(u),reverse:Number(p)})},1332102:(a,u,p)=>{r.hc("DequantizeLinear",a,{axis:u,blockSize:p})},1332192:(a,u,p,h,f)=>{r.hc("GridSample",a,{align_corners:u,mode:Se(p),padding_mode:Se(h),format:f?"NHWC":"NCHW"})},1332362:(a,u,p,h,f)=>{r.hc("GridSample",a,{align_corners:u,mode:Se(p),padding_mode:Se(h),format:f?"NHWC":"NCHW"})},1332532:(a,u)=>{r.hc("ScatterND",a,{reduction:Se(u)})},1332617:(a,u,p,h,f,x,T,A,R)=>{r.hc("Attention",a,{numHeads:u,isUnidirectional:p,maskFilterValue:h,scale:f,doRotary:x,qkvHiddenSizes:T?Array.from(B().subarray(Number(A)>>>0,Number(A)+T>>>0)):[],pastPresentShareBuffer:!!R})},1332889:a=>{r.hc("BiasAdd",a,void 0)},1332944:a=>{r.hc("BiasSplitGelu",a,void 0)},1333005:a=>{r.hc("FastGelu",a,void 0)},1333061:(a,u,p,h,f,x,T,A,R,q,G,J,oe,_e,Ue,Ft)=>{r.hc("Conv",a,{format:J?"NHWC":"NCHW",auto_pad:u,dilations:p?Array.from(B().subarray(Number(p)>>>0,Number(h)>>>0)):[],group:f,kernel_shape:x?Array.from(B().subarray(Number(x)>>>0,Number(T)>>>0)):[],pads:A?Array.from(B().subarray(Number(A)>>>0,Number(R)>>>0)):[],strides:q?Array.from(B().subarray(Number(q)>>>0,Number(G)>>>0)):[],w_is_const:()=>!!K()[Number(oe)>>>0],activation:Se(_e),activation_params:Ue?Array.from(ve().subarray(Number(Ue)>>>0,Number(Ft)>>>0)):[]})},1333645:a=>{r.hc("Gelu",a,void 0)},1333697:(a,u,p,h,f,x,T,A,R)=>{r.hc("GroupQueryAttention",a,{numHeads:u,kvNumHeads:p,scale:h,softcap:f,doRotary:x,rotaryInterleaved:T,smoothSoftmax:A,localWindowSize:R})},1333914:(a,u,p,h)=>{r.hc("LayerNormalization",a,{axis:u,epsilon:p,simplified:!!h})},1334025:(a,u,p,h)=>{r.hc("LayerNormalization",a,{axis:u,epsilon:p,simplified:!!h})},1334136:(a,u,p,h,f,x)=>{r.hc("MatMulNBits",a,{k:u,n:p,accuracyLevel:h,bits:f,blockSize:x})},1334263:(a,u,p,h,f,x)=>{r.hc("MultiHeadAttention",a,{numHeads:u,isUnidirectional:p,maskFilterValue:h,scale:f,doRotary:x})},1334422:(a,u)=>{r.hc("QuickGelu",a,{alpha:u})},1334486:(a,u,p,h,f)=>{r.hc("RotaryEmbedding",a,{interleaved:!!u,numHeads:p,rotaryEmbeddingDim:h,scale:f})},1334625:(a,u,p)=>{r.hc("SkipLayerNormalization",a,{epsilon:u,simplified:!!p})},1334727:(a,u,p)=>{r.hc("SkipLayerNormalization",a,{epsilon:u,simplified:!!p})},1334829:(a,u,p,h)=>{r.hc("GatherBlockQuantized",a,{gatherAxis:u,quantizeAxis:p,blockSize:h})},1334950:a=>{r.Wd(a)},1334984:(a,u)=>r.Zd(Number(a),Number(u),r.Cd.be,r.Cd.errors)};function vf(a,u,p){return Dn(async()=>{await r.Ud(Number(a),Number(u),Number(p))})}function xf(){return typeof wasmOffsetConverter<"u"}class Kr{name="ExitStatus";constructor(u){this.message=`Program terminated with exit(${u})`,this.status=u}}var an=a=>{a.terminate(),a.onmessage=()=>{}},Qr=[],nn=a=>{ut.length==0&&(pn(),dn(ut[0]));var u=ut.pop();if(!u)return 6;Lt.push(u),yt[a.xd]=u,u.xd=a.xd;var p={yd:"run",de:a.ce,Fd:a.Fd,xd:a.xd};return u.postMessage(p,a.Ld),0},ot=0,we=(a,u,...p)=>{for(var h=2*p.length,f=ne(),x=fi(8*h),T=x>>>3,A=0;A<p.length;A++){var R=p[A];typeof R=="bigint"?(P[T+2*A]=1n,P[T+2*A+1]=R):(P[T+2*A]=0n,Re()[T+2*A+1>>>0]=R)}return a=ns(a,0,h,x,u),ae(f),a};function Zr(a){if(l)return we(0,1,a);if(I=a,!(0<ot)){for(var u of Lt)an(u);for(u of ut)an(u);ut=[],Lt=[],yt={},de=!0}w(0,new Kr(a))}function sn(a){if(l)return we(1,0,a);Xr(a)}var Xr=a=>{if(I=a,l)throw sn(a),"unwind";Zr(a)},ut=[],Lt=[],on=[],yt={},un=a=>{var u=a.xd;delete yt[u],ut.push(a),Lt.splice(Lt.indexOf(a),1),a.xd=0,ss(u)};function ln(){on.forEach(a=>a())}var dn=a=>new Promise(u=>{a.onmessage=f=>{var x=(f=f.data).yd;if(f.Ed&&f.Ed!=wr()){var T=yt[f.Ed];T?T.postMessage(f,f.Ld):b(`Internal error! Worker sent a message "${x}" to target pthread ${f.Ed}, but that thread no longer exists!`)}else x==="checkMailbox"?pr():x==="spawnThread"?nn(f):x==="cleanupThread"?un(yt[f.ee]):x==="loaded"?(a.loaded=!0,u(a)):x==="alert"?alert(`Thread ${f.fe}: ${f.text}`):f.target==="setimmediate"?a.postMessage(f):x==="callHandler"?r[f.Nd](...f.args):x&&b(`worker sent an unknown command ${x}`)},a.onerror=f=>{throw b(`worker sent an error! ${f.filename}:${f.lineno}: ${f.message}`),f};var p,h=[];for(p of[])r.propertyIsEnumerable(p)&&h.push(p);a.postMessage({yd:"load",Od:h,he:k,ie:C})});function pn(){var a=new Worker(import.meta.url.startsWith("file:")?new URL("ort.bundle.min.mjs",import.meta.url):new URL(import.meta.url),{type:"module",workerData:"em-pthread",name:"em-pthread"});ut.push(a)}var Sf=a=>{Oe();var u=ee()[a+52>>>2>>>0];a=ee()[a+56>>>2>>>0],ls(u,u-a),ae(u)},kf=(a,u)=>{ot=0,a=mi(a,u),0<ot?I=a:hi(a)},dr=[];function Tf(a){var u=new Yr(a>>>=0);if(K()[u.wd+12>>>0]==0){var p=1;K()[u.wd+12>>>0]=p}return p=0,K()[u.wd+13>>>0]=p,dr.push(u),ps(a),hs(a)}var Ot=0,Cf=()=>{se(0,0);var a=dr.pop();ds(a.Gd),Ot=0};class Yr{constructor(u){this.Gd=u,this.wd=u-24}}function If(a){throw Ot||=a>>>0,Ot}var Jr=a=>{var u=Ot;if(!u)return Ht(0),0;var p=new Yr(u);ee()[p.wd+16>>>2>>>0]=u;var h=ee()[p.wd+4>>>2>>>0];if(!h)return Ht(0),u;for(var f of a){if(f===0||f===h)break;if(cs(f,h,p.wd+16))return Ht(f),u}return Ht(h),u};function Ef(){return Jr([])}function zf(a){return Jr([a>>>0])}function Af(a,u){return Jr([a>>>0,u>>>0])}var Of=()=>{var a=dr.pop();a||rt("no exception to throw");var u=a.Gd;if(K()[a.wd+13>>>0]==0){dr.push(a);var p=1;K()[a.wd+13>>>0]=p,p=0,K()[a.wd+12>>>0]=p}throw Ot=u};function Rf(a,u,p){var h=new Yr(a>>>=0);throw u>>>=0,p>>>=0,ee()[h.wd+16>>>2>>>0]=0,ee()[h.wd+4>>>2>>>0]=u,ee()[h.wd+8>>>2>>>0]=p,Ot=a}function cn(a,u,p,h){return l?we(2,1,a,u,p,h):hn(a,u,p,h)}function hn(a,u,p,h){if(a>>>=0,p>>>=0,h>>>=0,d===void 0)return 6;var f=[];return l&&f.length===0?cn(a,u>>>=0,p,h):(a={ce:p,xd:a,Fd:h,Ld:f},l?(a.yd="spawnThread",postMessage(a,f),0):nn(a))}var fn=typeof TextDecoder<"u"?new TextDecoder:void 0,mn=(a,u=0,p=NaN)=>{var h=(u>>>=0)+p;for(p=u;a[p]&&!(p>=h);)++p;if(16<p-u&&a.buffer&&fn)return fn.decode(a.buffer instanceof ArrayBuffer?a.subarray(u,p):a.slice(u,p));for(h="";u<p;){var f=a[u++];if(128&f){var x=63&a[u++];if((224&f)==192)h+=String.fromCharCode((31&f)<<6|x);else{var T=63&a[u++];65536>(f=(240&f)==224?(15&f)<<12|x<<6|T:(7&f)<<18|x<<12|T<<6|63&a[u++])?h+=String.fromCharCode(f):(f-=65536,h+=String.fromCharCode(55296|f>>10,56320|1023&f))}}else h+=String.fromCharCode(f)}return h},Se=(a,u)=>(a>>>=0)?mn(ce(),a,u):"";function gn(a,u,p){return l?we(3,1,a,u,p):0}function yn(a,u){if(l)return we(4,1,a,u)}var _n=a=>{for(var u=0,p=0;p<a.length;++p){var h=a.charCodeAt(p);127>=h?u++:2047>=h?u+=2:55296<=h&&57343>=h?(u+=4,++p):u+=3}return u},Rt=(a,u,p)=>{var h=ce();if(u>>>=0,0<p){var f=u;p=u+p-1;for(var x=0;x<a.length;++x){var T=a.charCodeAt(x);if(55296<=T&&57343>=T&&(T=65536+((1023&T)<<10)|1023&a.charCodeAt(++x)),127>=T){if(u>=p)break;h[u++>>>0]=T}else{if(2047>=T){if(u+1>=p)break;h[u++>>>0]=192|T>>6}else{if(65535>=T){if(u+2>=p)break;h[u++>>>0]=224|T>>12}else{if(u+3>=p)break;h[u++>>>0]=240|T>>18,h[u++>>>0]=128|T>>12&63}h[u++>>>0]=128|T>>6&63}h[u++>>>0]=128|63&T}}h[u>>>0]=0,a=u-f}else a=0;return a};function wn(a,u){if(l)return we(5,1,a,u)}function bn(a,u,p){if(l)return we(6,1,a,u,p)}function $n(a,u,p){return l?we(7,1,a,u,p):0}function vn(a,u){if(l)return we(8,1,a,u)}function xn(a,u,p){if(l)return we(9,1,a,u,p)}function Sn(a,u,p,h){if(l)return we(10,1,a,u,p,h)}function kn(a,u,p,h){if(l)return we(11,1,a,u,p,h)}function Tn(a,u,p,h){if(l)return we(12,1,a,u,p,h)}function Cn(a){if(l)return we(13,1,a)}function In(a,u){if(l)return we(14,1,a,u)}function En(a,u,p){if(l)return we(15,1,a,u,p)}var zn,lt,Bf=()=>rt(""),Ze=a=>{for(var u="";ce()[a>>>0];)u+=zn[ce()[a++>>>0]];return u},ei={},ti={},Nf={};function it(a,u,p={}){return(function(h,f,x={}){var T=f.name;if(!h)throw new lt(`type "${T}" must have a positive integer typeid pointer`);if(ti.hasOwnProperty(h)){if(x.Pd)return;throw new lt(`Cannot register type '${T}' twice`)}ti[h]=f,delete Nf[h],ei.hasOwnProperty(h)&&(f=ei[h],delete ei[h],f.forEach(A=>A()))})(a,u,p)}var An=(a,u,p)=>{switch(u){case 1:return p?h=>K()[h>>>0]:h=>ce()[h>>>0];case 2:return p?h=>U()[h>>>1>>>0]:h=>L()[h>>>1>>>0];case 4:return p?h=>B()[h>>>2>>>0]:h=>ee()[h>>>2>>>0];case 8:return p?h=>P[h>>>3]:h=>j[h>>>3];default:throw new TypeError(`invalid integer width (${u}): ${a}`)}};function Mf(a,u,p){p>>>=0,it(a>>>=0,{name:u=Ze(u>>>0),fromWireType:h=>h,toWireType:function(h,f){if(typeof f!="bigint"&&typeof f!="number")throw f=f===null?"null":(h=typeof f)=="object"||h==="array"||h==="function"?f.toString():""+f,new TypeError(`Cannot convert "${f}" to ${this.name}`);return typeof f=="number"&&(f=BigInt(f)),f},zd:dt,readValueFromPointer:An(u,p,u.indexOf("u")==-1),Ad:null})}var dt=8;function Df(a,u,p,h){it(a>>>=0,{name:u=Ze(u>>>0),fromWireType:function(f){return!!f},toWireType:function(f,x){return x?p:h},zd:dt,readValueFromPointer:function(f){return this.fromWireType(ce()[f>>>0])},Ad:null})}var ri=[],at=[];function ii(a){9<(a>>>=0)&&--at[a+1]==0&&(at[a]=void 0,ri.push(a))}var Be=a=>{if(!a)throw new lt("Cannot use deleted val. handle = "+a);return at[a]},Pe=a=>{switch(a){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:let u=ri.pop()||at.length;return at[u]=a,at[u+1]=1,u}};function ai(a){return this.fromWireType(ee()[a>>>2>>>0])}var Pf={name:"emscripten::val",fromWireType:a=>{var u=Be(a);return ii(a),u},toWireType:(a,u)=>Pe(u),zd:dt,readValueFromPointer:ai,Ad:null};function Uf(a){return it(a>>>0,Pf)}var Wf=(a,u)=>{switch(u){case 4:return function(p){return this.fromWireType(ve()[p>>>2>>>0])};case 8:return function(p){return this.fromWireType(Re()[p>>>3>>>0])};default:throw new TypeError(`invalid float width (${u}): ${a}`)}};function qf(a,u,p){p>>>=0,it(a>>>=0,{name:u=Ze(u>>>0),fromWireType:h=>h,toWireType:(h,f)=>f,zd:dt,readValueFromPointer:Wf(u,p),Ad:null})}function Vf(a,u,p,h,f){if(a>>>=0,p>>>=0,u=Ze(u>>>0),f===-1&&(f=4294967295),f=A=>A,h===0){var x=32-8*p;f=A=>A<<x>>>x}var T=u.includes("unsigned")?function(A,R){return R>>>0}:function(A,R){return R};it(a,{name:u,fromWireType:f,toWireType:T,zd:dt,readValueFromPointer:An(u,p,h!==0),Ad:null})}function Lf(a,u,p){function h(x){var T=ee()[x>>>2>>>0];return x=ee()[x+4>>>2>>>0],new f(K().buffer,x,T)}var f=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array][u];it(a>>>=0,{name:p=Ze(p>>>0),fromWireType:h,zd:dt,readValueFromPointer:h},{Pd:!0})}function Gf(a,u){it(a>>>=0,{name:u=Ze(u>>>0),fromWireType:function(p){for(var h,f=ee()[p>>>2>>>0],x=p+4,T=x,A=0;A<=f;++A){var R=x+A;A!=f&&ce()[R>>>0]!=0||(T=Se(T,R-T),h===void 0?h=T:(h+="\0",h+=T),T=R+1)}return Ye(p),h},toWireType:function(p,h){h instanceof ArrayBuffer&&(h=new Uint8Array(h));var f=typeof h=="string";if(!(f||h instanceof Uint8Array||h instanceof Uint8ClampedArray||h instanceof Int8Array))throw new lt("Cannot pass non-string to std::string");var x=f?_n(h):h.length,T=br(4+x+1),A=T+4;if(ee()[T>>>2>>>0]=x,f)Rt(h,A,x+1);else if(f)for(f=0;f<x;++f){var R=h.charCodeAt(f);if(255<R)throw Ye(T),new lt("String has UTF-16 code units that do not fit in 8 bits");ce()[A+f>>>0]=R}else for(f=0;f<x;++f)ce()[A+f>>>0]=h[f];return p!==null&&p.push(Ye,T),T},zd:dt,readValueFromPointer:ai,Ad(p){Ye(p)}})}var On=typeof TextDecoder<"u"?new TextDecoder("utf-16le"):void 0,Hf=(a,u)=>{for(var p=a>>1,h=p+u/2;!(p>=h)&&L()[p>>>0];)++p;if(32<(p<<=1)-a&&On)return On.decode(ce().slice(a,p));for(p="",h=0;!(h>=u/2);++h){var f=U()[a+2*h>>>1>>>0];if(f==0)break;p+=String.fromCharCode(f)}return p},Ff=(a,u,p)=>{if(p??=2147483647,2>p)return 0;var h=u;p=(p-=2)<2*a.length?p/2:a.length;for(var f=0;f<p;++f){var x=a.charCodeAt(f);U()[u>>>1>>>0]=x,u+=2}return U()[u>>>1>>>0]=0,u-h},jf=a=>2*a.length,Kf=(a,u)=>{for(var p=0,h="";!(p>=u/4);){var f=B()[a+4*p>>>2>>>0];if(f==0)break;++p,65536<=f?(f-=65536,h+=String.fromCharCode(55296|f>>10,56320|1023&f)):h+=String.fromCharCode(f)}return h},Qf=(a,u,p)=>{if(u>>>=0,p??=2147483647,4>p)return 0;var h=u;p=h+p-4;for(var f=0;f<a.length;++f){var x=a.charCodeAt(f);if(55296<=x&&57343>=x&&(x=65536+((1023&x)<<10)|1023&a.charCodeAt(++f)),B()[u>>>2>>>0]=x,(u+=4)+4>p)break}return B()[u>>>2>>>0]=0,u-h},Zf=a=>{for(var u=0,p=0;p<a.length;++p){var h=a.charCodeAt(p);55296<=h&&57343>=h&&++p,u+=4}return u};function Xf(a,u,p){if(a>>>=0,u>>>=0,p=Ze(p>>>=0),u===2)var h=Hf,f=Ff,x=jf,T=A=>L()[A>>>1>>>0];else u===4&&(h=Kf,f=Qf,x=Zf,T=A=>ee()[A>>>2>>>0]);it(a,{name:p,fromWireType:A=>{for(var R,q=ee()[A>>>2>>>0],G=A+4,J=0;J<=q;++J){var oe=A+4+J*u;J!=q&&T(oe)!=0||(G=h(G,oe-G),R===void 0?R=G:(R+="\0",R+=G),G=oe+u)}return Ye(A),R},toWireType:(A,R)=>{if(typeof R!="string")throw new lt(`Cannot pass non-string to C++ string type ${p}`);var q=x(R),G=br(4+q+u);return ee()[G>>>2>>>0]=q/u,f(R,G+4,q+u),A!==null&&A.push(Ye,G),G},zd:dt,readValueFromPointer:ai,Ad(A){Ye(A)}})}function Yf(a,u){it(a>>>=0,{Qd:!0,name:u=Ze(u>>>0),zd:0,fromWireType:()=>{},toWireType:()=>{}})}function Jf(a){ci(a>>>0,!s,1,!o,131072,!1),ln()}var ni=a=>{if(!de)try{if(a(),!(0<ot))try{l?hi(I):Xr(I)}catch(u){u instanceof Kr||u=="unwind"||w(0,u)}}catch(u){u instanceof Kr||u=="unwind"||w(0,u)}};function si(a){a>>>=0,typeof Atomics.ge=="function"&&(Atomics.ge(B(),a>>>2,a).value.then(pr),a+=128,Atomics.store(B(),a>>>2,1))}var pr=()=>{var a=wr();a&&(si(a),ni(us))};function em(a,u){(a>>>=0)==u>>>0?setTimeout(pr):l?postMessage({Ed:a,yd:"checkMailbox"}):(a=yt[a])&&a.postMessage({yd:"checkMailbox"})}var oi=[];function tm(a,u,p,h,f){for(u>>>=0,h/=2,oi.length=h,p=f>>>0>>>3,f=0;f<h;f++)oi[f]=P[p+2*f]?P[p+2*f+1]:Re()[p+2*f+1>>>0];return(u?jr[u]:Km[a])(...oi)}var rm=()=>{ot=0};function im(a){a>>>=0,l?postMessage({yd:"cleanupThread",ee:a}):un(yt[a])}function am(a){}var cr=(a,u)=>{var p=ti[a];if(p===void 0)throw a=rs(a),p=Ze(a),Ye(a),new lt(`${u} has unknown type ${p}`);return p},Rn=(a,u,p)=>{var h=[];return a=a.toWireType(h,p),h.length&&(ee()[u>>>2>>>0]=Pe(h)),a};function nm(a,u,p){return u>>>=0,p>>>=0,a=Be(a>>>0),u=cr(u,"emval::as"),Rn(u,p,a)}function sm(a,u){return u>>>=0,a=Be(a>>>0),(u=cr(u,"emval::as")).toWireType(null,a)}var hr=a=>{try{a()}catch(u){rt(u)}},pt=0,Xe=null,Bn=0,fr=[],Nn={},Mn={},om=0,ui=null,um=[];function Dn(a){return(function(u){if(!de){if(pt===0){var p=!1,h=!1;u((f=0)=>{if(!de&&(Bn=f,p=!0,h)){pt=2,hr(()=>so(Xe)),typeof MainLoop<"u"&&MainLoop.Md&&MainLoop.resume(),f=!1;try{var x=(function(){var R=B()[Xe+8>>>2>>>0];return R=D[Mn[R]],--ot,R()})()}catch(R){x=R,f=!0}var T=!1;if(!Xe){var A=ui;A&&(ui=null,(f?A.reject:A.resolve)(x),T=!0)}if(f&&!T)throw x}}),h=!0,p||(pt=1,Xe=(function(){var f=br(65548),x=f+12;ee()[f>>>2>>>0]=x,ee()[f+4>>>2>>>0]=x+65536,x=fr[0];var T=Nn[x];return T===void 0&&(T=om++,Nn[x]=T,Mn[T]=x),x=T,B()[f+8>>>2>>>0]=x,f})(),typeof MainLoop<"u"&&MainLoop.Md&&MainLoop.pause(),hr(()=>ao(Xe)))}else pt===2?(pt=0,hr(oo),Ye(Xe),Xe=null,um.forEach(ni)):rt(`invalid state: ${pt}`);return Bn}})(u=>{a().then(u)})}function lm(a){return a>>>=0,Dn(async()=>{var u=await Be(a);return Pe(u)})}var mr=[];function dm(a,u,p,h){return p>>>=0,h>>>=0,(a=mr[a>>>0])(null,u=Be(u>>>0),p,h)}var pm={},gr=a=>{var u=pm[a];return u===void 0?Ze(a):u};function cm(a,u,p,h,f){return p>>>=0,h>>>=0,f>>>=0,(a=mr[a>>>0])(u=Be(u>>>0),u[p=gr(p)],h,f)}var Pn=()=>typeof globalThis=="object"?globalThis:Function("return this")();function hm(a){return(a>>>=0)==0?Pe(Pn()):(a=gr(a),Pe(Pn()[a]))}var fm=a=>{var u=mr.length;return mr.push(a),u},mm=(a,u)=>{for(var p=Array(a),h=0;h<a;++h)p[h]=cr(ee()[u+4*h>>>2>>>0],"parameter "+h);return p},Un=(a,u)=>Object.defineProperty(u,"name",{value:a});function gm(a,u,p){var h=(u=mm(a,u>>>0)).shift();a--;var f=`return function (obj, func, destructorsRef, args) {
`,x=0,T=[];p===0&&T.push("obj");for(var A=["retType"],R=[h],q=0;q<a;++q)T.push("arg"+q),A.push("argType"+q),R.push(u[q]),f+=`  var arg${q} = argType${q}.readValueFromPointer(args${x?"+"+x:""});
`,x+=u[q].zd;return f+=`  var rv = ${p===1?"new func":"func.call"}(${T.join(", ")});
`,h.Qd||(A.push("emval_returnValue"),R.push(Rn),f+=`  return emval_returnValue(retType, destructorsRef, rv);
`),A.push(f+`};
`),a=(function(G){var J=Function;if(!(J instanceof Function))throw new TypeError(`new_ called with constructor type ${typeof J} which is not a function`);var oe=Un(J.name||"unknownFunctionName",function(){});return oe.prototype=J.prototype,oe=new oe,(G=J.apply(oe,G))instanceof Object?G:oe})(A)(...R),p=`methodCaller<(${u.map(G=>G.name).join(", ")}) => ${h.name}>`,fm(Un(p,a))}function ym(a){return a=gr(a>>>0),Pe(r[a])}function _m(a,u){return u>>>=0,a=Be(a>>>0),u=Be(u),Pe(a[u])}function wm(a){9<(a>>>=0)&&(at[a+1]+=1)}function bm(){return Pe([])}function $m(a){a=Be(a>>>0);for(var u=Array(a.length),p=0;p<a.length;p++)u[p]=a[p];return Pe(u)}function vm(a){return Pe(gr(a>>>0))}function xm(){return Pe({})}function Sm(a){for(var u=Be(a>>>=0);u.length;){var p=u.pop();u.pop()(p)}ii(a)}function km(a,u,p){u>>>=0,p>>>=0,a=Be(a>>>0),u=Be(u),p=Be(p),a[u]=p}function Tm(a,u){return u>>>=0,a=(a=cr(a>>>0,"_emval_take_value")).readValueFromPointer(u),Pe(a)}function Cm(a,u){a=-9007199254740992>a||9007199254740992<a?NaN:Number(a),u>>>=0,a=new Date(1e3*a),B()[u>>>2>>>0]=a.getUTCSeconds(),B()[u+4>>>2>>>0]=a.getUTCMinutes(),B()[u+8>>>2>>>0]=a.getUTCHours(),B()[u+12>>>2>>>0]=a.getUTCDate(),B()[u+16>>>2>>>0]=a.getUTCMonth(),B()[u+20>>>2>>>0]=a.getUTCFullYear()-1900,B()[u+24>>>2>>>0]=a.getUTCDay(),a=(a.getTime()-Date.UTC(a.getUTCFullYear(),0,1,0,0,0,0))/864e5|0,B()[u+28>>>2>>>0]=a}var Wn=a=>a%4==0&&(a%100!=0||a%400==0),qn=[0,31,60,91,121,152,182,213,244,274,305,335],Vn=[0,31,59,90,120,151,181,212,243,273,304,334];function Im(a,u){a=-9007199254740992>a||9007199254740992<a?NaN:Number(a),u>>>=0,a=new Date(1e3*a),B()[u>>>2>>>0]=a.getSeconds(),B()[u+4>>>2>>>0]=a.getMinutes(),B()[u+8>>>2>>>0]=a.getHours(),B()[u+12>>>2>>>0]=a.getDate(),B()[u+16>>>2>>>0]=a.getMonth(),B()[u+20>>>2>>>0]=a.getFullYear()-1900,B()[u+24>>>2>>>0]=a.getDay();var p=(Wn(a.getFullYear())?qn:Vn)[a.getMonth()]+a.getDate()-1|0;B()[u+28>>>2>>>0]=p,B()[u+36>>>2>>>0]=-60*a.getTimezoneOffset(),p=new Date(a.getFullYear(),6,1).getTimezoneOffset();var h=new Date(a.getFullYear(),0,1).getTimezoneOffset();a=0|(p!=h&&a.getTimezoneOffset()==Math.min(h,p)),B()[u+32>>>2>>>0]=a}function Em(a){a>>>=0;var u=new Date(B()[a+20>>>2>>>0]+1900,B()[a+16>>>2>>>0],B()[a+12>>>2>>>0],B()[a+8>>>2>>>0],B()[a+4>>>2>>>0],B()[a>>>2>>>0],0),p=B()[a+32>>>2>>>0],h=u.getTimezoneOffset(),f=new Date(u.getFullYear(),6,1).getTimezoneOffset(),x=new Date(u.getFullYear(),0,1).getTimezoneOffset(),T=Math.min(x,f);return 0>p?B()[a+32>>>2>>>0]=+(f!=x&&T==h):0<p!=(T==h)&&(f=Math.max(x,f),u.setTime(u.getTime()+6e4*((0<p?T:f)-h))),B()[a+24>>>2>>>0]=u.getDay(),p=(Wn(u.getFullYear())?qn:Vn)[u.getMonth()]+u.getDate()-1|0,B()[a+28>>>2>>>0]=p,B()[a>>>2>>>0]=u.getSeconds(),B()[a+4>>>2>>>0]=u.getMinutes(),B()[a+8>>>2>>>0]=u.getHours(),B()[a+12>>>2>>>0]=u.getDate(),B()[a+16>>>2>>>0]=u.getMonth(),B()[a+20>>>2>>>0]=u.getYear(),a=u.getTime(),BigInt(isNaN(a)?-1:a/1e3)}function Ln(a,u,p,h,f,x,T){return l?we(16,1,a,u,p,h,f,x,T):-52}function Gn(a,u,p,h,f,x){if(l)return we(17,1,a,u,p,h,f,x)}var Gt={},zm=()=>performance.timeOrigin+performance.now();function Hn(a,u){if(l)return we(18,1,a,u);if(Gt[a]&&(clearTimeout(Gt[a].id),delete Gt[a]),!u)return 0;var p=setTimeout(()=>{delete Gt[a],ni(()=>os(a,performance.timeOrigin+performance.now()))},u);return Gt[a]={id:p,ke:u},0}function Am(a,u,p,h){a>>>=0,u>>>=0,p>>>=0,h>>>=0;var f=new Date().getFullYear(),x=new Date(f,0,1).getTimezoneOffset();f=new Date(f,6,1).getTimezoneOffset();var T=Math.max(x,f);ee()[a>>>2>>>0]=60*T,B()[u>>>2>>>0]=+(x!=f),a=(u=A=>{var R=Math.abs(A);return`UTC${0<=A?"-":"+"}${String(Math.floor(R/60)).padStart(2,"0")}${String(R%60).padStart(2,"0")}`})(x),u=u(f),f<x?(Rt(a,p,17),Rt(u,h,17)):(Rt(a,h,17),Rt(u,p,17))}var Om=()=>Date.now(),Rm=1;function Bm(a,u,p){if(!(0<=a&&3>=a))return 28;if(a===0)a=Date.now();else{if(!Rm)return 52;a=performance.timeOrigin+performance.now()}return P[p>>>0>>>3]=BigInt(Math.round(1e6*a)),0}var li=[],Fn=(a,u)=>{li.length=0;for(var p;p=ce()[a++>>>0];){var h=p!=105;u+=(h&=p!=112)&&u%8?4:0,li.push(p==112?ee()[u>>>2>>>0]:p==106?P[u>>>3]:p==105?B()[u>>>2>>>0]:Re()[u>>>3>>>0]),u+=h?8:4}return li};function Nm(a,u,p){return a>>>=0,u=Fn(u>>>0,p>>>0),jr[a](...u)}function Mm(a,u,p){return a>>>=0,u=Fn(u>>>0,p>>>0),jr[a](...u)}var Dm=()=>{};function Pm(a,u){return b(Se(a>>>0,u>>>0))}var Um=()=>{throw ot+=1,"unwind"};function Wm(){return 4294901760}var qm=()=>navigator.hardwareConcurrency;function Vm(){return rt("Cannot use emscripten_pc_get_function without -sUSE_OFFSET_CONVERTER"),0}function Lm(a){a>>>=0;var u=ce().length;if(a<=u||4294901760<a)return!1;for(var p=1;4>=p;p*=2){var h=u*(1+.2/p);h=Math.min(h,a+100663296);e:{h=(Math.min(4294901760,65536*Math.ceil(Math.max(a,h)/65536))-k.buffer.byteLength+65535)/65536|0;try{k.grow(h),Oe();var f=1;break e}catch{}f=void 0}if(f)return!0}return!1}var yr=()=>(rt("Cannot use convertFrameToPC (needed by __builtin_return_address) without -sUSE_OFFSET_CONVERTER"),0),Bt={},jn=a=>{a.forEach(u=>{var p=yr();p&&(Bt[p]=u)})};function Gm(){var a=Error().stack.toString().split(`
`);return a[0]=="Error"&&a.shift(),jn(a),Bt.Kd=yr(),Bt.ae=a,Bt.Kd}function Hm(a,u,p){if(a>>>=0,u>>>=0,Bt.Kd==a)var h=Bt.ae;else(h=Error().stack.toString().split(`
`))[0]=="Error"&&h.shift(),jn(h);for(var f=3;h[f]&&yr()!=a;)++f;for(a=0;a<p&&h[a+f];++a)B()[u+4*a>>>2>>>0]=yr();return a}var di,pi={},Kn=()=>{if(!di){var a,u={USER:"web_user",LOGNAME:"web_user",PATH:"/",PWD:"/",HOME:"/home/web_user",LANG:(typeof navigator=="object"&&navigator.languages&&navigator.languages[0]||"C").replace("-","_")+".UTF-8",_:"./this.program"};for(a in pi)pi[a]===void 0?delete u[a]:u[a]=pi[a];var p=[];for(a in u)p.push(`${a}=${u[a]}`);di=p}return di};function Qn(a,u){if(l)return we(19,1,a,u);a>>>=0,u>>>=0;var p=0;return Kn().forEach((h,f)=>{var x=u+p;for(f=ee()[a+4*f>>>2>>>0]=x,x=0;x<h.length;++x)K()[f++>>>0]=h.charCodeAt(x);K()[f>>>0]=0,p+=h.length+1}),0}function Zn(a,u){if(l)return we(20,1,a,u);a>>>=0,u>>>=0;var p=Kn();ee()[a>>>2>>>0]=p.length;var h=0;return p.forEach(f=>h+=f.length+1),ee()[u>>>2>>>0]=h,0}function Xn(a){return l?we(21,1,a):52}function Yn(a,u,p,h){return l?we(22,1,a,u,p,h):52}function Jn(a,u,p,h){return l?we(23,1,a,u,p,h):70}var Fm=[null,[],[]];function es(a,u,p,h){if(l)return we(24,1,a,u,p,h);u>>>=0,p>>>=0,h>>>=0;for(var f=0,x=0;x<p;x++){var T=ee()[u>>>2>>>0],A=ee()[u+4>>>2>>>0];u+=8;for(var R=0;R<A;R++){var q=ce()[T+R>>>0],G=Fm[a];q===0||q===10?((a===1?v:b)(mn(G)),G.length=0):G.push(q)}f+=A}return ee()[h>>>2>>>0]=f,0}function jm(a){return a>>>0}l||(function(){for(var a=r.numThreads-1;a--;)pn();Qr.unshift(()=>{qt++,(function(u){l?u():Promise.all(ut.map(dn)).then(u)})(()=>tn())})})();for(var ts=Array(256),_r=0;256>_r;++_r)ts[_r]=String.fromCharCode(_r);zn=ts,lt=r.BindingError=class extends Error{constructor(a){super(a),this.name="BindingError"}},r.InternalError=class extends Error{constructor(a){super(a),this.name="InternalError"}},at.push(0,1,void 0,1,null,1,!0,1,!1,1),r.count_emval_handles=()=>at.length/2-5-ri.length;var D,Km=[Zr,sn,cn,gn,yn,wn,bn,$n,vn,xn,Sn,kn,Tn,Cn,In,En,Ln,Gn,Hn,Qn,Zn,Xn,Yn,Jn,es];(async function(){function a(h,f){return D=h.exports,D=(function(){var x=D,T={};for(let[A,R]of Object.entries(x))T[A]=typeof R=="function"?(...q)=>{fr.push(A);try{return R(...q)}finally{de||(fr.pop(),Xe&&pt===1&&fr.length===0&&(pt=0,ot+=1,hr(no),typeof Fibers<"u"&&Fibers.le()))}}:R;return T})(),D=(function(){var x=D,T=R=>q=>R(q)>>>0,A=R=>()=>R()>>>0;return(x=Object.assign({},x)).Cb=T(x.Cb),x.fc=A(x.fc),x.ic=T(x.ic),x.vc=T(x.vc),x.wc=A(x.wc),x.Ac=T(x.Ac),x})(),on.push(D.jc),C=f,tn(),D}qt++;var u=rn();if(r.instantiateWasm)return new Promise(h=>{r.instantiateWasm(u,(f,x)=>{a(f,x),h(f.exports)})});if(l)return new Promise(h=>{xe=f=>{var x=new WebAssembly.Instance(f,rn());h(a(x,f))}});Fr??=r.locateFile?r.locateFile?r.locateFile("ort-wasm-simd-threaded.jsep.wasm",_):_+"ort-wasm-simd-threaded.jsep.wasm":new URL("ort-wasm-simd-threaded.jsep.wasm",import.meta.url).href;try{var p=await(async function(h){var f=Fr;if(!F&&typeof WebAssembly.instantiateStreaming=="function"&&!pe(f))try{var x=fetch(f,{credentials:"same-origin"});return await WebAssembly.instantiateStreaming(x,h)}catch(T){b(`wasm streaming compile failed: ${T}`),b("falling back to ArrayBuffer instantiation")}return(async function(T,A){try{var R=await(async function(q){if(!F)try{var G=await m(q);return new Uint8Array(G)}catch{}if(q==Fr&&F)q=new Uint8Array(F);else{if(!g)throw"both async and sync fetching of the wasm failed";q=g(q)}return q})(T);return await WebAssembly.instantiate(R,A)}catch(q){b(`failed to asynchronously prepare wasm: ${q}`),rt(q)}})(f,h)})(u);return a(p.instance,p.module)}catch(h){return i(h),Promise.reject(h)}})();var rs=a=>(rs=D.Cb)(a),is=()=>(is=D.Db)();r._OrtInit=(a,u)=>(r._OrtInit=D.Eb)(a,u),r._OrtGetLastError=(a,u)=>(r._OrtGetLastError=D.Fb)(a,u),r._OrtCreateSessionOptions=(a,u,p,h,f,x,T,A,R,q)=>(r._OrtCreateSessionOptions=D.Gb)(a,u,p,h,f,x,T,A,R,q),r._OrtAppendExecutionProvider=(a,u)=>(r._OrtAppendExecutionProvider=D.Hb)(a,u),r._OrtAddFreeDimensionOverride=(a,u,p)=>(r._OrtAddFreeDimensionOverride=D.Ib)(a,u,p),r._OrtAddSessionConfigEntry=(a,u,p)=>(r._OrtAddSessionConfigEntry=D.Jb)(a,u,p),r._OrtReleaseSessionOptions=a=>(r._OrtReleaseSessionOptions=D.Kb)(a),r._OrtCreateSession=(a,u,p)=>(r._OrtCreateSession=D.Lb)(a,u,p),r._OrtReleaseSession=a=>(r._OrtReleaseSession=D.Mb)(a),r._OrtGetInputOutputCount=(a,u,p)=>(r._OrtGetInputOutputCount=D.Nb)(a,u,p),r._OrtGetInputName=(a,u)=>(r._OrtGetInputName=D.Ob)(a,u),r._OrtGetOutputName=(a,u)=>(r._OrtGetOutputName=D.Pb)(a,u),r._OrtFree=a=>(r._OrtFree=D.Qb)(a),r._OrtCreateTensor=(a,u,p,h,f,x)=>(r._OrtCreateTensor=D.Rb)(a,u,p,h,f,x),r._OrtGetTensorData=(a,u,p,h,f)=>(r._OrtGetTensorData=D.Sb)(a,u,p,h,f),r._OrtReleaseTensor=a=>(r._OrtReleaseTensor=D.Tb)(a),r._OrtCreateRunOptions=(a,u,p,h)=>(r._OrtCreateRunOptions=D.Ub)(a,u,p,h),r._OrtAddRunConfigEntry=(a,u,p)=>(r._OrtAddRunConfigEntry=D.Vb)(a,u,p),r._OrtReleaseRunOptions=a=>(r._OrtReleaseRunOptions=D.Wb)(a),r._OrtCreateBinding=a=>(r._OrtCreateBinding=D.Xb)(a),r._OrtBindInput=(a,u,p)=>(r._OrtBindInput=D.Yb)(a,u,p),r._OrtBindOutput=(a,u,p,h)=>(r._OrtBindOutput=D.Zb)(a,u,p,h),r._OrtClearBoundOutputs=a=>(r._OrtClearBoundOutputs=D._b)(a),r._OrtReleaseBinding=a=>(r._OrtReleaseBinding=D.$b)(a),r._OrtRunWithBinding=(a,u,p,h,f)=>(r._OrtRunWithBinding=D.ac)(a,u,p,h,f),r._OrtRun=(a,u,p,h,f,x,T,A)=>(r._OrtRun=D.bc)(a,u,p,h,f,x,T,A),r._OrtEndProfiling=a=>(r._OrtEndProfiling=D.cc)(a),r._JsepOutput=(a,u,p)=>(r._JsepOutput=D.dc)(a,u,p),r._JsepGetNodeName=a=>(r._JsepGetNodeName=D.ec)(a);var wr=()=>(wr=D.fc)(),Ye=r._free=a=>(Ye=r._free=D.gc)(a),br=r._malloc=a=>(br=r._malloc=D.ic)(a),ci=(a,u,p,h,f,x)=>(ci=D.kc)(a,u,p,h,f,x),as=()=>(as=D.lc)(),ns=(a,u,p,h,f)=>(ns=D.mc)(a,u,p,h,f),ss=a=>(ss=D.nc)(a),hi=a=>(hi=D.oc)(a),os=(a,u)=>(os=D.pc)(a,u),us=()=>(us=D.qc)(),se=(a,u)=>(se=D.rc)(a,u),Ht=a=>(Ht=D.sc)(a),ls=(a,u)=>(ls=D.tc)(a,u),ae=a=>(ae=D.uc)(a),fi=a=>(fi=D.vc)(a),ne=()=>(ne=D.wc)(),ds=a=>(ds=D.xc)(a),ps=a=>(ps=D.yc)(a),cs=(a,u,p)=>(cs=D.zc)(a,u,p),hs=a=>(hs=D.Ac)(a),fs=r.dynCall_iii=(a,u,p)=>(fs=r.dynCall_iii=D.Bc)(a,u,p),ms=r.dynCall_vi=(a,u)=>(ms=r.dynCall_vi=D.Cc)(a,u),mi=r.dynCall_ii=(a,u)=>(mi=r.dynCall_ii=D.Dc)(a,u),gs=r.dynCall_vii=(a,u,p)=>(gs=r.dynCall_vii=D.Ec)(a,u,p),ys=r.dynCall_iiii=(a,u,p,h)=>(ys=r.dynCall_iiii=D.Fc)(a,u,p,h),_s=r.dynCall_viii=(a,u,p,h)=>(_s=r.dynCall_viii=D.Gc)(a,u,p,h),ws=r.dynCall_iiiii=(a,u,p,h,f)=>(ws=r.dynCall_iiiii=D.Hc)(a,u,p,h,f),bs=r.dynCall_viiii=(a,u,p,h,f)=>(bs=r.dynCall_viiii=D.Ic)(a,u,p,h,f),$s=r.dynCall_viiiiii=(a,u,p,h,f,x,T)=>($s=r.dynCall_viiiiii=D.Jc)(a,u,p,h,f,x,T),vs=r.dynCall_viiiiiii=(a,u,p,h,f,x,T,A)=>(vs=r.dynCall_viiiiiii=D.Kc)(a,u,p,h,f,x,T,A),xs=r.dynCall_ji=(a,u)=>(xs=r.dynCall_ji=D.Lc)(a,u),Ss=r.dynCall_v=a=>(Ss=r.dynCall_v=D.Mc)(a),ks=r.dynCall_viiiii=(a,u,p,h,f,x)=>(ks=r.dynCall_viiiii=D.Nc)(a,u,p,h,f,x),Ts=r.dynCall_i=a=>(Ts=r.dynCall_i=D.Oc)(a),Cs=r.dynCall_fii=(a,u,p)=>(Cs=r.dynCall_fii=D.Pc)(a,u,p),Is=r.dynCall_viiiiiiii=(a,u,p,h,f,x,T,A,R)=>(Is=r.dynCall_viiiiiiii=D.Qc)(a,u,p,h,f,x,T,A,R),Es=r.dynCall_viiiiiiiiii=(a,u,p,h,f,x,T,A,R,q,G)=>(Es=r.dynCall_viiiiiiiiii=D.Rc)(a,u,p,h,f,x,T,A,R,q,G),zs=r.dynCall_jiii=(a,u,p,h)=>(zs=r.dynCall_jiii=D.Sc)(a,u,p,h),As=r.dynCall_dii=(a,u,p)=>(As=r.dynCall_dii=D.Tc)(a,u,p),Os=r.dynCall_viiiiiiiii=(a,u,p,h,f,x,T,A,R,q)=>(Os=r.dynCall_viiiiiiiii=D.Uc)(a,u,p,h,f,x,T,A,R,q),Rs=r.dynCall_viiiiiiiiiii=(a,u,p,h,f,x,T,A,R,q,G,J)=>(Rs=r.dynCall_viiiiiiiiiii=D.Vc)(a,u,p,h,f,x,T,A,R,q,G,J),Bs=r.dynCall_iiiiii=(a,u,p,h,f,x)=>(Bs=r.dynCall_iiiiii=D.Wc)(a,u,p,h,f,x),Ns=r.dynCall_iij=(a,u,p)=>(Ns=r.dynCall_iij=D.Xc)(a,u,p),Ms=r.dynCall_iiiiiiiiii=(a,u,p,h,f,x,T,A,R,q)=>(Ms=r.dynCall_iiiiiiiiii=D.Yc)(a,u,p,h,f,x,T,A,R,q),Ds=r.dynCall_iiiiiiiiiii=(a,u,p,h,f,x,T,A,R,q,G)=>(Ds=r.dynCall_iiiiiiiiiii=D.Zc)(a,u,p,h,f,x,T,A,R,q,G),Ps=r.dynCall_vij=(a,u,p)=>(Ps=r.dynCall_vij=D._c)(a,u,p),Us=r.dynCall_iiif=(a,u,p,h)=>(Us=r.dynCall_iiif=D.$c)(a,u,p,h),Ws=r.dynCall_iiij=(a,u,p,h)=>(Ws=r.dynCall_iiij=D.ad)(a,u,p,h),qs=r.dynCall_fiii=(a,u,p,h)=>(qs=r.dynCall_fiii=D.bd)(a,u,p,h),Vs=r.dynCall_viiiiiiiiiiiii=(a,u,p,h,f,x,T,A,R,q,G,J,oe,_e)=>(Vs=r.dynCall_viiiiiiiiiiiii=D.cd)(a,u,p,h,f,x,T,A,R,q,G,J,oe,_e),Ls=r.dynCall_vjiii=(a,u,p,h,f)=>(Ls=r.dynCall_vjiii=D.dd)(a,u,p,h,f),Gs=r.dynCall_vif=(a,u,p)=>(Gs=r.dynCall_vif=D.ed)(a,u,p),Hs=r.dynCall_iiiiiii=(a,u,p,h,f,x,T)=>(Hs=r.dynCall_iiiiiii=D.fd)(a,u,p,h,f,x,T),Fs=r.dynCall_iiiij=(a,u,p,h,f)=>(Fs=r.dynCall_iiiij=D.gd)(a,u,p,h,f),js=r.dynCall_iiiiiiii=(a,u,p,h,f,x,T,A)=>(js=r.dynCall_iiiiiiii=D.hd)(a,u,p,h,f,x,T,A),Ks=r.dynCall_viiiiiiiiiiii=(a,u,p,h,f,x,T,A,R,q,G,J,oe)=>(Ks=r.dynCall_viiiiiiiiiiii=D.id)(a,u,p,h,f,x,T,A,R,q,G,J,oe),Qs=r.dynCall_diii=(a,u,p,h)=>(Qs=r.dynCall_diii=D.jd)(a,u,p,h),Zs=r.dynCall_jiiii=(a,u,p,h,f)=>(Zs=r.dynCall_jiiii=D.kd)(a,u,p,h,f),Xs=r.dynCall_viiij=(a,u,p,h,f)=>(Xs=r.dynCall_viiij=D.ld)(a,u,p,h,f),Ys=r.dynCall_fiiii=(a,u,p,h,f)=>(Ys=r.dynCall_fiiii=D.md)(a,u,p,h,f),Js=r.dynCall_viiif=(a,u,p,h,f)=>(Js=r.dynCall_viiif=D.nd)(a,u,p,h,f),eo=r.dynCall_diiii=(a,u,p,h,f)=>(eo=r.dynCall_diiii=D.od)(a,u,p,h,f),to=r.dynCall_viiid=(a,u,p,h,f)=>(to=r.dynCall_viiid=D.pd)(a,u,p,h,f),ro=r.dynCall_iiiijii=(a,u,p,h,f,x,T)=>(ro=r.dynCall_iiiijii=D.qd)(a,u,p,h,f,x,T),io=r.dynCall_iiiiiij=(a,u,p,h,f,x,T)=>(io=r.dynCall_iiiiiij=D.rd)(a,u,p,h,f,x,T),ao=a=>(ao=D.sd)(a),no=()=>(no=D.td)(),so=a=>(so=D.ud)(a),oo=()=>(oo=D.vd)();function Qm(a,u,p){var h=ne();try{gs(a,u,p)}catch(f){if(ae(h),f!==f+0)throw f;se(1,0)}}function Zm(a,u,p){var h=ne();try{return fs(a,u,p)}catch(f){if(ae(h),f!==f+0)throw f;se(1,0)}}function Xm(a,u){var p=ne();try{ms(a,u)}catch(h){if(ae(p),h!==h+0)throw h;se(1,0)}}function Ym(a,u){var p=ne();try{return mi(a,u)}catch(h){if(ae(p),h!==h+0)throw h;se(1,0)}}function Jm(a,u,p,h){var f=ne();try{return ys(a,u,p,h)}catch(x){if(ae(f),x!==x+0)throw x;se(1,0)}}function eg(a,u,p,h,f){var x=ne();try{bs(a,u,p,h,f)}catch(T){if(ae(x),T!==T+0)throw T;se(1,0)}}function tg(a,u,p,h,f){var x=ne();try{return ws(a,u,p,h,f)}catch(T){if(ae(x),T!==T+0)throw T;se(1,0)}}function rg(a,u,p,h){var f=ne();try{_s(a,u,p,h)}catch(x){if(ae(f),x!==x+0)throw x;se(1,0)}}function ig(a,u,p,h,f,x,T){var A=ne();try{return Hs(a,u,p,h,f,x,T)}catch(R){if(ae(A),R!==R+0)throw R;se(1,0)}}function ag(a){var u=ne();try{Ss(a)}catch(p){if(ae(u),p!==p+0)throw p;se(1,0)}}function ng(a,u,p){var h=ne();try{return Ns(a,u,p)}catch(f){if(ae(h),f!==f+0)throw f;se(1,0)}}function sg(a,u,p,h,f,x){var T=ne();try{ks(a,u,p,h,f,x)}catch(A){if(ae(T),A!==A+0)throw A;se(1,0)}}function og(a,u,p){var h=ne();try{Ps(a,u,p)}catch(f){if(ae(h),f!==f+0)throw f;se(1,0)}}function ug(a,u,p,h,f,x,T){var A=ne();try{$s(a,u,p,h,f,x,T)}catch(R){if(ae(A),R!==R+0)throw R;se(1,0)}}function lg(a,u,p,h,f,x,T,A){var R=ne();try{vs(a,u,p,h,f,x,T,A)}catch(q){if(ae(R),q!==q+0)throw q;se(1,0)}}function dg(a,u,p,h,f,x){var T=ne();try{return Bs(a,u,p,h,f,x)}catch(A){if(ae(T),A!==A+0)throw A;se(1,0)}}function pg(a,u,p,h,f,x,T,A){var R=ne();try{return js(a,u,p,h,f,x,T,A)}catch(q){if(ae(R),q!==q+0)throw q;se(1,0)}}function cg(a,u,p,h,f,x,T,A,R,q){var G=ne();try{Os(a,u,p,h,f,x,T,A,R,q)}catch(J){if(ae(G),J!==J+0)throw J;se(1,0)}}function hg(a,u,p,h,f,x,T,A,R){var q=ne();try{Is(a,u,p,h,f,x,T,A,R)}catch(G){if(ae(q),G!==G+0)throw G;se(1,0)}}function fg(a){var u=ne();try{return Ts(a)}catch(p){if(ae(u),p!==p+0)throw p;se(1,0)}}function mg(a,u,p,h,f,x,T,A,R,q){var G=ne();try{return Ms(a,u,p,h,f,x,T,A,R,q)}catch(J){if(ae(G),J!==J+0)throw J;se(1,0)}}function gg(a,u,p){var h=ne();try{return Cs(a,u,p)}catch(f){if(ae(h),f!==f+0)throw f;se(1,0)}}function yg(a,u,p,h){var f=ne();try{return zs(a,u,p,h)}catch(x){if(ae(f),x!==x+0)throw x;return se(1,0),0n}}function _g(a,u,p){var h=ne();try{return As(a,u,p)}catch(f){if(ae(h),f!==f+0)throw f;se(1,0)}}function wg(a,u,p,h,f,x,T,A,R,q,G,J){var oe=ne();try{Rs(a,u,p,h,f,x,T,A,R,q,G,J)}catch(_e){if(ae(oe),_e!==_e+0)throw _e;se(1,0)}}function bg(a,u,p,h,f,x,T,A,R,q,G){var J=ne();try{Es(a,u,p,h,f,x,T,A,R,q,G)}catch(oe){if(ae(J),oe!==oe+0)throw oe;se(1,0)}}function $g(a,u,p,h,f,x,T,A,R,q,G){var J=ne();try{return Ds(a,u,p,h,f,x,T,A,R,q,G)}catch(oe){if(ae(J),oe!==oe+0)throw oe;se(1,0)}}function vg(a,u,p,h){var f=ne();try{return Us(a,u,p,h)}catch(x){if(ae(f),x!==x+0)throw x;se(1,0)}}function xg(a,u,p,h){var f=ne();try{return Ws(a,u,p,h)}catch(x){if(ae(f),x!==x+0)throw x;se(1,0)}}function Sg(a,u,p,h){var f=ne();try{return qs(a,u,p,h)}catch(x){if(ae(f),x!==x+0)throw x;se(1,0)}}function kg(a,u,p,h,f,x,T,A,R,q,G,J,oe,_e){var Ue=ne();try{Vs(a,u,p,h,f,x,T,A,R,q,G,J,oe,_e)}catch(Ft){if(ae(Ue),Ft!==Ft+0)throw Ft;se(1,0)}}function Tg(a,u,p,h,f){var x=ne();try{Ls(a,u,p,h,f)}catch(T){if(ae(x),T!==T+0)throw T;se(1,0)}}function Cg(a,u,p){var h=ne();try{Gs(a,u,p)}catch(f){if(ae(h),f!==f+0)throw f;se(1,0)}}function Ig(a,u){var p=ne();try{return xs(a,u)}catch(h){if(ae(p),h!==h+0)throw h;return se(1,0),0n}}function Eg(a,u,p,h,f){var x=ne();try{return Fs(a,u,p,h,f)}catch(T){if(ae(x),T!==T+0)throw T;se(1,0)}}function zg(a,u,p,h,f,x,T,A,R,q,G,J,oe){var _e=ne();try{Ks(a,u,p,h,f,x,T,A,R,q,G,J,oe)}catch(Ue){if(ae(_e),Ue!==Ue+0)throw Ue;se(1,0)}}function Ag(a,u,p,h){var f=ne();try{return Qs(a,u,p,h)}catch(x){if(ae(f),x!==x+0)throw x;se(1,0)}}function Og(a,u,p,h,f){var x=ne();try{return Zs(a,u,p,h,f)}catch(T){if(ae(x),T!==T+0)throw T;return se(1,0),0n}}function Rg(a,u,p,h,f){var x=ne();try{Xs(a,u,p,h,f)}catch(T){if(ae(x),T!==T+0)throw T;se(1,0)}}function Bg(a,u,p,h,f){var x=ne();try{return Ys(a,u,p,h,f)}catch(T){if(ae(x),T!==T+0)throw T;se(1,0)}}function Ng(a,u,p,h,f){var x=ne();try{Js(a,u,p,h,f)}catch(T){if(ae(x),T!==T+0)throw T;se(1,0)}}function Mg(a,u,p,h,f){var x=ne();try{return eo(a,u,p,h,f)}catch(T){if(ae(x),T!==T+0)throw T;se(1,0)}}function Dg(a,u,p,h,f){var x=ne();try{to(a,u,p,h,f)}catch(T){if(ae(x),T!==T+0)throw T;se(1,0)}}function Pg(a,u,p,h,f,x,T){var A=ne();try{return ro(a,u,p,h,f,x,T)}catch(R){if(ae(A),R!==R+0)throw R;se(1,0)}}function Ug(a,u,p,h,f,x,T){var A=ne();try{return io(a,u,p,h,f,x,T)}catch(R){if(ae(A),R!==R+0)throw R;se(1,0)}}return r.stackSave=()=>ne(),r.stackRestore=a=>ae(a),r.stackAlloc=a=>fi(a),r.setValue=function(a,u,p="i8"){switch(p.endsWith("*")&&(p="*"),p){case"i1":case"i8":K()[a>>>0]=u;break;case"i16":U()[a>>>1>>>0]=u;break;case"i32":B()[a>>>2>>>0]=u;break;case"i64":P[a>>>3]=BigInt(u);break;case"float":ve()[a>>>2>>>0]=u;break;case"double":Re()[a>>>3>>>0]=u;break;case"*":ee()[a>>>2>>>0]=u;break;default:rt(`invalid type for setValue: ${p}`)}},r.getValue=function(a,u="i8"){switch(u.endsWith("*")&&(u="*"),u){case"i1":case"i8":return K()[a>>>0];case"i16":return U()[a>>>1>>>0];case"i32":return B()[a>>>2>>>0];case"i64":return P[a>>>3];case"float":return ve()[a>>>2>>>0];case"double":return Re()[a>>>3>>>0];case"*":return ee()[a>>>2>>>0];default:rt(`invalid type for getValue: ${u}`)}},r.UTF8ToString=Se,r.stringToUTF8=Rt,r.lengthBytesUTF8=_n,(function a(){if(0<qt)Vt=a;else if(l)t(r),lr();else{for(;0<Qr.length;)Qr.shift()(r);0<qt?Vt=a:(r.calledRun=!0,de||(lr(),t(r)))}})(),r.PTR_SIZE=4,n}),up=vi,lo=globalThis.self?.name?.startsWith("em-pthread"),lo&&vi()}),xi,po,Ne,lp,vr,co,ho,Si,fo,ki,dp,Ti,pp,Ia=V(()=>{"use strict";Ca(),xi=typeof location>"u"?void 0:location.origin,po=()=>import.meta.url?.startsWith("file:")?new URL(new URL("ort.bundle.min.mjs",import.meta.url).href,xi).href:import.meta.url,Ne=po(),lp=()=>{if(Ne&&!Ne.startsWith("blob:"))return Ne.substring(0,Ne.lastIndexOf("/")+1)},vr=(e,t)=>{try{let i=t??Ne;return(i?new URL(e,i):new URL(e)).origin===xi}catch{return!1}},co=(e,t)=>{let i=t??Ne;try{return(i?new URL(e,i):new URL(e)).href}catch{return}},ho=(e,t)=>`${t??"./"}${e}`,Si=async e=>{let t=await(await fetch(e,{credentials:"same-origin"})).blob();return URL.createObjectURL(t)},fo=async e=>(await import(e)).default,ki=(ny(),Dr(np)).default,dp=async()=>{if(!Ne)throw new Error("Failed to load proxy worker: cannot determine the script source URL.");if(vr(Ne))return[void 0,ki()];let e=await Si(Ne);return[e,ki(e)]},Ti=(sy(),Dr(op)).default,pp=async(e,t,i)=>{if(!e&&!t&&Ti&&Ne&&vr(Ne))return[void 0,Ti];{let r="ort-wasm-simd-threaded.jsep.mjs",n=e??co(r,t),o=i&&n&&!vr(n,t),s=o?await Si(n):n??ho(r,t);return[o?s:void 0,await fo(s)]}}}),Ci,xr,Kt,Ii,mo,go,Ea,ke,Et=V(()=>{"use strict";Ia(),xr=!1,Kt=!1,Ii=!1,mo=()=>{if(typeof SharedArrayBuffer>"u")return!1;try{return typeof MessageChannel<"u"&&new MessageChannel().port1.postMessage(new SharedArrayBuffer(1)),WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,5,4,1,3,1,1,10,11,1,9,0,65,0,254,16,2,0,26,11]))}catch{return!1}},go=()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,10,30,1,28,0,65,0,253,15,253,12,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,253,186,1,26,11]))}catch{return!1}},Ea=async e=>{if(xr)return Promise.resolve();if(Kt)throw new Error("multiple calls to 'initializeWebAssembly()' detected.");if(Ii)throw new Error("previous call to 'initializeWebAssembly()' failed.");Kt=!0;let t=e.initTimeout,i=e.numThreads;if(!go())throw new Error("WebAssembly SIMD is not supported in the current environment.");let r=mo();i>1&&!r&&(typeof self<"u"&&!self.crossOriginIsolated&&console.warn("env.wasm.numThreads is set to "+i+", but this will not work unless you enable crossOriginIsolated mode. See https://web.dev/cross-origin-isolation-guide/ for more info."),console.warn("WebAssembly multi-threading is not supported in the current environment. Falling back to single-threading."),e.numThreads=i=1);let n=e.wasmPaths,o=typeof n=="string"?n:void 0,s=n?.mjs,l=s?.href??s,d=n?.wasm,c=d?.href??d,m=e.wasmBinary,[g,y]=await pp(l,o,i>1),w=!1,_=[];if(t>0&&_.push(new Promise($=>{setTimeout(()=>{w=!0,$()},t)})),_.push(new Promise(($,S)=>{let v={numThreads:i};if(m)v.wasmBinary=m;else if(c||o)v.locateFile=b=>c??o+b;else if(l&&l.indexOf("blob:")!==0)v.locateFile=b=>new URL(b,l).href;else if(g){let b=lp();b&&(v.locateFile=k=>b+k)}y(v).then(b=>{Kt=!1,xr=!0,Ci=b,$(),g&&URL.revokeObjectURL(g)},b=>{Kt=!1,Ii=!0,S(b)})})),await Promise.race(_),w)throw new Error(`WebAssembly backend initializing failed due to timeout: ${t}ms`)},ke=()=>{if(xr&&Ci)return Ci;throw new Error("WebAssembly is not initialized yet.")}}),Ee,Ur,me,za=V(()=>{"use strict";Et(),Ee=(e,t)=>{let i=ke(),r=i.lengthBytesUTF8(e)+1,n=i._malloc(r);return i.stringToUTF8(e,n,r),t.push(n),n},Ur=(e,t,i,r)=>{if(typeof e=="object"&&e!==null){if(i.has(e))throw new Error("Circular reference in options");i.add(e)}Object.entries(e).forEach(([n,o])=>{let s=t?t+n:n;if(typeof o=="object")Ur(o,s+".",i,r);else if(typeof o=="string"||typeof o=="number")r(s,o.toString());else if(typeof o=="boolean")r(s,o?"1":"0");else throw new Error(`Can't handle extra config type: ${typeof o}`)})},me=e=>{let t=ke(),i=t.stackSave();try{let r=t.PTR_SIZE,n=t.stackAlloc(2*r);t._OrtGetLastError(n,n+r);let o=Number(t.getValue(n,r===4?"i32":"i64")),s=t.getValue(n+r,"*"),l=s?t.UTF8ToString(s):"";throw new Error(`${e} ERROR_CODE: ${o}, ERROR_MESSAGE: ${l}`)}finally{t.stackRestore(i)}}}),cp,oy=V(()=>{"use strict";Et(),za(),cp=e=>{let t=ke(),i=0,r=[],n=e||{};try{if(e?.logSeverityLevel===void 0)n.logSeverityLevel=2;else if(typeof e.logSeverityLevel!="number"||!Number.isInteger(e.logSeverityLevel)||e.logSeverityLevel<0||e.logSeverityLevel>4)throw new Error(`log serverity level is not valid: ${e.logSeverityLevel}`);if(e?.logVerbosityLevel===void 0)n.logVerbosityLevel=0;else if(typeof e.logVerbosityLevel!="number"||!Number.isInteger(e.logVerbosityLevel))throw new Error(`log verbosity level is not valid: ${e.logVerbosityLevel}`);e?.terminate===void 0&&(n.terminate=!1);let o=0;return e?.tag!==void 0&&(o=Ee(e.tag,r)),i=t._OrtCreateRunOptions(n.logSeverityLevel,n.logVerbosityLevel,!!n.terminate,o),i===0&&me("Can't create run options."),e?.extra!==void 0&&Ur(e.extra,"",new WeakSet,(s,l)=>{let d=Ee(s,r),c=Ee(l,r);t._OrtAddRunConfigEntry(i,d,c)!==0&&me(`Can't set a run config entry: ${s} - ${l}.`)}),[i,r]}catch(o){throw i!==0&&t._OrtReleaseRunOptions(i),r.forEach(s=>t._free(s)),o}}}),yo,_o,wo,bo,hp,uy=V(()=>{"use strict";Et(),za(),yo=e=>{switch(e){case"disabled":return 0;case"basic":return 1;case"extended":return 2;case"all":return 99;default:throw new Error(`unsupported graph optimization level: ${e}`)}},_o=e=>{switch(e){case"sequential":return 0;case"parallel":return 1;default:throw new Error(`unsupported execution mode: ${e}`)}},wo=e=>{e.extra||(e.extra={}),e.extra.session||(e.extra.session={});let t=e.extra.session;t.use_ort_model_bytes_directly||(t.use_ort_model_bytes_directly="1"),e.executionProviders&&e.executionProviders.some(i=>(typeof i=="string"?i:i.name)==="webgpu")&&(e.enableMemPattern=!1)},bo=(e,t,i)=>{for(let r of t){let n=typeof r=="string"?r:r.name;switch(n){case"webnn":if(n="WEBNN",typeof r!="string"){let s=r?.deviceType;if(s){let l=Ee("deviceType",i),d=Ee(s,i);ke()._OrtAddSessionConfigEntry(e,l,d)!==0&&me(`Can't set a session config entry: 'deviceType' - ${s}.`)}}break;case"webgpu":if(n="JS",typeof r!="string"){let s=r;if(s?.preferredLayout){if(s.preferredLayout!=="NCHW"&&s.preferredLayout!=="NHWC")throw new Error(`preferredLayout must be either 'NCHW' or 'NHWC': ${s.preferredLayout}`);let l=Ee("preferredLayout",i),d=Ee(s.preferredLayout,i);ke()._OrtAddSessionConfigEntry(e,l,d)!==0&&me(`Can't set a session config entry: 'preferredLayout' - ${s.preferredLayout}.`)}}break;case"wasm":case"cpu":continue;default:throw new Error(`not supported execution provider: ${n}`)}let o=Ee(n,i);ke()._OrtAppendExecutionProvider(e,o)!==0&&me(`Can't append execution provider: ${n}.`)}},hp=e=>{let t=ke(),i=0,r=[],n=e||{};wo(n);try{let o=yo(n.graphOptimizationLevel??"all"),s=_o(n.executionMode??"sequential"),l=typeof n.logId=="string"?Ee(n.logId,r):0,d=n.logSeverityLevel??2;if(!Number.isInteger(d)||d<0||d>4)throw new Error(`log serverity level is not valid: ${d}`);let c=n.logVerbosityLevel??0;if(!Number.isInteger(c)||c<0||c>4)throw new Error(`log verbosity level is not valid: ${c}`);let m=typeof n.optimizedModelFilePath=="string"?Ee(n.optimizedModelFilePath,r):0;if(i=t._OrtCreateSessionOptions(o,!!n.enableCpuMemArena,!!n.enableMemPattern,s,!!n.enableProfiling,0,l,d,c,m),i===0&&me("Can't create session options."),n.executionProviders&&bo(i,n.executionProviders,r),n.enableGraphCapture!==void 0){if(typeof n.enableGraphCapture!="boolean")throw new Error(`enableGraphCapture must be a boolean value: ${n.enableGraphCapture}`);let g=Ee("enableGraphCapture",r),y=Ee(n.enableGraphCapture.toString(),r);t._OrtAddSessionConfigEntry(i,g,y)!==0&&me(`Can't set a session config entry: 'enableGraphCapture' - ${n.enableGraphCapture}.`)}if(n.freeDimensionOverrides)for(let[g,y]of Object.entries(n.freeDimensionOverrides)){if(typeof g!="string")throw new Error(`free dimension override name must be a string: ${g}`);if(typeof y!="number"||!Number.isInteger(y)||y<0)throw new Error(`free dimension override value must be a non-negative integer: ${y}`);let w=Ee(g,r);t._OrtAddFreeDimensionOverride(i,w,y)!==0&&me(`Can't set a free dimension override: ${g} - ${y}.`)}return n.extra!==void 0&&Ur(n.extra,"",new WeakSet,(g,y)=>{let w=Ee(g,r),_=Ee(y,r);t._OrtAddSessionConfigEntry(i,w,_)!==0&&me(`Can't set a session config entry: ${g} - ${y}.`)}),[i,r]}catch(o){throw i!==0&&t._OrtReleaseSessionOptions(i)!==0&&me("Can't release session options."),r.forEach(s=>t._free(s)),o}}}),Mt,St,kt,Aa,Wr,Oa,Ra,pa,ie=V(()=>{"use strict";Mt=e=>{switch(e){case"int8":return 3;case"uint8":return 2;case"bool":return 9;case"int16":return 5;case"uint16":return 4;case"int32":return 6;case"uint32":return 12;case"float16":return 10;case"float32":return 1;case"float64":return 11;case"string":return 8;case"int64":return 7;case"uint64":return 13;case"int4":return 22;case"uint4":return 21;default:throw new Error(`unsupported data type: ${e}`)}},St=e=>{switch(e){case 3:return"int8";case 2:return"uint8";case 9:return"bool";case 5:return"int16";case 4:return"uint16";case 6:return"int32";case 12:return"uint32";case 10:return"float16";case 1:return"float32";case 11:return"float64";case 8:return"string";case 7:return"int64";case 13:return"uint64";case 22:return"int4";case 21:return"uint4";default:throw new Error(`unsupported data type: ${e}`)}},kt=(e,t)=>{let i=[-1,4,1,1,2,2,4,8,-1,1,2,8,4,8,-1,-1,-1,-1,-1,-1,-1,.5,.5][e],r=typeof t=="number"?t:t.reduce((n,o)=>n*o,1);return i>0?Math.ceil(r*i):void 0},Aa=e=>{switch(e){case"float16":return typeof Float16Array<"u"&&Float16Array.from?Float16Array:Uint16Array;case"float32":return Float32Array;case"uint8":return Uint8Array;case"int8":return Int8Array;case"uint16":return Uint16Array;case"int16":return Int16Array;case"int32":return Int32Array;case"bool":return Uint8Array;case"float64":return Float64Array;case"uint32":return Uint32Array;case"int64":return BigInt64Array;case"uint64":return BigUint64Array;default:throw new Error(`unsupported type: ${e}`)}},Wr=e=>{switch(e){case"verbose":return 0;case"info":return 1;case"warning":return 2;case"error":return 3;case"fatal":return 4;default:throw new Error(`unsupported logging level: ${e}`)}},Oa=e=>e==="float32"||e==="float16"||e==="int32"||e==="int64"||e==="uint32"||e==="uint8"||e==="bool"||e==="uint4"||e==="int4",Ra=e=>e==="float32"||e==="float16"||e==="int32"||e==="int64"||e==="uint32"||e==="uint64"||e==="int8"||e==="uint8"||e==="bool"||e==="uint4"||e==="int4",pa=e=>{switch(e){case"none":return 0;case"cpu":return 1;case"cpu-pinned":return 2;case"texture":return 3;case"gpu-buffer":return 4;case"ml-tensor":return 5;default:throw new Error(`unsupported data location: ${e}`)}}}),Ba,fp=V(()=>{"use strict";Ca(),Ba=async e=>{if(typeof e=="string"){let t=await fetch(e);if(!t.ok)throw new Error(`failed to load external data file: ${e}`);let i=t.headers.get("Content-Length"),r=i?parseInt(i,10):0;if(r<1073741824)return new Uint8Array(await t.arrayBuffer());{if(!t.body)throw new Error(`failed to load external data file: ${e}, no response body.`);let n=t.body.getReader(),o;try{o=new ArrayBuffer(r)}catch(l){if(l instanceof RangeError){let d=Math.ceil(r/65536);o=new WebAssembly.Memory({initial:d,maximum:d}).buffer}else throw l}let s=0;for(;;){let{done:l,value:d}=await n.read();if(l)break;let c=d.byteLength;new Uint8Array(o,s,c).set(d),s+=c}return new Uint8Array(o,0,r)}}else return e instanceof Blob?new Uint8Array(await e.arrayBuffer()):e instanceof Uint8Array?e:new Uint8Array(e)}}),$o,vo,xo,So,Na,ko,he,st=V(()=>{"use strict";ie(),$o=["V","I","W","E","F"],vo=(e,t)=>{console.log(`[${$o[e]},${new Date().toISOString()}]${t}`)},Na=(e,t)=>{xo=e,So=t},ko=(e,t)=>{let i=Wr(e),r=Wr(xo);i>=r&&vo(i,typeof t=="function"?t():t)},he=(...e)=>{So&&ko(...e)}}),Ma,mp=V(()=>{"use strict";ie(),Ma=(e,t)=>new(Aa(t))(e)}),Da=V(()=>{"use strict"}),Ei,Sr,kr,To,Co,zi,ca,Io,gp,ly=V(()=>{"use strict";st(),Da(),Ei=new Map([[64,250],[128,200],[256,200],[512,200],[2048,230],[4096,200],[8192,50],[16384,50],[32768,50],[65536,50],[131072,50],[262144,50],[524288,50],[1048576,50],[2097152,30],[4194304,20],[8388608,10],[12582912,10],[16777216,10],[26214400,15],[33554432,22],[44236800,2],[58982400,6],[67108864,6],[134217728,6],[167772160,6]]),Sr=[],kr=e=>Math.ceil(Number(e)/16)*16,To=e=>{for(let t=0;t<Sr.length;t++){let i=Sr[t];if(e<=i)return i}return Math.ceil(e/16)*16},Co=1,zi=()=>Co++,ca=async(e,t,i,r)=>{let n=kr(i),o=e.device.createBuffer({size:n,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ});try{let s=e.getCommandEncoder();e.endComputePass(),s.copyBufferToBuffer(t,0,o,0,n),e.flush(),await o.mapAsync(GPUMapMode.READ);let l=o.getMappedRange();if(r){let d=r();return d.set(new Uint8Array(l,0,i)),d}else return new Uint8Array(l.slice(0,i))}finally{o.destroy()}},Io=class{constructor(e){this.backend=e,this.storageCache=new Map,this.freeBuffers=new Map,this.freeUniformBuffers=new Map,this.buffersPending=[],this.capturedPendingBuffers=new Map;for(let[t]of Ei)Sr.push(t),this.freeBuffers.set(t,[]),this.freeUniformBuffers.set(t,[]);this.sessionCount=0}upload(e,t){let i=t.buffer,r=t.byteOffset,n=t.byteLength,o=kr(n),s=this.storageCache.get(e);if(!s)throw new Error("gpu data for uploading does not exist");if(Number(s.originalSize)!==n)throw new Error(`inconsistent data size. gpu data size=${s.originalSize}, data size=${n}`);let l=this.backend.device.createBuffer({mappedAtCreation:!0,size:o,usage:GPUBufferUsage.MAP_WRITE|GPUBufferUsage.COPY_SRC}),d=l.getMappedRange();new Uint8Array(d).set(new Uint8Array(i,r,n)),l.unmap();let c=this.backend.device.createCommandEncoder();c.copyBufferToBuffer(l,0,s.gpuData.buffer,0,o),this.backend.device.queue.submit([c.finish()]),l.destroy(),he("verbose",()=>`[WebGPU] GpuDataManager.upload(id=${e})`)}memcpy(e,t){let i=this.storageCache.get(e);if(!i)throw new Error("source gpu data for memcpy does not exist");let r=this.storageCache.get(t);if(!r)throw new Error("destination gpu data for memcpy does not exist");if(i.originalSize!==r.originalSize)throw new Error("inconsistent source and destination gpu data size");let n=kr(i.originalSize),o=this.backend.getCommandEncoder();this.backend.endComputePass(),o.copyBufferToBuffer(i.gpuData.buffer,0,r.gpuData.buffer,0,n)}registerExternalBuffer(e,t,i){let r;if(i){if(r=i[0],e===i[1])return he("verbose",()=>`[WebGPU] GpuDataManager.registerExternalBuffer(size=${t}) => id=${r}, buffer is the same, skip.`),r;if(this.backend.capturedCommandList.has(this.backend.currentSessionId))throw new Error(`Registering a different external buffer under graph capture mode is not supported yet.
             Please use the previous external buffer!`)}else r=zi();return this.storageCache.set(r,{gpuData:{id:r,type:0,buffer:e},originalSize:t}),he("verbose",()=>`[WebGPU] GpuDataManager.registerExternalBuffer(size=${t}) => id=${r}, registered.`),r}unregisterExternalBuffer(e){e!==void 0&&(this.storageCache.delete(e),he("verbose",()=>`[WebGPU] GpuDataManager.unregisterExternalBuffer() => id=${e}`))}create(e,t=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST){let i=To(e),r,n=(t&GPUBufferUsage.STORAGE)===GPUBufferUsage.STORAGE,o=(t&GPUBufferUsage.UNIFORM)===GPUBufferUsage.UNIFORM;if(n||o){let l=(n?this.freeBuffers:this.freeUniformBuffers).get(i);l?l.length>0?r=l.pop():r=this.backend.device.createBuffer({size:i,usage:t}):r=this.backend.device.createBuffer({size:i,usage:t})}else r=this.backend.device.createBuffer({size:i,usage:t});let s={id:zi(),type:0,buffer:r};return this.storageCache.set(s.id,{gpuData:s,originalSize:Number(e)}),he("verbose",()=>`[WebGPU] GpuDataManager.create(size=${e}) => id=${s.id}`),s}get(e){return this.storageCache.get(e)?.gpuData}release(e){let t=typeof e=="bigint"?Number(e):e,i=this.storageCache.get(t);if(!i){if(this.storageCache.size===0)return 0;throw new Error("releasing data does not exist")}return he("verbose",()=>`[WebGPU] GpuDataManager.release(id=${t}), gpuDataId=${i.gpuData.id}`),this.storageCache.delete(t),this.buffersPending.push(i.gpuData.buffer),i.originalSize}async download(e,t){let i=this.storageCache.get(Number(e));if(!i)throw new Error("data does not exist");await ca(this.backend,i.gpuData.buffer,i.originalSize,t)}refreshPendingBuffers(){if(this.buffersPending.length!==0)if(this.backend.sessionStatus==="default"){for(let e of this.buffersPending){let t=Ei.get(e.size);if((e.usage&GPUBufferUsage.STORAGE)===GPUBufferUsage.STORAGE){let i=this.freeBuffers.get(e.size)||[];t===void 0||i.length>=t?e.destroy():i.push(e)}else if((e.usage&GPUBufferUsage.UNIFORM)===GPUBufferUsage.UNIFORM){let i=this.freeUniformBuffers.get(e.size)||[];t===void 0||i.length>=t?e.destroy():i.push(e)}else e.destroy()}this.buffersPending=[]}else{let e=this.capturedPendingBuffers.get(this.backend.currentSessionId);e||(e=[],this.capturedPendingBuffers.set(this.backend.currentSessionId,e));for(let t of this.buffersPending)e.push(t);this.buffersPending=[]}}dispose(){this.freeBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.freeUniformBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.storageCache.forEach(e=>{e.gpuData.buffer.destroy()}),this.capturedPendingBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.storageCache=new Map,this.freeBuffers=new Map,this.freeUniformBuffers=new Map,this.capturedPendingBuffers=new Map}onCreateSession(){this.sessionCount+=1}onReleaseSession(e){let t=this.capturedPendingBuffers.get(e);t&&(t.forEach(i=>{i.destroy()}),this.capturedPendingBuffers.delete(e)),this.sessionCount-=1,this.sessionCount===0&&(he("warning",()=>"[WebGPU] Clearing webgpu buffer cache"),this.storageCache.forEach(i=>{i.gpuData.buffer.destroy()}),this.storageCache=new Map)}},gp=(...e)=>new Io(...e)}),Eo,ge,$e=V(()=>{"use strict";Eo=class{constructor(e){Object.assign(this,e)}get cacheKey(){return this.key||(this.key=Object.getOwnPropertyNames(this).sort().map(e=>`${this[e]}`).join(";")),this.key}},ge=e=>new Eo(e)}),zo,Ut,O,qr,yp,_p,wp,ue=V(()=>{"use strict";zo=class{static calcMatMulShape(e,t){return e[1]!==t[0]?void 0:[e[0],t[1]]}},Ut=class{static calcShape(e,t,i=!1){let r=e.length,n=t.length;if(r===0)return t;if(n===0)return e;let o=Math.max(e.length,t.length),s=new Array(o);if(i){if(r<2||n<2)return;let l=zo.calcMatMulShape([e[r-2],e[r-1]],[t[n-2],t[n-1]]);if(l===void 0)return;[s[o-2],s[o-1]]=l}for(let l=i?3:1;l<=o;l++){let d=r-l<0?1:e[r-l],c=n-l<0?1:t[n-l];if(d!==c&&d>1&&c>1)return;let m=Math.max(d,c);if(d&&c)s[o-l]=Math.max(d,c);else{if(m>1)return;s[o-l]=0}}return s}static isValidBroadcast(e,t){let i=e.length,r=t.length;if(i>r)return!1;for(let n=1;n<=i;n++)if(e[i-n]!==1&&e[i-n]!==t[r-n])return!1;return!0}},O=class Nr{static size(t){return Nr.getSizeFromDimensionRange(t,0,t.length)}static convertShape(t,i=4){let r=t.length;if(r===0)return[];let n=new Array(r),o=r-1;for(;o>=0;){if(t[o]%i===0){n[o]=t[o]/i;break}if(i%t[o]!==0)throw new Error("cannot convert shape");n[o]=1,i/=t[o],o--}for(o--;o>=0;o--)n[o]=t[o];return n}static sizeFromDimension(t,i){if(i<0||i>t.length)throw new Error(`invalid dimension of ${i} for sizeFromDimension as Tensor has ${t.length} dimensions.`);return Nr.getSizeFromDimensionRange(t,i,t.length)}static sizeToDimension(t,i){if(i<0||i>t.length)throw new Error(`invalid dimension of ${i} for sizeToDimension as Tensor has ${t.length} dimensions.`);return Nr.getSizeFromDimensionRange(t,0,i)}static getSizeFromDimensionRange(t,i,r){let n=1;for(let o=i;o<r;o++){if(t[o]<0)throw new Error("cannot get valid size from specified dimension range. Most likely the range contains negative values in them.");n*=Number(t[o])}return n}static computeStrides(t){let i=t.length;if(i===0)return[];if(i===1)return[1];let r=new Array(i);r[i-1]=1,r[i-2]=t[i-1];for(let n=i-3;n>=0;--n)r[n]=r[n+1]*t[n+1];return r}static normalizeAxis(t,i){if(t<-i&&t>=i)throw new Error("unsupported axis for this operation.");return t<0?t+i:t}static normalizeAxes(t,i){return t.map(r=>this.normalizeAxis(r,i??t.length))}static sortBasedOnPerm(t,i){return i?i.map(r=>t[r]):t.slice().reverse()}static padShape(t,i){let r=t.length;return t.map((n,o)=>n+i[o]+i[o+r])}static areEqual(t,i){return t.length!==i.length?!1:t.every((r,n)=>r===i[n])}},qr=class ir{static adjustPoolAttributes(t,i,r,n,o,s){if(!t&&r.length!==i.length-2)throw new Error("length of specified kernel shapes should be 2 less than length of input dimensions");if(t)for(let l=0;l<i.length-2;l++)l>=r.length?r.push(i[l+2]):r[l]=i[l+2];for(let l=0;l<r.length;l++)if(l<n.length){if(n[l]<0)throw new Error("strides should be greater than or equal to 1")}else n.push(1);for(let l=0;l<r.length;l++)if(l<o.length){if(o[l]<0)throw new Error("dilations should be greater than or equal to 1")}else o.push(1);for(let l=0;l<r.length*2;l++)if(l<s.length){if(s[l]<0)throw new Error("pad should be greater than or equal to 1")}else s.push(0);for(let l=0;l<r.length;l++){if(r[l]<=0)throw new Error("kernel shapes need to be greater than 0");if(s[l]>=r[l]||s[l+r.length]>=r[l])throw new Error("pads should be smaller than kernel")}}static adjustPadsBasedOnAutoPad(t,i,r,n,o,s,l){if(l){if(o.length!==2*(t.length-2))throw new Error("length of pads should be twice the length of data dimensions");if(i.length!==t.length-2)throw new Error("length of strides should be the length of data dimensions");if(n.length!==t.length-2)throw new Error("length of kernel shapes should be the length of data dimensions");for(let d=0;d<t.length-2;d++)ir.adjustPadAndReturnShape(t[d+(s?1:2)],i[d],r[d],n[d],o,d,d+t.length-2,l)}}static computePoolOutputShape(t,i,r,n,o,s,l){if(i.length<=0)throw new Error("input shape must be of size greater than 0");let d=[i[0],i[1]];return ir.computeShapeHelper(t,i,d,r,n,o,s,l),d}static computeConvOutputShape(t,i,r,n,o,s,l){if(t.length<=0||i.length<=0)throw new Error("invalid input tensor dims or invalid filter tensor dims");let d=[t[0],i[0]];return ir.computeShapeHelper(!1,t,d,r,n,o,s,l),d}static computeShapeHelper(t,i,r,n,o,s,l,d){if(t)for(let c=0;c<i.length-2;c++)r.push(1);else for(let c=0;c<i.length-2;c++)r.push(ir.adjustPadAndReturnShape(i[c+2],n[c],o[c],s[c],l,c,c+i.length-2,d))}static adjustPadAndReturnShape(t,i,r,n,o,s,l,d){let c=r*(n-1)+1;if(d&&d!=="NOTSET")switch(d){case"VALID":return o[s]=0,o[l]=0,Math.floor((t-c)/i+1);case"SAME_LOWER":case"SAME_UPPER":if(r!==1)throw new Error("Dilation not supported for SAME_UPPER or SAME_LOWER");{let m=((t+i-1)/i-1)*i+n-t;return o[s]=Math.floor(d==="SAME_LOWER"?(m+1)/2:m/2),o[l]=m-o[s],Math.floor((t+m-n)/i+1)}default:throw new Error("Unsupported AutoPad type")}else return Math.floor((t+o[s]+o[l]-c)/i+1)}},yp=class{static getShapeOfGemmResult(e,t,i,r,n){if(e.length!==2||i.length!==2)throw new Error("shape need to be of size 2");let o,s,l;t?(o=e[1],s=e[0]):(o=e[0],s=e[1]);let d=-1;if(r?(l=i[0],d=1):(l=i[1],d=0),i[d]!==s)throw new Error("dimension mismatch");if(o<=0||l<=0||s<=0)throw new Error("invalid shape specified");if(n&&!Ut.isValidBroadcast(n,[o,l]))throw new Error("gemm: invalid bias shape for broadcast");return[o,l,s]}},_p=-34028234663852886e22,wp=34028234663852886e22}),Wt,Tr,Te,ze,X,be,ha,Pt,mt,Z,Qt,N,Q,bp,Pa,Ao,$p,le=V(()=>{"use strict";ie(),ue(),Wt=64,Tr=(e,t)=>{if(t===3)throw new Error("vec3 has same alignment as vec4, use vec4 instead");switch(Number(e)){case 10:return t>1?`vec${t}<f16>`:"f16";case 1:return t>1?`vec${t}<f32>`:"f32";case 6:return t>1?`vec${t}<i32>`:"i32";case 12:return t>1?`vec${t}<u32>`:"u32";case 7:if(t>1)throw new Error("currently not supported vecX of uint64 yet");return["vec2<u32>","i32"];case 13:if(t>1)throw new Error("currently not supported vecX of uint64 yet");return["vec2<u32>","u32"];case 9:if(t!==4)throw new Error("bool must be vec4");return["u32","vec4<bool>"];case 22:return"i32";case 21:return"u32";default:throw new Error(`Unknown data type: ${e}`)}},Te=(e,t=1)=>{let i=Tr(e,t);return typeof i=="string"?i:i[0]},ze=(e,t=1)=>{let i=Tr(e,t);return typeof i=="string"?i:i[1]},X=(...e)=>{let t=[];return e.forEach(i=>{i.length!==0&&t.push({type:12,data:i},{type:12,data:O.computeStrides(i)})}),t},be=e=>e%4===0?4:e%2===0?2:1,ha=(e="f32",t,i="0")=>!t||t===1?`${e}(${i})`:`vec${t}<${e}>(${i})`,Pt=(e,t,i)=>e==="f32"?i:t===1?`f32(${i})`:`vec${t}<f32>(${i})`,mt=(e,t)=>t===4?`(${e}.x + ${e}.y + ${e}.z + ${e}.w)`:t===2?`(${e}.x + ${e}.y)`:t===3?`(${e}.x + ${e}.y + ${e}.z)`:e,Z=(e,t,i,r)=>e.startsWith("uniforms.")&&i>4?typeof t=="string"?r==="f16"?`${e}[(${t}) / 8][(${t}) % 8 / 4][(${t}) % 8 % 4]`:`${e}[(${t}) / 4][(${t}) % 4]`:r==="f16"?`${e}[${Math.floor(t/8)}][${Math.floor(t%8/4)}][${t%8%4}]`:`${e}[${Math.floor(t/4)}][${t%4}]`:i>1?`${e}[${t}]`:e,Qt=(e,t,i,r,n)=>{let o=typeof i=="number",s=o?i:i.length,l=[...new Array(s).keys()],d=s<2?"u32":s<=4?`vec${s}<u32>`:`array<u32, ${s}>`,c=Tr(t,n),m=typeof c=="string"?c:c[1],g=typeof c=="string"?c:c[0],y={indices:d,value:m,storage:g,tensor:t},w=U=>typeof U=="string"?U:`${U}u`,_={offsetToIndices:!1,indicesToOffset:!1,broadcastedIndicesToOffset:!1,set:!1,setByIndices:!1,get:!1,getByIndices:!1},$=o?"uniforms.":"",S=`${$}${e}_shape`,v=`${$}${e}_strides`,b="";for(let U=0;U<s-1;U++)b+=`
    let dim${U} = current / ${Z(v,U,s)};
    let rest${U} = current % ${Z(v,U,s)};
    indices[${U}] = dim${U};
    current = rest${U};
    `;b+=`indices[${s-1}] = current;`;let k=s<2?"":`
  fn o2i_${e}(offset: u32) -> ${y.indices} {
    var indices: ${y.indices};
    var current = offset;
    ${b}
    return indices;
  }`,C=U=>(_.offsetToIndices=!0,s<2?U:`o2i_${e}(${U})`),I=[];if(s>=2)for(let U=s-1;U>=0;U--)I.push(`${Z(v,U,s)} * (indices[${U}])`);let E=s<2?"":`
  fn i2o_${e}(indices: ${y.indices}) -> u32 {
    return ${I.join("+")};
  }`,z=U=>(_.indicesToOffset=!0,s<2?U:`i2o_${e}(${U})`),M=(...U)=>s===0?"0u":`${y.indices}(${U.map(w).join(",")})`,W=(U,L)=>s<2?`${U}`:`${Z(U,L,s)}`,H=(U,L,B)=>s<2?`${U}=${B};`:`${Z(U,L,s)}=${B};`,Y={},te=(U,L)=>{_.broadcastedIndicesToOffset=!0;let B=`${L.name}broadcastedIndicesTo${e}Offset`;if(B in Y)return`${B}(${U})`;let ee=[];for(let ve=s-1;ve>=0;ve--){let Re=L.indicesGet("outputIndices",ve+L.rank-s);ee.push(`${W(v,ve)} * (${Re} % ${W(S,ve)})`)}return Y[B]=`fn ${B}(outputIndices: ${L.type.indices}) -> u32 {
             return ${ee.length>0?ee.join("+"):"0u"};
           }`,`${B}(${U})`},P=(U,L)=>(()=>{if(y.storage===y.value)return`${e}[${U}]=${L};`;if(y.storage==="vec2<u32>"&&y.value==="i32")return`${e}[${U}]=vec2<u32>(u32(${L}), select(0u, 0xFFFFFFFFu, ${L} < 0));`;if(y.storage==="vec2<u32>"&&y.value==="u32")return`${e}[${U}]=vec2<u32>(u32(${L}), 0u);`;if(y.storage==="u32"&&y.value==="vec4<bool>")return`${e}[${U}]=dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(${L}));`;throw new Error(`not supported combination of storage type ${y.storage} and value type ${y.value} yet`)})(),j=U=>(()=>{if(y.storage===y.value)return`${e}[${U}]`;if(y.storage==="vec2<u32>"&&y.value==="i32")return`i32(${e}[${U}].x)`;if(y.storage==="vec2<u32>"&&y.value==="u32")return`u32(${e}[${U}].x)`;if(y.storage==="u32"&&y.value==="vec4<bool>")return`vec4<bool>(bool(${e}[${U}] & 0xFFu), bool(${e}[${U}] & 0xFF00u), bool(${e}[${U}] & 0xFF0000u), bool(${e}[${U}] & 0xFF000000u))`;throw new Error(`not supported combination of storage type ${y.storage} and value type ${y.value} yet`)})(),re=s<2?"":`
  fn get_${e}ByIndices(indices: ${y.indices}) -> ${m} {
    return ${j(`i2o_${e}(indices)`)};
  }`,F=s<2?"":(()=>{let U=l.map(B=>`d${B}: u32`).join(", "),L=l.map(B=>`d${B}`).join(", ");return`
  fn get_${e}(${U}) -> ${m} {
    return get_${e}ByIndices(${M(L)});
  }`})(),de=(...U)=>{if(U.length!==s)throw new Error(`indices length must be ${s}`);let L=U.map(w).join(",");return s===0?j("0u"):s===1?j(L[0]):(_.get=!0,_.getByIndices=!0,_.indicesToOffset=!0,`get_${e}(${L})`)},pe=U=>s<2?j(U):(_.getByIndices=!0,_.indicesToOffset=!0,`get_${e}ByIndices(${U})`),K=s<2?"":`
  fn set_${e}ByIndices(indices: ${y.indices}, value: ${m}) {
    ${P(`i2o_${e}(indices)`,"value")}
  }`,ce=s<2?"":(()=>{let U=l.map(B=>`d${B}: u32`).join(", "),L=l.map(B=>`d${B}`).join(", ");return`
  fn set_${e}(${U}, value: ${m}) {
    set_${e}ByIndices(${M(L)}, value);
  }`})();return{impl:()=>{let U=[],L=!1;return _.offsetToIndices&&(U.push(k),L=!0),_.indicesToOffset&&(U.push(E),L=!0),_.broadcastedIndicesToOffset&&(Object.values(Y).forEach(B=>U.push(B)),L=!0),_.set&&(U.push(ce),L=!0),_.setByIndices&&(U.push(K),L=!0),_.get&&(U.push(F),L=!0),_.getByIndices&&(U.push(re),L=!0),!o&&L&&U.unshift(`const ${S} = ${y.indices}(${i.join(",")});`,`const ${v} = ${y.indices}(${O.computeStrides(i).join(",")});`),U.join(`
`)},type:y,offsetToIndices:C,indicesToOffset:z,broadcastedIndicesToOffset:te,indices:M,indicesGet:W,indicesSet:H,set:(...U)=>{if(U.length!==s+1)throw new Error(`indices length must be ${s}`);let L=U[s];if(typeof L!="string")throw new Error("value must be string");let B=U.slice(0,s).map(w).join(",");return s===0?P("0u",L):s===1?P(B[0],L):(_.set=!0,_.setByIndices=!0,_.indicesToOffset=!0,`set_${e}(${B}, ${L})`)},setByOffset:P,setByIndices:(U,L)=>s<2?P(U,L):(_.setByIndices=!0,_.indicesToOffset=!0,`set_${e}ByIndices(${U}, ${L});`),get:de,getByOffset:j,getByIndices:pe,usage:r,name:e,strides:v,shape:S,rank:s}},N=(e,t,i,r=1)=>Qt(e,t,i,"input",r),Q=(e,t,i,r=1)=>Qt(e,t,i,"output",r),bp=(e,t,i)=>Qt(e,t,i,"atomicOutput",1),Pa=(e,t,i,r=1)=>Qt(e,t,i,"internal",r),Ao=class{constructor(e,t){this.normalizedDispatchGroup=e,this.limits=t,this.internalVariables=[],this.variables=[],this.uniforms=[],this.variableIndex=0}guardAgainstOutOfBoundsWorkgroupSizes(e){return`if (global_idx >= ${typeof e=="number"?`${e}u`:e}) { return; }`}mainStart(e=Wt){let t=typeof e=="number"?e:e[0],i=typeof e=="number"?1:e[1],r=typeof e=="number"?1:e[2];if(t>this.limits.maxComputeWorkgroupSizeX||i>this.limits.maxComputeWorkgroupSizeY||r>this.limits.maxComputeWorkgroupSizeZ)throw new Error(`workgroup size [${t}, ${i}, ${r}] exceeds the maximum workgroup size [${this.limits.maxComputeWorkgroupSizeX}, ${this.limits.maxComputeWorkgroupSizeY}, ${this.limits.maxComputeWorkgroupSizeZ}].`);if(t*i*r>this.limits.maxComputeInvocationsPerWorkgroup)throw new Error(`workgroup size [${t}, ${i}, ${r}] exceeds the maximum workgroup invocations ${this.limits.maxComputeInvocationsPerWorkgroup}.`);let n=this.normalizedDispatchGroup[1]===1&&this.normalizedDispatchGroup[2]===1,o=n?`@builtin(global_invocation_id) global_id : vec3<u32>,
    @builtin(workgroup_id) workgroup_id : vec3<u32>,
    @builtin(local_invocation_index) local_idx : u32,
    @builtin(local_invocation_id) local_id : vec3<u32>`:`@builtin(global_invocation_id) global_id : vec3<u32>,
                                             @builtin(local_invocation_id) local_id : vec3<u32>,
    @builtin(local_invocation_index) local_idx : u32,
    @builtin(workgroup_id) workgroup_id : vec3<u32>,
    @builtin(num_workgroups) num_workgroups : vec3<u32>`,s=n?`let global_idx = global_id.x;
         let workgroup_index = workgroup_id.x;`:`let workgroup_index = workgroup_id.z * num_workgroups[0] * num_workgroups[1] +
             workgroup_id.y * num_workgroups[0] + workgroup_id.x;
         let global_idx = workgroup_index * ${t*i*r}u + local_idx;`;return`@compute @workgroup_size(${t}, ${i}, ${r})
  fn main(${o}) {
    ${s}
  `}appendVariableUniforms(e){e.rank!==0&&(e.shape.startsWith("uniforms.")&&this.uniforms.push({name:e.shape.replace("uniforms.",""),type:"u32",length:e.rank}),e.strides.startsWith("uniforms.")&&this.uniforms.push({name:e.strides.replace("uniforms.",""),type:"u32",length:e.rank}))}declareVariable(e,t){if(e.usage==="internal")throw new Error("cannot use internal variable with declareVariable(). use registerInternalVariables() instead.");this.variables.push(e),this.appendVariableUniforms(e);let i=e.usage==="input"?"read":"read_write",r=e.usage==="atomicOutput"?"atomic<i32>":e.type.storage;return`@group(0) @binding(${t}) var<storage, ${i}> ${e.name}: array<${r}>;`}declareVariables(...e){return e.map(t=>this.declareVariable(t,this.variableIndex++)).join(`
`)}registerInternalVariable(e){if(e.usage!=="internal")throw new Error("cannot use input or output variable with registerInternalVariable(). use declareVariables() instead.");this.internalVariables.push(e),this.appendVariableUniforms(e)}registerInternalVariables(...e){return e.forEach(t=>this.registerInternalVariable(t)),this}registerUniform(e,t,i=1){return this.uniforms.push({name:e,type:t,length:i}),this}registerUniforms(e){return this.uniforms=this.uniforms.concat(e),this}uniformDeclaration(){if(this.uniforms.length===0)return"";let e=[];for(let{name:t,type:i,length:r}of this.uniforms)if(r&&r>4)i==="f16"?e.push(`@align(16) ${t}:array<mat2x4<${i}>, ${Math.ceil(r/8)}>`):e.push(`${t}:array<vec4<${i}>, ${Math.ceil(r/4)}>`);else{let n=r==null||r===1?i:`vec${r}<${i}>`;e.push(`${t}:${n}`)}return`
      struct Uniforms { ${e.join(", ")} };
      @group(0) @binding(${this.variableIndex}) var<uniform> uniforms: Uniforms;`}get additionalImplementations(){return this.uniformDeclaration()+this.variables.map(e=>e.impl()).join(`
`)+this.internalVariables.map(e=>e.impl()).join(`
`)}get variablesInfo(){if(this.uniforms.length===0)return;let e=t=>[12,10,1,6][["u32","f16","f32","i32"].indexOf(t)];return this.uniforms.map(t=>[e(t.type),t.length??1])}},$p=(e,t)=>new Ao(e,t)}),Oo,Ai,Ro,Bo,No,Mo,De,vp,xp,gt=V(()=>{"use strict";ie(),ue(),$e(),le(),Oo=(e,t)=>{if(!e||e.length!==1)throw new Error("Transpose requires 1 input.");if(t.length!==0&&t.length!==e[0].dims.length)throw new Error(`perm size ${t.length} does not match input rank ${e[0].dims.length}`)},Ai=(e,t)=>t.length!==0?t:[...new Array(e).keys()].reverse(),Ro=(e,t)=>O.sortBasedOnPerm(e,Ai(e.length,t)),Bo=(e,t,i,r)=>{let n=`fn perm(i: ${r.type.indices}) -> ${i.type.indices} {
    var a: ${i.type.indices};`;for(let o=0;o<t;++o)n+=`a[${e[o]}]=i[${o}];`;return n+="return a;}"},No=(e,t)=>{let i=[],r=[];for(let n=0;n<e.length;++n)e[n]!==1&&i.push(e[n]),e[t[n]]!==1&&r.push(t[n]);return{newShape:i,newPerm:r}},Mo=(e,t)=>{let i=0;for(let r=0;r<e.length;++r)if(t[e[r]]!==1){if(e[r]<i)return!1;i=e[r]}return!0},De=(e,t)=>{let i=e.dataType,r=e.dims.length,n=Ai(r,t),o=Ro(e.dims,n),s=e.dims,l=o,d=r<2||Mo(n,e.dims),c;if(d)return c=_=>{let $=N("input",i,s,4),S=Q("output",i,l,4);return`
  ${_.registerUniform("output_size","u32").declareVariables($,S)}
  ${_.mainStart()}
    ${_.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    output[global_idx] = input[global_idx];
  }`},{name:"TransposeCopy",shaderCache:{inputDependencies:["type"]},getRunData:()=>{let _=O.size(o);return{outputs:[{dims:o,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(_/64/4)},programUniforms:[{type:12,data:Math.ceil(_/4)}]}},getShaderSource:c};let{newShape:m,newPerm:g}=No(e.dims,n),y=O.areEqual(g,[2,3,1]),w=O.areEqual(g,[3,1,2]);if(m.length===2||y||w){s=y?[m[0],m[1]*m[2]]:w?[m[0]*m[1],m[2]]:m,l=[s[1],s[0]];let _=16;return c=$=>{let S=N("a",i,s.length),v=Q("output",i,l.length);return`
  ${$.registerUniform("output_size","u32").declareVariables(S,v)}
  var<workgroup> tile : array<array<${v.type.value}, ${_+1}>, ${_}>;
  ${$.mainStart([_,_,1])}
    let stride = (uniforms.output_shape[1] - 1) / ${_} + 1;
    let workgroup_id_x = workgroup_index % stride;
    let workgroup_id_y = workgroup_index / stride;
    let input_col = workgroup_id_y * ${_}u + local_id.x;
    let input_row = workgroup_id_x * ${_}u + local_id.y;
    if (input_row < uniforms.a_shape[0] && input_col < uniforms.a_shape[1]) {
      tile[local_id.y][local_id.x] = ${S.getByIndices(`${S.type.indices}(input_row, input_col)`)};
    }
    workgroupBarrier();

    let output_col = workgroup_id_x * ${_}u + local_id.x;
    let output_row = workgroup_id_y * ${_}u + local_id.y;
    if (output_row < uniforms.output_shape[0] && output_col < uniforms.output_shape[1]) {
      ${v.setByIndices(`${v.type.indices}(output_row, output_col)`,"tile[local_id.x][local_id.y]")}
    }
  }`},{name:"TransposeShared",shaderCache:{inputDependencies:["type"]},getRunData:()=>{let $=O.size(o);return{outputs:[{dims:o,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(l[1]/_),y:Math.ceil(l[0]/_)},programUniforms:[{type:12,data:$},...X(s,l)]}},getShaderSource:c}}return c=_=>{let $=N("a",i,s.length),S=Q("output",i,l.length);return`
  ${_.registerUniform("output_size","u32").declareVariables($,S)}

  ${Bo(n,r,$,S)}

  ${_.mainStart()}
    ${_.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let indices = ${S.offsetToIndices("global_idx")};
    let aIndices = perm(indices);

    ${S.setByOffset("global_idx",$.getByIndices("aIndices"))}
  }`},{name:"Transpose",shaderCache:{hint:`${t}`,inputDependencies:["rank"]},getRunData:()=>{let _=O.size(o);return{outputs:[{dims:o,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(_/64)},programUniforms:[{type:12,data:_},...X(s,l)]}},getShaderSource:c}},vp=(e,t)=>{Oo(e.inputs,t.perm),e.compute(De(e.inputs[0],t.perm))},xp=e=>ge({perm:e.perm})}),Do,Po,Uo,Wo,qo,Vo,Lo,Go,Ho,Fo,Le,Sp,kp,Tp,Cp,Ip,Ep,zp,Ap,Op,Rp,dy=V(()=>{"use strict";ie(),ue(),le(),Ua(),gt(),Do={max:"select(bestValue, candidate, candidate > bestValue)",min:"select(bestValue, candidate, candidate < bestValue)",mean:"bestValue + candidate",sum:"bestValue + candidate",prod:"bestValue * candidate",sumSquare:"bestValue + candidate * candidate",logSumExp:"bestValue + exp(candidate)",l1:"bestValue + abs(candidate)",l2:"bestValue + candidate * candidate",logSum:"bestValue + candidate"},Po={max:"select(bestValue, candidate, candidate > bestValue)",min:"select(bestValue, candidate, candidate < bestValue)",mean:"bestValue + candidate",sum:"bestValue + candidate",prod:"bestValue * candidate",sumSquare:"bestValue + candidate",logSumExp:"bestValue + candidate",l1:"bestValue + candidate",l2:"bestValue + candidate",logSum:"bestValue + candidate"},Uo={max:"_A[offset]",min:"_A[offset]",mean:"0",sum:"0",prod:"1",sumSquare:"0",logSumExp:"0",l1:"0",l2:"0",logSum:"0"},Wo={max:"bestValue",min:"bestValue",sum:"bestValue",prod:"bestValue",sumSquare:"bestValue",logSumExp:"log(bestValue)",l1:"bestValue",l2:"sqrt(bestValue)",logSum:"log(bestValue)"},qo=(e,t)=>{let i=[];for(let r=t-e;r<t;++r)i.push(r);return i},Vo=(e,t)=>{let i=[],r=e.length;for(let o=0;o<r;o++)t.indexOf(o)===-1&&i.push(e[o]);let n=t.map(o=>e[o]);return[i,n]},Lo=(e,t)=>{let i=e.length+t.length,r=[],n=0;for(let o=0;o<i;o++)t.indexOf(o)===-1?r.push(e[n++]):r.push(1);return r},Go=(e,t)=>{for(let i=0;i<e.length;++i)if(e[e.length-i-1]!==t-1-i)return!1;return!0},Ho=(e,t)=>{let i=[];if(!Go(e,t)){for(let r=0;r<t;++r)e.indexOf(r)===-1&&i.push(r);e.forEach(r=>i.push(r))}return i},Fo=(e,t,i,r,n,o,s)=>{let l=i[0].dims,d=O.size(o),c=O.size(s),m=N("_A",i[0].dataType,l),g=Q("output",n,o),y=64;d===1&&(y=256);let w=`
          var<workgroup> aBestValues : array<f32, ${y}>;
       `,_=$=>`
        ${$.registerUniform("reduceSize","u32").declareVariables(m,g)}
        ${w}
        fn DIV_CEIL(a : u32, b : u32) -> u32 {
          return ((a - 1u) / b + 1u);
         }
         ${$.mainStart(y)}

          let outputIndex = global_idx / ${y};
          let offset = outputIndex * uniforms.reduceSize;

          var bestValue = f32(${Uo[r]});
          let Length = uniforms.reduceSize;
          for (var k = local_idx; k < Length; k = k + ${y}) {
           let candidate = f32(${m.getByOffset("offset + k")});
           bestValue = ${Do[r]};
          }
          aBestValues[local_idx] = bestValue;
          workgroupBarrier();

         var reduceSize = min(Length, ${y}u);
         for (var currentSize = reduceSize / 2u; reduceSize > 1u;
             currentSize = reduceSize / 2u) {
           let interval = DIV_CEIL(reduceSize, 2u);
           if (local_idx < currentSize) {
            let candidate = aBestValues[local_idx + interval];
            bestValue = ${Po[r]};
            aBestValues[local_idx] = bestValue;
           }
           reduceSize = interval;
           workgroupBarrier();
         }

         if (local_idx == 0u) {
          ${g.setByOffset("outputIndex",`${r==="mean"?`${g.type.storage}(bestValue / f32(uniforms.reduceSize))`:`${g.type.storage}(${Wo[r]})`}`)};
         }
        }`;return{name:e,shaderCache:{hint:`${t};${y}`,inputDependencies:["type"]},getShaderSource:_,getRunData:()=>({outputs:[{dims:o,dataType:n}],dispatchGroup:{x:d},programUniforms:[{type:12,data:c}]})}},Le=(e,t,i,r)=>{let n=e.inputs.length===1?i:fa(e.inputs,i),o=n.axes;o.length===0&&!n.noopWithEmptyAxes&&(o=e.inputs[0].dims.map((w,_)=>_));let s=O.normalizeAxes(o,e.inputs[0].dims.length),l=s,d=e.inputs[0],c=Ho(l,e.inputs[0].dims.length);c.length>0&&(d=e.compute(De(e.inputs[0],c),{inputs:[0],outputs:[-1]})[0],l=qo(l.length,d.dims.length));let[m,g]=Vo(d.dims,l),y=m;n.keepDims&&(y=Lo(m,s)),e.compute(Fo(t,n.cacheKey,[d],r,e.inputs[0].dataType,y,g),{inputs:[d]})},Sp=(e,t)=>{Le(e,"ReduceMeanShared",t,"mean")},kp=(e,t)=>{Le(e,"ReduceL1Shared",t,"l1")},Tp=(e,t)=>{Le(e,"ReduceL2Shared",t,"l2")},Cp=(e,t)=>{Le(e,"ReduceLogSumExpShared",t,"logSumExp")},Ip=(e,t)=>{Le(e,"ReduceMaxShared",t,"max")},Ep=(e,t)=>{Le(e,"ReduceMinShared",t,"min")},zp=(e,t)=>{Le(e,"ReduceProdShared",t,"prod")},Ap=(e,t)=>{Le(e,"ReduceSumShared",t,"sum")},Op=(e,t)=>{Le(e,"ReduceSumSquareShared",t,"sumSquare")},Rp=(e,t)=>{Le(e,"ReduceLogSumShared",t,"logSum")}}),Ge,jo,Vr,fa,He,Ko,Qo,Zo,Xo,Yo,Jo,eu,tu,ru,iu,Fe,Bp,Np,Mp,Dp,Pp,Up,Wp,qp,Vp,Lp,Ua=V(()=>{"use strict";ie(),ue(),$e(),le(),dy(),Ge=e=>{if(!e||e.length===0||e.length>2)throw new Error("Reduce op requires 1 or 2 inputs.");if(e.length===2&&e[1].dims.length!==1)throw new Error("Invalid axes input dims.")},jo=e=>["","",`var value = ${e.getByIndices("input_indices")};`,""],Vr=(e,t,i,r,n,o,s=!1,l=!1)=>{let d=[],c=i[0].dims,m=c.length,g=O.normalizeAxes(n,m),y=!l&&g.length===0;c.forEach(($,S)=>{y||g.indexOf(S)>=0?s&&d.push(1):d.push($)});let w=d.length,_=O.size(d);return{name:e,shaderCache:t,getShaderSource:$=>{let S=[],v=N("_A",i[0].dataType,m),b=Q("output",o,w),k=r(v,b,g),C=k[2];for(let I=0,E=0;I<m;I++)y||g.indexOf(I)>=0?(s&&E++,C=`for(var j${I}: u32 = 0; j${I} < ${c[I]}; j${I}++) {
                  ${k[2].includes("last_index")?`let last_index = j${I};`:""}
                  ${v.indicesSet("input_indices",I,`j${I}`)}
                  ${C}
                }`):(S.push(`${v.indicesSet("input_indices",I,b.indicesGet("output_indices",E))};`),E++);return`

        ${$.registerUniform("output_size","u32").declareVariables(v,b)}

        ${$.mainStart()}
          ${$.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          var input_indices: ${v.type.indices};
          let output_indices = ${b.offsetToIndices("global_idx")};

          ${S.join(`
`)}
          ${k[0]}       // init ops for reduce max/min
          ${k[1]}
          ${C}
          ${k[3]}
          ${k.length===4?b.setByOffset("global_idx","value"):k.slice(4).join(`
`)}
        }`},getRunData:()=>({outputs:[{dims:d,dataType:o}],dispatchGroup:{x:Math.ceil(_/64)},programUniforms:[{type:12,data:_},...X(c,d)]})}},fa=(e,t)=>{let i=[];return e[1].dims[0]>0&&e[1].getBigInt64Array().forEach(r=>i.push(Number(r))),ge({axes:i,keepDims:t.keepDims,noopWithEmptyAxes:t.noopWithEmptyAxes})},He=(e,t,i,r)=>{let n=e.inputs,o=n.length===1?i:fa(n,i);e.compute(Vr(t,{hint:o.cacheKey,inputDependencies:["rank"]},[n[0]],o.noopWithEmptyAxes&&o.axes.length===0?jo:r,o.axes,n[0].dataType,o.keepDims,o.noopWithEmptyAxes),{inputs:[0]})},Ko=(e,t)=>{Ge(e.inputs),He(e,"ReduceLogSum",t,(i,r)=>[`var value = ${r.type.storage}(0);`,"",`value += ${i.getByIndices("input_indices")};`,"value = log(value);"])},Qo=(e,t)=>{Ge(e.inputs),He(e,"ReduceL1",t,(i,r)=>[`var value = ${r.type.storage}(0);`,"",`value += abs(${i.getByIndices("input_indices")});`,""])},Zo=(e,t)=>{Ge(e.inputs),He(e,"ReduceL2",t,(i,r)=>[`var t = ${r.type.value}(0); var value = ${r.type.value}(0);`,"",`t = ${i.getByIndices("input_indices")}; value += (t * t);`,"value = sqrt(value);"])},Xo=(e,t)=>{Ge(e.inputs),He(e,"ReduceLogSumExp",t,(i,r)=>[`var value = ${r.type.storage}(0);`,"",`value += exp(${i.getByIndices("input_indices")});`,"value = log(value);"])},Yo=(e,t)=>{Ge(e.inputs),He(e,"ReduceMax",t,(i,r,n)=>{let o=[];for(let s=0;s<i.rank;s++)(n.indexOf(s)>=0||n.length===0)&&o.push(i.indicesSet("input_indices",s,0));return[`${o.join(`
`)}`,`var value = ${i.getByIndices("input_indices")};`,`value = max(value, ${i.getByIndices("input_indices")});`,""]})},Jo=(e,t)=>{Ge(e.inputs),He(e,"ReduceMean",t,(i,r,n)=>{let o=1;for(let s=0;s<i.rank;s++)(n.indexOf(s)>=0||n.length===0)&&(o*=e.inputs[0].dims[s]);return["var sum = f32(0);","",`sum += f32(${i.getByIndices("input_indices")});`,`let value = ${r.type.value}(sum / ${o});`]})},eu=(e,t)=>{Ge(e.inputs),He(e,"ReduceMin",t,(i,r,n)=>{let o=[];for(let s=0;s<i.rank;s++)(n.indexOf(s)>=0||n.length===0)&&o.push(`input_indices[${s}] = 0;`);return[`${o.join(`
`)}`,`var value = ${i.getByIndices("input_indices")};`,`value = min(value, ${i.getByIndices("input_indices")});`,""]})},tu=(e,t)=>{Ge(e.inputs),He(e,"ReduceProd",t,(i,r)=>[`var value = ${r.type.storage}(1);`,"",`value *= ${i.getByIndices("input_indices")};`,""])},ru=(e,t)=>{Ge(e.inputs),He(e,"ReduceSum",t,(i,r)=>[`var value = ${r.type.storage}(0);`,"",`value += ${i.getByIndices("input_indices")};`,""])},iu=(e,t)=>{Ge(e.inputs),He(e,"ReduceSumSquare",t,(i,r)=>[`var t = ${r.type.value}(0); var value = ${r.type.value}(0);`,"",`t = ${i.getByIndices("input_indices")}; value += t * t;`,""])},Fe=(e,t,i)=>{if(t.length===0)return i;let r=1,n=1;for(let o=0;o<t.length;o++)t.indexOf(o)===-1?r*=e[o]:n*=e[o];return n<32&&r>1024},Bp=(e,t)=>{Fe(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Jo(e,t):Sp(e,t)},Np=(e,t)=>{Fe(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Qo(e,t):kp(e,t)},Mp=(e,t)=>{Fe(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Zo(e,t):Tp(e,t)},Dp=(e,t)=>{Fe(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Xo(e,t):Cp(e,t)},Pp=(e,t)=>{Fe(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Yo(e,t):Ip(e,t)},Up=(e,t)=>{Fe(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?eu(e,t):Ep(e,t)},Wp=(e,t)=>{Fe(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?tu(e,t):zp(e,t)},qp=(e,t)=>{Fe(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?ru(e,t):Ap(e,t)},Vp=(e,t)=>{Fe(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?iu(e,t):Op(e,t)},Lp=(e,t)=>{Fe(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Ko(e,t):Rp(e,t)}}),Oi,Gp,Hp,ma,py=V(()=>{"use strict";ie(),$e(),Ua(),Oi=e=>{if(!e||e.length===0||e.length>2)throw new Error("ArgMinMaxOp op requires 1 or 2 inputs.");if(e[0].dataType!==1)throw new Error("Invalid input type.")},Gp=(e,t)=>{Oi(e.inputs);let i=(r,n,o)=>{let s=[];for(let l=0;l<r.rank;l++)(o.indexOf(l)>=0||o.length===0)&&s.push(`input_indices[${l}] = 0;`);return[`${s.join(`
`)}`,`var value = ${r.getByIndices("input_indices")};
var best_index : i32 = 0;`,`if (${r.getByIndices("input_indices")} ${t.selectLastIndex>0?"<=":"<"} value) {
         value = ${r.getByIndices("input_indices")};
         best_index = i32(last_index);
       }`,"",n.setByOffset("global_idx","best_index")]};e.compute(Vr("ArgMin",{hint:t.cacheKey,inputDependencies:["rank"]},[e.inputs[0]],i,[t.axis],7,t.keepDims),{inputs:[0]})},Hp=(e,t)=>{Oi(e.inputs);let i=(r,n,o)=>{let s=[];for(let l=0;l<r.rank;l++)(o.indexOf(l)>=0||o.length===0)&&s.push(`input_indices[${l}] = 0;`);return[`${s.join(`
`)}`,`var value = ${r.getByIndices("input_indices")};
var best_index : i32 = 0;`,`if (${r.getByIndices("input_indices")} ${t.selectLastIndex>0?">=":">"} value) {
         value = ${r.getByIndices("input_indices")};
         best_index = i32(last_index);
       }`,"",n.setByOffset("global_idx","best_index")]};e.compute(Vr("argMax",{hint:t.cacheKey,inputDependencies:["rank"]},[e.inputs[0]],i,[t.axis],7,t.keepDims),{inputs:[0]})},ma=e=>ge(e)}),au,Cr,nu,su,ou,or,uu,Fp,Wa=V(()=>{"use strict";ie(),ue(),Da(),le(),au=(e,t)=>{let i=e[0],r=e[1],n=e[2],o=e[3],s=e[4],l=e[5];if(s&&l)throw new Error("Attention cannot have both past and attention_bias");if(i.dims.length!==3)throw new Error('Input "input" must have 3 dimensions');let d=i.dims[0],c=i.dims[1],m=i.dims[2];if(n.dims.length!==1)throw new Error('Input "bias" is expected to have 1 dimensions');if(r.dims.length!==2)throw new Error('Input "weights" is expected to have 2 dimensions');if(r.dims[0]!==m)throw new Error("Input 1 dimension 0 should have same length as dimension 2 of input 0");if(n.dims[0]!==r.dims[1])throw new Error('Input "bias" dimension 0 should have same length as dimension 1 of input "weights"');let g=n.dims[0]/3,y=g,w=y;if(t.qkvHiddenSizes.length>0){if(t.qkvHiddenSizes.length!==3)throw new Error("qkv_hidden_sizes attribute should have 3 elements");for(let k of t.qkvHiddenSizes)if(k%t.numHeads!==0)throw new Error("qkv_hidden_sizes should be divisible by num_heads");g=t.qkvHiddenSizes[0],y=t.qkvHiddenSizes[1],w=t.qkvHiddenSizes[2]}let _=c;if(g!==y)throw new Error("qkv_hidden_sizes first element should be same as the second");if(n.dims[0]!==g+y+w)throw new Error('Input "bias" dimension 0 should have same length as sum of Q/K/V hidden sizes');let $=0;if(s){if(y!==w)throw new Error('Input "past" expect k_hidden_size == v_hidden_size');if(s.dims.length!==5)throw new Error('Input "past" must have 5 dimensions');if(s.dims[0]!==2)throw new Error('Input "past" first dimension must be 2');if(s.dims[1]!==d)throw new Error('Input "past" second dimension must be batch_size');if(s.dims[2]!==t.numHeads)throw new Error('Input "past" third dimension must be num_heads');if(s.dims[4]!==y/t.numHeads)throw new Error('Input "past" fifth dimension must be k_hidden_size / num_heads');t.pastPresentShareBuffer||($=s.dims[3])}let S=_+$,v=-1,b=0;if(o)throw new Error("Mask not supported");if(s)throw new Error("past is not supported");if(l){if(l.dims.length!==4)throw new Error('Input "attention_bias" must have 4 dimensions');if(l.dims[0]!==d||l.dims[1]!==t.numHeads||l.dims[2]!==c||l.dims[3]!==S)throw new Error('Expect "attention_bias" shape (batch_size, num_heads, sequence_length, total_sequence_length)')}return{batchSize:d,sequenceLength:c,pastSequenceLength:$,kvSequenceLength:_,totalSequenceLength:S,maxSequenceLength:v,inputHiddenSize:m,hiddenSize:g,vHiddenSize:w,headSize:Math.floor(g/t.numHeads),vHeadSize:Math.floor(w/t.numHeads),numHeads:t.numHeads,isUnidirectional:!1,pastPresentShareBuffer:!1,maskFilterValue:t.maskFilterValue,maskType:b,scale:t.scale,broadcastResPosBias:!1,passPastInKv:!1,qkvFormat:1}},Cr=(e,t,i)=>t&&e?`
      let total_sequence_length_input = u32(${t.getByOffset("0")});
      let present_sequence_length = max(total_sequence_length_input, uniforms.past_sequence_length);
      let is_subsequent_prompt: bool = sequence_length > 1 && sequence_length != total_sequence_length_input;
      let is_first_prompt: bool = is_subsequent_prompt == false && sequence_length == total_sequence_length_input;
      total_sequence_length = u32(${e?.getByOffset("batchIdx")}) + 1;
      var past_sequence_length: u32 = 0;
      if (is_first_prompt == false) {
        past_sequence_length = total_sequence_length - sequence_length;
      }
       `:`
    ${i?"let past_sequence_length = uniforms.past_sequence_length":""};
    let present_sequence_length = total_sequence_length;
    `,nu=(e,t,i,r,n,o,s,l)=>{let d=be(s?1:o),c=64,m=o/d;m<c&&(c=32);let g=Math.ceil(o/d/c),y=[{type:12,data:t},{type:12,data:i},{type:12,data:r},{type:12,data:n},{type:12,data:m},{type:12,data:g}],w=Te(e.dataType,d),_=ze(1,d),$=["type"];s&&$.push("type"),l&&$.push("type");let S=v=>{let b=Q("x",e.dataType,e.dims,d),k=[b],C=s?N("seq_lens",s.dataType,s.dims):void 0;C&&k.push(C);let I=l?N("total_sequence_length_input",l.dataType,l.dims):void 0;I&&k.push(I);let E=ze(e.dataType),z=[{name:"batch_size",type:"u32"},{name:"num_heads",type:"u32"},{name:"past_sequence_length",type:"u32"},{name:"sequence_length",type:"u32"},{name:"total_sequence_length",type:"u32"},{name:"elements_per_thread",type:"u32"}];return`
  var<workgroup> thread_max: array<f32, ${c}>;
  var<workgroup> thread_sum: array<f32, ${c}>;
  ${v.registerUniforms(z).declareVariables(...k)}
  ${v.mainStart([c,1,1])}
    let batchIdx = workgroup_id.z / uniforms.num_heads;
    let headIdx = workgroup_id.z % uniforms.num_heads;
    let sequence_length = uniforms.sequence_length;
    var total_sequence_length = uniforms.total_sequence_length;
    ${Cr(C,I,!1)}
    let local_offset = local_idx * uniforms.elements_per_thread;
    let offset = (global_idx / ${c}) * uniforms.total_sequence_length + local_offset;
    let seq_causal_length = ${s?"u32(past_sequence_length + workgroup_id.y + 1)":"total_sequence_length"};
    var thread_max_vector = ${_}(-3.402823e+38f);
    for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
      thread_max_vector = max(${_}(x[offset + i]), thread_max_vector);
    }
    thread_max[local_idx] = ${(()=>{switch(d){case 1:return"thread_max_vector";case 2:return"max(thread_max_vector.x, thread_max_vector.y)";case 4:return"max(max(thread_max_vector.x, thread_max_vector.y), max(thread_max_vector.z, thread_max_vector.w))";default:throw new Error(`Unsupported components: ${d}`)}})()};
    workgroupBarrier();

    var max_value =  f32(-3.402823e+38f);
    for (var i = 0u; i < ${c}; i++) {
      max_value = max(thread_max[i], max_value);
    }

    var sum_vector = ${_}(0);
    for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
      sum_vector += exp(${_}(x[offset + i]) - max_value);
    }
    thread_sum[local_idx] = ${(()=>{switch(d){case 1:return"sum_vector";case 2:return"sum_vector.x + sum_vector.y";case 4:return"sum_vector.x + sum_vector.y + sum_vector.z + sum_vector.w";default:throw new Error(`Unsupported components: ${d}`)}})()};
    workgroupBarrier();

    var sum: f32 = 0;
    for (var i = 0u; i < ${c}; i++) {
      sum += thread_sum[i];
    }

    if (sum == 0) {
      for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
        x[offset + i] = ${b.type.value}(${E}(1.0) / ${E}(seq_causal_length));
      }
    } else {
      for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
        var f32input = ${_}(x[offset + i]);
        x[offset + i] = ${b.type.value}(exp(f32input - max_value) / sum);
      }
    }
      ${s?`
        for (var total_seq_id: u32 = seq_causal_length; total_seq_id + local_offset < uniforms.total_sequence_length; total_seq_id++) {
          x[offset + total_seq_id] = ${b.type.value}(${E}(0));
        }`:""};
  }`};return{name:"AttentionProbsSoftmax",shaderCache:{hint:`${c};${w};${d}`,inputDependencies:$},getShaderSource:S,getRunData:()=>({outputs:[],dispatchGroup:{x:Math.ceil(o/c),y:n,z:t*i},programUniforms:y})}},su=(e,t,i,r,n,o,s,l,d)=>{let c=s+o.kvSequenceLength,m=[o.batchSize,o.numHeads,o.sequenceLength,c],g=e>1&&r,y=o.kvNumHeads?o.kvNumHeads:o.numHeads,w=g?[o.batchSize,y,c,o.headSize]:void 0,_=o.nReps?o.nReps:1,$=o.scale===0?1/Math.sqrt(o.headSize):o.scale,S=be(o.headSize),v=o.headSize/S,b=12,k={x:Math.ceil(c/b),y:Math.ceil(o.sequenceLength/b),z:o.batchSize*o.numHeads},C=[{type:12,data:o.sequenceLength},{type:12,data:v},{type:12,data:c},{type:12,data:o.numHeads},{type:12,data:o.headSize},{type:1,data:$},{type:12,data:s},{type:12,data:o.kvSequenceLength},{type:12,data:_}],I=g&&r&&O.size(r.dims)>0,E=["type","type"];I&&E.push("type"),n&&E.push("type"),l&&E.push("type"),d&&E.push("type");let z=[{dims:m,dataType:t.dataType,gpuDataType:0}];g&&z.push({dims:w,dataType:t.dataType,gpuDataType:0});let M=W=>{let H=N("q",t.dataType,t.dims,S),Y=N("key",i.dataType,i.dims,S),te=[H,Y];if(I){let K=N("past_key",r.dataType,r.dims,S);te.push(K)}n&&te.push(N("attention_bias",n.dataType,n.dims));let P=l?N("seq_lens",l.dataType,l.dims):void 0;P&&te.push(P);let j=d?N("total_sequence_length_input",d.dataType,d.dims):void 0;j&&te.push(j);let re=Q("output",t.dataType,m),F=[re];g&&F.push(Q("present_key",t.dataType,w,S));let de=ze(1,S),pe=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"alpha",type:"f32"},{name:"past_sequence_length",type:"u32"},{name:"kv_sequence_length",type:"u32"},{name:"n_reps",type:"u32"}];return`
  const TILE_SIZE = ${b}u;

  var<workgroup> tileQ: array<${H.type.storage}, ${b*b}>;
  var<workgroup> tileK: array<${H.type.storage}, ${b*b}>;
  ${W.registerUniforms(pe).declareVariables(...te,...F)}
  ${W.mainStart([b,b,1])}
    // x holds the N and y holds the M
    let headIdx = workgroup_id.z % uniforms.num_heads;
    let kvHeadIdx = ${_===1?"headIdx":"headIdx / uniforms.n_reps"};
    let kv_num_heads = ${_===1?"uniforms.num_heads":"uniforms.num_heads / uniforms.n_reps"};
    let batchIdx = workgroup_id.z / uniforms.num_heads;
    let m = workgroup_id.y * TILE_SIZE;
    let n = workgroup_id.x * TILE_SIZE;
    let sequence_length = uniforms.M;
    var total_sequence_length = uniforms.N;
    ${Cr(P,j,!0)}
    let absKvHeadIdx = batchIdx * kv_num_heads + kvHeadIdx;
    let qOffset = workgroup_id.z * uniforms.M * uniforms.K + m * uniforms.K;
    ${I&&g?"let pastKeyOffset = absKvHeadIdx * uniforms.past_sequence_length * uniforms.K;":""};
    let kOffset = absKvHeadIdx * uniforms.kv_sequence_length * uniforms.K;
    ${g?"let presentKeyOffset = absKvHeadIdx * uniforms.N * uniforms.K;":""}
    var value = ${de}(0);
    for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (global_id.y < uniforms.M && w + local_id.x < uniforms.K) {
        tileQ[TILE_SIZE * local_id.y + local_id.x] = q[qOffset + local_id.y * uniforms.K + w + local_id.x];
      }
      if (n + local_id.y < uniforms.N && w + local_id.x < uniforms.K) {
        var idx = TILE_SIZE * local_id.y + local_id.x;
      ${I&&g?`
              if (n + local_id.y < past_sequence_length) {
                tileK[idx] = past_key[pastKeyOffset + (n + local_id.y) * uniforms.K + w + local_id.x];
              } else if (n + local_id.y - past_sequence_length < uniforms.kv_sequence_length) {
                tileK[idx] = key[kOffset + (n + local_id.y - past_sequence_length) * uniforms.K + w + local_id.x];
              }`:`
          if (n + local_id.y < uniforms.kv_sequence_length) {
            tileK[idx] = key[kOffset + (n + local_id.y) * uniforms.K + w + local_id.x];
          }`}
      ${g?`if (n + local_id.y < present_sequence_length) {
        present_key[presentKeyOffset + (n + local_id.y) * uniforms.K + w + local_id.x] = tileK[idx];
      }`:""}
      }
      workgroupBarrier();

      for (var k: u32 = 0u; k < TILE_SIZE && w+k < uniforms.K; k++) {
          value += ${de}(tileQ[TILE_SIZE * local_id.y + k] * tileK[TILE_SIZE * local_id.x + k]);
      }

      workgroupBarrier();
    }

    if (global_id.y < uniforms.M && global_id.x < total_sequence_length) {
      let headOffset = workgroup_id.z * uniforms.M * uniforms.N;
      let outputIdx = headOffset + global_id.y * uniforms.N + global_id.x;
      var sum: f32 = ${(()=>{switch(S){case 1:return"value";case 2:return"value.x + value.y";case 4:return"value.x + value.y + value.z + value.w";default:throw new Error(`Unsupported components: ${S}`)}})()};
        output[outputIdx] = ${re.type.value} (sum * uniforms.alpha) + ${n?"attention_bias[outputIdx]":"0.0"};
    }
  }`};return{name:"AttentionProbs",shaderCache:{hint:`${S};${n!==void 0};${r!==void 0};${e}`,inputDependencies:E},getRunData:()=>({outputs:z,dispatchGroup:k,programUniforms:C}),getShaderSource:M}},ou=(e,t,i,r,n,o,s=void 0,l=void 0)=>{let d=o+n.kvSequenceLength,c=n.nReps?n.nReps:1,m=n.vHiddenSize*c,g=e>1&&r,y=n.kvNumHeads?n.kvNumHeads:n.numHeads,w=g?[n.batchSize,y,d,n.headSize]:void 0,_=[n.batchSize,n.sequenceLength,m],$=12,S={x:Math.ceil(n.vHeadSize/$),y:Math.ceil(n.sequenceLength/$),z:n.batchSize*n.numHeads},v=[{type:12,data:n.sequenceLength},{type:12,data:d},{type:12,data:n.vHeadSize},{type:12,data:n.numHeads},{type:12,data:n.headSize},{type:12,data:m},{type:12,data:o},{type:12,data:n.kvSequenceLength},{type:12,data:c}],b=g&&r&&O.size(r.dims)>0,k=["type","type"];b&&k.push("type"),s&&k.push("type"),l&&k.push("type");let C=[{dims:_,dataType:t.dataType,gpuDataType:0}];g&&C.push({dims:w,dataType:t.dataType,gpuDataType:0});let I=E=>{let z=N("probs",t.dataType,t.dims),M=N("v",i.dataType,i.dims),W=[z,M];b&&W.push(N("past_value",r.dataType,r.dims));let H=s?N("seq_lens",s.dataType,s.dims):void 0;s&&W.push(H);let Y=l?N("total_sequence_length_input",l.dataType,l.dims):void 0;l&&W.push(Y);let te=[Q("output",t.dataType,_)];g&&te.push(Q("present_value",t.dataType,w));let P=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"v_hidden_size",type:"u32"},{name:"past_sequence_length",type:"u32"},{name:"kv_sequence_length",type:"u32"},{name:"n_reps",type:"u32"}];return`
  const TILE_SIZE = ${$}u;
  var<workgroup> tileQ: array<${z.type.value}, ${$*$}>;
  var<workgroup> tileV: array<${z.type.value}, ${$*$}>;
  ${E.registerUniforms(P).declareVariables(...W,...te)}
  ${E.mainStart([$,$,1])}
   let headIdx = workgroup_id.z % uniforms.num_heads;
   let batchIdx = workgroup_id.z / uniforms.num_heads;
   let kvHeadIdx = ${c===1?"headIdx":"headIdx / uniforms.n_reps"};
   let kv_num_heads = ${c===1?"uniforms.num_heads":"uniforms.num_heads / uniforms.n_reps"};
   let m = global_id.y;
   let n = global_id.x;
   let sequence_length = uniforms.M;
   var total_sequence_length = uniforms.K;
   ${Cr(H,Y,!0)}
   let offsetA = workgroup_id.z * uniforms.M * uniforms.K + m * uniforms.K;
   let absKvHeadIdx = batchIdx * kv_num_heads + kvHeadIdx; // kvHeadIdx is relative to the batch
   ${b&&g?"let pastValueOffset = absKvHeadIdx * uniforms.N * uniforms.past_sequence_length + n;":""};
   let vOffset = absKvHeadIdx * uniforms.N * uniforms.kv_sequence_length + n;
   ${g?"let presentValueOffset = absKvHeadIdx * uniforms.N * uniforms.K + n;":""}
   var value = ${z.type.storage}(0);
   for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (m < uniforms.M && w + local_id.x < uniforms.K) {
        tileQ[TILE_SIZE * local_id.y + local_id.x] = probs[offsetA + w + local_id.x];
      }
      if (n < uniforms.N && w + local_id.y < uniforms.K) {
        var idx = TILE_SIZE * local_id.y + local_id.x;
        ${b&&g?`
        if (w + local_id.y < past_sequence_length) {
          tileV[idx] = past_value[pastValueOffset + (w + local_id.y) * uniforms.N];
        } else if (w + local_id.y - past_sequence_length < uniforms.kv_sequence_length) {
          tileV[idx] = v[vOffset + (w + local_id.y - past_sequence_length) * uniforms.N];
        }
      `:`
            if (w + local_id.y < uniforms.kv_sequence_length) {
              tileV[idx] = v[vOffset + (w + local_id.y) * uniforms.N];
            }`}
        ${g?`
            if (w + local_id.y < present_sequence_length) {
          present_value[presentValueOffset + (w + local_id.y) * uniforms.N] = tileV[idx];
        }`:""}
      }
     workgroupBarrier();
     for (var k: u32 = 0u; k < TILE_SIZE && w+k < total_sequence_length; k++) {
       value += tileQ[TILE_SIZE * local_id.y + k] * tileV[TILE_SIZE * k + local_id.x];
     }
     workgroupBarrier();
   }

   // we need to transpose output from BNSH_v to BSND_v
   if (m < uniforms.M && n < uniforms.N) {
     let outputIdx = batchIdx * uniforms.M * uniforms.v_hidden_size + m * uniforms.v_hidden_size
       + headIdx * uniforms.N + n;
     output[outputIdx] = value;
   }
  }`};return{name:"AttentionScore",shaderCache:{hint:`${r!==void 0};${e}`,inputDependencies:k},getRunData:()=>({outputs:C,dispatchGroup:S,programUniforms:v}),getShaderSource:I}},or=(e,t,i,r,n,o,s,l,d,c,m=void 0,g=void 0)=>{let y=Math.min(e.outputCount,1+(s?1:0)+(l?1:0)),w=y>1?c.pastSequenceLength:0,_=w+c.kvSequenceLength,$=d&&O.size(d.dims)>0?d:void 0,S=[t,i];y>1&&s&&O.size(s.dims)>0&&S.push(s),$&&S.push($),m&&S.push(m),g&&S.push(g);let v=e.compute(su(y,t,i,s,$,c,w,m,g),{inputs:S,outputs:y>1?[-1,1]:[-1]})[0];e.compute(nu(v,c.batchSize,c.numHeads,w,c.sequenceLength,_,m,g),{inputs:m&&g?[v,m,g]:[v],outputs:[]});let b=[v,r];y>1&&l&&O.size(l.dims)>0&&b.push(l),m&&b.push(m),g&&b.push(g),e.compute(ou(y,v,r,l,c,w,m,g),{inputs:b,outputs:y>1?[0,2]:[0]})},uu=(e,t)=>{let i=[t.batchSize,t.numHeads,t.sequenceLength,t.headSize],r=t.sequenceLength,n=t.inputHiddenSize,o=t.headSize,s=12,l={x:Math.ceil(t.headSize/s),y:Math.ceil(t.sequenceLength/s),z:t.batchSize*t.numHeads},d=[e.inputs[0],e.inputs[1],e.inputs[2]],c=[{type:12,data:r},{type:12,data:n},{type:12,data:o},{type:12,data:t.numHeads},{type:12,data:t.headSize},{type:12,data:t.hiddenSize},{type:12,data:t.hiddenSize+t.hiddenSize+t.vHiddenSize}],m=g=>{let y=Q("output_q",d[0].dataType,i),w=Q("output_k",d[0].dataType,i),_=Q("output_v",d[0].dataType,i),$=N("input",d[0].dataType,d[0].dims),S=N("weight",d[1].dataType,d[1].dims),v=N("bias",d[2].dataType,d[2].dims),b=$.type.storage,k=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"hidden_size",type:"u32"},{name:"ldb",type:"u32"}];return`
  const TILE_SIZE = ${s}u;
  var<workgroup> tileInput: array<${b}, ${s*s}>;
  var<workgroup> tileWeightQ: array<${b}, ${s*s}>;
  var<workgroup> tileWeightK: array<${b}, ${s*s}>;
  var<workgroup> tileWeightV: array<${b}, ${s*s}>;
  ${g.registerUniforms(k).declareVariables($,S,v,y,w,_)}
  ${g.mainStart([s,s,1])}
    let batchIndex = workgroup_id.z / uniforms.num_heads;
    let headNumber = workgroup_id.z % uniforms.num_heads;
    let m = global_id.y;
    let n = global_id.x;

    let inputOffset = batchIndex * (uniforms.M * uniforms.K) + m * uniforms.K;
    let biasOffsetQ = headNumber * uniforms.head_size;
    let biasOffsetK = uniforms.hidden_size + biasOffsetQ;
    let biasOffsetV = uniforms.hidden_size + biasOffsetK;

    var valueQ = ${b}(0);
    var valueK = ${b}(0);
    var valueV = ${b}(0);
    for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (m < uniforms.M && w + local_id.x < uniforms.K) {
        tileInput[TILE_SIZE * local_id.y + local_id.x] = input[inputOffset + w + local_id.x];
      }
      if (n < uniforms.N && w + local_id.y < uniforms.K) {
        let offset = n + (w + local_id.y) * uniforms.ldb;
        tileWeightQ[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetQ + offset];
        tileWeightK[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetK + offset];
        tileWeightV[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetV + offset];
      }
      workgroupBarrier();
      for (var k: u32 = 0u; k<TILE_SIZE && w+k < uniforms.K; k++) {
        let inputTileOffset = TILE_SIZE * local_id.y + k;
        let weightTileOffset = TILE_SIZE * k + local_id.x;
        valueQ += tileInput[inputTileOffset] * tileWeightQ[weightTileOffset];
        valueK += tileInput[inputTileOffset] * tileWeightK[weightTileOffset];
        valueV += tileInput[inputTileOffset] * tileWeightV[weightTileOffset];
      }

      workgroupBarrier();
    }

    let headOffset = (m * uniforms.N + n) % uniforms.head_size;
    valueQ += bias[headOffset + biasOffsetQ];
    valueK += bias[headOffset + biasOffsetK];
    valueV += bias[headOffset + biasOffsetV];

    let offset = workgroup_id.z * uniforms.M * uniforms.N;
    if (m < uniforms.M && n < uniforms.N) {
      let outputIdx = offset + m * uniforms.N + n;
      output_q[outputIdx] = valueQ;
      output_k[outputIdx] = valueK;
      output_v[outputIdx] = valueV;
    }
  }`};return e.compute({name:"AttentionPrepare",shaderCache:{inputDependencies:["type","type","type"]},getRunData:()=>({outputs:[{dims:i,dataType:e.inputs[0].dataType,gpuDataType:0},{dims:i,dataType:e.inputs[0].dataType,gpuDataType:0},{dims:i,dataType:e.inputs[0].dataType,gpuDataType:0}],dispatchGroup:l,programUniforms:c}),getShaderSource:m},{inputs:d,outputs:[-1,-1,-1]})},Fp=(e,t)=>{let i=au(e.inputs,t),[r,n,o]=uu(e,i);return or(e,r,n,o,e.inputs[4],void 0,void 0,void 0,e.inputs[5],i)}}),lu,du,pu,jp,cy=V(()=>{"use strict";Qe(),ie(),ue(),$e(),le(),lu=(e,t)=>{if(!e||e.length!==5)throw new Error("BatchNormalization requires 5 inputs");let i=(r,n,o)=>{let s=n.length;if(s!==r.length)throw new Error(`${o}: num dimensions != ${s}`);n.forEach((l,d)=>{if(l!==r[d])throw new Error(`${o}: dim[${d}] do not match`)})};if(e[0].dims.length>1){let r=t.format==="NHWC"?t.spatial?e[0].dims.slice(-1):e[0].dims.slice(-1).concat(e[0].dims.slice(1,e[0].dims.length-1)):e[0].dims.slice(1,t.spatial?2:void 0);i(e[1].dims,r,"Invalid input scale"),i(e[2].dims,r,"Invalid input B"),i(e[3].dims,r,"Invalid input mean"),i(e[4].dims,r,"Invalid input var")}else i(e[1].dims,[1],"Invalid input scale"),i(e[2].dims,[1],"Invalid input B"),i(e[3].dims,[1],"Invalid input mean"),i(e[4].dims,[1],"Invalid input var")},du=(e,t)=>{let{epsilon:i,spatial:r,format:n}=t,o=e[0].dims,s=r?be(o[o.length-1]):1,l=n==="NHWC"&&o.length>1?s:1,d=O.size(o)/s,c=r,m=c?o.length:o,g=N("x",e[0].dataType,e[0].dims,s),y=N("scale",e[1].dataType,e[1].dims,l),w=N("bias",e[2].dataType,e[2].dims,l),_=N("inputMean",e[3].dataType,e[3].dims,l),$=N("inputVar",e[4].dataType,e[4].dims,l),S=Q("y",e[0].dataType,m,s),v=()=>{let k="";if(r)k=`let cOffset = ${o.length===1?"0u":n==="NHWC"?`outputIndices[${o.length-1}] / ${s}`:"outputIndices[1]"};`;else if(n==="NCHW")k=`
            ${S.indicesSet("outputIndices","0","0")}
            let cOffset = ${S.indicesToOffset("outputIndices")};`;else{k=`var cIndices = ${y.type.indices}(0);
                       cIndices[0] = outputIndices[${o.length-1}];`;for(let C=1;C<y.rank;C++)k+=`cIndices[${C}] = outputIndices[${C}];`;k+=`let cOffset = ${y.indicesToOffset("cIndices")};`}return k},b=k=>`
  const epsilon = ${i};
  ${k.registerUniform("outputSize","u32").declareVariables(g,y,w,_,$,S)}
  ${k.mainStart()}
  ${k.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
    var outputIndices = ${S.offsetToIndices(`global_idx * ${s}`)};
    ${v()}
    let scale = ${y.getByOffset("cOffset")};
    let bias = ${w.getByOffset("cOffset")};
    let inputMean = ${_.getByOffset("cOffset")};
    let inputVar = ${$.getByOffset("cOffset")};
    let x = ${g.getByOffset("global_idx")};
    let value = (x - inputMean) * inverseSqrt(inputVar + epsilon) * scale + bias;
    ${S.setByOffset("global_idx","value")}
  }`;return{name:"BatchNormalization",shaderCache:{hint:`${t.epsilon}_${t.format}_${r}_${s}`,inputDependencies:c?["rank","type","type","type","type"]:void 0},getShaderSource:b,getRunData:()=>({outputs:[{dims:e[0].dims,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(d/64)},programUniforms:c?[{type:12,data:d},...X(o)]:[{type:12,data:d}]})}},pu=e=>ge(e),jp=(e,t)=>{let{inputs:i,outputCount:r}=e,n=pu({...t,outputCount:r});if(ye.webgpu.validateInputContent&&lu(i,n),t.trainingMode)throw new Error("BatchNormalization trainingMode is not supported yet.");e.compute(du(i,n))}}),cu,hu,Kp,hy=V(()=>{"use strict";ue(),le(),cu=e=>{if(e[0].dims.length!==3)throw new Error("input should have 3 dimensions");if(![320,640,1280].includes(e[0].dims[2]))throw new Error("number of channels should be 320, 640 or 1280");if(e[1].dims.length!==1)throw new Error("bias is expected to have 1 dimensions");if(e[0].dims[2]!==e[1].dims[0])throw new Error("last dimension of input and bias are not the same")},hu=e=>{let t=e[0].dims,i=e[0].dims[2],r=O.size(t)/4,n=e[0].dataType,o=N("input",n,t,4),s=N("bias",n,[i],4),l=N("residual",n,t,4),d=Q("output",n,t,4);return{name:"BiasAdd",getRunData:()=>({outputs:[{dims:t,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(r/64)}}),getShaderSource:c=>`
  const channels = ${i}u / 4;
  ${c.declareVariables(o,s,l,d)}

  ${c.mainStart()}
    ${c.guardAgainstOutOfBoundsWorkgroupSizes(r)}
    let value = ${o.getByOffset("global_idx")}
      + ${s.getByOffset("global_idx % channels")} + ${l.getByOffset("global_idx")};
    ${d.setByOffset("global_idx","value")}
  }`}},Kp=e=>{cu(e.inputs),e.compute(hu(e.inputs))}}),fu,fe,Qp,Zp,Xp,Yp,Jp,ec,tc,rc,ic,mu,ac,nc,sc,oc,ar,uc,Mr,lc,dc,pc,cc,hc,fc,mc,gc,yc,_c,wc,bc,$c,vc,xc,Sc,Ri,kc,ga,ya,Tc,Cc,Ic,gu,yu,Ec,qa=V(()=>{"use strict";ie(),ue(),$e(),le(),fu=(e,t,i,r,n,o,s)=>{let l=Math.ceil(t/4),d="";typeof n=="string"?d=`${n}(a)`:d=n("a");let c=N("inputData",i,[l],4),m=Q("outputData",r,[l],4),g=[{name:"vec_size",type:"u32"}];return s&&g.push(...s),`
      ${e.registerUniforms(g).declareVariables(c,m)}

  ${o??""}

  ${e.mainStart()}
    ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}

    let a = ${c.getByOffset("global_idx")};
    ${m.setByOffset("global_idx",d)}
  }`},fe=(e,t,i,r,n,o=e.dataType,s,l)=>{let d=[{type:12,data:Math.ceil(O.size(e.dims)/4)}];return s&&d.push(...s),{name:t,shaderCache:{hint:n,inputDependencies:["type"]},getShaderSource:c=>fu(c,O.size(e.dims),e.dataType,o,i,r,l),getRunData:c=>({outputs:[{dims:e.dims,dataType:o}],dispatchGroup:{x:Math.ceil(O.size(c[0].dims)/64/4)},programUniforms:d})}},Qp=e=>{e.compute(fe(e.inputs[0],"Abs","abs"))},Zp=e=>{e.compute(fe(e.inputs[0],"Acos","acos"))},Xp=e=>{e.compute(fe(e.inputs[0],"Acosh","acosh"))},Yp=e=>{e.compute(fe(e.inputs[0],"Asin","asin"))},Jp=e=>{e.compute(fe(e.inputs[0],"Asinh","asinh"))},ec=e=>{e.compute(fe(e.inputs[0],"Atan","atan"))},tc=e=>{e.compute(fe(e.inputs[0],"Atanh","atanh"))},rc=e=>ge(e),ic=(e,t)=>{let i;switch(t.to){case 10:i="vec4<f16>";break;case 1:i="vec4<f32>";break;case 12:i="vec4<u32>";break;case 6:i="vec4<i32>";break;case 9:i="vec4<bool>";break;default:throw new RangeError(`not supported type (specified in attribute 'to' from 'Cast' operator): ${t.to}`)}e.compute(fe(e.inputs[0],"Cast",i,void 0,t.cacheKey,t.to))},mu=e=>{let t,i,r=e.length>=2&&e[1].data!==0,n=e.length>=3&&e[2].data!==0;switch(e[0].dataType){case 1:t=r?e[1].getFloat32Array()[0]:-34028234663852886e22,i=n?e[2].getFloat32Array()[0]:34028234663852886e22;break;case 10:t=r?e[1].getUint16Array()[0]:64511,i=n?e[2].getUint16Array()[0]:31743;break;default:throw new Error("Unsupport data type")}return ge({min:t,max:i})},ac=(e,t)=>{let i=t||mu(e.inputs),r=ze(e.inputs[0].dataType);e.compute(fe(e.inputs[0],"Clip",n=>`clamp(${n}, vec4<${r}>(uniforms.min), vec4<${r}>(uniforms.max))`,void 0,i.cacheKey,void 0,[{type:e.inputs[0].dataType,data:i.min},{type:e.inputs[0].dataType,data:i.max}],[{name:"min",type:r},{name:"max",type:r}]),{inputs:[0]})},nc=e=>{e.compute(fe(e.inputs[0],"Ceil","ceil"))},sc=e=>{e.compute(fe(e.inputs[0],"Cos","cos"))},oc=e=>{e.compute(fe(e.inputs[0],"Cosh","cosh"))},ar=e=>ge(e),uc=(e,t)=>{let i=ze(e.inputs[0].dataType);e.compute(fe(e.inputs[0],"Elu",r=>`elu_vf32(${r})`,`
  const elu_alpha_ = ${i}(${t.alpha});

  fn elu_f32(a: ${i}) -> ${i} {
  return select((exp(a) - 1.0) * elu_alpha_, a, a >= 0.0);
  }

  fn elu_vf32(v: vec4<${i}>) -> vec4<${i}> {
  return vec4(elu_f32(v.x), elu_f32(v.y), elu_f32(v.z), elu_f32(v.w));
  }`,t.cacheKey))},Mr=(e="f32")=>`
const r0: ${e} = 0.3275911;
const r1: ${e} = 0.254829592;
const r2: ${e} = -0.284496736;
const r3: ${e} = 1.421413741;
const r4: ${e} = -1.453152027;
const r5: ${e} = 1.061405429;

fn erf_vf32(v: vec4<${e}>) -> vec4<${e}> {
  let absv = abs(v);
  let x = 1.0 / (1.0 + r0 * absv);
  return sign(v) * (1.0 - ((((r5 * x + r4) * x + r3) * x + r2) * x + r1) * x * exp(-absv * absv));
}`,lc=e=>{let t=ze(e.inputs[0].dataType);e.compute(fe(e.inputs[0],"Erf",i=>`erf_vf32(${i})`,Mr(t)))},dc=e=>{e.compute(fe(e.inputs[0],"Exp","exp"))},pc=e=>{e.compute(fe(e.inputs[0],"Floor","floor"))},cc=e=>{let t=ze(e.inputs[0].dataType);e.compute(fe(e.inputs[0],"Gelu",i=>`0.5 * ${i} * (1.0 + erf_vf32(${i} * 0.7071067811865475))`,Mr(t)))},hc=(e,t)=>{let i=ze(e.inputs[0].dataType);e.compute(fe(e.inputs[0],"LeakyRelu",r=>`select(leaky_relu_alpha_ * ${r}, ${r}, ${r} >= vec4<${i}>(0.0))`,`const leaky_relu_alpha_ = ${i}(${t.alpha});`,t.cacheKey))},fc=e=>{e.compute(fe(e.inputs[0],"Not",t=>`!${t}`))},mc=e=>{e.compute(fe(e.inputs[0],"Neg",t=>`-${t}`))},gc=e=>{e.compute(fe(e.inputs[0],"Reciprocal",t=>`1.0/${t}`))},yc=e=>{let t=ze(e.inputs[0].dataType);e.compute(fe(e.inputs[0],"Relu",i=>`select(vec4<${t}>(0.0), ${i}, ${i} > vec4<${t}>(0.0))`))},_c=e=>{e.compute(fe(e.inputs[0],"Sigmoid",t=>`(1.0 / (1.0 + exp(-${t})))`))},wc=e=>ge(e),bc=(e,t)=>{let i=ze(e.inputs[0].dataType);e.compute(fe(e.inputs[0],"HardSigmoid",r=>`max(vec4<${i}>(0.0), min(vec4<${i}>(1.0), ${t.alpha} * ${r} + vec4<${i}>(${t.beta})))`,void 0,t.cacheKey))},$c=e=>{e.compute(fe(e.inputs[0],"Sin","sin"))},vc=e=>{e.compute(fe(e.inputs[0],"Sinh","sinh"))},xc=e=>{e.compute(fe(e.inputs[0],"Sqrt","sqrt"))},Sc=e=>{e.compute(fe(e.inputs[0],"Tan","tan"))},Ri=e=>`sign(${e}) * (1 - exp(-2 * abs(${e}))) / (1 + exp(-2 * abs(${e})))`,kc=e=>{e.compute(fe(e.inputs[0],"Tanh",Ri))},ga=(e="f32")=>`
const fast_gelu_a: ${e} = 0.5;
const fast_gelu_b: ${e} = 0.7978845608028654;
const fast_gelu_c: ${e} = 0.035677408136300125;

fn tanh_v(v: vec4<${e}>) -> vec4<${e}> {
  return ${Ri("v")};
}
`,ya=e=>`(fast_gelu_a + fast_gelu_a * tanh_v(${e} * (fast_gelu_c * ${e} * ${e} + fast_gelu_b))) * ${e}`,Tc=e=>{let t=ze(e.inputs[0].dataType);e.compute(fe(e.inputs[0],"FastGelu",ya,ga(t),void 0,e.inputs[0].dataType))},Cc=(e,t)=>{let i=ze(e.inputs[0].dataType);return e.compute(fe(e.inputs[0],"ThresholdedRelu",r=>`select(vec4<${i}>(0.0), ${r}, ${r} > thresholded_relu_alpha_)`,`const thresholded_relu_alpha_ = vec4<${i}>(${t.alpha});`,t.cacheKey)),0},Ic=e=>{e.compute(fe(e.inputs[0],"Log","log"))},gu=(e,t)=>`
const alpha = vec4<${e}>(${t});
const one = ${e}(1.0);
const zero = ${e}(0.0);

fn quick_gelu_impl(x: vec4<${e}>) -> vec4<${e}> {
  let v = x *alpha;
  var x1 : vec4<${e}>;
  for (var i = 0; i < 4; i = i + 1) {
    if (v[i] >= zero) {
      x1[i] = one / (one + exp(-v[i]));
    } else {
      x1[i] = one - one / (one + exp(v[i]));
    }
  }
  return x * x1;
}
`,yu=e=>`quick_gelu_impl(${e})`,Ec=(e,t)=>{let i=ze(e.inputs[0].dataType);e.compute(fe(e.inputs[0],"QuickGelu",yu,gu(i,t.alpha),t.cacheKey,e.inputs[0].dataType))}}),_u,wu,zc,fy=V(()=>{"use strict";ue(),le(),qa(),_u=e=>{if(e[0].dims.length!==3)throw new Error("input should have 3 dimensions");if(![2560,5120,10240].includes(e[0].dims[2]))throw new Error("hidden state should be 2560, 5120 or 10240");if(e[1].dims.length!==1)throw new Error("bias is expected to have 1 dimensions");if(e[0].dims[2]!==e[1].dims[0])throw new Error("last dimension of input and bias are not the same")},wu=e=>{let t=e[0].dims.slice();t[2]=t[2]/2;let i=N("input",e[0].dataType,e[0].dims,4),r=N("bias",e[0].dataType,[e[0].dims[2]],4),n=Q("output",e[0].dataType,t,4),o=O.size(t)/4,s=Te(e[0].dataType);return{name:"BiasSplitGelu",getRunData:()=>({outputs:[{dims:t,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(o/64)}}),getShaderSource:l=>`
  const M_SQRT2 = sqrt(2.0);
  const halfChannels = ${e[0].dims[2]/4/2}u;

  ${l.declareVariables(i,r,n)}

  ${Mr(s)}

  ${l.mainStart()}
    ${l.guardAgainstOutOfBoundsWorkgroupSizes(o)}
    let biasIdx = global_idx % halfChannels;
    let batchIndex = global_idx / halfChannels;
    let inputOffset = biasIdx + batchIndex * halfChannels * 2;
    let valueLeft = input[inputOffset] + bias[biasIdx];
    let valueRight = input[inputOffset + halfChannels] + bias[biasIdx + halfChannels];
    let geluRight = valueRight * 0.5 * (erf_vf32(valueRight / M_SQRT2) + 1);

    ${n.setByOffset("global_idx","valueLeft * geluRight")}
  }`}},zc=e=>{_u(e.inputs),e.compute(wu(e.inputs))}}),bu,$u,je,Ac,Oc,Rc,Bc,Nc,Mc,Dc,Pc,Uc,Wc,my=V(()=>{"use strict";ie(),ue(),le(),bu=(e,t,i,r,n,o,s,l,d,c,m,g)=>{let y,w;typeof l=="string"?y=w=(b,k)=>`${l}((${b}),(${k}))`:typeof l=="function"?y=w=l:(y=l.scalar,w=l.vector);let _=Q("outputData",m,r.length,4),$=N("aData",d,t.length,4),S=N("bData",c,i.length,4),v;if(n)if(o){let b=O.size(t)===1,k=O.size(i)===1,C=t.length>0&&t[t.length-1]%4===0,I=i.length>0&&i[i.length-1]%4===0;b||k?v=_.setByOffset("global_idx",w(b?`${$.type.value}(${$.getByOffset("0")}.x)`:$.getByOffset("global_idx"),k?`${S.type.value}(${S.getByOffset("0")}.x)`:S.getByOffset("global_idx"))):v=`
            let outputIndices = ${_.offsetToIndices("global_idx * 4u")};
            let offsetA = ${$.broadcastedIndicesToOffset("outputIndices",_)};
            let offsetB = ${S.broadcastedIndicesToOffset("outputIndices",_)};
            ${_.setByOffset("global_idx",w(s||C?$.getByOffset("offsetA / 4u"):`${$.type.value}(${$.getByOffset("offsetA / 4u")}[offsetA % 4u])`,s||I?S.getByOffset("offsetB / 4u"):`${S.type.value}(${S.getByOffset("offsetB / 4u")}[offsetB % 4u])`))}
          `}else v=_.setByOffset("global_idx",w($.getByOffset("global_idx"),S.getByOffset("global_idx")));else{if(!o)throw new Error("no necessary to use scalar implementation for element-wise binary op implementation.");let b=(k,C,I="")=>{let E=`aData[indexA${C}][componentA${C}]`,z=`bData[indexB${C}][componentB${C}]`;return`
            let outputIndices${C} = ${_.offsetToIndices(`global_idx * 4u + ${C}u`)};
            let offsetA${C} = ${$.broadcastedIndicesToOffset(`outputIndices${C}`,_)};
            let offsetB${C} = ${S.broadcastedIndicesToOffset(`outputIndices${C}`,_)};
            let indexA${C} = offsetA${C} / 4u;
            let indexB${C} = offsetB${C} / 4u;
            let componentA${C} = offsetA${C} % 4u;
            let componentB${C} = offsetB${C} % 4u;
            ${k}[${C}] = ${I}(${y(E,z)});
          `};m===9?v=`
            var data = vec4<u32>(0);
            ${b("data",0,"u32")}
            ${b("data",1,"u32")}
            ${b("data",2,"u32")}
            ${b("data",3,"u32")}
            outputData[global_idx] = dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(data));`:v=`
            ${b("outputData[global_idx]",0)}
            ${b("outputData[global_idx]",1)}
            ${b("outputData[global_idx]",2)}
            ${b("outputData[global_idx]",3)}
          `}return`
        ${e.registerUniform("vec_size","u32").declareVariables($,S,_)}

        ${g??""}

        ${e.mainStart()}
        ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
        ${v}
      }`},$u=(e,t,i,r,n,o,s=i.dataType)=>{let l=i.dims.map($=>Number($)??1),d=r.dims.map($=>Number($)??1),c=!O.areEqual(l,d),m=l,g=O.size(l),y=!1,w=!1,_=[c];if(c){let $=Ut.calcShape(l,d,!1);if(!$)throw new Error("Can't perform binary op on the given tensors");m=$.slice(),g=O.size(m);let S=O.size(l)===1,v=O.size(d)===1,b=l.length>0&&l[l.length-1]%4===0,k=d.length>0&&d[d.length-1]%4===0;_.push(S),_.push(v),_.push(b),_.push(k);let C=1;for(let I=1;I<m.length;I++){let E=l[l.length-I],z=d[d.length-I];if(E===z)C*=E;else break}C%4===0?(w=!0,y=!0):(S||v||b||k)&&(y=!0)}else y=!0;return _.push(y),{name:e,shaderCache:{hint:t+_.map($=>$.toString()).join("_"),inputDependencies:["rank","rank"]},getShaderSource:$=>bu($,l,d,m,y,c,w,n,i.dataType,r.dataType,s,o),getRunData:()=>({outputs:[{dims:m,dataType:s}],dispatchGroup:{x:Math.ceil(g/64/4)},programUniforms:[{type:12,data:Math.ceil(O.size(m)/4)},...X(l,d,m)]})}},je=(e,t,i,r,n,o)=>{e.compute($u(t,n??"",e.inputs[0],e.inputs[1],i,r,o))},Ac=e=>{je(e,"Add",(t,i)=>`${t}+${i}`)},Oc=e=>{je(e,"Div",(t,i)=>`${t}/${i}`)},Rc=e=>{je(e,"Equal",{scalar:(t,i)=>`u32(${t}==${i})`,vector:(t,i)=>`vec4<u32>(${t}==${i})`},void 0,void 0,9)},Bc=e=>{je(e,"Mul",(t,i)=>`${t}*${i}`)},Nc=e=>{let t=N("input",e.inputs[0].dataType,e.inputs[0].dims).type.value;je(e,"Pow",{scalar:(i,r)=>`pow_custom(${i},${r})`,vector:(i,r)=>`pow_vector_custom(${i},${r})`},`
    fn pow_custom(a : ${t}, b : ${t}) -> ${t} {
      if (b == ${t}(0.0)) {
        return ${t}(1.0);
      } else if (a < ${t}(0.0) && f32(b) != floor(f32(b))) {
        return ${t}(pow(f32(a), f32(b))); // NaN
      }
      return select(sign(a), ${t}(1.0), round(f32(abs(b) % ${t}(2.0))) != 1.0) * ${t}(${t==="i32"?"round":""}(pow(f32(abs(a)), f32(b))));
    }
    fn pow_vector_custom(a : vec4<${t}>, b : vec4<${t}>) -> vec4<${t}> {
      // TODO: implement vectorized pow
      return vec4<${t}>(pow_custom(a.x, b.x), pow_custom(a.y, b.y), pow_custom(a.z, b.z), pow_custom(a.w, b.w));
    }
      `)},Mc=e=>{je(e,"Sub",(t,i)=>`${t}-${i}`)},Dc=e=>{je(e,"Greater",{scalar:(t,i)=>`u32(${t}>${i})`,vector:(t,i)=>`vec4<u32>(${t}>${i})`},void 0,void 0,9)},Pc=e=>{je(e,"Less",{scalar:(t,i)=>`u32(${t}<${i})`,vector:(t,i)=>`vec4<u32>(${t}<${i})`},void 0,void 0,9)},Uc=e=>{je(e,"GreaterOrEqual",{scalar:(t,i)=>`u32(${t}>=${i})`,vector:(t,i)=>`vec4<u32>(${t}>=${i})`},void 0,void 0,9)},Wc=e=>{je(e,"LessOrEqual",{scalar:(t,i)=>`u32(${t}<=${i})`,vector:(t,i)=>`vec4<u32>(${t}<=${i})`},void 0,void 0,9)}}),vu,xu,Su,ku,qc,Vc,gy=V(()=>{"use strict";ie(),ue(),$e(),le(),vu=(e,t)=>{if(!e||e.length<1)throw new Error("too few inputs");let i=0,r=e[i],n=r.dataType,o=r.dims.length;e.forEach((s,l)=>{if(l!==i){if(s.dataType!==n)throw new Error("input tensors should be one type");if(s.dims.length!==o)throw new Error("input tensors should have the same shape");s.dims.forEach((d,c)=>{if(c!==t&&d!==r.dims[c])throw new Error("non concat dimensions must match")})}})},xu=(e,t)=>`
  fn calculateInputIndex(index: u32) -> u32 {
    let sizeInConcatAxis = array<u32, ${e}u>(${t});
    for (var i: u32 = 0u; i < ${e}; i += 1u ) {
      if (index < sizeInConcatAxis[i]) {
        return i;
      }
    }
    return ${e}u;
  }`,Su=(e,t)=>{let i=e.length,r=[];for(let n=0;n<i;++n){let o=t.setByOffset("global_idx",e[n].getByIndices("indices"));i===1?r.push(o):n===0?r.push(`if (inputIndex == ${n}u) { ${o} }`):n===i-1?r.push(`else { ${o} }`):r.push(`else if (inputIndex == ${n}) { ${o} }`)}return r.join(`
`)},ku=(e,t,i,r)=>{let n=O.size(i),o=new Array(e.length),s=new Array(e.length),l=0,d=[],c=[],m=[{type:12,data:n}];for(let $=0;$<e.length;++$)l+=e[$].dims[t],o[$]=l,c.push(e[$].dims.length),s[$]=N(`input${$}`,r,c[$]),d.push("rank"),m.push({type:12,data:o[$]});for(let $=0;$<e.length;++$)m.push(...X(e[$].dims));m.push(...X(i));let g=Q("output",r,i.length),y=g.indicesGet("indices",t),w=Array.from(Array(o.length).keys()).map($=>`uniforms.sizeInConcatAxis${$}`).join(","),_=$=>`

  ${(()=>{$.registerUniform("outputSize","u32");for(let S=0;S<e.length;S++)$.registerUniform(`sizeInConcatAxis${S}`,"u32");return $.declareVariables(...s,g)})()}

  ${xu(o.length,w)}

  ${$.mainStart()}
    ${$.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

    var indices = ${g.offsetToIndices("global_idx")};

    let inputIndex = calculateInputIndex(${y});
    if (inputIndex != 0u) {
      let sizeInConcatAxis = array<u32, ${o.length}u>(${w});
      ${y} -= sizeInConcatAxis[inputIndex - 1u];
    }

    ${Su(s,g)}
  }`;return{name:"Concat",shaderCache:{hint:`${t}`,inputDependencies:d},getRunData:()=>({outputs:[{dims:i,dataType:r}],dispatchGroup:{x:Math.ceil(n/64)},programUniforms:m}),getShaderSource:_}},qc=(e,t)=>{let i=e.inputs,r=i[0].dims,n=O.normalizeAxis(t.axis,r.length);vu(i,n);let o=r.slice();o[n]=i.reduce((l,d)=>l+(d.dims.length>n?d.dims[n]:0),0);let s=i.filter(l=>O.size(l.dims)>0);e.compute(ku(s,n,o,i[0].dataType),{inputs:s})},Vc=e=>ge({axis:e.axis})}),Tt,Ct,It,Va,zt=V(()=>{"use strict";ie(),ue(),Tt=(e,t,i="f32")=>{switch(e.activation){case"Relu":return`value = max(value, ${t}(0.0));`;case"Sigmoid":return`value = (${t}(1.0) / (${t}(1.0) + exp(-value)));`;case"Clip":return`value = clamp(value, ${t}(${i}(uniforms.clip_min)), ${t}(${i}(uniforms.clip_max)));`;case"HardSigmoid":return`value = max(${t}(0.0), min(${t}(1.0), ${i}(uniforms.alpha) * value + ${i}(uniforms.beta)));`;case"LeakyRelu":return`value = select(${i}(uniforms.alpha) * value, value, value >= ${t}(0.0));`;case"Tanh":return`let e2x = exp(-2.0 * abs(value));
              value = sign(value) * (1.0 - e2x) / (1.0 + e2x);
        `;case"":return"";default:throw new Error(`Unsupported activation ${e.activation}`)}},Ct=(e,t)=>{e.activation==="Clip"?t.push({type:1,data:e.clipMax},{type:1,data:e.clipMin}):e.activation==="HardSigmoid"?t.push({type:1,data:e.alpha},{type:1,data:e.beta}):e.activation==="LeakyRelu"&&t.push({type:1,data:e.alpha})},It=(e,t)=>{e.activation==="Clip"?t.push({name:"clip_max",type:"f32"},{name:"clip_min",type:"f32"}):e.activation==="HardSigmoid"?t.push({name:"alpha",type:"f32"},{name:"beta",type:"f32"}):e.activation==="LeakyRelu"&&t.push({name:"alpha",type:"f32"})},Va=e=>{let t=e?.activation||"";if(t==="HardSigmoid"){let[i,r]=e?.activation_params||[.2,.5];return{activation:t,alpha:i,beta:r}}else if(t==="Clip"){let[i,r]=e?.activation_params||[_p,wp];return{activation:t,clipMax:r,clipMin:i}}else if(t==="LeakyRelu"){let[i]=e?.activation_params||[.01];return{activation:t,alpha:i}}return{activation:t}}}),Ce,Lc,La=V(()=>{"use strict";Ce=(e,t)=>{switch(e){case 1:return t;case 2:return`vec2<${t}>`;case 3:return`vec3<${t}>`;case 4:return`vec4<${t}>`;default:throw new Error(`${e}-component is not supported.`)}},Lc=e=>`
      ${e?"value = value + getBiasByOutputCoords(coords);":""}
      `}),Gc,yy=V(()=>{"use strict";Gc=e=>`
fn getIndexFromCoords4D(coords : vec4<i32>, shape : vec4<i32>) -> i32 {
  return dot(coords, vec4<i32>(
      shape.y * shape.z * shape.w, shape.z * shape.w, shape.w, 1));
}
fn getOutputIndexFromCoords(coords : vec4<i32>) -> i32 {
  return dot(coords, vec4<i32>(
    i32(${e}.x), i32(${e}.y), i32(${e}.z), 1));
}
`}),sr,Ga,Ha=V(()=>{"use strict";ie(),ue(),le(),zt(),sr=(e,t,i,r,n)=>{let o=r-i;return`
      ${Array.from({length:i}).map((s,l)=>`
      if (${Z(t.shape,l,t.rank)} != 1) {
        ${t.indicesSet(e,l,Z(n,l+o,r))}
      } else {
        ${t.indicesSet(e,l,0)}
      }`).join("")}
`},Ga=(e,t,i,r,n=!1,o)=>{let s=e[0].dims,l=e[1].dims,d=s[s.length-2],c=l[l.length-1],m=s[s.length-1],g=be(c),y=be(m),w=be(d),_=O.size(i)/g/w,$=e.length>2,S=r?r.slice(0,-2):i.slice(0,-2),v=[O.size(S),d,c],b=[{type:12,data:_},{type:12,data:d},{type:12,data:c},{type:12,data:m}];Ct(t,b),b.push(...X(S,s,l)),$&&b.push(...X(e[2].dims)),b.push(...X(v));let k=C=>{let I=Pa("batch_dims",e[0].dataType,S.length),E=N("a",e[0].dataType,s.length,y),z=N("b",e[1].dataType,l.length,g),M=Q("output",e[0].dataType,v.length,g),W=Te(M.type.tensor),H=Tt(t,M.type.value,W),Y=[E,z],te="";if($){let re=n?g:1;Y.push(N("bias",e[2].dataType,e[2].dims.length,re)),te=`${n?`value += bias[col / ${re}];`:`value += ${M.type.value}(bias[row + i]);`}`}let P=[{name:"output_size",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"}];It(t,P);let j=()=>{let re=`var a_data: ${E.type.value};`;for(let F=0;F<y;F++)re+=`
              let b_data${F} = b[(b_offset + (k + ${F}) * uniforms.N + col) / ${g}];`;for(let F=0;F<w;F++){re+=`a_data = a[(a_offset + (row + ${F}) * uniforms.K + k) / ${y}];`;for(let de=0;de<y;de++)re+=`
            values[${F}] = fma(${z.type.value}(a_data${y===1?"":`[${de}]`}), b_data${de}, values[${F}]);
`}return re};return`
  ${C.registerUniforms(P).registerInternalVariables(I).declareVariables(...Y,M)}
  ${C.mainStart()}
    ${C.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let col = (global_idx % (uniforms.N / ${g})) * ${g};
    var index1 = global_idx / (uniforms.N / ${g});
    let stride1 = uniforms.M / ${w};
    let row = (index1 % stride1) * ${w};
    let batch = index1 / stride1;

    ${i.length===2?"":`let batch_indices = ${I.offsetToIndices("batch")};`}

    var a_indices: ${E.type.indices};
    ${sr("a_indices",E,E.rank-2,I.rank,"batch_indices")}
    ${E.indicesSet("a_indices",E.rank-2,0)}
    ${E.indicesSet("a_indices",E.rank-1,0)}
    let a_offset = ${E.indicesToOffset("a_indices")};

    var b_indices: ${z.type.indices};
    ${sr("b_indices",z,z.rank-2,I.rank,"batch_indices")}
    ${z.indicesSet("b_indices",z.rank-2,0)}
    ${z.indicesSet("b_indices",z.rank-1,0)}
    let b_offset = ${z.indicesToOffset("b_indices")};
    var values: array<${M.type.value}, ${w}>;
    for (var k: u32 = 0u; k < uniforms.K; k = k + ${y}) {
      ${j()}
    }
    for (var i = 0u; i < ${w}u; i++) {
      var value = values[i];
      ${te}
      ${H}
      let cur_indices = ${M.type.indices}(batch, row + i, col);
      let offset = ${M.indicesToOffset("cur_indices")};
      ${M.setByOffset(`offset / ${g}`,"value")};
    }
  }
  `};return{name:"MatMulNaive",shaderCache:{hint:`${t.activation};${g};${y};${w};${n}`,inputDependencies:$?["rank","rank","rank"]:["rank","rank"]},getRunData:()=>({outputs:[{dims:o?o(i):i,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(_/64)},programUniforms:b}),getShaderSource:k}}}),Tu,Cu,_a,Bi,Iu,wa,Eu,Lr,Fa=V(()=>{"use strict";ie(),ue(),le(),zt(),Ha(),La(),Tu=(e,t)=>e?`
        mm_Asub[inputRow][inputCol] = mm_readA(batch,
          kStart + inputRow,
          globalRowStart / innerElementSize + inputCol${t?", batchIndices":""});
        `:`
        mm_Asub[inputRow][inputCol] = mm_readA(batch,
          globalRow + innerRow,
          kStart / innerElementSize + inputCol${t?", batchIndices":""});
        `,Cu=(e,t)=>e?`
        let ACached0 = mm_Asub[k * innerElementSize][localRow];
        let ACached1 = mm_Asub[k * innerElementSize + 1][localRow];
        let ACached2 = mm_Asub[k * innerElementSize + 2][localRow];
        ${t===3?"":"let ACached3 = mm_Asub[k * innerElementSize + 3][localRow];"}
        for (var i = 0; i < rowPerThread; i = i + 1) {
          acc[i] = BCached0 * ACached0[i] + acc[i];
          acc[i] = BCached1 * ACached1[i] + acc[i];
          acc[i] = BCached2 * ACached2[i] + acc[i];
          ${t===3?"":"acc[i] = BCached3 * ACached3[i] + acc[i];"}
        }`:`
        for (var i = 0; i < rowPerThread; i = i + 1) {
          let ACached = mm_Asub[tileRow + i][k];
          acc[i] = BCached0 * ACached.x + acc[i];
          acc[i] = BCached1 * ACached.y + acc[i];
          acc[i] = BCached2 * ACached.z + acc[i];
          ${t===3?"":"acc[i] = BCached3 * ACached.w + acc[i];"}
        }`,_a=(e,t,i="f32",r,n=!1,o=32,s=!1,l=32)=>{let d=t[1]*e[1],c=t[0]*e[0],m=n?d:o,g=n?o:d,y=m/t[0],w=o/t[1];if(!((n&&y===4&&e[1]===4||!n&&(y===3||y===4))&&m%t[0]===0&&o%t[1]===0&&e[0]===4))throw new Error(`If transposeA ${n} is true, innerElementSize ${y} and workPerThread[1] ${e[1]} must be 4.
      Otherwise, innerElementSize ${y} must be 3 or 4.
  tileAWidth ${m} must be divisible by workgroupSize[0]${t[0]}. tileInner ${o} must be divisible by workgroupSize[1] ${t[1]}. colPerThread ${e[0]} must be 4.`);return`
var<workgroup> mm_Asub: array<array<vec${y}<${i}>, ${m/y}>, ${g}>;
var<workgroup> mm_Bsub: array<array<vec4<${i}>, ${c/e[0]}>, ${o}>;

const rowPerThread = ${e[1]};
const colPerThread = ${e[0]};
const innerElementSize = ${y};
const tileInner = ${o};

@compute @workgroup_size(${t[0]}, ${t[1]}, ${t[2]})
fn main(@builtin(local_invocation_id) localId : vec3<u32>,
        @builtin(global_invocation_id) globalId : vec3<u32>,
        @builtin(workgroup_id) workgroupId : vec3<u32>) {
  let localRow = i32(localId.y);
  let tileRow = localRow * rowPerThread;
  let tileCol = i32(localId.x);

  let globalRow =i32(globalId.y) * rowPerThread;
  let globalCol = i32(globalId.x);
  let batch = ${s?"0":"i32(globalId.z)"};
  ${r?`let batchIndices = ${r.offsetToIndices("u32(batch)")};`:""}
  let globalRowStart = i32(workgroupId.y) * ${d};

  let num_tiles = ${s?`${Math.ceil(l/o)}`:"(uniforms.dim_inner - 1) / tileInner + 1"};
  var kStart = ${s?`i32(globalId.z) * ${l}`:"0"};

  var acc: array<vec4<${i}>, rowPerThread>;

  // Loop over shared dimension.
  let tileRowB = localRow * ${w};
  for (var t = 0; t < num_tiles; t = t + 1) {
      // Load one tile of A into local memory.
      for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
          let inputRow = tileRow + innerRow;
          let inputCol = tileCol;
          ${Tu(n,r)}
      }

      // Load one tile of B into local memory.
      for (var innerRow = 0; innerRow < ${w}; innerRow = innerRow + 1) {
          let inputRow = tileRowB + innerRow;
          let inputCol = tileCol;
          mm_Bsub[inputRow][inputCol] = mm_readB(batch, kStart + inputRow, globalCol${r?", batchIndices":""});
      }
      kStart = kStart + tileInner;
      workgroupBarrier();

      // Compute acc values for a single thread.
      for (var k = 0; k < tileInner / innerElementSize; k = k + 1) {
          let BCached0 = mm_Bsub[k * innerElementSize][tileCol];
          let BCached1 = mm_Bsub[k * innerElementSize + 1][tileCol];
          let BCached2 = mm_Bsub[k * innerElementSize + 2][tileCol];
          ${y===3?"":"let BCached3 = mm_Bsub[k * innerElementSize + 3][tileCol];"}

          ${Cu(n,y)}
      }

      workgroupBarrier();
  }

  for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      mm_write(batch, globalRow + innerRow, globalCol, acc[innerRow]);
  }
}`},Bi=(e,t)=>e?`
            mm_Asub[inputRow][inputCol] = mm_readA(batch,
              kStart + inputRow,
              globalRowStart + inputCol${t?", batchIndices":""});
            `:`
            mm_Asub[inputRow][inputCol] = mm_readA(batch,
              globalRowStart + inputRow,
              kStart + inputCol${t?", batchIndices":""});
            `,Iu=e=>e?"let ACached = mm_Asub[k][tileRow + innerRow];":"let ACached = mm_Asub[tileRow + innerRow][k];",wa=(e,t,i="f32",r,n=!1,o=32,s=!1,l=32,d=!1)=>{let c=e[1]*t[1],m=e[0]*t[0],g=n?c:o,y=n?o:c;if(!(y%t[1]===0&&g%t[0]===0&&o%t[1]===0))throw new Error(`tileAHight ${y} must be divisible by workgroupSize[1]${t[1]}, tileAWidth ${g} must be divisible by workgroupSize[0]${t[0]}, tileInner ${o} must be divisible by workgroupSize[1]${t[1]}`);let w=y/t[1],_=g/t[0],$=o/t[1],S=d?`
    let localRow = i32(localId.y);
    let localCol = i32(localId.x);
    let globalRowStart = i32(workgroupId.y) * ${c};
    let globalColStart = i32(workgroupId.x) * ${m};

    // Loop over shared dimension.
    for (var t = 0; t < num_tiles; t = t + 1) {
      // Load one tile of A into local memory.
      for (var inputRow = localRow; inputRow < ${y}; inputRow = inputRow + ${t[1]}) {
        for (var inputCol = localCol; inputCol < ${g}; inputCol = inputCol + ${t[0]}) {
          ${Bi(n,r)}
        }
      }
      // Load one tile of B into local memory.
      for (var inputRow = localRow; inputRow < ${o}; inputRow = inputRow + ${t[1]}) {
            for (var inputCol = localCol; inputCol < ${m}; inputCol = inputCol + ${t[0]}) {
          mm_Bsub[inputRow][inputCol] = mm_readB(batch,
            kStart + inputRow,
            globalColStart + inputCol${r?", batchIndices":""});
        }
      }
      kStart = kStart + tileInner;
      workgroupBarrier();

      // Compute acc values for a single thread.
      var BCached : array<${i}, colPerThread>;
      for (var k = 0; k < tileInner; k = k + 1) {
        for (var inner = 0; inner < colPerThread; inner = inner + 1) {
          BCached[inner] = mm_Bsub[k][localCol + inner * ${t[0]}];
        }
        for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
          let ACached = ${n?`mm_Asub[k][localRow + innerRow * ${t[1]}];`:`mm_Asub[localRow + innerRow * ${t[1]}][k];`}
          for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
            acc[innerRow][innerCol] = acc[innerRow][innerCol] +
                ACached * BCached[innerCol];
          }
        }
      }
      workgroupBarrier();
    }
    for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      let gRow = globalRowStart + localRow + innerRow * ${t[1]};
      for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
        let gCol = globalColStart + localCol + innerCol * ${t[0]};
        mm_write(batch, gRow, gCol, acc[innerRow][innerCol]);
      }
    }
    `:`
let tileRow = i32(localId.y) * rowPerThread;
let tileCol = i32(localId.x) * colPerThread;

let globalRow = i32(globalId.y) * rowPerThread;
let globalCol = i32(globalId.x) * colPerThread;
let globalRowStart = i32(workgroupId.y) * ${c};

let tileRowA = i32(localId.y) * ${w};
let tileColA = i32(localId.x) * ${_};
let tileRowB = i32(localId.y) * ${$};
// Loop over shared dimension.
for (var t = 0; t < num_tiles; t = t + 1) {
  // Load one tile of A into local memory.
  for (var innerRow = 0; innerRow < ${w}; innerRow = innerRow + 1) {
    for (var innerCol = 0; innerCol < ${_}; innerCol = innerCol + 1) {
      let inputRow = tileRowA + innerRow;
      let inputCol = tileColA + innerCol;
      ${Bi(n,r)}
    }
  }

  // Load one tile of B into local memory.
  for (var innerRow = 0; innerRow < ${$}; innerRow = innerRow + 1) {
    for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
      let inputRow = tileRowB + innerRow;
      let inputCol = tileCol + innerCol;
      mm_Bsub[inputRow][inputCol] = mm_readB(batch,
        kStart + inputRow,
        globalCol + innerCol${r?", batchIndices":""});
    }
  }
  kStart = kStart + tileInner;
  workgroupBarrier();

  // Compute acc values for a single thread.
  var BCached : array<${i}, colPerThread>;
  for (var k = 0; k < tileInner; k = k + 1) {
    for (var inner = 0; inner < colPerThread; inner = inner + 1) {
      BCached[inner] = mm_Bsub[k][tileCol + inner];
    }

    for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      ${Iu(n)}
      for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
        acc[innerRow][innerCol] = acc[innerRow][innerCol] + ACached * BCached[innerCol];
      }
    }
  }

  workgroupBarrier();
}

for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
  for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
    mm_write(batch, globalRow + innerRow, globalCol + innerCol,
        acc[innerRow][innerCol]);
  }
}
`;return`
  var<workgroup> mm_Asub : array<array<${i}, ${g}>, ${y}>;
  var<workgroup> mm_Bsub : array<array<${i}, ${m}>, ${o}>;
  const rowPerThread = ${e[1]};
  const colPerThread = ${e[0]};
  const tileInner = ${o};

@compute @workgroup_size(${t[0]}, ${t[1]}, ${t[2]})
fn main(@builtin(local_invocation_id) localId : vec3<u32>,
        @builtin(global_invocation_id) globalId : vec3<u32>,
        @builtin(workgroup_id) workgroupId : vec3<u32>) {
    let batch = ${s?"0":"i32(globalId.z)"};
    ${r?`let batchIndices = ${r.offsetToIndices("u32(batch)")};`:""}
    let num_tiles = ${s?`${Math.ceil(l/o)}`:"(uniforms.dim_inner - 1) / tileInner + 1"};
    var kStart = ${s?`i32(globalId.z) * ${l}`:"0"};

    var acc : array<array<${i}, colPerThread>, rowPerThread>;
    ${S}
  }
`},Eu=(e,t,i,r,n=!1)=>{let[o,s,l,d]=r,c=Te(r[0].type.tensor);return`
    fn mm_readA(batch: i32, row: i32, colIn: i32, batchIndices: ${o.type.indices}) -> ${Ce(e,c)} {
      var value = ${Ce(e,c)}(0.0);
      let col = colIn * ${e};
      if(row < uniforms.dim_a_outer && col < uniforms.dim_inner)
      {
        var aIndices: ${s.type.indices};
        ${sr("aIndices",s,s.rank-2,o.rank,"batchIndices")}
        ${s.indicesSet("aIndices",s.rank-2,"u32(row)")}
        ${s.indicesSet("aIndices",s.rank-1,"u32(colIn)")}
        value = ${s.getByIndices("aIndices")};
      }
      return value;
    }

    fn mm_readB(batch: i32, row: i32, colIn: i32, batchIndices: ${o.type.indices}) -> ${Ce(e,c)} {
      var value = ${Ce(e,c)}(0.0);
      let col = colIn * ${e};
      if(row < uniforms.dim_inner && col < uniforms.dim_b_outer)
      {
        var bIndices: ${l.type.indices};
        ${sr("bIndices",l,l.rank-2,o.rank,"batchIndices")}
        ${l.indicesSet("bIndices",l.rank-2,"u32(row)")}
        ${l.indicesSet("bIndices",l.rank-1,"u32(colIn)")}
        value = ${l.getByIndices("bIndices")};
      }
      return value;
    }

    fn mm_write(batch: i32, row: i32, colIn: i32, valueIn: ${Ce(e,c)}) {
      let col = colIn * ${e};
      if (row < uniforms.dim_a_outer && col < uniforms.dim_b_outer) {
        var value = valueIn;
        let coords = vec3<i32>(batch, row, colIn);
        ${t?`value = value + ${n?"bias[colIn]":`${Ce(e,c)}(bias[row])`};`:""}
        ${i}
        ${d.setByIndices("vec3<u32>(coords)","value")}
      }
    }
    `},Lr=(e,t,i,r,n=!1,o)=>{let s=e[0].dims,l=e[1].dims,d=s.slice(0,-2),c=l.slice(0,-2),m=r?r.slice(0,-2):i.slice(0,-2),g=O.size(m),y=s[s.length-2],w=s[s.length-1],_=l[l.length-1],$=w%4===0&&_%4===0,S=y<=8?[4,1,1]:[4,4,1],v=[8,8,1],b=[Math.ceil(_/v[0]/S[0]),Math.ceil(y/v[1]/S[1]),Math.ceil(g/v[2]/S[2])],k=$?4:1,C=[...d,y,w/k],I=C.length,E=[...c,w,_/k],z=E.length,M=[g,y,_/k],W=[{type:6,data:y},{type:6,data:_},{type:6,data:w}];Ct(t,W),W.push(...X(m,C,E));let H=["rank","rank"],Y=e.length>2;Y&&(W.push(...X(e[2].dims)),H.push("rank")),W.push(...X(M));let te=P=>{let j=m.length,re=Pa("batchDims",e[0].dataType,j,1),F=Te(e[0].dataType),de=N("a",e[0].dataType,I,k),pe=N("b",e[1].dataType,z,k),K=Q("result",e[0].dataType,M.length,k),ce=[de,pe];if(Y){let ve=n?k:1;ce.push(N("bias",e[2].dataType,e[2].dims.length,ve))}let U=[{name:"dim_a_outer",type:"i32"},{name:"dim_b_outer",type:"i32"},{name:"dim_inner",type:"i32"}];It(t,U);let L=Te(K.type.tensor),B=Tt(t,K.type.value,L),ee=Eu(k,Y,B,[re,de,pe,K],n);return`
  ${P.registerUniforms(U).registerInternalVariables(re).declareVariables(...ce,K)}
  ${ee}
  ${$?_a(S,v,F,re):wa(S,v,F,re)}
                   `};return{name:"MatMul",shaderCache:{hint:`${S};${t.activation};${$};${n}`,inputDependencies:H},getRunData:()=>({outputs:[{dims:o?o(i):i,dataType:e[0].dataType}],dispatchGroup:{x:b[0],y:b[1],z:b[2]},programUniforms:W}),getShaderSource:te}}}),zu,Hc,_y=V(()=>{"use strict";ie(),st(),le(),zt(),La(),yy(),Fa(),zu=(e,t,i,r,n=!1,o,s=4,l=4,d=4,c="f32")=>{let m=W=>{switch(W){case 1:return"resData = x[xIndex];";case 3:return`resData = vec3<${c}>(x[xIndex], x[xIndex + 1], x[xIndex + 2]);`;case 4:return"resData = x[xIndex / 4];";default:throw new Error(`innerElementSize ${W} is not supported.`)}},g=W=>{switch(W){case 1:return"return w[row * i32(uniforms.w_shape[3]) + colIn];";case 4:return"return w[row * i32(uniforms.w_shape[3]) / 4 + colIn];";default:throw new Error(`innerElementSize ${W} is not supported.`)}},y=e?`
    let coord = vec4<i32>(batch, xRow, xCol, xCh);
    `:`
    let coord = vec4<i32>(batch, xCh, xRow, xCol);
    `,w=e?`
    let coords = vec4<i32>(
      batch,
      row / outWidth,
      row % outWidth,
      col);
    `:`
    let coords = vec4<i32>(
      batch,
      row,
      col / outWidth,
      col % outWidth);
    `,_=e?"i32(uniforms.x_shape[1])":"i32(uniforms.x_shape[2])",$=e?"i32(uniforms.x_shape[2])":"i32(uniforms.x_shape[3])",S=e?"row":"col",v=e?"col":"row",b=`
    let inChannels = i32(uniforms.w_shape[2]);
    let outWidth = ${e?"i32(uniforms.result_shape[2])":"i32(uniforms.result_shape[3])"};
    let outRow = ${S} / outWidth;
    let outCol = ${S} % outWidth;

    let WRow = ${v} / (i32(uniforms.w_shape[1]) * inChannels);
    let WCol = ${v} / inChannels % i32(uniforms.w_shape[1]);
    let xRow = outRow * uniforms.stride[0] + uniforms.dilation[0] * WRow - uniforms.pad[0];
    let xCol = outCol * uniforms.stride[1] + uniforms.dilation[1] * WCol - uniforms.pad[1];
    let xCh = ${v} % inChannels;
    var resData = ${Ce(s,c)}(0.0);
    // The bounds checking is always needed since we use it to pad zero for
    // the 'same' padding type.
    if (xRow >= 0 && xRow < ${_} && xCol >= 0 && xCol < ${$}) {
      ${y}
      let xIndex = getIndexFromCoords4D(coord, vec4<i32>(uniforms.x_shape));
      ${m(s)}
    }
    return resData;`,k=e?t&&r?`
    let col = colIn * ${s};
    ${b}`:`
    let col = colIn * ${s};
    if (row < uniforms.dim_a_outer && col < uniforms.dim_inner) {
      ${b}
    }
    return ${Ce(s,c)}(0.0);`:r&&i?`
    let col = colIn * ${s};
    ${b}`:`
    let col = colIn * ${s};
    if (row < uniforms.dim_inner && col < uniforms.dim_b_outer) {
      ${b}
    }
    return ${Ce(s,c)}(0.0);`,C=e?r&&i?g(l):`
    let col = colIn * ${l};
    if (row < uniforms.dim_inner && col < uniforms.dim_b_outer) {
      ${g(l)}
    }
    return ${Ce(l,c)}(0.0);`:`
    let col = colIn * ${l};
    if (row < uniforms.dim_inner && col < uniforms.dim_a_outer) {
      ${g(l)}
    }
    return ${Ce(l,c)}(0.0);`,I=Ce(d,c),E=Ce(e?s:l,c),z=Ce(e?l:s,c),M=Tt(o,I,c);return`
    fn mm_readA(batch: i32, row : i32, colIn : i32) -> ${E} {
      ${e?k:C}
    }

    fn mm_readB(batch: i32, row : i32, colIn : i32) -> ${z} {
      ${e?C:k}
    }

    fn mm_write(batch: i32, row : i32, colIn : i32, valueIn : ${I}) {
      let col = colIn * ${d};
      if (row < uniforms.dim_a_outer && col < uniforms.dim_b_outer)
      {
      var value = valueIn;
      let outWidth = ${e?"i32(uniforms.result_shape[2])":"i32(uniforms.result_shape[3])"};
      ${w}
      ${Lc(n)}
      ${M}
      setOutputAtCoords(coords[0], coords[1], coords[2], coords[3], value);
      }
    }`},Hc=(e,t,i,r,n,o,s,l,d)=>{let c=t.format==="NHWC",m=c?e[0].dims[3]:e[0].dims[1],g=i[0],y=c?i[2]:i[3],w=c?i[1]:i[2],_=c?i[3]:i[1],$=c&&(m%4===0||m%3===0)&&_%4===0,S=c?_:y*w,v=c?y*w:_,b=[8,8,1],k=r<=8?[4,1,1]:[4,4,1],C=[Math.ceil(S/b[0]/k[0]),Math.ceil(v/b[1]/k[1]),Math.ceil(g/b[2]/k[2])];he("verbose",()=>`[conv2d_mm_webgpu] dispatch = ${C}`);let I=$?c&&m%4!==0?3:4:1,E=b[1]*k[1],z=b[0]*k[0],M=Math.max(b[0]*I,b[1]),W=r%E===0,H=n%z===0,Y=o%M===0,te=$?[I,4,4]:[1,1,1],P=[{type:6,data:r},{type:6,data:n},{type:6,data:o},{type:6,data:[t.pads[0],t.pads[1]]},{type:6,data:t.strides},{type:6,data:t.dilations}];Ct(t,P),P.push(...X(e[0].dims,e[1].dims));let j=["rank","rank"];s&&(P.push(...X(e[2].dims)),j.push("rank")),P.push(...X(i));let re=F=>{let de=[{name:"dim_a_outer",type:"i32"},{name:"dim_b_outer",type:"i32"},{name:"dim_inner",type:"i32"},{name:"pad",type:"i32",length:2},{name:"stride",type:"i32",length:2},{name:"dilation",type:"i32",length:2}];It(t,de);let pe=$?4:1,K=Te(e[0].dataType),ce=`
      fn setOutputAtIndex(flatIndex : i32, value : ${$?`vec4<${K}>`:K}) {
        result[flatIndex] = ${$?`vec4<${K}>`:K}(value);
      }
      fn setOutputAtCoords(d0 : i32, d1 : i32, d2 : i32, d3 : i32, value : ${$?`vec4<${K}>`:K}) {
        let flatIndex = getOutputIndexFromCoords(vec4<i32>(d0, d1, d2, d3));
        setOutputAtIndex(flatIndex ${$?"/ 4":""}, value);
      }`,U=N("x",e[0].dataType,e[0].dims.length,I===3?1:I),L=N("w",e[1].dataType,e[1].dims.length,pe),B=[U,L],ee=Q("result",e[0].dataType,i.length,pe);if(s){let ve=N("bias",e[2].dataType,e[2].dims.length,pe);B.push(ve),ce+=`
        fn getBiasByOutputCoords(coords : vec4<i32>) -> ${$?`vec4<${K}>`:K} {
          return bias[coords.${c?"w":"y"}${$?"/ 4":""}];
        }`}return`
        ${Gc("uniforms.result_strides")}
        //struct Uniforms { xShape : vec4<i32>, wShape : vec4<i32>, outShape : vec4<i32>,
        //  outShapeStrides: vec3<i32>, filterDims : vec2<i32>, pad : vec2<i32>, stride : vec2<i32>,
        //  dilation : vec2<i32>, dimAOuter : i32, dimBOuter : i32, dimInner : i32 };
        ${F.registerUniforms(de).declareVariables(...B,ee)}
        ${ce}
        ${zu(c,W,H,Y,s,t,te[0],te[1],te[2],K)}
        ${$?_a(k,b,K,void 0,!c,M):wa(k,b,K,void 0,!c,M,!1,void 0,l)}`};return{name:"Conv2DMatMul",shaderCache:{hint:`${t.cacheKey};${I};${$};${W};${H};${Y};${E};${z};${M}`,inputDependencies:j},getRunData:()=>({outputs:[{dims:d?d(i):i,dataType:e[0].dataType}],dispatchGroup:{x:C[0],y:C[1],z:C[2]},programUniforms:P}),getShaderSource:re}}}),Au,Ni,Zt,Ou,Mi,Ru,Fc,jc,wy=V(()=>{"use strict";ie(),st(),ue(),le(),zt(),La(),Au=e=>{let t=1;for(let i=0;i<e.length;i++)t*=e[i];return t},Ni=e=>typeof e=="number"?[e,e,e]:e,Zt=(e,t)=>t<=1?e:e+(e-1)*(t-1),Ou=(e,t,i,r=1)=>{let n=Zt(t,r);return Math.floor((e[0]*(i-1)-i+n)/2)},Mi=(e,t,i,r,n)=>{n==null&&(n=Ou(e,t[0],r[0]));let o=[0,0,0,i];for(let s=0;s<3;s++)e[s]+2*n>=t[s]&&(o[s]=Math.trunc((e[s]-t[s]+2*n)/r[s]+1));return o},Ru=(e,t,i,r,n,o,s,l,d,c)=>{let m,g,y,w;if(e==="VALID"&&(e=0),typeof e=="number"){m={top:e,bottom:e,left:e,right:e,front:e,back:e};let _=Mi([t,i,r,1],[l,d,c],1,[n,o,s],e);g=_[0],y=_[1],w=_[2]}else if(Array.isArray(e)){if(!e.every(($,S,v)=>$===v[0]))throw Error(`Unsupported padding parameter: ${e}`);m={top:e[0],bottom:e[1],left:e[2],right:e[3],front:e[4],back:e[5]};let _=Mi([t,i,r,1],[l,d,c],1,[n,o,s],e[0]);g=_[0],y=_[1],w=_[2]}else if(e==="SAME_UPPER"){g=Math.ceil(t/n),y=Math.ceil(i/o),w=Math.ceil(r/s);let _=(g-1)*n+l-t,$=(y-1)*o+d-i,S=(w-1)*s+c-r,v=Math.floor(_/2),b=_-v,k=Math.floor($/2),C=$-k,I=Math.floor(S/2),E=S-I;m={top:k,bottom:C,left:I,right:E,front:v,back:b}}else throw Error(`Unknown padding parameter: ${e}`);return{padInfo:m,outDepth:g,outHeight:y,outWidth:w}},Fc=(e,t,i,r,n,o=!1,s="channelsLast")=>{let l,d,c,m,g;if(s==="channelsLast")[l,d,c,m,g]=e;else if(s==="channelsFirst")[l,g,d,c,m]=e;else throw new Error(`Unknown dataFormat ${s}`);let[y,,w,_,$]=t,[S,v,b]=Ni(i),[k,C,I]=Ni(r),E=Zt(w,k),z=Zt(_,C),M=Zt($,I),{padInfo:W,outDepth:H,outHeight:Y,outWidth:te}=Ru(n,d,c,m,S,v,b,E,z,M),P=o?y*g:y,j=[0,0,0,0,0];return s==="channelsFirst"?j=[l,P,H,Y,te]:s==="channelsLast"&&(j=[l,H,Y,te,P]),{batchSize:l,dataFormat:s,inDepth:d,inHeight:c,inWidth:m,inChannels:g,outDepth:H,outHeight:Y,outWidth:te,outChannels:P,padInfo:W,strideDepth:S,strideHeight:v,strideWidth:b,filterDepth:w,filterHeight:_,filterWidth:$,effectiveFilterDepth:E,effectiveFilterHeight:z,effectiveFilterWidth:M,dilationDepth:k,dilationHeight:C,dilationWidth:I,inShape:e,outShape:j,filterShape:t}},jc=(e,t,i,r,n,o)=>{let s=o==="channelsLast",l=s?e[0].dims[3]:e[0].dims[1],d=!1,c=[64,1,1],m={x:i.map((b,k)=>k)},g=[Math.ceil(Au(m.x.map(b=>i[b]))/c[0]),1,1];he("verbose",()=>`[conv3d_naive_webgpu] dispatch = ${g}`);let y=d?s&&l%4!==0?3:4:1,w=O.size(i),_=[{type:12,data:w},{type:12,data:r},{type:12,data:n},{type:12,data:t.strides},{type:12,data:t.dilations}];Ct(t,_),_.push(...X(e[0].dims,e[1].dims));let $=["rank","rank"],S=e.length===3;S&&(_.push(...X(e[2].dims)),$.push("rank")),_.push(...X(i));let v=b=>{let k=[{name:"output_size",type:"u32"},{name:"filter_dims",type:"u32",length:r.length},{name:"pads",type:"u32",length:n.length},{name:"strides",type:"u32",length:t.strides.length},{name:"dilations",type:"u32",length:t.dilations.length}];It(t,k);let C=d?4:1,I=Te(e[0].dataType),E=N("x",e[0].dataType,e[0].dims.length,y===3?1:y),z=N("W",e[1].dataType,e[1].dims.length,C),M=[E,z],W=Q("result",e[0].dataType,i.length,C),H="";if(S){let P=N("bias",e[2].dataType,e[2].dims.length,C);M.push(P),H+=`
        fn getBiasByOutputCoords(coords : array<u32, 5>) -> ${d?`vec4<${I}>`:I} {
          return bias[${s?Z("coords",4,5):Z("coords",1,5)}${d?"/ 4":""}];
        }`}let Y=Ce(y,I),te=Tt(t,Y,I);return`
            ${H}
            fn getX(d0 : u32, d1 : u32, d2 : u32, d3 : u32, d4 : u32) -> f32 {
              let aIndices = array<u32, 5>(d0, d1, d2, d3, d4);
              return ${E.getByIndices("aIndices")};
            }
            fn getW(d0 : u32, d1 : u32, d2 : u32, d3 : u32, d4 : u32) -> f32 {
              let aIndices = array<u32, 5>(d0, d1, d2, d3, d4);
              return ${z.getByIndices("aIndices")};
            }
          ${b.registerUniforms(k).declareVariables(...M,W)}
          ${b.mainStart()}
          ${b.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
              let coords = ${W.offsetToIndices("global_idx")};
              let batch = ${Z("coords",0,E.rank)};
              let d2 = ${s?Z("coords",E.rank-1,E.rank):Z("coords",1,E.rank)};
              let xFRCCorner = vec3<u32>(${s?Z("coords",1,E.rank):Z("coords",2,E.rank)},
              ${s?Z("coords",2,E.rank):Z("coords",3,E.rank)},
              ${s?Z("coords",3,E.rank):Z("coords",4,E.rank)}) * uniforms.strides - uniforms.pads;
              let xFCorner = xFRCCorner.x;
              let xRCorner = xFRCCorner.y;
              let xCCorner = xFRCCorner.z;
              let xShapeY = ${s?Z("uniforms.x_shape",1,E.rank):Z("uniforms.x_shape",2,E.rank)};
              let xShapeZ = ${s?Z("uniforms.x_shape",2,E.rank):Z("uniforms.x_shape",3,E.rank)};
              let xShapeW = ${s?Z("uniforms.x_shape",3,E.rank):Z("uniforms.x_shape",4,E.rank)};
              let xShapeU = ${s?Z("uniforms.x_shape",4,E.rank):Z("uniforms.x_shape",1,E.rank)};
              let inputDepthNearestVec4 = (xShapeU / 4) * 4;
              let inputDepthVec4Remainder = xShapeU % 4;

              var value = 0.0;
              for (var wF = 0u; wF < uniforms.filter_dims[0]; wF++) {
                let xF = xFCorner + wF * uniforms.dilations[0];
                if (xF < 0 || xF >= xShapeY) {
                  continue;
                }

                for (var wR = 0u; wR < uniforms.filter_dims[1]; wR++) {
                  let xR = xRCorner + wR * uniforms.dilations[1];
                  if (xR < 0 || xR >= xShapeZ) {
                    continue;
                  }

                  for (var wC = 0u; wC < uniforms.filter_dims[2]; wC++) {
                    let xC = xCCorner + wC * uniforms.dilations[2];
                    if (xC < 0 || xC >= xShapeW) {
                      continue;
                    }

                    for (var d1 = 0u; d1 < inputDepthNearestVec4; d1 += 4) {
                      ${s?`let xValues = vec4<f32>(
                               getX(batch, xF, xR, xC, d1),
                               getX(batch, xF, xR, xC, d1 + 1),
                               getX(batch, xF, xR, xC, d1 + 2),
                               getX(batch, xF, xR, xC, d1 + 3));
                            `:`let xValues = vec4<f32>(
                               getX(batch, d1, xF, xR, xC),
                               getX(batch, d1 + 1, xF, xR, xC),
                               getX(batch, d1 + 2, xF, xR, xC),
                               getX(batch, d1 + 3, xF, xR, xC));
                            `}
                            let wValues = vec4<f32>(
                              getW(d2, d1, wF, wR, wC),
                              getW(d2, d1 + 1, wF, wR, wC),
                              getW(d2, d1 + 2, wF, wR, wC),
                              getW(d2, d1 + 3, wF, wR, wC));
                      value += dot(xValues, wValues);
                    }
                    if (inputDepthVec4Remainder == 1) {
                        ${s?`value += getX(batch, xF, xR, xC, inputDepthNearestVec4)
                          * getW(d2, inputDepthNearestVec4, wF, wR, wC);`:`value += getX(batch, inputDepthNearestVec4, xF, xR, xC)
                          * getW(d2, inputDepthNearestVec4, wF, wR, wC);`}
                    } else if (inputDepthVec4Remainder == 2) {
                      ${s?`let xValues = vec2<f32>(
                        getX(batch, xF, xR, xC, inputDepthNearestVec4),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 1));
                      `:`let xValues = vec2<f32>(
                        getX(batch, inputDepthNearestVec4, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 1, xF, xR, xC));
                    `}
                    let wValues = vec2<f32>(
                      getW(d2, inputDepthNearestVec4, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 1, wF, wR, wC));
                      value += dot(xValues, wValues);
                    } else if (inputDepthVec4Remainder == 3) {
                      ${s?`let xValues = vec3<f32>(
                        getX(batch, xF, xR, xC, inputDepthNearestVec4),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 1),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 2));
                      `:`let xValues = vec3<f32>(
                        getX(batch, inputDepthNearestVec4, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 1, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 2, xF, xR, xC));
                    `}
                    let wValues = vec3<f32>(
                      getW(d2, inputDepthNearestVec4, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 1, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 2, wF, wR, wC));
                      value += dot(xValues, wValues);
                    }
                  }
                }
              }
              ${S?"value = value + getBiasByOutputCoords(coords)":""};
              ${te}
              result[global_idx] = f32(value);
          }`};return{name:"Conv3DNaive",shaderCache:{hint:`${t.cacheKey};${s};${y};${S}`,inputDependencies:$},getRunData:()=>({outputs:[{dims:i,dataType:e[0].dataType}],dispatchGroup:{x:g[0],y:g[1],z:g[2]},programUniforms:_}),getShaderSource:v}}}),Kc,Qc,by=V(()=>{"use strict";ie(),ue(),le(),zt(),Kc=(e,t,i,r)=>{let n=e.length>2,o=n?"value += b[output_channel];":"",s=e[0].dims,l=e[1].dims,d=t.format==="NHWC",c=d?i[3]:i[1],m=c/t.group,g=d&&m>=4?be(c):1,y=O.size(i)/g,w=[{type:12,data:y},{type:12,data:t.dilations},{type:12,data:[t.strides[0],t.strides[1]]},{type:12,data:[t.pads[0],t.pads[1]]},{type:12,data:m}];Ct(t,w),w.push(...X(s,[l[0],l[1],l[2],l[3]/g]));let _=n?["rank","rank","rank"]:["rank","rank"];w.push(...X([i[0],i[1],i[2],i[3]/g]));let $=S=>{let v=Q("output",e[0].dataType,i.length,g),b=Te(v.type.tensor),k=Tt(t,v.type.value,b),C=N("x",e[0].dataType,s.length),I=N("w",e[1].dataType,l.length,g),E=[C,I];n&&E.push(N("b",e[2].dataType,e[2].dims,g));let z=[{name:"output_size",type:"u32"},{name:"dilations",type:"u32",length:t.dilations.length},{name:"strides",type:"u32",length:2},{name:"pads",type:"u32",length:2},{name:"output_channels_per_group",type:"u32"}];It(t,z);let M=d?`
      for (var wHeight: u32 = 0u; wHeight < uniforms.w_shape[0]; wHeight++) {
        let xHeight = xRCCorner.x + wHeight * uniforms.dilations[0];

        if (xHeight < 0u || xHeight >= uniforms.x_shape[1]) {
          continue;
        }

        for (var wWidth: u32 = 0u; wWidth < uniforms.w_shape[1]; wWidth++) {
          let xWidth = xRCCorner.y + wWidth * uniforms.dilations[1];
          if (xWidth < 0u || xWidth >= uniforms.x_shape[2]) {
            continue;
          }

          for (var wInChannel: u32 = 0u; wInChannel < uniforms.w_shape[2]; wInChannel++) {
            let input_channel = in_channel_offset + wInChannel;
            let xVal = ${C.get("batch","xHeight","xWidth","input_channel")};
            let wVal = ${I.get("wHeight","wWidth","wInChannel","output_channel")};
            value += xVal * wVal;
          }
        }
      }
      `:`
      for (var wInChannel: u32 = 0u; wInChannel < uniforms.w_shape[1]; wInChannel++) {
        let input_channel = in_channel_offset + wInChannel;
        for (var wHeight: u32 = 0u; wHeight < uniforms.w_shape[2]; wHeight++) {
          let xHeight = xRCCorner.x + wHeight * uniforms.dilations[0];

          if (xHeight < 0u || xHeight >= uniforms.x_shape[2]) {
            continue;
          }

          for (var wWidth: u32 = 0u; wWidth < uniforms.w_shape[3]; wWidth++) {
            let xWidth = xRCCorner.y + wWidth * uniforms.dilations[1];
            if (xWidth < 0u || xWidth >= uniforms.x_shape[3]) {
              continue;
            }

            let xVal = ${C.get("batch","input_channel","xHeight","xWidth")};
            let wVal = ${I.get("output_channel","wInChannel","wHeight","wWidth")};
            value += xVal * wVal;
          }
        }
      }
      `;return`
  ${S.registerUniforms(z).declareVariables(...E,v)}

  ${S.mainStart()}
    ${S.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let outputIndices = ${v.offsetToIndices("global_idx")};
    let batch: u32 = outputIndices[0];
    let output_channel: u32 = outputIndices[${d?3:1}];
    let xRCCorner: vec2<u32> = vec2<u32>(outputIndices[${d?1:2}], outputIndices[${d?2:3}]) * uniforms.strides - uniforms.pads;
    let group_id: u32 = output_channel * ${g} / uniforms.output_channels_per_group;
    var in_channel_offset = group_id * uniforms.w_shape[${d?2:1}];

    var value: ${v.type.value} = ${v.type.value}(0);
    ${M}
    ${o}
    ${k}
    ${v.setByOffset("global_idx","value")}
  }`};return{name:"GroupedConv",shaderCache:{hint:`${t.cacheKey}_${g}`,inputDependencies:_},getRunData:()=>({outputs:[{dims:r?r(i):i,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(y/64)},programUniforms:w}),getShaderSource:$}},Qc=(e,t,i,r)=>{let n=e.length>2,o=be(i[3]),s=be(i[2]),l=O.size(i)/o/s,d=[e[0].dims[0],e[0].dims[1],e[0].dims[2],e[0].dims[3]/o],c=[e[1].dims[0],e[1].dims[1],e[1].dims[2],e[1].dims[3]/o],m=[i[0],i[1],i[2],i[3]/o],g=[{type:12,data:l},{type:6,data:[t.strides[0],t.strides[1]]},{type:6,data:[t.pads[0],t.pads[1]]}];Ct(t,g),g.push(...X(d,c,m));let y=(s-1)*t.strides[1]+c[1],w=_=>{let $=Q("output",e[0].dataType,m.length,o),S=Te($.type.tensor),v=Tt(t,$.type.value,S),b=N("x",e[0].dataType,d.length,o),k=N("w",e[1].dataType,c.length,o),C=[b,k];n&&C.push(N("b",e[2].dataType,e[2].dims,o));let I=n?"value += b[output_channel];":"",E=[{name:"output_size",type:"u32"},{name:"strides",type:"i32",length:2},{name:"pads",type:"i32",length:2}];return It(t,E),`
  ${_.registerUniforms(E).declareVariables(...C,$)}
  ${_.mainStart()}
    ${_.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let width0 = uniforms.output_shape[3];
    let output_channel = global_idx % width0;
    var index1 = global_idx / width0;
    let width1 = uniforms.output_shape[2] / ${s}u;
    let col = (index1 % width1) * ${s}u;
    index1 = index1 / width1;
    let row = index1 % uniforms.output_shape[1];
    let batch = index1 / uniforms.output_shape[1];

    let x_corner = vec2<i32>(i32(row), i32(col)) * uniforms.strides - uniforms.pads;

    var x_vals: array<${b.type.value}, ${y}>;
    var values: array<${$.type.value}, ${s}>;
    let input_channel = output_channel;
    // Use constant instead of uniform can give better performance for w's height/width.
    for (var w_height: u32 = 0u; w_height < ${c[0]}; w_height++) {
      let x_height = x_corner.x + i32(w_height);
      if (x_height >= 0 && u32(x_height) < uniforms.x_shape[1]) {
        for (var i = 0; i < ${y}; i++) {
          let x_width = x_corner.y + i;
          if (x_width >= 0 && u32(x_width) < uniforms.x_shape[2]) {
            x_vals[i] = ${b.get("batch","u32(x_height)","u32(x_width)","input_channel")};
          } else {
            x_vals[i] = ${b.type.value}(0);
          }
        }
        for (var w_width: u32 = 0u; w_width < ${c[1]}; w_width++) {
          let w_val = ${k.get("w_height","w_width","0","output_channel")};
          for (var i = 0u; i < ${s}u; i++) {
            values[i] = fma(x_vals[i * u32(uniforms.strides[1]) + w_width], w_val, values[i]);
          }
        }
      }
    }

    for (var i = 0u; i < ${s}u; i++) {
      var value = values[i];
      ${I}
      ${v}
      ${$.set("batch","row","col + i","output_channel","value")};
    }
  }`};return{name:"GroupedConv-Vectorize",shaderCache:{hint:`${t.cacheKey};${o};${s};${y};${c[0]};${c[1]}`,inputDependencies:n?["rank","rank","type"]:["rank","rank"]},getRunData:()=>({outputs:[{dims:r?r(i):i,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(l/64)},programUniforms:g}),getShaderSource:w}}}),Bu,Ir,Nu,Er,ba,Di,Mu,Du,$a,$y=V(()=>{"use strict";ue(),_y(),wy(),Fa(),by(),zt(),Ha(),gt(),Bu=(e,t,i,r,n,o)=>{let s=e[0],l=e.slice(o?1:2,o?3:4),d=l.length,c=t[0],m=t.slice(2).map((y,w)=>y+(y-1)*(i[w]-1)),g=l.map((y,w)=>y+r[w]+r[w+d]).map((y,w)=>Math.floor((y-m[w]+n[w])/n[w]));return g.splice(0,0,s),g.splice(o?3:1,0,c),g},Ir=[2,3,1,0],Nu=(e,t)=>{if(!e||e.length!==2&&e.length!==3)throw new Error("Conv requires 2 or 3 inputs");if(e[0].dims.length>5)throw new Error("greater than 5D is not supported");if(e[0].dims.length!==e[1].dims.length)throw new Error("filter does not have same dimension as input");let i=e[0].dims[t.format==="NHWC"?e[0].dims.length-1:1],r=e[1].dims[1]*t.group;if(i!==r)throw new Error("FILTER_IN_CHANNEL should be equal to DATA_CHANNEL");if(e.length===3&&(e[2].dims.length!==1||e[1].dims[0]!==e[2].dims[0]))throw new Error("invalid bias");let n=e[0].dims.length-2;if(t.dilations.length!==n)throw new Error(`dilations should be ${n}D`);if(t.strides.length!==n)throw new Error(`strides should be ${n}D`);if(t.pads.length!==n*2)throw new Error(`pads should be ${n*2}D`);if(t.kernelShape.length!==0&&t.kernelShape.length!==e[1].dims.length-2)throw new Error("invalid kernel shape")},Er=(e,t)=>{let i=e.kernelShape.slice();i.length<t[1].dims.length-2&&i.push(...Array(t[1].dims.length-2-i.length).fill(0));for(let o=2;o<t[1].dims.length;++o)i[o-2]===0&&(i[o-2]=t[1].dims[o]);let r=e.pads.slice();qr.adjustPadsBasedOnAutoPad(t[0].dims,e.strides,e.dilations,i,r,e.format==="NHWC",e.autoPad);let n=Object.assign({},e);return Object.assign(n,{kernelShape:i,pads:r}),n},ba=e=>{let t=Va(e),i=e.format,r=["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][e.auto_pad],n=e.dilations,o=e.group,s=e.kernel_shape,l=e.pads,d=e.strides,c=e.w_is_const();return{autoPad:r,format:i,dilations:n,group:o,kernelShape:s,pads:l,strides:d,wIsConst:c,...t,cacheKey:`${e.format};${t.activation};`}},Di=(e,t,i,r)=>{let n=i.format==="NHWC",o=Bu(t[0].dims,t[1].dims,i.dilations,i.pads,i.strides,n);if(i.group!==1){let E=[t[0]];if(n){let z=e.kernelCustomData.wT??e.compute(De(t[1],Ir),{inputs:[1],outputs:[i.wIsConst?-2:-1]})[0];i.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=z),E.push(z)}else E.push(t[1]);t.length===3&&E.push(t[2]),!e.adapterInfo.isArchitecture("ampere")&&n&&t[1].dims[0]===i.group&&t[1].dims[1]===1&&i.dilations[0]===1&&i.dilations[1]===1?e.compute(Qc(E,i,o,r),{inputs:E}):e.compute(Kc(E,i,o,r),{inputs:E});return}let s=t.length===3,l=t[0].dims[n?1:2],d=t[0].dims[n?2:3],c=t[0].dims[n?3:1],m=t[1].dims[2],g=t[1].dims[3],y=o[n?1:2],w=o[n?2:3],_=o[n?3:1],$=n&&m===l&&g===d&&i.pads[0]===0&&i.pads[1]===0;if($||m===1&&g===1&&i.dilations[0]===1&&i.dilations[1]===1&&i.strides[0]===1&&i.strides[1]===1&&i.pads[0]===0&&i.pads[1]===0){let E=o[0],z,M,W,H=[];if(n){let P=e.kernelCustomData.wT??e.compute(De(t[1],Ir),{inputs:[1],outputs:[i.wIsConst?-2:-1]})[0];if(i.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=P),$){let j=l*d*c;z=t[0].reshape([1,E,j]),M=P.reshape([1,j,_]),W=[1,E,_]}else z=t[0].reshape([E,l*d,c]),M=P.reshape([1,c,_]),W=[E,y*w,_];H.push(z),H.push(M)}else z=t[0].reshape([E,c,l*d]),M=t[1].reshape([1,_,c]),W=[E,_,y*w],H.push(M),H.push(z);s&&H.push(t[2]);let Y=W[2],te=H[0].dims[H[0].dims.length-1];Y<8&&te<8?e.compute(Ga(H,i,o,W,n,r),{inputs:H}):e.compute(Lr(H,i,o,W,n,r),{inputs:H});return}let S=!0,v=e.kernelCustomData.wT??e.compute(De(t[1],Ir),{inputs:[1],outputs:[i.wIsConst?-2:-1]})[0];i.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=v);let b=[t[0],v];s&&b.push(t[2]);let k=n?y*w:_,C=n?_:y*w,I=m*g*c;e.compute(Hc(b,i,o,k,C,I,s,S,r),{inputs:b})},Mu=(e,t)=>{let i=t.format==="NHWC",r=[e.inputs[0].reshape(i?[e.inputs[0].dims[0],1,e.inputs[0].dims[1],e.inputs[0].dims[2]]:[e.inputs[0].dims[0],e.inputs[0].dims[1],1,e.inputs[0].dims[2]]),e.inputs[1].reshape([e.inputs[1].dims[0],e.inputs[1].dims[1],1,e.inputs[1].dims[2]])];e.inputs.length===3&&r.push(e.inputs[2]);let n=[0,t.pads[0],0,t.pads[1]],o=[1].concat(t.strides),s=[1].concat(t.dilations),l=[1].concat(t.kernelShape),d=Er({...t,pads:n,strides:o,dilations:s,kernelShape:l},r);Di(e,r,d,c=>i?[c[0],c[2],c[3]]:[c[0],c[1],c[3]])},Du=(e,t,i)=>{let r=i.format==="NHWC"?"channelsLast":"channelsFirst",n=Er(i,t),o=i.autoPad==="NOTSET"?i.pads:i.autoPad,s=Fc(t[0].dims,t[1].dims,i.strides,i.dilations,o,!1,r);e.compute(jc(t,n,s.outShape,[s.filterDepth,s.filterHeight,s.filterWidth],[s.padInfo.front,s.padInfo.top,s.padInfo.left],r))},$a=(e,t)=>{if(Nu(e.inputs,t),e.inputs[0].dims.length===3)Mu(e,t);else if(e.inputs[0].dims.length===5)Du(e,e.inputs,t);else{let i=Er(t,e.inputs);Di(e,e.inputs,i)}}}),Zc,vy=V(()=>{"use strict";ie(),st(),ue(),le(),Zc=(e,t,i)=>{let r=e.length>2,n=t.outputShape,o=t.format==="NHWC",s=t.group,l=e[1].dims,d=l[2]/s,c=l[3],m=o?be(d):1,g=o?be(c):1,y=o?c===1?m:g:1,w=O.size(n)/g,_=[Math.ceil(w/64),1,1];he("verbose",()=>`[conv2d_backprop_webgpu] dispatch = ${_}`);let $=["rank","rank"],S=[t.strides[0],t.strides[1]],v=[t.kernelShape[o?1:2],t.kernelShape[o?2:3]],b=[t.dilations[0],t.dilations[1]],k=[v[0]+(t.dilations[0]<=1?0:(t.kernelShape[o?1:2]-1)*(t.dilations[0]-1)),v[1]+(t.dilations[1]<=1?0:(t.kernelShape[o?2:3]-1)*(t.dilations[1]-1))],C=[k[0]-1-Math.floor((t.pads[0]+t.pads[2])/2),k[1]-1-Math.floor((t.pads[1]+t.pads[3])/2)],I=[{type:12,data:w},{type:12,data:S},{type:12,data:v},{type:12,data:b},{type:12,data:k},{type:6,data:C},{type:12,data:d},{type:12,data:c},...X(e[0].dims,e[1].dims)];r&&(I.push(...X(e[2].dims)),$.push("rank")),I.push(...X(n));let E=z=>{let M=[{name:"output_size",type:"u32"},{name:"strides",type:"u32",length:S.length},{name:"filter_dims",type:"u32",length:v.length},{name:"dilations",type:"u32",length:v.length},{name:"effective_filter_dims",type:"u32",length:k.length},{name:"pads",type:"i32",length:C.length},{name:"input_channels_per_group",type:"u32"},{name:"output_channels_per_group",type:"u32"}],W=Te(e[0].dataType),H=o?1:2,Y=o?2:3,te=o?3:1,P=N("W",e[1].dataType,e[1].dims.length,y),j=N("Dy",e[0].dataType,e[0].dims.length,m),re=[j,P];r&&re.push(N("bias",e[2].dataType,[n[te]].length,g));let F=Q("result",e[0].dataType,n.length,g),de=()=>{let K="";if(m===1)K+=`
        let w_offset = ${P.indicesToOffset(`${P.type.indices}(u32(wRPerm), u32(wCPerm), inputChannel, wOutChannel)`)};
        let wValue = ${P.getByOffset(`w_offset / ${y}`)};
        dotProd = dotProd + xValue * wValue;`;else if(c===1)K+=`
          let wValue = ${P.getByOffset(`${P.indicesToOffset(`${P.type.indices}(u32(wRPerm), u32(wCPerm), inputChannel, wOutChannel)`)} / ${y}`)};
          dotProd = dotProd + dot(xValue, wValue);`;else for(let ce=0;ce<m;ce++)K+=`
            let wValue${ce} = ${P.getByOffset(`${P.indicesToOffset(`${P.type.indices}(u32(wRPerm), u32(wCPerm), inputChannel + ${ce}, wOutChannel)`)} / ${y}`)};
            dotProd = dotProd + xValue[${ce}] * wValue${ce};`;return K},pe=`
            let outputIndices = ${F.offsetToIndices(`global_idx * ${g}`)};
            let batch = ${F.indicesGet("outputIndices",0)};
            let d1 = ${F.indicesGet("outputIndices",te)};
            let r = ${F.indicesGet("outputIndices",H)};
            let c = ${F.indicesGet("outputIndices",Y)};
            let dyCorner = vec2<i32>(i32(r), i32(c)) - uniforms.pads;
            let dyRCorner = dyCorner.x;
            let dyCCorner = dyCorner.y;
            let groupId = d1 / uniforms.output_channels_per_group;
            let wOutChannel = d1 - groupId * uniforms.output_channels_per_group;
            // Convolve dy(?, ?, d2) with w(:, :, d1, d2) to compute dx(xR, xC, d1).
            // ? = to be determined. : = across all values in that axis.
            var dotProd = ${F.type.value}(0.0);
            var wR: u32 = 0;
            if (uniforms.dilations.x == 1) {
              // Minimum wR >= 0 that satisfies (dyRCorner + wR) % (uniforms.strides.x) == 0
              wR = u32(((dyRCorner + i32(uniforms.strides.x) - 1) / i32(uniforms.strides.x)) * i32(uniforms.strides.x) - dyRCorner);
            }
            for (; wR < uniforms.effective_filter_dims.x; wR = wR + 1) {
              if (wR % uniforms.dilations.x != 0) {
                continue;
              }
              let dyR = (${W}(dyRCorner) + ${W}(wR)) / ${W}(uniforms.strides[0]);
              let wRPerm = uniforms.filter_dims.x - 1 - wR / uniforms.dilations.x;
              if (dyR < 0.0 || dyR >= ${W}(uniforms.Dy_shape[${H}]) || fract(dyR) > 0.0 ||
                  wRPerm < 0) {
                continue;
              }
              let idyR: u32 = u32(dyR);
              var wC: u32 = 0;
              if (uniforms.dilations.y == 1) {
                // Minimum wC >= 0 that satisfies (dyCCorner + wC) % (uniforms.strides.y) == 0
                wC = u32(((dyCCorner + i32(uniforms.strides.y) - 1) / i32(uniforms.strides.y)) * i32(uniforms.strides.y) - dyCCorner);
              }

              for (; wC < uniforms.effective_filter_dims.y; wC = wC + 1) {
                if (wC % uniforms.dilations.y != 0) {
                  continue;
                }
                let dyC = (${W}(dyCCorner) + ${W}(wC)) / ${W}(uniforms.strides.y);
                let wCPerm = uniforms.filter_dims.y - 1 - wC / uniforms.dilations.y;
                if (dyC < 0.0 || dyC >= ${W}(uniforms.Dy_shape[${Y}]) ||
                    fract(dyC) > 0.0 || wCPerm < 0) {
                  continue;
                }
                let idyC: u32 = u32(dyC);
                var inputChannel = groupId * uniforms.input_channels_per_group;
                for (var d2: u32 = 0; d2 < uniforms.input_channels_per_group; d2 = d2 + ${m}) {
                  let xValue = ${o?j.getByOffset(`${j.indicesToOffset(`${j.type.indices}(batch, idyR, idyC, inputChannel)`)} / ${m}`):j.get("batch","inputChannel","idyR","idyC")};
                  ${de()}
                  inputChannel = inputChannel + ${m};
                }
                wC = wC + uniforms.strides.y - 1;
              }
              wR = wR + uniforms.strides[0] - 1;
            }
            let value = dotProd${r?` + bias[d1 / ${g}]`:""};
            ${F.setByOffset("global_idx","value")};
          `;return`
    ${z.registerUniforms(M).declareVariables(...re,F)}
      ${z.mainStart()}
      ${z.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")};
    ${pe}}`};return{name:"ConvTranspose2D",shaderCache:{hint:`${t.cacheKey};${m}${y}${g}${c===1}`,inputDependencies:$},getRunData:()=>({dispatchGroup:{x:_[0],y:_[1],z:_[2]},outputs:[{dims:i?i(n):n,dataType:e[0].dataType}],programUniforms:I}),getShaderSource:E}}}),Pu,Uu,Wu,Pi,Xc,qu,Ui,Vu,Yc,xy=V(()=>{"use strict";vy(),zt(),gt(),Pu=(e,t,i,r,n,o)=>(e-1)*t+i+(r-1)*n+1-o,Uu=(e,t,i,r,n)=>{let o=Math.floor(e/2);t==="SAME_UPPER"?(i[r]=o,i[n]=e-o):t==="SAME_LOWER"&&(i[r]=e-o,i[n]=o)},Wu=(e,t,i,r,n,o,s,l,d,c)=>{let m=e.length-2,g=c.length===0;d.length<m&&d.push(...Array(m-d.length).fill(0));let y=e[0],w=t[l?3:1]*n;for(let _=0,$=e.length-m-(l?1:0);_<m;++_,++$){let S=e[$],v=g?S*s[_]:c[_],b=Pu(S,s[_],o[_],t[$],i[_],v);Uu(b,r,o,_,_+m),g&&c.push(s[_]*(S-1)+d[_]+(t[$]-1)*i[_]+1-o[_]-o[_+m])}c.splice(0,0,y),c.splice(l?3:1,0,w)},Pi=(e,t)=>{let i=e.kernelShape.slice();if(e.kernelShape.length===0||e.kernelShape.reduce((g,y)=>g*y,1)===0){i.length=0;for(let g=2;g<t[1].dims.length;++g)i.push(t[1].dims[g])}let r=e.format==="NHWC";i.splice(0,0,t[1].dims[0]),i.splice(r?3:1,0,t[1].dims[1]);let n=e.pads.slice(),o=e.outputShape.slice(),s=e.outputPadding.slice(),l=t[0].dims,d=e.dilations.slice();if(d.reduce((g,y)=>g+y,0)===0){let g=t[0].dims.length-2;d=new Array(g).fill(1)}let c=e.strides.slice();if(c.reduce((g,y)=>g+y,0)===0){let g=t[0].dims.length-2;c=new Array(g).fill(1)}Wu(l,i,d,e.autoPad,e.group,n,c,r,s,o);let m=Object.assign({},e);return Object.assign(m,{kernelShape:i,pads:n,outputPadding:s,outputShape:o,dilations:d,strides:c}),m},Xc=e=>{let t=Va(e),i=e.format,r=["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][typeof e.autoPad>"u"?0:e.autoPad],n=e.dilations,o=e.group,s=e.kernelShape,l=e.pads,d=e.strides,c=e.wIsConst(),m=e.outputPadding,g=e.outputShape;return{autoPad:r,format:i,dilations:n,group:o,kernelShape:s,outputPadding:m,outputShape:g,pads:l,strides:d,wIsConst:c,...t,cacheKey:`${e.format};${t.activation};`}},qu=(e,t)=>{if(!e||e.length!==2&&e.length!==3)throw new Error("Conv requires 2 or 3 inputs");if(e[0].dims.length!==4&&e[0].dims.length!==3)throw new Error("currently only support 2-dimensional conv");if(e[0].dims.length!==e[1].dims.length)throw new Error("filter does not have same dimension as input");let i=e[0].dims[t.format==="NHWC"?e[0].dims.length-1:1],r=e[1].dims[0];if(i!==r)throw new Error("FILTER_IN_CHANNEL should be equal to DATA_CHANNEL");let n=e[1].dims[1]*t.group;if(e.length===3&&(e[2].dims.length!==1||e[2].dims[0]!==n))throw new Error("invalid bias");let o=e[0].dims.length-2;if(t.dilations.reduce((s,l)=>s+l,0)>0&&t.dilations.length!==o)throw new Error(`dilations should be ${o}D`);if(t.strides.reduce((s,l)=>s+l,0)>0&&t.strides.length!==o)throw new Error(`strides should be ${o}D`);if(t.pads.reduce((s,l)=>s+l,0)>0&&t.pads.length!==o*2)throw new Error(`pads should be ${o*2}D`);if(t.outputPadding.length!==o&&t.outputPadding.length!==0)throw new Error(`output_padding should be ${o}D`);if(t.kernelShape.reduce((s,l)=>s+l,0)>0&&t.kernelShape.length!==0&&t.kernelShape.length!==e[1].dims.length-2)throw new Error("invalid kernel shape");if(t.outputShape.length!==0&&t.outputShape.length!==e[0].dims.length-2)throw new Error("invalid output shape")},Ui=(e,t,i,r)=>{let n=e.kernelCustomData.wT??e.compute(De(t[1],[2,3,0,1]),{inputs:[1],outputs:[i.wIsConst?-2:-1]})[0];i.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=n);let o=[t[0],n];t.length===3&&o.push(t[2]),e.compute(Zc(o,i,r),{inputs:o})},Vu=(e,t)=>{let i=t.format==="NHWC",r=[e.inputs[0].reshape(i?[e.inputs[0].dims[0],1,e.inputs[0].dims[1],e.inputs[0].dims[2]]:[e.inputs[0].dims[0],e.inputs[0].dims[1],1,e.inputs[0].dims[2]]),e.inputs[1].reshape([e.inputs[1].dims[0],e.inputs[1].dims[1],1,e.inputs[1].dims[2]])];e.inputs.length===3&&r.push(e.inputs[2]);let n=t.kernelShape;(n.length===0||n[0]===0)&&(n=[e.inputs[1].dims[2]]);let o=t.dilations;(o.length===0||o[0]===0)&&(o=[1]);let s=t.strides;(s.length===0||s[0]===0)&&(s=[1]);let l=t.pads;l.length===0&&(l=[0,0]),l=[0,l[0],0,l[1]],s=[1].concat(s),o=[1].concat(o),n=[1].concat(n);let d=t.outputPadding;d=[0].concat(d);let c=Pi({...t,pads:l,strides:s,dilations:o,kernelShape:n,outputPadding:d},r);Ui(e,r,c,m=>i?[m[0],m[2],m[3]]:[m[0],m[1],m[3]])},Yc=(e,t)=>{if(qu(e.inputs,t),e.inputs[0].dims.length===3)Vu(e,t);else{let i=Pi(t,e.inputs);Ui(e,e.inputs,i)}}}),Lu,Jc,eh,Sy=V(()=>{"use strict";ie(),ue(),$e(),le(),Lu=(e,t,i,r)=>{let n=O.size(t),o=t.length,s=N("input",e,o),l=Q("output",e,o),d=i.dataType===6?i.getInt32Array()[0]:Number(i.getBigInt64Array()[0]),c=O.normalizeAxis(d,o),m=g=>{let y=` i32(${s.indicesGet("inputIndices","uniforms.axis")}) `,w=Z("uniforms.input_shape","uniforms.axis",o),_=r.reverse?y+(r.exclusive?" + 1":""):"0",$=r.reverse?w:y+(r.exclusive?"":" + 1");return`
                ${g.registerUniform("outputSize","u32").registerUniform("axis","u32").declareVariables(s,l)}
                ${g.mainStart()}
                  ${g.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
                  var inputIndices = ${l.offsetToIndices("global_idx")};
                  var sum = ${l.type.value}(0);
                  let first : i32 = ${_};
                  let last : i32 = ${$};
                  for (var i : i32 = first; i < last; i++) {
                    ${s.indicesSet("inputIndices","uniforms.axis","u32(i)")};
                    sum = sum + ${s.getByIndices("inputIndices")};
                  }
                  ${l.setByOffset("global_idx","sum")};
                }`};return{name:"CumSum",shaderCache:{hint:r.cacheKey,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:t,dataType:e}],dispatchGroup:{x:Math.ceil(n/64)},programUniforms:[{type:12,data:n},{type:12,data:c},...X(t,t)]}),getShaderSource:m}},Jc=(e,t)=>{let i=e.inputs[0].dims,r=e.inputs[0].dataType,n=e.inputs[1];e.compute(Lu(r,i,n,t),{inputs:[0]})},eh=e=>{let t=e.exclusive===1,i=e.reverse===1;return ge({exclusive:t,reverse:i})}}),Gu,Hu,Fu,th,rh,ky=V(()=>{"use strict";ie(),ue(),$e(),le(),Gu=e=>{if(!e||e.length!==1)throw new Error("DepthToSpace requires 1 input.");if(e[0].dims.length!==4)throw new Error("DepthToSpace requires 4D input.")},Hu=(e,t,i,r)=>{let n=[];n.push(`fn perm(i: ${r.type.indices}) -> ${i.type.indices} {
    var a: ${i.type.indices};`);for(let o=0;o<t;++o)n.push(i.indicesSet("a",e[o],`i[${o}]`));return n.push("return a;}"),n.join(`
`)},Fu=(e,t)=>{let i,r,n,o,s,l,d=t.format==="NHWC",c=t.blocksize,m=t.mode==="DCR";d?([i,r,n,o]=e.dims,s=m?[i,r,n,c,c,o/c**2]:[i,r,n,o/c**2,c,c],l=m?[0,1,3,2,4,5]:[0,1,4,2,5,3]):([i,r,n,o]=[e.dims[0],e.dims[2],e.dims[3],e.dims[1]],s=m?[i,c,c,o/c**2,r,n]:[i,o/c**2,c,c,r,n],l=m?[0,3,4,1,5,2]:[0,1,4,2,5,3]);let g=e.reshape(s),y=g.dims.length,w=e.dataType,_=N("a",w,y),$=Q("output",w,y),S=v=>`
  ${v.registerUniform("output_size","u32").declareVariables(_,$)}

  ${Hu(l,y,_,$)}

  ${v.mainStart()}
    ${v.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let indices = ${$.offsetToIndices("global_idx")};
    let aIndices = perm(indices);

    ${$.setByOffset("global_idx",_.getByIndices("aIndices"))}
  }`;return{name:"DepthToSpace",shaderCache:{hint:`${e.dims};${t.blocksize};${t.mode}`,inputDependencies:["rank"]},getRunData:v=>{let b=d?[i,r*c,n*c,o/c**2]:[i,o/c**2,r*c,n*c],k=O.size(b),C=g.dims,I=O.sortBasedOnPerm(C,l);return{outputs:[{dims:b,dataType:v[0].dataType}],dispatchGroup:{x:Math.ceil(k/64)},programUniforms:[{type:12,data:k},...X(C,I)]}},getShaderSource:S}},th=(e,t)=>{Gu(e.inputs),e.compute(Fu(e.inputs[0],t))},rh=e=>ge({blocksize:e.blocksize,mode:e.mode,format:e.format})}),zr,Xt,Wi,ju,Ku,Qu,Zu,qi,Xu,ih,ah,Ty=V(()=>{"use strict";ie(),ue(),$e(),le(),zr="[a-zA-Z]|\\.\\.\\.",Xt="("+zr+")+",Wi="^"+Xt+"$",ju="("+Xt+",)*"+Xt,Ku="^"+ju+"$",Qu=class{constructor(e=-1){this.symbolToIndices=new Map,this.inputIndex=e}addSymbol(e,t){let i=this.symbolToIndices.get(e);i===void 0?i=[t]:i.push(t),this.symbolToIndices.set(e,i)}},Zu=class{constructor(e,t){this.equation=t,this.hasEllipsis=!1,this.symbolToInfo=new Map,this.lhs=new Array,this.outputDims=[];let[i,r]=t.includes("->")?t.split("->",2):[t,""];if(!i.match(RegExp(Ku)))throw new Error("Invalid LHS term");if(i.split(",").forEach((n,o)=>{let s=e[o].dims.slice();if(!n.match(RegExp(Wi)))throw new Error("Invalid LHS term");let l=this.processTerm(n,!0,s,o);this.lhs.push(l)}),r==="")r+=[...this.symbolToInfo.entries()].filter(([n,o])=>o.count===1||n==="...").map(([n])=>n).join("");else if(!r.match(RegExp(Xt)))throw new Error("Invalid RHS");r.match(RegExp(zr,"g"))?.forEach(n=>{if(n==="...")this.outputDims=this.outputDims.concat(this.ellipsisDims);else{let o=this.symbolToInfo.get(n);if(o===void 0)throw new Error("Invalid RHS symbol");this.outputDims.push(o.dimValue)}}),this.rhs=this.processTerm(r,!1,this.outputDims)}addSymbol(e,t,i){let r=this.symbolToInfo.get(e);if(r!==void 0){if(r.dimValue!==t&&r.count!==1)throw new Error("Dimension mismatch");r.count++,r.inputIndices.push(i)}else r={count:1,dimValue:t,inputIndices:[i]};this.symbolToInfo.set(e,r)}processTerm(e,t,i,r=-1){let n=i.length,o=!1,s=[],l=0;if(!e.match(RegExp(Wi))&&!t&&e!=="")throw new Error("Invalid LHS term");let d=e.match(RegExp(zr,"g")),c=new Qu(r);return d?.forEach((m,g)=>{if(m==="..."){if(o)throw new Error("Only one ellipsis is allowed per input term");o=!0;let y=n-d.length+1;if(y<0)throw new Error("Ellipsis out of bounds");if(s=i.slice(l,l+y),this.hasEllipsis){if(this.ellipsisDims.length!==s.length||this.ellipsisDims.toString()!==s.toString())throw new Error("Ellipsis dimensions mismatch")}else if(t)this.hasEllipsis=!0,this.ellipsisDims=s;else throw new Error("Ellipsis must be specified in the LHS");for(let w=0;w<s.length;w++){let _=String.fromCharCode(48+w);c.addSymbol(_,g+w),this.addSymbol(_,i[l++],r)}}else c.addSymbol(m,g+(this.hasEllipsis?this.ellipsisDims.length-1:0)),this.addSymbol(m,i[l++],r)}),c}},qi=e=>e+"_max",Xu=(e,t,i,r)=>{let n=e.map(c=>c.length).map((c,m)=>N(`input${m}`,t,c)),o=O.size(r),s=Q("output",t,r.length),l=[...i.symbolToInfo.keys()].filter(c=>!i.rhs.symbolToIndices.has(c)),d=c=>{let m=[],g="var prod = 1.0;",y="var sum = 0.0;",w="sum += prod;",_=[],$=[],S=[],v=[],b=i.symbolToInfo.size===i.rhs.symbolToIndices.size;i.symbolToInfo.forEach((C,I)=>{if(i.rhs.symbolToIndices.has(I)){let E=i.rhs.symbolToIndices.get(I)?.[0];E!==void 0&&i.lhs.forEach((z,M)=>{if(C.inputIndices.includes(M)){let W=z.symbolToIndices.get(I);if(W===void 0)throw new Error("Invalid symbol error");W.forEach(H=>{m.push(`${n[M].indicesSet(`input${M}Indices`,H,s.indicesGet("outputIndices",E))}`)})}})}else i.lhs.forEach((E,z)=>{if(C.inputIndices.includes(z)){let M=E.symbolToIndices.get(I);if(M===void 0)throw new Error("Invalid symbol error");M.forEach(W=>{_.push(`${n[z].indicesSet(`input${z}Indices`,W,`${I}`)}`)}),v.push(`prod *= ${n[z].getByIndices(`input${z}Indices`)};`)}}),$.push(`for(var ${I}: u32 = 0; ${I} < uniforms.${qi(I)}; ${I}++) {`),S.push("}")});let k=b?[...m,`let sum = ${n.map((C,I)=>C.getByIndices(`input${I}Indices`)).join(" * ")};`]:[...m,y,...$,..._,g,...v,w,...S];return`
            ${c.registerUniforms(l.map(C=>({name:`${qi(C)}`,type:"u32"}))).registerUniform("outputSize","u32").declareVariables(...n,s)}

            ${c.mainStart()}
            ${c.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
            var outputIndices = ${s.offsetToIndices("global_idx")};
            ${n.map((C,I)=>`var input${I}Indices: ${n[I].type.indices};`).join(`
`)}
            ${k.join(`
`)};
            ${s.setByOffset("global_idx","sum")};
          }`};return{name:"Einsum",shaderCache:{hint:i.equation,inputDependencies:e.map(()=>"rank")},getRunData:()=>{let c=l.filter(g=>i.symbolToInfo.has(g)).map(g=>({type:12,data:i.symbolToInfo.get(g)?.dimValue||0}));c.push({type:12,data:o});let m=e.map((g,y)=>[...X(g)]).reduce((g,y)=>g.concat(y),c);return m.push(...X(r)),{outputs:[{dims:r,dataType:t}],dispatchGroup:{x:Math.ceil(o/64)},programUniforms:m}},getShaderSource:d}},ih=(e,t)=>{let i=new Zu(e.inputs,t.equation),r=i.outputDims,n=e.inputs.map((o,s)=>o.dims);e.compute(Xu(n,e.inputs[0].dataType,i,r))},ah=e=>{let t=e.equation.replace(/\s+/g,"");return ge({equation:t})}}),Yu,Vi,Ju,el,nh,Cy=V(()=>{"use strict";ie(),ue(),le(),Yu=e=>{if(!e||e.length!==2)throw new Error("Expand requires 2 input.");let t=e[0].dims,i=Array.from(e[1].getBigInt64Array(),Number),r=i.length<t.length?0:i.length-t.length,n=t.length<i.length?0:t.length-i.length;for(;r<i.length&&n<t.length;++r,++n)if(i[r]!==t[n]&&i[r]!==1&&t[n]!==1)throw new Error("Expand requires shape to be broadcastable to input")},Vi=(e,t)=>{let i=e.length-t.length,r=[];for(let n=0;n<i;++n)r.push(e[n]);for(let n=0;n<t.length;++n)r.push(t[n]===1?e[n+i]:t[n]);return r},Ju=(e,t)=>e.length>t.length?Vi(e,t):Vi(t,e),el=e=>{let t=e[0].dims,i=Array.from(e[1].getBigInt64Array(),Number),r=Ju(t,i),n=e[0].dataType,o=n===9||O.size(t)===1,s=n===9||t.length>0&&t[t.length-1]%4===0?4:1,l=o||r.length>0&&r[r.length-1]%4===0?4:1,d=Math.ceil(O.size(r)/l),c=g=>{let y=N("input",n,t.length,s),w=Q("output",n,r.length,l),_;if(n===9){let $=(S,v,b="")=>`
          let outputIndices${v} = ${w.offsetToIndices(`outputOffset + ${v}u`)};
          let offset${v} = ${y.broadcastedIndicesToOffset(`outputIndices${v}`,w)};
          let index${v} = offset${v} / 4u;
          let component${v} = offset${v} % 4u;
          ${S}[${v}] = ${b}(${y.getByOffset(`index${v}`)}[component${v}]);
        `;_=`
        let outputOffset = global_idx * ${l};
        var data = vec4<u32>(0);
        ${$("data",0,"u32")}
        ${$("data",1,"u32")}
        ${$("data",2,"u32")}
        ${$("data",3,"u32")}
        ${w.setByOffset("global_idx","data")}
      }`}else _=`
        let outputIndices = ${w.offsetToIndices(`global_idx * ${l}`)};
        let inputOffset = ${y.broadcastedIndicesToOffset("outputIndices",w)};
        let data = ${w.type.value}(${y.getByOffset(`inputOffset / ${s}`)});
        ${w.setByOffset("global_idx","data")}
      }`;return`
    ${g.registerUniform("vec_size","u32").declareVariables(y,w)}
    ${g.mainStart()}
    ${g.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
    ${_}`},m=[{type:12,data:d},...X(t,r)];return{name:"Expand",shaderCache:{hint:`${r.length};${s}${l}`,inputDependencies:["rank"]},getShaderSource:c,getRunData:()=>({outputs:[{dims:r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(d/64)},programUniforms:m})}},nh=e=>{Yu(e.inputs),e.compute(el(e.inputs),{inputs:[0]})}}),tl,sh,Iy=V(()=>{"use strict";ie(),ue(),le(),qa(),tl=e=>{let t=e[0].dataType,i=O.size(e[0].dims),r=O.size(e[1].dims),n=r%4===0,o=s=>{let l=N("x",t,[1],4),d=N("bias",t,[1],4),c=Q("y",t,[1],4),m=[{name:"output_vec_size",type:"u32"},{name:"bias_size",type:"u32"}],g=w=>`
      let bias${w}_offset: u32 = (global_idx * 4 + ${w}) % uniforms.bias_size;
      let bias${w} = ${d.getByOffset(`bias${w}_offset / 4`)}[bias${w}_offset % 4];`,y=n?`
      let bias = ${d.getByOffset("global_idx % (uniforms.bias_size / 4)")};`:`${g(0)}${g(1)}${g(2)}${g(3)}
      let bias = ${l.type.value}(bias0, bias1, bias2, bias3);`;return`${s.registerUniforms(m).declareVariables(l,d,c)}

    ${ga(ze(t))}

    ${s.mainStart(Wt)}
      ${s.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_vec_size")}

      let x = ${l.getByOffset("global_idx")};
      ${y}
      let x_in = x + bias;
      ${c.setByOffset("global_idx",ya("x_in"))}
    }`};return{name:"FastGeluWithBias",shaderCache:{hint:`${n}`,inputDependencies:["type","type"]},getShaderSource:o,getRunData:s=>({outputs:[{dims:s[0].dims,dataType:s[0].dataType}],programUniforms:[{type:12,data:Math.ceil(i/4)},{type:12,data:r}],dispatchGroup:{x:Math.ceil(i/Wt/4)}})}},sh=e=>{e.inputs.length<2||O.size(e.inputs[1].dims)===0?Tc(e):e.compute(tl(e.inputs))}}),rl,il,oh,uh,Ey=V(()=>{"use strict";ie(),ue(),$e(),le(),rl=e=>{if(!e||e.length!==2)throw new Error("Gather requires 2 inputs.")},il=(e,t)=>{let i=e[0].dims,r=e[1].dims,n=i.length,o=O.normalizeAxis(t.axis,n),s=i.slice(0);s.splice(o,1,...r);let l=i[o],d=e[0].dataType===9?4:1,c=Math.ceil(O.size(s)/d),m=[{type:12,data:c},{type:6,data:l},{type:12,data:o},...X(e[0].dims,e[1].dims,s)],g=y=>{let w=N("data",e[0].dataType,e[0].dims.length,d),_=N("inputIndices",e[1].dataType,e[1].dims.length),$=Q("output",e[0].dataType,s.length,d),S=b=>{let k=r.length,C=`var indicesIndices${b}  = ${_.type.indices}(0);`;for(let I=0;I<k;I++)C+=`${k>1?`indicesIndices${b}[${I}]`:`indicesIndices${b}`} = ${s.length>1?`outputIndices${b}[uniforms.axis + ${I}]`:`outputIndices${b}`};`;C+=`
          var idx${b} = ${_.getByIndices(`indicesIndices${b}`)};
          if (idx${b} < 0) {
            idx${b} = idx${b} + uniforms.axisDimLimit;
          }
          var dataIndices${b} : ${w.type.indices};
        `;for(let I=0,E=0;I<n;I++)I===o?(C+=`${n>1?`dataIndices${b}[${I}]`:`dataIndices${b}`} = u32(idx${b});`,E+=k):(C+=`${n>1?`dataIndices${b}[${I}]`:`dataIndices${b}`} = ${s.length>1?`outputIndices${b}[${E}]`:`outputIndices${b}`};`,E++);return C},v;if(e[0].dataType===9){let b=(k,C,I="")=>`
          let outputIndices${C} = ${$.offsetToIndices(`outputOffset + ${C}u`)};
          ${S(C)};
          let offset${C} = ${w.indicesToOffset(`dataIndices${C}`)};
          let index${C} = offset${C} / 4u;
          let component${C} = offset${C} % 4u;
          ${k}[${C}] = ${I}(${w.getByOffset(`index${C}`)}[component${C}]);
        `;v=`
        let outputOffset = global_idx * ${d};
        var value = vec4<u32>(0);
        ${b("value",0,"u32")}
        ${b("value",1,"u32")}
        ${b("value",2,"u32")}
        ${b("value",3,"u32")}
        ${$.setByOffset("global_idx","value")}
      `}else v=`
      let outputIndices = ${$.offsetToIndices("global_idx")};
      ${S("")};
      let value = ${w.getByIndices("dataIndices")};
      ${$.setByOffset("global_idx","value")};
      `;return`
      ${y.registerUniform("outputSize","u32").registerUniform("axisDimLimit","i32").registerUniform("axis","u32").declareVariables(w,_,$)}
      ${y.mainStart()}
        ${y.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
        ${v}
      }`};return{name:"Gather",shaderCache:{hint:t.cacheKey,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:s,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(c/64)},programUniforms:m}),getShaderSource:g}},oh=e=>ge({axis:e.axis}),uh=(e,t)=>{let i=e.inputs;rl(i),e.compute(il(e.inputs,t))}}),al,lh,dh,zy=V(()=>{"use strict";ie(),ue(),le(),al=(e,t,i,r,n,o,s,l,d)=>{let c=[{type:12,data:o},{type:12,data:r},{type:12,data:n},{type:12,data:i},{type:12,data:s},{type:12,data:l},{type:12,data:d}],m=[o];c.push(...X(t.dims,m));let g=y=>{let w=N("indices_data",t.dataType,t.dims.length),_=Q("input_slice_offsets_data",12,1,1),$=[w,_],S=[{name:"output_size",type:"u32"},{name:"batch_dims",type:"u32"},{name:"input_dims",type:"u32",length:n.length},{name:"sizes_from_slice_dims_data",type:"u32",length:i.length},{name:"num_slices_per_batch",type:"u32"},{name:"input_batch_stride",type:"u32"},{name:"num_slice_dims",type:"u32"}];return`
  ${y.registerUniforms(S).declareVariables(...$)}
  ${y.mainStart()}
    ${y.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let batch_idx = global_idx / uniforms.num_slices_per_batch;
    let base_offset = batch_idx * uniforms.input_batch_stride;

    let slice_indices_base_offset = global_idx * uniforms.num_slice_dims;
    var relative_slice_offset = 0;
    for (var dim_idx = 0u; dim_idx < uniforms.num_slice_dims; dim_idx ++) {
      var index = i32(indices_data[dim_idx + slice_indices_base_offset].x);
      let input_dim_idx = uniforms.batch_dims + dim_idx;
      if (index < 0) {
        ${n.length===1?"index += i32(uniforms.input_dims);":"index += i32(uniforms.input_dims[input_dim_idx]);"}
      }
      ${i.length===1?"relative_slice_offset += index * i32(uniforms.sizes_from_slice_dims_data);":"relative_slice_offset += index * i32(uniforms.sizes_from_slice_dims_data[dim_idx]);"}
    }

    input_slice_offsets_data[global_idx] =  base_offset + u32(relative_slice_offset);
  }`};return e.compute({name:"computeSliceOffsets",shaderCache:{hint:`${n.length}_${i.length}`,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:m,dataType:e.inputs[1].dataType}],dispatchGroup:{x:Math.ceil(o/64)},programUniforms:c}),getShaderSource:g},{inputs:[t],outputs:[-1]})[0]},lh=(e,t)=>{let i=e.inputs,r=i[0].dims,n=i[0].dataType,o=i[1].dims,s=o[o.length-1],l=O.sizeToDimension(o,o.length-1),d=O.sizeFromDimension(r,t.batchDims+s),c=O.sizeToDimension(r,t.batchDims),m=O.sizeFromDimension(r,t.batchDims),g=l/c,y=new Array(s),w=d;for(let C=0;C<s;++C)y[s-1-C]=w,w*=r[t.batchDims+s-1-C];let _=al(e,i[1],y,t.batchDims,r,l,g,m,s),$=t.batchDims+s;if($>r.length)throw new Error("last dimension of indices must not be larger than rank of input tensor");let S=o.slice(0,-1).concat(r.slice($)),v=O.size(S),b=[{type:12,data:v},{type:12,data:d},...X(i[0].dims,_.dims,S)],k=C=>{let I=N("data",i[0].dataType,i[0].dims.length),E=N("slice_offsets",12,_.dims.length),z=Q("output",i[0].dataType,S.length);return`
          ${C.registerUniform("output_size","u32").registerUniform("slice_size","u32").declareVariables(I,E,z)}
            ${C.mainStart()}
            ${C.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          let slice_offset = slice_offsets[global_idx / uniforms.slice_size];
          output[global_idx] = data[u32(slice_offset) + global_idx % uniforms.slice_size];
        }`};e.compute({name:"GatherND",shaderCache:{hint:t.cacheKey,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:S,dataType:n}],dispatchGroup:{x:Math.ceil(v/64)},programUniforms:b}),getShaderSource:k},{inputs:[i[0],_]})},dh=e=>({batchDims:e.batch_dims,cacheKey:""})}),nl,sl,ph,ch,Ay=V(()=>{"use strict";ie(),ue(),$e(),le(),nl=(e,t)=>{if(e.length<3||e.length>4)throw new Error("GatherBlockQuantized requires 3 or 4 inputs.");let i=O.normalizeAxis(t.quantizeAxis,e[0].dims.length),r=t.blockSize,n=e[0],o=e[2],s=e.length===4?e[3]:void 0;if(o.dims.length!==n.dims.length||!n.dims.map((l,d)=>d===i?Math.ceil(l/r)===o.dims[d]:l===o.dims[d]).reduce((l,d)=>l&&d,!0))throw new Error("Scales must have the same rank as the input tensor and the dims should match except on gatherAxis.");if(s){if(s.dataType!==n.dataType)throw new Error("Zero point must have the same data type as the input tensor.");if(s.dims.length!==o.dims.length||!s.dims.map((l,d)=>l===o.dims[d]).reduce((l,d)=>l&&d,!0))throw new Error("Zero point must have the same rank as the input tensor and the dims should match except on quantizeAxis.")}},sl=(e,t)=>{let i=e[0].dims,r=e[1].dims,n=i.length,o=O.normalizeAxis(t.gatherAxis,n),s=O.normalizeAxis(t.quantizeAxis,n),l=i.slice(0);l.splice(o,1,...r);let d=O.size(l),c=e[2].dataType,m=e[0].dataType===22,g=[{type:12,data:d},{type:12,data:s},{type:12,data:o},{type:12,data:t.blockSize},...X(...e.map((w,_)=>w.dims),l)],y=w=>{let _=N("data",e[0].dataType,e[0].dims.length),$=N("inputIndices",e[1].dataType,e[1].dims.length),S=N("scales",e[2].dataType,e[2].dims.length),v=e.length>3?N("zeroPoint",e[3].dataType,e[3].dims.length):void 0,b=Q("output",c,l.length),k=[_,$,S];v&&k.push(v);let C=[{name:"output_size",type:"u32"},{name:"quantize_axis",type:"u32"},{name:"gather_axis",type:"u32"},{name:"block_size",type:"u32"}];return`
        ${w.registerUniforms(C).declareVariables(...k,b)}
        ${w.mainStart()}
        let output_indices = ${b.offsetToIndices("global_idx")};
        var indices_indices = ${$.type.indices}(0);
        ${r.length>1?`
          for (var i: u32 = 0; i < ${r.length}; i++) {
            let index = ${b.indicesGet("output_indices","uniforms.gather_axis + i")};
            ${$.indicesSet("indices_indices","i","index")};
          }`:`indices_indices = ${b.indicesGet("output_indices","uniforms.gather_axis")};`};
        var data_indices = ${_.type.indices}(0);
        for (var i: u32 = 0; i < uniforms.gather_axis; i++) {
          let index = ${b.indicesGet("output_indices","i")};
          ${_.indicesSet("data_indices","i","index")};
        }
        var index_from_indices = ${$.getByIndices("indices_indices")};
        if (index_from_indices < 0) {
          index_from_indices += ${i[o]};
        }
        ${_.indicesSet("data_indices","uniforms.gather_axis","u32(index_from_indices)")};
        for (var i = uniforms.gather_axis + 1; i < ${l.length}; i++) {
          let index = ${b.indicesGet("output_indices",`i + ${r.length} - 1`)};
          ${_.indicesSet("data_indices","i","index")};
        }
        let data_offset = ${_.indicesToOffset("data_indices")};
        let data_index = data_offset % 8;
        // Convert 4-bit packed data to 8-bit packed data.
        let packed_4bit_quantized_data = ${_.getByOffset("data_offset / 8")};
        let packed_8bit_quantized_data = (packed_4bit_quantized_data >> (4 * (data_index % 2))) & 0x0f0f0f0f;
        let quantized_data_vec = ${m?"unpack4xI8":"unpack4xU8"}(u32(packed_8bit_quantized_data));
        let quantized_data = quantized_data_vec[data_index / 2];
        var scale_indices = data_indices;
        let quantize_axis_index = ${S.indicesGet("data_indices","uniforms.quantize_axis")} / uniforms.block_size;
        ${S.indicesSet("scale_indices","uniforms.quantize_axis","quantize_axis_index")};
        var scale = ${S.getByIndices("scale_indices")};
        ${v?`
              let zero_point_indices = scale_indices;
              let zero_point_offset = ${v.indicesToOffset("zero_point_indices")};
              let zero_point_index = zero_point_offset % 8;
              let packed_4bit_zero_points = ${v.getByOffset("zero_point_offset / 8")};
              let packed_8bit_zero_points = (packed_4bit_zero_points >> (4 * (zero_point_index % 2))) & 0x0f0f0f0f;
              let zero_point_vec = ${m?"unpack4xI8":"unpack4xU8"}(u32(packed_8bit_zero_points));
              let zero_point = zero_point_vec[zero_point_index / 2];`:"var zero_point = 0"};
        let dequantized_data = ${ze(c)}(quantized_data - zero_point) * scale;
        ${b.setByOffset("global_idx","dequantized_data")};
    }`};return{name:"GatherBlockQuantized",shaderCache:{hint:`${t.cacheKey};${e.filter((w,_)=>_!==1).map(w=>w.dims.join("_")).join(";")}`,inputDependencies:Array.from({length:e.length},(w,_)=>"rank")},getRunData:()=>({outputs:[{dims:l,dataType:c}],dispatchGroup:{x:Math.ceil(d/64)},programUniforms:g}),getShaderSource:y}},ph=(e,t)=>{let i=e.inputs;nl(i,t),e.compute(sl(e.inputs,t))},ch=e=>ge({blockSize:e.blockSize,gatherAxis:e.gatherAxis,quantizeAxis:e.quantizeAxis})}),ol,ul,hh,fh,Oy=V(()=>{"use strict";ie(),ue(),$e(),le(),ol=e=>{if(!e||e.length!==2)throw new Error("GatherElements requires 2 inputs.");if(e[0].dims.length<1)throw new Error("GatherElements requires that the data input be rank >= 1.");if(e[0].dims.length!==e[1].dims.length)throw new Error(`GatherElements requires that the data input and
                     indices input tensors be of same rank.`)},ul=(e,t)=>{let i=e[0].dims,r=e[0].dataType,n=i.length,o=e[1].dims,s=e[1].dataType,l=O.normalizeAxis(t.axis,n),d=i[l],c=o.slice(0),m=O.size(c),g=N("input",r,n),y=N("indicesInput",s,o.length),w=Q("output",r,c.length),_=[{type:12,data:m},{type:6,data:d},{type:12,data:l}];return _.push(...X(i,o,c)),{name:"GatherElements",shaderCache:{inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:c,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(m/64)},programUniforms:_}),getShaderSource:$=>`
      ${$.registerUniform("outputSize","u32").registerUniform("axisDimLimit","i32").registerUniform("axis","u32").declareVariables(g,y,w)}
      ${$.mainStart()}
      ${$.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

      let outputIndices = ${w.offsetToIndices("global_idx")};

      var idx = ${y.getByOffset("global_idx")};
      if (idx < 0) {
        idx = idx + uniforms.axisDimLimit;
      }
      var inputIndices = ${g.type.indices}(outputIndices);
      ${g.indicesSet("inputIndices","uniforms.axis","u32(idx)")};
      let value = ${g.getByIndices("inputIndices")};

      ${w.setByOffset("global_idx","value")};
  }`}},hh=e=>ge({axis:e.axis}),fh=(e,t)=>{let i=e.inputs;ol(i),e.compute(ul(e.inputs,t))}}),ll,dl,mh,gh,Ry=V(()=>{"use strict";ie(),ue(),le(),ll=e=>{if(!e)throw new Error("Input is missing");if(e.length<2||e.length>3)throw new Error("Invaid input number.");if(e.length===3&&e[2].dims.length>2)throw new Error("Invalid input shape of C");if(e[0].dataType!==e[1].dataType||e.length===3&&e[0].dataType!==e[2].dataType)throw new Error("Input types are mismatched")},dl=(e,t)=>{let i=e[0].dims.slice(),r=e[1].dims.slice(),[n,o,s]=yp.getShapeOfGemmResult(i,t.transA,r,t.transB,e.length===3?e[2].dims:void 0),l=[n,o];if(!l)throw new Error("Can't use gemm on the given tensors");let d=16,c=Math.ceil(o/d),m=Math.ceil(n/d),g=!0,y=O.size(l),w=[{type:12,data:g?c:y},{type:12,data:n},{type:12,data:o},{type:12,data:s},{type:1,data:t.alpha},{type:1,data:t.beta}],_=["type","type"];e.length===3&&(w.push(...X(e[2].dims)),_.push("rank")),w.push(...X(l));let $=v=>{let b="";t.transA&&t.transB?b="value += a[k * uniforms.M + m] * b[n * uniforms.K + k];":t.transA&&!t.transB?b="value += a[k * uniforms.M + m] * b[k * uniforms.N + n];":!t.transA&&t.transB?b="value += a[m * uniforms.K + k] * b[n * uniforms.K + k];":!t.transA&&!t.transB&&(b="value += a[m * uniforms.K + k] * b[k * uniforms.N + n];");let k=t.alpha===1?"":"value *= uniforms.alpha;",C=N("a",e[0].dataType,e[0].dims),I=N("b",e[1].dataType,e[1].dims),E=C.type.value,z=null,M=[C,I];e.length===3&&(z=N("c",e[2].dataType,e[2].dims.length),M.push(z));let W=Q("output",e[0].dataType,l.length);M.push(W);let H=[{name:"output_size",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"},{name:"alpha",type:"f32"},{name:"beta",type:"f32"}];return`
  ${v.registerUniforms(H).declareVariables(...M)}

  ${v.mainStart()}
    ${v.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let m = global_idx / uniforms.N;
    let n = global_idx % uniforms.N;

    var value = ${E}(0);
    for (var k: u32 = 0u; k < uniforms.K; k++) {
      ${b}
    }

    ${k}
    ${z!=null?`let cOffset = ${z.broadcastedIndicesToOffset("vec2(m, n)",W)}; value += ${E}(uniforms.beta) * ${z.getByOffset("cOffset")};`:""}
    output[global_idx] = value;
  }`},S=v=>{let b=N("a",e[0].dataType,e[0].dims),k=N("b",e[1].dataType,e[1].dims),C=null,I=[b,k];e.length===3&&(C=N("c",e[2].dataType,e[2].dims.length),I.push(C));let E=Q("output",e[0].dataType,l.length);I.push(E);let z=[{name:"num_tile_n",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"},{name:"alpha",type:"f32"},{name:"beta",type:"f32"}],M="",W="";t.transA&&t.transB?(W=`
      var col = tile_row_start + local_id.x;
      var row = k_start + local_id.y;
      if (col < uniforms.M && row < uniforms.K) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.M + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${b.type.value}(0);
      }

      col = k_start + local_id.x;
      row = tile_col_start + local_id.y;
      if (col < uniforms.K && row < uniforms.N) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.K + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${k.type.value}(0);
      }
      `,M="value += tile_a[k][local_id.y] * tile_b[local_id.x][k];"):t.transA&&!t.transB?(W=`
      var col = tile_row_start + local_id.x;
      var row = k_start + local_id.y;
      if (col < uniforms.M && row < uniforms.K) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.M + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${b.type.value}(0);
      }

      col = tile_col_start + local_id.x;
      row = k_start + local_id.y;
      if (col < uniforms.N && row < uniforms.K) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.N + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${k.type.value}(0);
      }
      `,M="value += tile_a[k][local_id.y] * tile_b[k][local_id.x];"):!t.transA&&t.transB?(W=`
      var col = k_start + local_id.x;
      var row = tile_row_start + local_id.y;
      if (col < uniforms.K && row < uniforms.M) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.K + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${b.type.value}(0);
      }

      col = k_start + local_id.x;
      row = tile_col_start + local_id.y;
      if (col < uniforms.K && row < uniforms.N) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.K + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${k.type.value}(0);
      }
      `,M="value += tile_a[local_id.y][k] * tile_b[local_id.x][k];"):!t.transA&&!t.transB&&(W=`
      var col = k_start + local_id.x;
      var row = tile_row_start + local_id.y;
      if (col < uniforms.K && row < uniforms.M) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.K + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${b.type.value}(0);
      }

      col = tile_col_start + local_id.x;
      row = k_start + local_id.y;
      if (col < uniforms.N && row < uniforms.K) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.N + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${k.type.value}(0);
      }
      `,M="value += tile_a[local_id.y][k] * tile_b[k][local_id.x];");let H=t.alpha===1?"":"value *= uniforms.alpha;";return`
  ${v.registerUniforms(z).declareVariables(...I)}
  var<workgroup> tile_a: array<array<${b.type.storage}, ${d}>, ${d}>;
  var<workgroup> tile_b: array<array<${k.type.storage}, ${d}>, ${d}>;
  ${v.mainStart([d,d,1])}
    let tile_col_start = (workgroup_index % uniforms.num_tile_n) * ${d};
    let tile_row_start = (workgroup_index / uniforms.num_tile_n) * ${d};
    let num_tiles = (uniforms.K - 1) / ${d} + 1;
    var k_start = 0u;
    var value = ${E.type.value}(0);
    for (var t: u32 = 0u; t < num_tiles; t++) {
      ${W}
      k_start = k_start + ${d};
      workgroupBarrier();

      for (var k: u32 = 0u; k < ${d}; k++) {
        ${M}
      }
      workgroupBarrier();
    }

    ${H}
    let m = tile_row_start + local_id.y;
    let n = tile_col_start + local_id.x;
    ${C!=null?`let cOffset = ${C.broadcastedIndicesToOffset("vec2(m, n)",E)}; value += ${E.type.value}(uniforms.beta) * ${C.getByOffset("cOffset")};`:""}
    if (m < uniforms.M && n < uniforms.N) {
      output[m * uniforms.N + n] = value;
    }
  }`};return g?{name:"GemmShared",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:_},getRunData:()=>({outputs:[{dims:l,dataType:e[0].dataType}],dispatchGroup:{x:c*m},programUniforms:w}),getShaderSource:S}:{name:"Gemm",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:_},getRunData:()=>({outputs:[{dims:l,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(y/64)},programUniforms:w}),getShaderSource:$}},mh=e=>{let t=e.transA,i=e.transB,r=e.alpha,n=e.beta;return{transA:t,transB:i,alpha:r,beta:n,cacheKey:`${e.transA};${e.transB};${e.alpha===1}`}},gh=(e,t)=>{ll(e.inputs),e.compute(dl(e.inputs,t))}}),Je,nt,wt,bt,pl,cl,hl,fl,ml,gl,yl,_l,yh,_h,By=V(()=>{"use strict";ie(),ue(),$e(),le(),[Je,nt,wt,bt]=[0,1,2,3],pl=e=>{if(e[0].dims.length!==4)throw new Error("only 4-D tensor is supported.");if(e[0].dims.length!==e[1].dims.length)throw new Error("input dimensions must be equal to grid dimensions");if(e[0].dims.length-2!==e[1].dims[e[1].dims.length-1])throw new Error(`last dimension of grid must be equal to ${e[0].dims.length-2}`);if(e[0].dims[0]!==e[1].dims[0])throw new Error("grid batch size must match input batch size")},cl=`
  fn gs_get_cubic_coeffs(x: f32) -> vec4<f32> {
    let cubic_alpha = -0.75f;
    let x_abs = abs(x);
    var coeffs: vec4<f32>;
    coeffs[0] = (((cubic_alpha * (x_abs + 1) - 5 * cubic_alpha) * (x_abs + 1) + 8 * cubic_alpha) * (x_abs + 1) - 4 * cubic_alpha);
    coeffs[1] = (((cubic_alpha + 2) * x_abs - (cubic_alpha + 3)) * x_abs * x_abs + 1);
    coeffs[2] = (((cubic_alpha + 2) * (1 - x_abs) - (cubic_alpha + 3)) * (1 - x_abs) * (1 - x_abs) + 1);
    coeffs[3] = (((cubic_alpha * (2 - x_abs) - 5 * cubic_alpha) * (2 - x_abs) + 8 * cubic_alpha) * (2 - x_abs) - 4 * cubic_alpha);
    return coeffs;
  }
`,hl=e=>`
  fn gs_bicubic_interpolate(p: mat4x4<${e}>, x: f32, y: f32) -> ${e} {
    var v: vec4<f32>;
    var coeffs = gs_get_cubic_coeffs(x);
    for (var i = 0; i < 4; i++) {
      v[i] = coeffs[0] * p[i][0] + coeffs[1] * p[i][1] + coeffs[2] * p[i][2] + coeffs[3] * p[i][3];
    }
    coeffs = gs_get_cubic_coeffs(y);
    let pixel = ${e}(coeffs[0] * v[0] + coeffs[1] * v[1] + coeffs[2] * v[2] + coeffs[3] * v[3]);
    return pixel;
  }
`,fl=e=>`
  fn gs_denormalize(n: f32, length: i32) -> f32 {
    ${e.alignCorners===0?`
    // alignCorners: false => [-1, 1] to [-0.5, length - 0.5]
    return ((n + 1.0) * f32(length) - 1.0) / 2.0;
    `:`
    // alignCorners: true => [-1, 1] to [0, length - 1]
    return (n + 1.0) / 2.0 * (f32(length - 1));
    `}
  }
`,ml=e=>`
  ${e.paddingMode==="reflection"?`
      fn gs_reflect(x: i32, x_min: f32, x_max: f32) -> u32 {
        var dx = 0.0;
        var fx = f32(x);
        let range = x_max - x_min;
        if (fx < x_min) {
          dx = x_min - fx;
          let n = u32(dx / range);
          let r = dx - f32(n) * range;
          if (n % 2 == 0) {
            fx = x_min + r;
          } else {
            fx = x_max - r;
          }
        } else if (fx > x_max) {
          dx = fx - x_max;
          let n = u32(dx / range);
          let r = dx - f32(n) * range;
          if (n % 2 == 0) {
            fx = x_max - r;
          } else {
            fx = x_min + r;
          }
        }
        return u32(fx);
      }`:""}
`,gl=(e,t,i)=>`
  fn pixel_at_grid(r: i32, c: i32, H: i32, W: i32, batch: u32, channel: u32, border: vec4<f32>) -> ${t} {
     var pixel = ${t}(0);
     var indices = vec4<u32>(0);
     indices[${Je}] = batch;
     indices[${nt}] = channel;`+(()=>{switch(i.paddingMode){case"zeros":return`
          if (r >= 0 && r < H && c >=0 && c < W) {
            indices[${wt}] = u32(r);
            indices[${bt}] = u32(c);
          }
        `;case"border":return`
          indices[${wt}] = u32(clamp(r, 0, H - 1));
          indices[${bt}] = u32(clamp(c, 0, W - 1));
        `;case"reflection":return`
          indices[${wt}] = gs_reflect(r, border[1], border[3]);
          indices[${bt}] = gs_reflect(c, border[0], border[2]);
        `;default:throw new Error(`padding mode ${i.paddingMode} is not supported`)}})()+`
    return ${e.getByIndices("indices")};
  }
`,yl=(e,t,i)=>(()=>{switch(i.mode){case"nearest":return`
          let result = pixel_at_grid(i32(round(y)), i32(round(x)), H_in, W_in, indices[${Je}], indices[${nt}], border);
        `;case"bilinear":return`
          let x1 = i32(floor(x));
          let y1 = i32(floor(y));
          let x2 = x1 + 1;
          let y2 = y1 + 1;

          let p11 = pixel_at_grid(y1, x1, H_in, W_in, indices[${Je}], indices[${nt}], border);
          let p12 = pixel_at_grid(y1, x2, H_in, W_in, indices[${Je}], indices[${nt}], border);
          let p21 = pixel_at_grid(y2, x1, H_in, W_in, indices[${Je}], indices[${nt}], border);
          let p22 = pixel_at_grid(y2, x2, H_in, W_in, indices[${Je}], indices[${nt}], border);

          let dx2 = ${t}(f32(x2) - x);
          let dx1 = ${t}(x - f32(x1));
          let dy2 = ${t}(f32(y2) - y);
          let dy1 = ${t}(y - f32(y1));
          let result = dy2 * (dx2 * p11 + dx1 * p12) + dy1 * (dx2 * p21 + dx1 * p22);
        `;case"bicubic":return`
          let x0 = i32(floor(x)) - 1;
          let y0 = i32(floor(y)) - 1;
          var p: mat4x4<${t}>;
          for (var h = 0; h < 4; h++) {
            for (var w = 0; w < 4; w++) {
              p[h][w] = pixel_at_grid(h + y0, w + x0, H_in, W_in, indices[${Je}], indices[${nt}], border);
            }
          }

          let dx = x - f32(x0 + 1);
          let dy = y - f32(y0 + 1);
          let result = gs_bicubic_interpolate(p, dx, dy);
        `;default:throw new Error(`mode ${i.mode} is not supported`)}})()+`${e.setByOffset("global_idx","result")}`,_l=(e,t)=>{let i=N("x",e[0].dataType,e[0].dims.length),r=[e[1].dims[0],e[1].dims[1],e[1].dims[2]],n=N("grid",e[1].dataType,r.length,2),o=[e[0].dims[0],e[0].dims[1],e[1].dims[1],e[1].dims[2]];t.format==="NHWC"&&(o=[e[0].dims[0],e[1].dims[1],e[1].dims[2],e[0].dims[3]],[Je,nt,wt,bt]=[0,3,1,2]);let s=Q("output",e[0].dataType,o.length),l=i.type.value,d=O.size(o),c=[{type:12,data:d},...X(e[0].dims,r,o)],m=g=>`
  ${g.registerUniform("output_size","u32").declareVariables(i,n,s)}
  ${cl}
  ${hl(l)}
  ${fl(t)}
  ${ml(t)}
  ${gl(i,l,t)}

  ${g.mainStart()}
    ${g.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let H_in = i32(uniforms.x_shape[${wt}]);
      let W_in = i32(uniforms.x_shape[${bt}]);

      ${t.alignCorners===0?`
      let x_min = -0.5;
      let x_max = f32(W_in) - 0.5;
      let y_min = -0.5;
      let y_max = f32(H_in) - 0.5;
      `:`
      let x_min = 0.0;
      let x_max = f32(W_in) - 1.0;
      let y_min = 0.0;
      let y_max = f32(H_in) - 1.0;
      `};
      let border = vec4<f32>(x_min, y_min, x_max, y_max);

      let indices = ${s.offsetToIndices("global_idx")};
      var grid_indices = vec3<u32>(indices[${Je}], indices[${wt}], indices[${bt}]);
      let nxy = ${n.getByIndices("grid_indices")};
      var x = gs_denormalize(f32(nxy[0]), W_in);
      var y = gs_denormalize(f32(nxy[1]), H_in);

      ${yl(s,l,t)}
  }`;return{name:"GridSample",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:["type","type"]},getRunData:g=>{let y=O.size(o);return{outputs:[{dims:o,dataType:g[0].dataType}],dispatchGroup:{x:Math.ceil(y/64)},programUniforms:c}},getShaderSource:m}},yh=(e,t)=>{pl(e.inputs),e.compute(_l(e.inputs,t))},_h=e=>ge({alignCorners:e.align_corners,mode:e.mode,paddingMode:e.padding_mode,format:e.format})}),Ae,wl,wh,Li,bl,nr,bh,$h=V(()=>{"use strict";ie(),ue(),$e(),Da(),Wa(),le(),gt(),Ae=(e,t)=>e.length>t&&e[t].dims.length>0?e[t]:void 0,wl=(e,t)=>{let i=e[0],r=Ae(e,1),n=Ae(e,2),o=Ae(e,3),s=Ae(e,4),l=Ae(e,5),d=Ae(e,6),c=Ae(e,7);if(i.dims.length!==3&&i.dims.length!==5)throw new Error("Input query is expected to have 3 or 5 dimensions");let m=i.dims[0],g=i.dims[1],y=i.dims.length===3?i.dims[2]:t.numHeads*i.dims[4],w=g,_=0,$=0,S=Math.floor(y/t.numHeads);if(d&&c&&O.size(d.dims)&&O.size(c.dims)){if(d.dims.length!==4)throw new Error('Input "past_key" is expected to have 4 dimensions');if(d.dims[0]!==m||d.dims[1]!==t.numHeads||d.dims[3]!==S)throw new Error('Input "past_key" shape (batch_size, num_heads, past_sequence_length, head_size)');if(c.dims[0]!==m||c.dims[1]!==t.numHeads||c.dims[3]!==S)throw new Error('Input "past_value" shape (batch_size, num_heads, past_sequence_length, head_size)');if(d.dims[2]!==c.dims[2])throw new Error('Input "past_key" and "past_value" shall have same dim 2 (past_sequence_length)');if(c.dims.length!==4)throw new Error('Input "past_value" is expected to have 4 dimensions');_=d.dims[2],$=d.dims[2]}else if(d&&O.size(d.dims)||c&&O.size(c.dims))throw new Error('Input "past_key" and "past_value" shall be both present or both absent');let v;if(r&&O.size(r.dims)>0){if(i.dims.length!==3)throw new Error('Input "query" is expected to have 3 dimensions when key is given');if(r.dims.length<3||r.dims.length>5)throw new Error('Input "key" is expected to have 3, 4, or 5 dimensions');if(i.dims[0]!==r.dims[0])throw new Error('Input "query" and "key" shall have same dim 0 (batch size)');if(r.dims.length===3){if(r.dims[2]!==i.dims[2])throw new Error('Input "query" and "key" shall have same dim 2 (hidden_size)');v=2,w=r.dims[1]}else if(r.dims.length===5){if(r.dims[2]!==t.numHeads||r.dims[3]!==2||r.dims[4]!==S)throw new Error('Expect "key" shape (batch_size, kv_sequence_length, num_heads, 2, head_size) for packed kv');if(n)throw new Error('Expect "value" be none when "key" has packed kv format.');v=5,w=r.dims[1]}else{if(r.dims[1]!==t.numHeads||r.dims[3]!==S)throw new Error('Expect "key" shape (batch_size, num_heads, kv_sequence_length, head_size) for past_key');v=0,w=r.dims[2]}}else{if(i.dims.length!==5)throw new Error('Input "query" is expected to have 5 dimensions when key is empty');if(i.dims[2]!==t.numHeads||i.dims[3]!==3)throw new Error('Expect "query" shape (batch_size, kv_sequence_length, num_heads, 3, head_size) for packed kv');v=3}if(o&&O.size(o.dims)>0){if(o.dims.length!==1)throw new Error('Input "bias" is expected to have 1 dimension');if(r&&r.dims.length===5&&r.dims[3]===2)throw new Error("bias is not allowed for packed kv.")}let b=_+w,k=0;if(s&&O.size(s.dims)>0){k=8;let z=s.dims;throw z.length===1?z[0]===m?k=1:z[0]===3*m+2&&(k=3):z.length===2&&z[0]===m&&z[1]===b&&(k=5),k===8?new Error('Input "key_padding_mask" shape shall be (batch_size) or (batch_size, total_sequence_length)'):new Error("Mask not supported")}let C=!1,I=y;if(n&&O.size(n.dims)>0){if(n.dims.length!==3&&n.dims.length!==4)throw new Error('Input "value" is expected to have 3 or 4 dimensions');if(i.dims[0]!==n.dims[0])throw new Error('Input "query" and "value" shall have same dim 0 (batch_size)');if(n.dims.length===3){if(w!==n.dims[1])throw new Error('Input "key" and "value" shall have the same dim 1 (kv_sequence_length)');I=n.dims[2]}else{if(w!==n.dims[2])throw new Error('Input "key" and "value" shall have the same dim 2 (kv_sequence_length)');I=n.dims[1]*n.dims[3],C=!0}}let E=!1;if(s&&O.size(s.dims)>0)throw new Error("Key padding mask is not supported");if(l&&O.size(l.dims)>0){if(l.dims.length!==4)throw new Error('Input "attention_bias" is expected to have 4 dimensions');if(l.dims[0]!==m||l.dims[1]!==t.numHeads||l.dims[2]!==g||l.dims[3]!==b)throw new Error('Expect "attention_bias" shape (batch_size, num_heads, sequence_length, total_sequence_length)')}return{batchSize:m,sequenceLength:g,pastSequenceLength:_,kvSequenceLength:w,totalSequenceLength:b,maxSequenceLength:$,inputHiddenSize:0,hiddenSize:y,vHiddenSize:I,headSize:S,vHeadSize:Math.floor(I/t.numHeads),numHeads:t.numHeads,isUnidirectional:!1,pastPresentShareBuffer:!1,maskFilterValue:t.maskFilterValue,maskType:k,scale:t.scale,broadcastResPosBias:E,passPastInKv:C,qkvFormat:v}},wh=e=>ge({...e}),Li=ge({perm:[0,2,1,3]}),bl=(e,t,i,r,n,o,s)=>{let l=[r,n,o],d=O.size(l),c=[{type:12,data:d},{type:12,data:s},{type:12,data:o}],m=g=>{let y=Q("qkv_with_bias",t.dataType,l),w=N("qkv",t.dataType,l),_=N("bias",i.dataType,l),$=[{name:"output_size",type:"u32"},{name:"bias_offset",type:"u32"},{name:"hidden_size",type:"u32"}];return`
  ${g.registerUniforms($).declareVariables(w,_,y)}
  ${g.mainStart()}
    ${g.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let bias_offset_idx = (global_idx % uniforms.hidden_size) + uniforms.bias_offset;

    qkv_with_bias[global_idx] = qkv[global_idx] + bias[bias_offset_idx];
  }`};return e.compute({name:"MultiHeadAttentionAddBias",shaderCache:{inputDependencies:["type","type"]},getRunData:()=>({outputs:[{dims:l,dataType:t.dataType,gpuDataType:0}],dispatchGroup:{x:Math.ceil(d/64)},programUniforms:c}),getShaderSource:m},{inputs:[t,i],outputs:[-1]})[0]},nr=(e,t,i,r,n,o,s,l)=>{let d=o;if(s&&O.size(s.dims)>0){if(r===1)throw new Error("AddBiasReshape is not implemented. Please export your model with packed QKV or KV");return d=bl(e,o,s,t,r,i*n,l),d=d.reshape([t,r,i,n]),i===1||r===1?d:e.compute(De(d,Li.perm),{inputs:[d],outputs:[-1]})[0]}else return o.dims.length===3&&(d=o.reshape([t,r,i,n])),i===1||r===1?d:e.compute(De(d,Li.perm),{inputs:[d],outputs:[-1]})[0]},bh=(e,t)=>{let i=wl(e.inputs,t),r=e.inputs[0],n=Ae(e.inputs,1),o=Ae(e.inputs,2),s=Ae(e.inputs,3),l=Ae(e.inputs,4),d=Ae(e.inputs,5),c=Ae(e.inputs,6),m=Ae(e.inputs,7);if(r.dims.length===5)throw new Error("Packed QKV is not implemented");if(n?.dims.length===5)throw new Error("Packed KV is not implemented");let g=n&&o&&n.dims.length===4&&o.dims.length===4,y=nr(e,i.batchSize,i.numHeads,i.sequenceLength,i.headSize,r,s,0);if(g)return or(e,y,n,o,l,void 0,c,m,d,i);if(!n||!o)throw new Error("key and value must be provided");let w=nr(e,i.batchSize,i.numHeads,i.kvSequenceLength,i.headSize,n,s,i.hiddenSize),_=nr(e,i.batchSize,i.numHeads,i.kvSequenceLength,i.vHeadSize,o,s,2*i.hiddenSize);or(e,y,w,_,l,void 0,c,m,d,i)}}),$l,vl,xl,Sl,va,vh,xh,Sh=V(()=>{"use strict";ie(),ue(),$e(),le(),$l=e=>{if(!e||e.length<1)throw new Error("too few inputs")},vl=(e,t)=>{let i=[],r=t.numOutputs;return e[1].dims[0]>0&&(e[1].getBigInt64Array().forEach(n=>i.push(Number(n))),r=i.length),ge({numOutputs:r,axis:t.axis,splitSizes:i})},xl=e=>`
fn calculateOutputIndex(index: u32) -> u32 {
    for (var i: u32 = 0u; i < ${e}u; i += 1u ) {
    if (index < ${Z("uniforms.size_in_split_axis","i",e)}) {
        return i;
    }
    }
    return ${e}u;
}`,Sl=e=>{let t=e.length,i=[];for(let r=0;r<t;++r){let n=e[r].setByIndices("indices","input[global_idx]");t===1?i.push(n):r===0?i.push(`if (output_number == ${r}u) { ${n} }`):r===t-1?i.push(`else { ${n} }`):i.push(`else if (output_number == ${r}) { ${n} }`)}return`
      fn writeBufferData(output_number: u32, indices: ${e[0].type.indices}, global_idx: u32) {
        ${i.join(`
`)}
      }`},va=(e,t)=>{let i=e[0].dims,r=O.size(i),n=e[0].dataType,o=O.normalizeAxis(t.axis,i.length),s=new Array(t.numOutputs),l=N("input",n,i.length),d=new Array(t.numOutputs),c=[],m=[],g=0,y=[{type:12,data:r}];for(let _=0;_<t.numOutputs;_++){g+=t.splitSizes[_],d[_]=g;let $=i.slice();$[o]=t.splitSizes[_],m.push($),s[_]=Q(`output${_}`,n,$.length),c.push({dims:m[_],dataType:e[0].dataType})}y.push({type:12,data:d},...X(i,...m));let w=_=>`
  ${_.registerUniform("input_size","u32").registerUniform("size_in_split_axis","u32",d.length).declareVariables(l,...s)}
  ${xl(d.length)}
  ${Sl(s)}

  ${_.mainStart()}
    ${_.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.input_size")}

    var indices = ${l.offsetToIndices("global_idx")};
    var index = ${l.indicesGet("indices",o)};
    let output_number = calculateOutputIndex(index);
    if (output_number != 0) {
      index -= ${Z("uniforms.size_in_split_axis","output_number - 1u",d.length)};
      ${l.indicesSet("indices",o,"index")};
    }
    writeBufferData(output_number, indices, global_idx);
  }`;return{name:"Split",shaderCache:{hint:t.cacheKey,inputDependencies:["rank"]},getShaderSource:w,getRunData:()=>({outputs:c,dispatchGroup:{x:Math.ceil(r/64)},programUniforms:y})}},vh=(e,t)=>{$l(e.inputs);let i=e.inputs.length===1?t:vl(e.inputs,t);e.compute(va(e.inputs,i),{inputs:[0]})},xh=e=>{let t=e.axis,i=e.splitSizes,r=e.numOutputs<0?i.length:e.numOutputs;if(r!==i.length)throw new Error("numOutputs and splitSizes lengh must be equal");return ge({axis:t,numOutputs:r,splitSizes:i})}}),kl,Tl,Gi,kh,Ny=V(()=>{"use strict";$e(),Wa(),$h(),Sh(),gt(),kl=(e,t)=>{if(t.doRotary)throw new Error("GroupQuerryAttention do_rotary attribute is not supported");if(t.doRotary&&e.length<=7)throw new Error("cos_cache and sin_cache inputs are required if do_rotary is specified");let i=e[0],r=e[1],n=e[2],o=e[3],s=e[4];if(t.localWindowSize!==-1)throw new Error("Local attention is not supported");if(t.softcap!==0)throw new Error("Softcap is not supported");if(t.rotaryInterleaved!==0)throw new Error("Rotary interleaved is not supported");if(t.smoothSoftmax)throw new Error("Smooth softmax is not supported");if(i.dims.length!==3&&i.dims.length!==5)throw new Error("Input query is expected to have 3 or 5 dimensions");let l=!1,d=i.dims[0],c=i.dims[1],m=i.dims.length===3?l?i.dims[2]/3:i.dims[2]:t.numHeads*i.dims[4],g=c,y=0,w=!r||r.dims.length===0,_=Math.floor(w?m/(t.numHeads+2*t.kvNumHeads):m/t.numHeads);w&&(m=_*t.numHeads);let $=o&&o.dims.length!==0,S=s&&s.dims.length!==0;if($&&o.dims.length===4&&o.dims[0]===d&&o.dims[1]!==t.kvNumHeads&&o.dims[2]===t.kvNumHeads&&o.dims[3]===_)throw new Error("BSNH pastKey/pastValue is not supported");if($&&S){if(o.dims.length!==4)throw new Error('Input "past_key" is expected to have 4 dimensions');if(s.dims.length!==4)throw new Error('Input "past_value" is expected to have 4 dimensions');y=o.dims[2]}else if($||S)throw new Error('Input "past_key" and "past_value" shall be both present or both absent');let v=1;if(r&&r.dims.length>0){if(i.dims.length!==3)throw new Error('Input "query" is expected to have 3 dimensions when key is given');if(r.dims.length<3||r.dims.length>5)throw new Error('Input "key" is expected to have 3, 4, or 5 dimensions');if(i.dims[0]!==r.dims[0])throw new Error('Input "query" and "key" shall have same dim 0 (batch size)');if(r.dims.length===3){if(i.dims[2]%r.dims[2]!==0)throw new Error('Dimension 2 of "query" should be a multiple of "key"');g=r.dims[1]}else if(r.dims.length===5){if(r.dims[2]!==t.numHeads||r.dims[3]!==2||r.dims[4]!==_)throw new Error('Expect "key" shape (batch_size, kv_sequence_length, num_heads, 2, head_size) for packed kv');if(n)throw new Error('Expect "value" be none when "key" has packed kv format.');g=r.dims[1]}else{if(r.dims[1]!==t.numHeads||r.dims[3]!==_)throw new Error('Expect "key" shape (batch_size, num_heads, kv_sequence_length, head_size) for past_key');g=r.dims[2]}}else{if(i.dims.length!==3&&i.dims.length!==5)throw new Error('Input "query" is expected to have 3 or 5 dimensions when key is empty');if(i.dims.length===5&&(i.dims[2]!==t.numHeads||i.dims[3]!==3))throw new Error('Expect "query" shape (batch_size, kv_sequence_length, num_heads, 3, head_size) for packed kv');v=3}let b=0,k=!1,C=t.kvNumHeads?_*t.kvNumHeads:m;if(n&&n.dims.length>0){if(n.dims.length!==3&&n.dims.length!==4)throw new Error('Input "value" is expected to have 3 or 4 dimensions');if(i.dims[0]!==n.dims[0])throw new Error('Input "query" and "value" shall have same dim 0 (batch_size)');if(n.dims.length===3){if(g!==n.dims[1])throw new Error('Input "key" and "value" shall have the same dim 1 (kv_sequence_length)');C=n.dims[2]}else{if(g!==n.dims[2])throw new Error('Input "past_key" and "past_value" shall have the same dim 2 (kv_sequence_length)');C=n.dims[1]*n.dims[3],k=!0}}let I=e.length>4?e[5]:void 0;if(I&&I.dims.length!==1&&I.dims[0]!==d)throw new Error('Input "seqlens" is expected to have 1 dimension and the same dim 0 as batch_size');return{batchSize:d,sequenceLength:c,pastSequenceLength:y,kvSequenceLength:g,totalSequenceLength:-1,maxSequenceLength:-1,inputHiddenSize:0,hiddenSize:m,vHiddenSize:C,headSize:_,vHeadSize:Math.floor(C/t.kvNumHeads),numHeads:t.numHeads,kvNumHeads:t.kvNumHeads,nReps:t.numHeads/t.kvNumHeads,pastPresentShareBuffer:!1,maskType:b,scale:t.scale,broadcastResPosBias:!1,passPastInKv:k,qkvFormat:v}},Tl=ge({perm:[0,2,1,3]}),Gi=(e,t,i)=>{let r=t,n=i.kvNumHeads;return t.dims.length===3&&i.kvSequenceLength!==0&&(r=t.reshape([i.batchSize,i.kvSequenceLength,n,i.headSize]),r=e.compute(De(r,Tl.perm),{inputs:[r],outputs:[-1]})[0]),r},kh=(e,t)=>{let i=kl(e.inputs,t);if(e.inputs[0].dims.length===5)throw new Error("Packed QKV is not implemented");if(e.inputs[1]?.dims.length===5)throw new Error("Packed KV is not implemented");let r=e.inputs[0],n=e.inputs[1]&&e.inputs[1].dims.length>0?e.inputs[1]:void 0,o=e.inputs[2]&&e.inputs[2].dims.length>0?e.inputs[2]:void 0,s=e.inputs[3]&&e.inputs[3].dims.length!==0?e.inputs[3]:void 0,l=e.inputs[4]&&e.inputs[4].dims.length!==0?e.inputs[4]:void 0,d=e.inputs.length>4?e.inputs[5]:void 0,c=e.inputs.length>5?e.inputs[6]:void 0,m=i.kvNumHeads?i.kvNumHeads:i.numHeads,g=ge({axis:2,numOutputs:3,splitSizes:[i.numHeads*i.headSize,m*i.headSize,m*i.headSize]}),[y,w,_]=!n&&!o?e.compute(va([r],g),{inputs:[r],outputs:[-1,-1,-1]}):[r,n,o],$=nr(e,i.batchSize,i.numHeads,i.sequenceLength,i.headSize,y,void 0,0);or(e,$,Gi(e,w,i),Gi(e,_,i),void 0,void 0,s,l,void 0,i,d,c)}}),Hi,Cl,Il,Th,My=V(()=>{"use strict";ie(),ue(),gt(),le(),Hi=(e,t,i,r,n,o,s,l)=>{let d=be(o),c=d===1?"f32":`vec${d}f`,m=d===1?"vec2f":`mat2x${d}f`,g=n*s,y=64;g===1&&(y=256);let w=[n,s,o/d],_=[n,s,2],$=["rank","type","type"],S=[];S.push(...X(w,_));let v=b=>{let k=N("x",t.dataType,3,d),C=N("scale",i.dataType,i.dims),I=N("bias",r.dataType,r.dims),E=Q("output",1,3,2),z=[k,C,I,E];return`
  var<workgroup> workgroup_shared : array<${m}, ${y}>;
  const workgroup_size = ${y}u;
  ${b.declareVariables(...z)}
  ${b.mainStart(y)}
    let batch = workgroup_index / uniforms.x_shape[1];
    let channel = workgroup_index % uniforms.x_shape[1];
    let hight = uniforms.x_shape[2];
    // initialize workgroup memory
    var sum = ${c}(0);
    var squared_sum = ${c}(0);
    for (var h = local_idx; h < hight; h += workgroup_size) {
      let value = ${c}(${k.get("batch","channel","h")});
      sum += value;
      squared_sum += value * value;
    }
    workgroup_shared[local_idx] = ${m}(sum, squared_sum);
    workgroupBarrier();

    for (var currSize = workgroup_size >> 1;  currSize > 0; currSize = currSize >> 1) {
      if (local_idx < currSize) {
        workgroup_shared[local_idx] = workgroup_shared[local_idx] + workgroup_shared[local_idx + currSize];
      }
      workgroupBarrier();
    }
    if (local_idx == 0) {
      let sum_final = ${mt("workgroup_shared[0][0]",d)} / f32(hight * ${d});
      let squared_sum_final = ${mt("workgroup_shared[0][1]",d)} / f32(hight * ${d});

      let inv_std_dev = inverseSqrt(squared_sum_final - sum_final * sum_final + f32(${l}));
      let channel_scale = inv_std_dev * f32(scale[channel]);
      let channel_shift = f32(bias[channel]) - sum_final * channel_scale;
      output[workgroup_index] = vec2f(channel_scale, channel_shift);
    }
  }`};return e.compute({name:"InstanceNormComputeChannelScaleShift",shaderCache:{hint:`${d};${l};${y}`,inputDependencies:$},getRunData:()=>({outputs:[{dims:_,dataType:1}],dispatchGroup:{x:g},programUniforms:S}),getShaderSource:v},{inputs:[t,i,r],outputs:[-1]})[0]},Cl=(e,t,i)=>{let r=t[0].dims,n=r,o=2,s=r[0],l=r[1],d=O.sizeFromDimension(r,o),c=be(d),m=O.size(n)/c,g=Hi(e,t[0],t[1],t[2],s,d,l,i.epsilon),y=[s,l,d/c],w=[s,l],_=["type","none"],$=S=>{let v=N("x",t[0].dataType,y.length,c),b=N("scale_shift",1,w.length,2),k=Q("output",t[0].dataType,y.length,c),C=[v,b,k];return`
  ${S.registerUniform("output_size","u32").declareVariables(...C)}
  ${S.mainStart()}
  ${S.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let outputIndices = ${k.offsetToIndices("global_idx")};
      let batch = outputIndices[0];
      let channel = outputIndices[1];
      let scale_shift = ${b.getByIndices("vec2<u32>(batch, channel)")};
      let value = ${v.getByOffset("global_idx")} * ${k.type.value}(scale_shift.x) + ${k.type.value}(scale_shift.y);
      ${k.setByOffset("global_idx","value")};
  }`};e.compute({name:"InstanceNormalization",shaderCache:{hint:`${c}`,inputDependencies:_},getRunData:()=>({outputs:[{dims:n,dataType:t[0].dataType}],dispatchGroup:{x:Math.ceil(m/64)},programUniforms:[{type:12,data:m},...X(y,w,y)]}),getShaderSource:$},{inputs:[t[0],g]})},Il=(e,t,i)=>{let r=t[0].dims,n=r,o=r[0],s=r[r.length-1],l=O.sizeFromDimension(r,1)/s,d=be(s),c=O.size(n)/d,m=[{type:12,data:l},{type:12,data:Math.floor(s/d)}],g=["type","type"],y=!1,w=[0,r.length-1];for(let v=0;v<r.length-2;v++)y=y||r[v+1]!==1,w.push(v+1);y=y&&r[r.length-1]!==1;let _=y?e.compute(De(e.inputs[0],w),{inputs:[e.inputs[0]],outputs:[-1]})[0]:e.inputs[0].reshape(Array.from({length:r.length},(v,b)=>r[w[b]])),$=Hi(e,_,t[1],t[2],o,l,s,i.epsilon),S=v=>{let b=Te(t[0].dataType),k=d===1?"vec2f":`mat${d}x2f`,C=z=>{let M=z===0?"x":"y",W=d===1?"f32":`vec${d}f`;switch(d){case 1:return`${b}(${W}(scale.${M}))`;case 2:return`vec2<${b}>(${W}(scale[0].${M}, scale[1].${M}))`;case 4:return`vec4<${b}>(${W}(scale[0].${M}, scale[1].${M}, scale[2].${M}, scale[3].${M}))`;default:throw new Error(`Not supported compoents ${d}`)}},I=N("input",t[0].dataType,t[0].dims,d),E=Q("output",t[0].dataType,n,d);return`
  @group(0) @binding(0) var<storage, read> input : array<${I.type.storage}>;
  @group(0) @binding(1) var<storage, read> scale_input : array<${k}>;
  @group(0) @binding(2) var<storage, read_write> output : array<${E.type.storage}>;
  struct Uniforms {H: u32, C : u32};
  @group(0) @binding(3) var<uniform> uniforms: Uniforms;

  ${v.mainStart()}
    let current_image_number = global_idx / (uniforms.C * uniforms.H);
    let current_channel_number = global_idx % uniforms.C;

    let scale_offset = current_image_number * uniforms.C + current_channel_number;
    let scale = scale_input[scale_offset];
    output[global_idx] = fma(input[global_idx], ${C(0)}, ${C(1)});
  }`};e.compute({name:"InstanceNormalizationNHWC",shaderCache:{hint:`${d}`,inputDependencies:g},getRunData:()=>({outputs:[{dims:n,dataType:t[0].dataType}],dispatchGroup:{x:Math.ceil(c/64)},programUniforms:m}),getShaderSource:S},{inputs:[t[0],$]})},Th=(e,t)=>{t.format==="NHWC"?Il(e,e.inputs,t):Cl(e,e.inputs,t)}}),El,zl,Ch,Dy=V(()=>{"use strict";ie(),ue(),le(),El=e=>{if(!e||e.length<2)throw new Error("layerNorm requires at least 2 inputs.")},zl=(e,t,i)=>{let r=t.simplified,n=e[0].dims,o=e[1],s=!r&&e[2],l=n,d=O.normalizeAxis(t.axis,n.length),c=O.sizeToDimension(n,d),m=O.sizeFromDimension(n,d),g=O.size(o.dims),y=s?O.size(s.dims):0;if(g!==m||s&&y!==m)throw new Error(`Size of X.shape()[axis:] == ${m}.
       Size of scale and bias (if provided) must match this.
       Got scale size of ${g} and bias size of ${y}`);let w=[];for(let I=0;I<n.length;++I)I<d?w.push(n[I]):w.push(1);let _=be(m),$=["type","type"],S=[{type:12,data:c},{type:1,data:m},{type:12,data:Math.floor(m/_)},{type:1,data:t.epsilon}];s&&$.push("type");let v=i>1,b=i>2,k=I=>{let E=Te(e[0].dataType),z=[N("x",e[0].dataType,e[0].dims,_),N("scale",o.dataType,o.dims,_)];s&&z.push(N("bias",s.dataType,s.dims,_)),z.push(Q("output",e[0].dataType,l,_)),v&&z.push(Q("mean_data_output",1,w)),b&&z.push(Q("inv_std_output",1,w));let M=[{name:"norm_count",type:"u32"},{name:"norm_size",type:"f32"},{name:"norm_size_vectorized",type:"u32"},{name:"epsilon",type:"f32"}];return`
  ${I.registerUniforms(M).declareVariables(...z)}
  ${I.mainStart()}
    ${I.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.norm_count")}
    let offset = global_idx * uniforms.norm_size_vectorized;
    var mean_vector = ${ha("f32",_)};
    var mean_square_vector = ${ha("f32",_)};

    for (var h: u32 = 0u; h < uniforms.norm_size_vectorized; h++) {
      let value = ${Pt(E,_,"x[h + offset]")};
      mean_vector += value;
      mean_square_vector += value * value;
    }
    let mean = ${mt("mean_vector",_)} / uniforms.norm_size;
    let inv_std_dev = inverseSqrt(${mt("mean_square_vector",_)} / uniforms.norm_size ${r?"":"- mean * mean"} + uniforms.epsilon);

    for (var j: u32 = 0; j < uniforms.norm_size_vectorized; j++) {
      let f32input = ${Pt(E,_,"x[j + offset]")};
      let f32scale = ${Pt(E,_,"scale[j]")};
      output[j + offset] = ${z[0].type.value}((f32input ${r?"":"- mean"}) * inv_std_dev * f32scale
        ${s?`+ ${Pt(E,_,"bias[j]")}`:""}
      );
    }

    ${v?"mean_data_output[global_idx] = mean":""};
    ${b?"inv_std_output[global_idx] = inv_std_dev":""};
  }`},C=[{dims:l,dataType:e[0].dataType}];return v&&C.push({dims:w,dataType:1}),b&&C.push({dims:w,dataType:1}),{name:"LayerNormalization",shaderCache:{hint:`${_};${i};${r}`,inputDependencies:$},getRunData:()=>({outputs:C,dispatchGroup:{x:Math.ceil(c/64)},programUniforms:S}),getShaderSource:k}},Ch=(e,t)=>{El(e.inputs),e.compute(zl(e.inputs,t,e.outputCount))}}),Al,Ih,Py=V(()=>{"use strict";ue(),Ha(),Fa(),Al=e=>{if(!e||e.length!==2)throw new Error("MatMul requires 2 inputs.");if(e[0].dims[e[0].dims.length-1]!==e[1].dims[e[1].dims.length-2])throw new Error("shared dimension does not match.")},Ih=e=>{Al(e.inputs);let t=Ut.calcShape(e.inputs[0].dims,e.inputs[1].dims,!0);if(!t)throw new Error("Can't use matmul on the given tensors");let i=t[t.length-1],r=e.inputs[0].dims[e.inputs[0].dims.length-1];if(i<8&&r<8)e.compute(Ga(e.inputs,{activation:""},t));else{let n=t[t.length-2],o=O.size(e.inputs[0].dims.slice(0,-2)),s=O.size(e.inputs[1].dims.slice(0,-2));if(o!==1&&n===1&&s===1){let l=e.inputs[0].reshape([1,o,r]),d=e.inputs[1].reshape([1,r,i]),c=[1,o,i],m=[l,d];e.compute(Lr(m,{activation:""},t,c),{inputs:m})}else e.compute(Lr(e.inputs,{activation:""},t))}}}),Ol,Rl,Bl,Eh,zh,Uy=V(()=>{"use strict";ie(),ue(),$e(),le(),Ol=(e,t)=>{if(e.length<3||e.length>4)throw new Error("MatMulNBits requires 3 or 4 inputs");let i=e[0],r=i.dims.length;if(i.dims[r-1]!==t.k)throw new Error("The last dim of input shape does not match the k value");let n=Math.floor((t.k+t.blockSize-1)/t.blockSize),o=t.blockSize/8*t.bits,s=e[1];if(!O.areEqual(s.dims,[t.n,n,o]))throw new Error("The second inputs must be 3D tensor with shape N X nBlocksPerCol X blobSize");let l=e[2].dims;if(O.size(l)!==t.n*n)throw new Error("scales input size error.");if(e.length===4){let d=e[3].dims,c=t.bits>4?t.n*n:t.n*Math.floor((n+1)/2);if(O.size(d)!==c)throw new Error("zeroPoints input size error.")}},Rl=(e,t)=>{let i=e[0].dims,r=i.length,n=i[r-2],o=t.k,s=t.n,l=i.slice(0,r-2),d=O.size(l),c=e[1].dims[2]/4,m=e[0].dataType,g=be(t.k),y=be(c),w=be(s),_=l.concat([n,s]),$=n>1&&s/w%2===0?2:1,S=O.size(_)/w/$,v=64,b=[],k=[d,n,o/g],C=O.convertShape(e[1].dims).slice();C.splice(-1,1,c/y),b.push(...X(k)),b.push(...X(C)),b.push(...X(e[2].dims)),e.length===4&&b.push(...X(O.convertShape(e[3].dims)));let I=[d,n,s/w];b.push(...X(I));let E=z=>{let M=k.length,W=N("a",e[0].dataType,M,g),H=N("b",12,C.length,y),Y=N("scales",e[2].dataType,e[2].dims.length),te=[W,H,Y],P=e.length===4?N("zero_points",12,e[3].dims.length):void 0;P&&te.push(P);let j=I.length,re=Q("output",e[0].dataType,j,w),F=Te(e[0].dataType),de=(()=>{switch(g){case 1:return`array<${F}, 8>`;case 2:return`mat4x2<${F}>`;case 4:return`mat2x4<${F}>`;default:throw new Error(`${g}-component is not supported.`)}})(),pe=()=>{let U=`
          // reuse a data
            var input_offset = ${W.indicesToOffset(`${W.type.indices}(batch, row, word_offset)`)};
            var a_data: ${de};
            for (var j: u32 = 0; j < ${8/g}; j++) {
              a_data[j] = ${W.getByOffset("input_offset")};
              input_offset++;
            }
          `;for(let L=0;L<w*$;L++)U+=`
            b_value = ${y===1?`b${L}_data`:`b${L}_data[i]`};
            b_value_lower = unpack4xU8(b_value & b_mask);
            b_value_upper = unpack4xU8((b_value >> 4) & b_mask);
            b_quantized_values = ${de}(${Array.from({length:4},(B,ee)=>`${F}(b_value_lower[${ee}]), ${F}(b_value_upper[${ee}])`).join(", ")});
            b_dequantized_values = ${g===1?`${de}(${Array.from({length:8},(B,ee)=>`(b_quantized_values[${ee}] - ${P?`zero_point${L}`:"zero_point"}) * scale${L}`).join(", ")});`:`(b_quantized_values - ${de}(${Array(8).fill(`${P?`zero_point${L}`:"zero_point"}`).join(",")})) * scale${L};`};
            workgroup_shared[local_id.x * ${$} + ${Math.floor(L/w)}]${w>1?`[${L%w}]`:""} += ${Array.from({length:8/g},(B,ee)=>`${g===1?`a_data[${ee}] * b_dequantized_values[${ee}]`:`dot(a_data[${ee}], b_dequantized_values[${ee}])`}`).join(" + ")};
          `;return U},K=()=>{let U=`
            var col_index = col * ${w};
            ${P?`
            let zero_point_bytes_per_col = (nBlocksPerCol + 1) / 2;
            var zero_point_byte_count: u32;
            var zero_point_word_index: u32;
            var zero_point_byte_offset: u32;
            let zero_point_nibble_offset: u32 = block & 0x1u;
            var zero_point_bits_offset: u32;
            var zero_point_word: u32;`:`
            // The default zero point is 8 for unsigned 4-bit quantization.
            let zero_point = ${F}(8);`}
            `;for(let L=0;L<w*$;L++)U+=`
            let scale${L} = ${Y.getByOffset("col_index * nBlocksPerCol + block")};
            ${P?`
            zero_point_byte_count = col_index * zero_point_bytes_per_col + (block >> 0x1u);
            zero_point_word_index = zero_point_byte_count >> 0x2u;
            zero_point_byte_offset = zero_point_byte_count & 0x3u;
            zero_point_bits_offset = (zero_point_byte_offset << 3) + (zero_point_nibble_offset << 2);
            zero_point_word = ${P.getByOffset("zero_point_word_index")} >> zero_point_bits_offset;
            let zero_point${L} = ${F}((zero_point_word) & 0xFu);`:""}
            col_index += 1;`;return U},ce=()=>{let U=`col_index = col * ${w};`;for(let L=0;L<w*$;L++)U+=`
            let b${L}_data = ${H.getByIndices(`${H.type.indices}(col_index, block, word)`)};
            col_index += 1;`;return U+=`
            var b_value: u32;
            let b_mask: u32 = 0x0F0F0F0Fu;
            var b_value_lower: vec4<u32>;
            var b_value_upper: vec4<u32>;
            var b_quantized_values: ${de};
            var b_dequantized_values: ${de};`,U};return`
        var<workgroup> workgroup_shared: array<${re.type.value}, ${$*v}>;
        ${z.declareVariables(...te,re)}
        ${z.mainStart([v,1,1])}
          let output_indices = ${re.offsetToIndices(`(global_idx / ${v}) * ${$}`)};
          let col = output_indices[2];
          let row = output_indices[1];
          let batch = output_indices[0];
          let nBlocksPerCol = uniforms.b_shape[1];

          for (var block = local_id.x; block < nBlocksPerCol; block += ${v}) {
            //process one block
            var word_offset: u32 = block * ${t.blockSize/g};
            ${K()}
            for (var word: u32 = 0; word < ${c}; word += ${y}) {
              ${ce()}
              for (var i: u32 = 0; i < ${y}; i++) {
                ${pe()}
                word_offset += ${8/g};
              }
            }
          }
          workgroupBarrier();

          if (local_id.x < ${$}) {
            var output_value: ${re.type.value} = ${re.type.value}(0);
            var workgroup_shared_offset: u32 = local_id.x;
            for (var b: u32 = 0u; b < ${v}u; b++) {
              output_value += workgroup_shared[workgroup_shared_offset];
              workgroup_shared_offset += ${$};
            }
            ${re.setByIndices(`${re.type.indices}(batch, row, col + local_id.x)`,"output_value")};
          }
        }`};return{name:"MatMulNBits",shaderCache:{hint:`${t.blockSize};${t.bits};${g};${y};${w};${$};${v}`,inputDependencies:Array(e.length).fill("rank")},getRunData:()=>({outputs:[{dims:_,dataType:m}],dispatchGroup:{x:S},programUniforms:b}),getShaderSource:E}},Bl=(e,t)=>{let i=e[0].dims,r=i.length,n=i[r-2],o=t.k,s=t.n,l=i.slice(0,r-2),d=O.size(l),c=e[1].dims[2]/4,m=e[0].dataType,g=be(t.k),y=be(c),w=l.concat([n,s]),_=128,$=s%8===0?8:s%4===0?4:1,S=_/$,v=S*y*8,b=v/g,k=v/t.blockSize,C=O.size(w)/$,I=[],E=[d,n,o/g],z=O.convertShape(e[1].dims).slice();z.splice(-1,1,c/y),I.push(...X(E)),I.push(...X(z)),I.push(...X(e[2].dims)),e.length===4&&I.push(...X(O.convertShape(e[3].dims)));let M=[d,n,s];I.push(...X(M));let W=H=>{let Y=E.length,te=N("a",e[0].dataType,Y,g),P=N("b",12,z.length,y),j=N("scales",e[2].dataType,e[2].dims.length),re=[te,P,j],F=e.length===4?N("zero_points",12,e[3].dims.length):void 0;F&&re.push(F);let de=M.length,pe=Q("output",e[0].dataType,de),K=Te(e[0].dataType),ce=()=>{switch(g){case 1:return`
          let a_data0 = vec4<${K}>(sub_a[word_offset], sub_a[word_offset + 1], sub_a[word_offset + 2], sub_a[word_offset + 3]);
          let a_data1 = vec4<${K}>(sub_a[word_offset + 4], sub_a[word_offset + 5], sub_a[word_offset + 6], sub_a[word_offset + 7]);`;case 2:return`
          let a_data0 = vec4<${K}>(sub_a[word_offset], sub_a[word_offset + 1]);
          let a_data1 = vec4<${K}>(sub_a[word_offset + 2], sub_a[word_offset + 3]);`;case 4:return`
          let a_data0 = sub_a[word_offset];
          let a_data1 = sub_a[word_offset + 1];`;default:throw new Error(`${g}-component is not supported.`)}};return`
        var<workgroup> sub_a: array<${te.type.value}, ${b}>;
        var<workgroup> inter_results: array<array<${pe.type.value}, ${S}>, ${$}>;
        ${H.declareVariables(...re,pe)}
        ${H.mainStart([S,$,1])}
          let output_indices = ${pe.offsetToIndices(`workgroup_index * ${$}`)};
          let col = output_indices[2];
          let row = output_indices[1];
          let batch = output_indices[0];
          let n_blocks_per_col = uniforms.b_shape[1];
          let num_tiles =  (n_blocks_per_col - 1) / ${k} + 1;

          // Loop over shared dimension.
          for (var tile: u32 = 0; tile < num_tiles; tile += 1) {
            let a_col_start = tile * ${b};
            // load one tile A data into shared memory.
            for (var a_offset = local_idx; a_offset < ${b}; a_offset += ${_})
            {
              let a_col = a_col_start + a_offset;
              if (a_col < uniforms.a_shape[2])
              {
                sub_a[a_offset] = ${te.getByIndices(`${te.type.indices}(batch, row, a_col)`)};
              } else {
                sub_a[a_offset] = ${te.type.value}(0);
              }
            }
            workgroupBarrier();

            // each thread process one block
            let b_row = col + local_id.y;
            let block = tile * ${k} + local_id.x;
            ${F?`
            let zero_point_bytes_per_col = (n_blocks_per_col + 1) / 2;
            let zero_point_byte_count = b_row * zero_point_bytes_per_col + (block >> 0x1u);
            let zero_point_word_index = zero_point_byte_count >> 0x2u;
            let zero_point_byte_offset = zero_point_byte_count & 0x3u;
            let zero_point_nibble_offset: u32 = block & 0x1u;
            let zero_point_bits_offset = (zero_point_byte_offset << 3) + (zero_point_nibble_offset << 2);
            let zero_point_word = ${F.getByOffset("zero_point_word_index")} >> zero_point_bits_offset;
            let zero_point = ${K}((zero_point_word) & 0xFu);`:`
            // The default zero point is 8 for unsigned 4-bit quantization.
            let zero_point = ${K}(8);`}
            let scale = ${j.getByOffset("b_row * n_blocks_per_col + block")};
            let b_data = ${P.getByIndices(`${P.type.indices}(b_row, block, 0)`)};
            var word_offset = local_id.x * ${t.blockSize/g};
            for (var i: u32 = 0; i < ${y}; i++) {
              ${ce()}
              let b_value = ${y===1?"b_data":"b_data[i]"};
              let b_value_lower = unpack4xU8(b_value & 0x0F0F0F0Fu);
              let b_value_upper = unpack4xU8((b_value >> 4) & 0x0F0F0F0Fu);
              let b_quantized_values = mat2x4<${K}>(${Array.from({length:4},(U,L)=>`${K}(b_value_lower[${L}]), ${K}(b_value_upper[${L}])`).join(", ")});
              let b_dequantized_values = (b_quantized_values - mat2x4<${K}>(${Array(8).fill("zero_point").join(",")})) * scale;
              inter_results[local_id.y][local_id.x] += ${Array.from({length:2},(U,L)=>`${`dot(a_data${L}, b_dequantized_values[${L}])`}`).join(" + ")};
              word_offset += ${8/g};
            }
            workgroupBarrier();
          }

          if (local_idx < ${$}) {
            var output_value: ${pe.type.value} = ${pe.type.value}(0);
            for (var b = 0u; b < ${S}; b++) {
              output_value += inter_results[local_idx][b];
            }
            if (col + local_idx < uniforms.output_shape[2])
            {
              ${pe.setByIndices(`${pe.type.indices}(batch, row, col + local_idx)`,"output_value")}
            }
          }
        }`};return{name:"BlockwiseMatMulNBits32",shaderCache:{hint:`${t.blockSize};${g};${y};${S};${$}`,inputDependencies:Array(e.length).fill("rank")},getRunData:()=>({outputs:[{dims:w,dataType:m}],dispatchGroup:{x:C},programUniforms:I}),getShaderSource:W}},Eh=(e,t)=>{Ol(e.inputs,t),t.blockSize===32&&e.adapterInfo.isVendor("intel")&&e.adapterInfo.isArchitecture("gen-12lp")?e.compute(Bl(e.inputs,t)):e.compute(Rl(e.inputs,t))},zh=e=>ge(e)}),Nl,Ml,Dl,Pl,Ul,Wl,ql,Vl,Ah,Wy=V(()=>{"use strict";ie(),ue(),le(),Nl=e=>{if(!e||e.length<1)throw new Error("Too few inputs");if(e[0].dataType!==1&&e[0].dataType!==10)throw new Error("Input type must be float or float16.");if(e.length>=2){let t=e[0].dims.length*2===e[1].dims[0];if(e.length===4&&(t=e[3].dims[0]*2===e[1].dims[0]),!t)throw new Error("The pads should be a 1D tensor of shape [2 * input_rank] or [2 * num_axes].")}},Ml=(e,t,i)=>{let r="";for(let n=t-1;n>=0;--n)r+=`
            k = i32(${e.indicesGet("indices",n)}) - ${Z("uniforms.pads",n,i)};
            if (k < 0) {
              break;
            }
            if (k >= i32(${Z("uniforms.x_shape",n,t)})) {
              break;
            }
            offset += k * i32(${Z("uniforms.x_strides",n,t)});
        `;return`
          value = ${e.type.value}(uniforms.constant_value);
          for (var i = 0; i < 1; i++) {
            var offset = 0;
            var k = 0;
            ${r}
            value = x[offset];
          }
      `},Dl=(e,t,i)=>{let r="";for(let n=t-1;n>=0;--n)r+=`
                k = i32(${e.indicesGet("indices",n)}) - ${Z("uniforms.pads",n,i)};
                if (k < 0) {
                  k = -k;
                }
                {
                  let _2n_1 = 2 * (i32(${Z("uniforms.x_shape",n,t)}) - 1);
                  k = k % _2n_1;
                  if(k >= i32(${Z("uniforms.x_shape",n,t)})) {
                    k = _2n_1 - k;
                  }
                }
                offset += k * i32(${Z("uniforms.x_strides",n,t)});
            `;return`
              var offset = 0;
              var k = 0;
              ${r}
              value = x[offset];
          `},Pl=(e,t,i)=>{let r="";for(let n=t-1;n>=0;--n)r+=`
                k = i32(${e.indicesGet("indices",n)}) - ${Z("uniforms.pads",n,i)};
                if (k < 0) {
                  k = 0;
                }
                if (k >= i32(${Z("uniforms.x_shape",n,t)})) {
                  k = i32(${Z("uniforms.x_shape",n,t)}) - 1;
                }
                offset += k * i32(${Z("uniforms.x_strides",n,t)});
            `;return`
              var offset = 0;
              var k = 0;
              ${r}
              value = x[offset];
          `},Ul=(e,t,i)=>{let r="";for(let n=t-1;n>=0;--n)r+=`
                k = i32(${e.indicesGet("indices",n)}) - ${Z("uniforms.pads",n,i)};
                if (k < 0)  {
                  k += i32(${Z("uniforms.x_shape",n,t)}]);
                }
                if (k >= i32(${Z("uniforms.x_shape",n,t)})) {
                  k -= i32(${Z("uniforms.x_shape",n,t)});
                }
                offset += k * i32(${Z("uniforms.x_strides",n,t)});
            `;return`
              var offset = 0;
              var k = 0;
              ${r}
              value = x[offset];
          `},Wl=(e,t,i)=>{switch(i.mode){case 0:return Ml(e,t,i.pads.length);case 1:return Dl(e,t,i.pads.length);case 2:return Pl(e,t,i.pads.length);case 3:return Ul(e,t,i.pads.length);default:throw new Error("Invalid mode")}},ql=(e,t)=>{let i=O.padShape(e[0].dims.slice(),t.pads),r=e[0].dims,n=O.size(i),o=[{type:12,data:n},{type:6,data:t.pads}],s=e.length>=3&&e[2].data;t.mode===0&&o.push({type:s?e[2].dataType:1,data:t.value}),o.push(...X(e[0].dims,i));let l=["rank"],d=c=>{let m=Q("output",e[0].dataType,i.length),g=N("x",e[0].dataType,r.length),y=g.type.value,w=Wl(m,r.length,t),_=[{name:"output_size",type:"u32"},{name:"pads",type:"i32",length:t.pads.length}];return t.mode===0&&_.push({name:"constant_value",type:s?y:"f32"}),`
            ${c.registerUniforms(_).declareVariables(g,m)}
            ${c.mainStart()}
            ${c.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

            let indices = ${m.offsetToIndices("global_idx")};

            var value = ${y}(0);
            ${w}
            output[global_idx] = value;
        }`};return{name:"Pad",shaderCache:{hint:`${t.mode}${s}`,inputDependencies:l},getRunData:()=>({outputs:[{dims:i,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(O.size(i)/64)},programUniforms:o}),getShaderSource:d}},Vl=(e,t)=>{if(e.length>1){let i=e[1].getBigInt64Array(),r=e.length>=3&&e[2].data?e[2].dataType===10?e[2].getUint16Array()[0]:e[2].getFloat32Array()[0]:0,n=e[0].dims.length,o=new Int32Array(2*n).fill(0);if(e.length>=4){let l=e[3].getBigInt64Array();for(let d=0;d<l.length;d++)o[Number(l[d])]=Number(i[d]),o[Number(l[d])+n]=Number(i[d+l.length])}else i.forEach((l,d)=>o[Number(d)]=Number(l));let s=[];return o.forEach(l=>s.push(l)),{mode:t.mode,value:r,pads:s}}else return t},Ah=(e,t)=>{Nl(e.inputs);let i=Vl(e.inputs,t);e.compute(ql(e.inputs,i),{inputs:[0]})}}),Yt,Fi,ji,Ki,Qi,Ll,Gl,Zi,Xi,Oh,Rh,Yi,Bh,Nh,Ji,Mh,Dh,Ph,Uh,qy=V(()=>{"use strict";Qe(),ie(),ue(),le(),Yt=e=>{if(ye.webgpu.validateInputContent&&(!e||e.length!==1))throw new Error("Pool ops requires 1 input.")},Fi=(e,t,i)=>{let r=t.format==="NHWC",n=e.dims.slice();r&&n.splice(1,0,n.pop());let o=Object.hasOwnProperty.call(t,"dilations"),s=t.kernelShape.slice(),l=t.strides.slice(),d=o?t.dilations.slice():[],c=t.pads.slice();qr.adjustPoolAttributes(i,n,s,l,d,c);let m=qr.computePoolOutputShape(i,n,l,d,s,c,t.autoPad),g=Object.assign({},t);o?Object.assign(g,{kernelShape:s,strides:l,pads:c,dilations:d,cacheKey:t.cacheKey}):Object.assign(g,{kernelShape:s,strides:l,pads:c,cacheKey:t.cacheKey});let y=m.slice();return y.push(y.splice(1,1)[0]),[g,r?y:m]},ji=(e,t)=>{let i=t.format==="NHWC",r=O.size(e),n=O.size(t.kernelShape),o=[{type:12,data:r},{type:12,data:n}],s=[{name:"outputSize",type:"u32"},{name:"kernelSize",type:"u32"}];if(t.kernelShape.length<=2){let l=t.kernelShape[t.kernelShape.length-1],d=t.strides[t.strides.length-1],c=t.pads[t.pads.length/2-1],m=t.pads[t.pads.length-1],g=!!(c+m);o.push({type:12,data:l},{type:12,data:d},{type:12,data:c},{type:12,data:m}),s.push({name:"kw",type:"u32"},{name:"sw",type:"u32"},{name:"pwStart",type:"u32"},{name:"pwEnd",type:"u32"});let y=!1;if(t.kernelShape.length===2){let w=t.kernelShape[t.kernelShape.length-2],_=t.strides[t.strides.length-2],$=t.pads[t.pads.length/2-2],S=t.pads[t.pads.length-2];y=!!($+S),o.push({type:12,data:w},{type:12,data:_},{type:12,data:$},{type:12,data:S}),s.push({name:"kh",type:"u32"},{name:"sh",type:"u32"},{name:"phStart",type:"u32"},{name:"phEnd",type:"u32"})}return[o,s,!0,g,y]}else{if(i)throw new Error("Pooling with kernelShape.length > 2 is not supported for NHWC format.");let l=O.computeStrides(t.kernelShape);o.push({type:12,data:l},{type:12,data:t.pads},{type:12,data:t.strides}),s.push({name:"kernelStrides",type:"u32",length:l.length},{name:"pads",type:"u32",length:t.pads.length},{name:"strides",type:"u32",length:t.strides.length});let d=t.pads.reduce((c,m)=>c+m);return[o,s,!!d,!1,!1]}},Ki=(e,t,i,r,n,o,s,l,d,c,m,g)=>{let y=n.format==="NHWC",w=t.type.value,_=Q("output",t.type.tensor,r);if(n.kernelShape.length<=2){let $="",S="",v="",b=i-(y?2:1);if(m?$=`
                for (var i: u32 = 0u; i < uniforms.kw; i++) {
                  xIndices[${b}] = indices[${b}] * uniforms.sw - uniforms.pwStart + i;
                  if (xIndices[${b}] < 0 || xIndices[${b}]
                      >= uniforms.x_shape[${b}]) {
                    pad++;
                    continue;
                  }
                  let x_val = x[${t.indicesToOffset("xIndices")}];
                  ${o}
                }`:$=`
                for (var i: u32 = 0u; i < uniforms.kw; i++) {
                  xIndices[${b}] = indices[${b}] * uniforms.sw - uniforms.pwStart + i;
                  let x_val = x[${t.indicesToOffset("xIndices")}];
                  ${o}
                }`,n.kernelShape.length===2){let k=i-(y?3:2);g?S=`
                for (var j: u32 = 0u; j < uniforms.kh; j++) {
                  xIndices[${k}] = indices[${k}] * uniforms.sh - uniforms.phStart + j;
                  if (xIndices[${k}] < 0 || xIndices[${k}] >= uniforms.x_shape[${k}]) {
                    pad += i32(uniforms.kw);
                    continue;
                  }
              `:S=`
                for (var j: u32 = 0u; j < uniforms.kh; j++) {
                  xIndices[${k}] = indices[${k}] * uniforms.sh - uniforms.phStart + j;
                `,v=`
              }
            `}return`
            ${e.registerUniforms(d).declareVariables(t,_)}

            ${e.mainStart()}
              ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

              let indices = ${_.offsetToIndices("global_idx")};
              var xIndices = ${_.offsetToIndices("global_idx")};

              var value = ${w}(${l});
              var pad = 0;
              ${S}
              ${$}
              ${v}
              ${s}

              output[global_idx] = value;
            }`}else{if(y)throw new Error("Pooling with kernelShape.length > 2 is not supported for NHWC format.");let $=n.kernelShape.length,S=n.pads.length,v="";return c?v=`
                if (xIndices[j] >= uniforms.x_shape[j]) {
                  pad++;
                  isPad = true;
                  break;
                }
              }
              if (!isPad) {
                let x_val = x[${t.indicesToOffset("xIndices")}];
                ${o}
              }`:v=`
              }
              let x_val = x[${t.indicesToOffset("xIndices")}];
              ${o}
            `,`
            ${e.registerUniforms(d).declareVariables(t,_)}

            ${e.mainStart()}
              ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
              let indices = ${_.offsetToIndices("global_idx")};
              var xIndices = ${_.offsetToIndices("global_idx")};

              var offsets: array<u32, ${$}>;

              var value = ${w}(${l});
              var pad = 0;
              var isPad = false;

              for (var i: u32 = 0u; i < uniforms.kernelSize; i++) {
                var offset = i;
                for (var j = 0u; j < ${$-1}u; j++) {
                  offsets[j] = offset / ${Z("uniforms.kernelStrides","j",$)};
                  offset -= offsets[j] * ${Z("uniforms.kernelStrides","j",$)};
                }
                offsets[${$-1}] = offset;

                isPad = false;
                for (var j = ${i-$}u; j < ${i}u; j++) {
                  xIndices[j] = indices[j] * ${Z("uniforms.strides",`j - ${i-$}u`,$)}
                    + offsets[j - ${i-$}u] - ${Z("uniforms.pads","j - 2u",S)};
                  ${v}
              }
              ${s}

              output[global_idx] = value;
            }`}},Qi=e=>`${e.format};${e.ceilMode};${e.autoPad};${e.kernelShape.length}`,Ll=e=>`${Qi(e)};${e.countIncludePad}`,Gl=e=>`${Qi(e)};${e.storageOrder};${e.dilations}`,Zi=e=>({format:e.format,autoPad:["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][e.auto_pad],ceilMode:e.ceil_mode,kernelShape:e.kernel_shape,strides:e.strides,pads:e.pads}),Xi=(e,t,i,r)=>{let[n,o]=Fi(t,r,i),s=N("x",t.dataType,t.dims.length),l=s.type.value,d="value += x_val;",c="";n.countIncludePad?c+=`value /= ${l}(uniforms.kernelSize);`:c+=`value /= ${l}(i32(uniforms.kernelSize) - pad);`;let[m,g,y,w,_]=ji(o,n);m.push(...X(t.dims,o));let $=["rank"];return{name:e,shaderCache:{hint:`${r.cacheKey};${y};${w};${_}`,inputDependencies:$},getRunData:()=>({outputs:[{dims:o,dataType:t.dataType}],dispatchGroup:{x:Math.ceil(O.size(o)/64)},programUniforms:m}),getShaderSource:S=>Ki(S,s,t.dims.length,o.length,n,d,c,0,g,y,w,_)}},Oh=e=>{let t=e.count_include_pad!==0,i=Zi(e);if(i.ceilMode!==0)throw new Error("using ceil() in shape computation is not yet supported for AveragePool");let r={countIncludePad:t,...i,cacheKey:""};return{...r,cacheKey:Ll(r)}},Rh=(e,t)=>{Yt(e.inputs),e.compute(Xi("AveragePool",e.inputs[0],!1,t))},Yi={autoPad:"",ceilMode:0,countIncludePad:!1,kernelShape:[],strides:[],pads:[],storageOrder:0,dilations:[]},Bh=e=>{let t=e.format;return{format:t,...Yi,cacheKey:t}},Nh=(e,t)=>{Yt(e.inputs),e.compute(Xi("GlobalAveragePool",e.inputs[0],!0,t))},Ji=(e,t,i,r)=>{let[n,o]=Fi(t,r,i),s=`
      value = max(x_val, value);
    `,l="",d=N("x",t.dataType,t.dims.length),c=["rank"],[m,g,y,w,_]=ji(o,n);return m.push(...X(t.dims,o)),{name:e,shaderCache:{hint:`${r.cacheKey};${y};${w};${_}`,inputDependencies:c},getRunData:()=>({outputs:[{dims:o,dataType:t.dataType}],dispatchGroup:{x:Math.ceil(O.size(o)/64)},programUniforms:m}),getShaderSource:$=>Ki($,d,t.dims.length,o.length,n,s,l,t.dataType===10?-65504:-1e5,g,y,w,_)}},Mh=(e,t)=>{Yt(e.inputs),e.compute(Ji("MaxPool",e.inputs[0],!1,t))},Dh=e=>{let t=e.storage_order,i=e.dilations,r=Zi(e);if(t!==0)throw new Error("column major storage order is not yet supported for MaxPool");if(r.ceilMode!==0)throw new Error("using ceil() in shape computation is not yet supported for MaxPool");let n={storageOrder:t,dilations:i,...r,cacheKey:""};return{...n,cacheKey:Gl(n)}},Ph=e=>{let t=e.format;return{format:t,...Yi,cacheKey:t}},Uh=(e,t)=>{Yt(e.inputs),e.compute(Ji("GlobalMaxPool",e.inputs[0],!0,t))}}),Hl,Fl,Wh,qh,Vy=V(()=>{"use strict";ie(),ue(),$e(),le(),Hl=(e,t)=>{if(e.length<2||e.length>3)throw new Error("DequantizeLinear requires 2 or 3 inputs.");if(e.length===3&&e[1].dims===e[2].dims)throw new Error("x-scale and x-zero-point must have the same shape.");if(e.length===3&&e[0].dataType!==e[2].dataType)throw new Error("x and x-zero-point must have the same data type.");if(e[0].dataType===6&&e.length>2)throw new Error("In the case of dequantizing int32 there is no zero point.");if(e[1].dims.length!==0&&e[1].dims.length!==1&&e[1].dims.length!==e[0].dims.length)throw new Error("scale input must be a scalar, a 1D tensor, or have the same rank as the input tensor.");if(e.length>2){if(e[0].dataType!==e[2].dataType)throw new Error("x and x-zero-point must have the same data type.");if(e[1].dims.length!==e[2].dims.length)throw new Error("scale and zero-point inputs must have the same rank.");if(!e[1].dims.map((i,r)=>i===e[2].dims[r]).reduce((i,r)=>i&&r,!0))throw new Error("scale and zero-point inputs must have the same shape.")}if(t.blockSize>0){if(e[1].dims.length===0||e[1].dims.length===1&&e[1].dims[0]===1)throw new Error("blockSize must be set only for block quantization.");if(!e[1].dims.map((n,o)=>o===t.axis||n===e[0].dims[o]).reduce((n,o)=>n&&o,!0))throw new Error("For block qunatization, scale input shape to match the input shape except for the axis");if(e[1].dims.length!==e[0].dims.length)throw new Error("For block qunatization the scale input rank must be the same as the x rank.");let i=e[0].dims[t.axis],r=e[1].dims[t.axis];if(t.blockSize<Math.ceil(i/r)||t.blockSize>Math.ceil(i/(r-1)-1))throw new Error("blockSize must be with in the range [ceil(dI / Si), ceil(dI / (Si - 1) - 1)].")}},Fl=(e,t)=>{let i=O.normalizeAxis(t.axis,e[0].dims.length),r=e[0].dataType,n=r===3,o=e[0].dims,s=e[1].dataType,l=O.size(o),d=r===3||r===2,c=d?[Math.ceil(O.size(e[0].dims)/4)]:e[0].dims,m=e[1].dims,g=e.length>2?e[2]:void 0,y=g?d?[Math.ceil(O.size(g.dims)/4)]:g.dims:void 0,w=m.length===0||m.length===1&&m[0]===1,_=w===!1&&m.length===1,$=be(l),S=w&&(!d||$===4),v=S?$:1,b=S&&!d?$:1,k=N("input",d?12:r,c.length,b),C=N("scale",s,m.length),I=g?N("zero_point",d?12:r,y.length):void 0,E=Q("output",s,o.length,v),z=[k,C];I&&z.push(I);let M=[c,m];g&&M.push(y);let W=[{type:12,data:l/v},{type:12,data:i},{type:12,data:t.blockSize},...X(...M,o)],H=Y=>{let te=[{name:"output_size",type:"u32"},{name:"axis",type:"u32"},{name:"block_size",type:"u32"}];return`
      ${Y.registerUniforms(te).declareVariables(...z,E)}
      ${Y.mainStart()}
          ${Y.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          let output_indices = ${E.offsetToIndices("global_idx")};

          // Set input x
          ${d?`
            let input = ${k.getByOffset("global_idx / 4")};
            let x_vec = ${n?"unpack4xI8(input)":"unpack4xU8(input)"};
            let x_value = ${v===1?"x_vec[global_idx % 4]":"x_vec"};`:`let x_value = ${k.getByOffset("global_idx")};`};

          // Set scale input
          ${w?`let scale_value= ${C.getByOffset("0")}`:_?`
            let scale_index = ${E.indicesGet("output_indices","uniforms.axis")};
            let scale_value= ${C.getByOffset("scale_index")};`:`
            var scale_indices: ${C.type.indices} = output_indices;
            let index = ${C.indicesGet("scale_indices","uniforms.axis")} / uniforms.block_size;
            ${C.indicesSet("scale_indices","uniforms.axis","index")};
            let scale_value= ${C.getByIndices("scale_indices")};`};

          // Set zero-point input
          ${I?w?d?`
                let zero_point_input = ${I.getByOffset("0")};
                let zero_point_vec =  ${n?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value= zero_point_vec[0]`:`let zero_point_value = ${I.getByOffset("0")}`:_?d?`
                let zero_point_index = ${E.indicesGet("output_indices","uniforms.axis")};
                let zero_point_input = ${I.getByOffset("zero_point_index / 4")};
                let zero_point_vec =  ${n?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value = zero_point_vec[zero_point_index % 4]`:`
                let zero_point_index = ${E.indicesGet("output_indices","uniforms.axis")};
                let zero_point_value = ${I.getByOffset("zero_point_index")};`:d?`
                let zero_point_offset = ${C.indicesToOffset("scale_indices")};
                let zero_point_input = ${I.getByOffset("zero_point_offset / 4")};
                let zero_point_vec = ${n?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value = zero_point_vec[zero_point_offset % 4];`:`let zero_point_value = ${I.getByIndices("scale_indices")};`:`let zero_point_value = ${d?n?"i32":"u32":k.type.value}(0);`};
      // Compute and write output
      ${E.setByOffset("global_idx",`${E.type.value}(x_value - zero_point_value) * scale_value`)};
      }`};return{name:"DequantizeLinear",shaderCache:{hint:t.cacheKey,inputDependencies:I?["rank","rank","rank"]:["rank","rank"]},getShaderSource:H,getRunData:()=>({outputs:[{dims:o,dataType:s}],dispatchGroup:{x:Math.ceil(l/v/64),y:1,z:1},programUniforms:W})}},Wh=(e,t)=>{Hl(e.inputs,t),e.compute(Fl(e.inputs,t))},qh=e=>ge({axis:e.axis,blockSize:e.blockSize})}),jl,Kl,Vh,Ly=V(()=>{"use strict";Qe(),ie(),le(),jl=(e,t,i)=>{let r=e===t,n=e<t&&i<0,o=e>t&&i>0;if(r||n||o)throw new Error("Range these inputs' contents are invalid.")},Kl=(e,t,i,r)=>{let n=Math.abs(Math.ceil((t-e)/i)),o=[n],s=n,l=[{type:12,data:s},{type:r,data:e},{type:r,data:i},...X(o)],d=c=>{let m=Q("output",r,o.length),g=m.type.value,y=[{name:"outputSize",type:"u32"},{name:"start",type:g},{name:"delta",type:g}];return`
        ${c.registerUniforms(y).declareVariables(m)}
        ${c.mainStart()}
        ${c.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
        output[global_idx] = uniforms.start + ${g}(global_idx) * uniforms.delta;
      }`};return{name:"Range",shaderCache:{hint:`${r}`},getShaderSource:d,getRunData:()=>({outputs:[{dims:o,dataType:r}],dispatchGroup:{x:Math.ceil(s/64)},programUniforms:l})}},Vh=e=>{let t=0,i=0,r=0;e.inputs[0].dataType===6?(t=e.inputs[0].getInt32Array()[0],i=e.inputs[1].getInt32Array()[0],r=e.inputs[2].getInt32Array()[0]):e.inputs[0].dataType===1&&(t=e.inputs[0].getFloat32Array()[0],i=e.inputs[1].getFloat32Array()[0],r=e.inputs[2].getFloat32Array()[0]),ye.webgpu.validateInputContent&&jl(t,i,r),e.compute(Kl(t,i,r,e.inputs[0].dataType),{inputs:[]})}}),Ql,Zl,Lh,Gh,Gy=V(()=>{"use strict";ie(),ue(),$e(),le(),Ql=(e,t,i,r)=>{if(e!=="none"&&r!=="i32"&&r!=="u32"&&r!=="f32")throw new Error(`Input ${r} is not supported with reduction ${e}.`);let n=`{
                var oldValue = 0;
                loop {
                  let newValueF32 =`,o=`;
                  let newValue = bitcast<i32>(newValueF32);
                  let res = atomicCompareExchangeWeak(&${t}, oldValue, newValue);
                  if res.exchanged {
                    break;
                  }
                  oldValue = res.old_value;
                }
              }`;switch(e){case"none":return`${t}=${i};`;case"add":return r==="i32"||r==="u32"?`atomicAdd(&${t}, bitcast<${r}>(${i}));`:`
              ${n}bitcast<${r}>(oldValue) + (${i})${o}`;case"max":return r==="i32"||r==="u32"?`atomicMax(&${t}, bitcast<${r}>(${i}));`:`
                ${n}max(bitcast<f32>(oldValue), (${i}))${o}`;case"min":return r==="i32"||r==="u32"?`atomicMin(&${t}, bitcast<${r}>(${i}));`:`${n}min(bitcast<${r}>(oldValue), (${i}))${o}`;case"mul":return`${n}(bitcast<${r}>(oldValue) * (${i}))${o}`;default:throw new Error(`Reduction ${e} is not supported.`)}},Zl=(e,t)=>{let i=e[0].dims,r=e[1].dims,n=i,o=1,s=Math.ceil(O.size(r)/o),l=r[r.length-1],d=O.sizeFromDimension(i,l),c=[{type:12,data:s},{type:12,data:l},{type:12,data:d},...X(e[1].dims,e[2].dims,n)],m=g=>{let y=N("indices",e[1].dataType,e[1].dims.length),w=N("updates",e[2].dataType,e[2].dims.length,o),_=t.reduction!=="none"&&t.reduction!==""?bp("output",e[0].dataType,n.length):Q("output",e[0].dataType,n.length,o);return`
      ${g.registerUniform("output_size","u32").registerUniform("last_index_dimension","u32").registerUniform("num_updates_elements","u32").declareVariables(y,w,_)}
      ${g.mainStart()}
        ${g.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
  var hasDuplicates = false;
  if (${t.reduction==="none"}) {
    let n = ${O.size(r)};
    for (var i = 0; i < n; i = i + 1) {
      for (var j = i + 1; j < n; j = j + 1) {
        var index_i = i32(indices[i].x);
        var index_j = i32(indices[j].x);
        if (index_i == index_j) {
          hasDuplicates = true;
          break;
        }
      }
      if (hasDuplicates) {
        break;
      }
    }
  }

  var data_offset = 0u;
  var indices_start = uniforms.last_index_dimension * global_idx;
  if (${t.reduction==="none"} && hasDuplicates) {
    if (global_idx != 0u) {
      return;
    }
    indices_start = 0u;
  }
  let indices_end = indices_start + uniforms.last_index_dimension;
  for (var i = indices_start; i < indices_end; i++) {
    var index = i32(indices[i].x);
    ${e[0].dims.length===1?`
    let element_count_dim = uniforms.output_strides;
    let dim_value = uniforms.output_shape;`:`
    let element_count_dim = uniforms.output_strides[i - indices_start];
    let dim_value = uniforms.output_shape[i - indices_start + uniforms.last_index_dimension];`}
    if (index >= 0) {
      if (index >= i32(dim_value)) {
        index = i32(dim_value - 1);
      }
    } else {
      if (index < -i32(dim_value)) {
        index = 0;
      } else {
        index += i32(dim_value);
      }
    }
    data_offset += u32((u32(index) * element_count_dim));
  }

  for (var i = 0u; i < uniforms.num_updates_elements; i++) {
    let value = updates[uniforms.num_updates_elements * global_idx + i];
    ${Ql(t.reduction,"output[data_offset + i]","value",_.type.value)}
  }

      }`};return{name:"ScatterND",shaderCache:{hint:`${t.cacheKey}_${t.reduction}`,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:n,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(s/64)},programUniforms:c}),getShaderSource:m}},Lh=e=>ge({reduction:e.reduction}),Gh=(e,t)=>{e.compute(Zl(e.inputs,t),{inputs:[e.inputs[1],e.inputs[2]],outputs:[]})}}),Xl,Yl,Jl,ea,ed,td,rd,id,ad,nd,sd,od,ta,ud,ld,dd,pd,cd,Hh,Fh,Hy=V(()=>{"use strict";ie(),ue(),$e(),le(),Xl=(e,t)=>{if(e.every(i=>i>0||(()=>{throw new Error("Resize requires scales input values to be positive")})),e.length>0){if(t.mode==="linear"){if(!(e.length===2||e.length===3||e.length===4&&e[0]===1&&e[1]===1||e.length===4&&e[0]===1&&e[3]===1||e.length===5&&e[0]===1&&e[1]===1))throw new Error(`For linear mode, Resize requires scales to be 2D, 3D, 4D with either two outermost or one innermost and
            one outermost scale values equal to 1, or 5D with two outermost scale values equal to 1`)}else if(t.mode==="cubic"&&!(e.length===2||e.length===4&&e[0]===1&&e[1]===1||e.length===4&&e[0]===1&&e[3]===1))throw new Error("Resize requires scales input size to be 2 or 4 for cubic mode")}},Yl=(e,t,i)=>{t.every(n=>n>=0&&n<i||(()=>{throw new Error("Resize requires axes input values to be positive and less than rank")}));let r=new Array(i).fill(1);return t.forEach((n,o)=>r[n]=e[o]),r},Jl=(e,t,i,r,n,o)=>{let[s,l,d]=i>10?[1,2,3]:[-1,e.length>1?1:-1,-1],c=e[0].dims.length;if(s>0&&e.length>s&&e[s].dims.length>0)e[s].getFloat32Array().forEach(m=>o.push(m));else if(t.coordinateTransformMode==="tf_crop_and_resize")throw new Error("Resize requires RoI input to be specified when coordinateTransformMode is tfCropAndResize");if(l>0&&e.length>l&&e[l].dims.length===1&&e[l].dims[0]>0){if(e[l].getFloat32Array().forEach(m=>r.push(m)),r.length!==0&&r.length!==c&&i>=18&&r.length!==t.axes.length)throw new Error("Resize requires scales input size to be same as input rank or axes size for opset 18 and up");Xl(r,t),t.axes.length>0&&Yl(r,t.axes,c).forEach((m,g)=>r[g]=m)}if(d>0&&e.length>d&&e[d].dims.length===1&&e[d].dims[0]>0&&(e[d].getBigInt64Array().forEach(m=>n.push(Number(m))),n.length!==0&&n.length!==c&&i>=18&&n.length!==t.axes.length))throw new Error("Resize requires sizes input size to be same as input rank or axes size for opset 18 and up");if(t.axes.length>0){if(r.length!==0&&r.length!==t.axes.length)throw new Error('Resize requires "scales" input size to be of axes rank when axes attributes is specified');if(n.length!==0&&n.length!==t.axes.length)throw new Error('Resize requires "sizes" input size to be of rank axes rank when axes attributes is specified')}if(typeof r<"u"&&typeof n<"u"&&r.length>0&&n.length>c)throw new Error("Resize requires only of scales or sizes to be specified")},ea=(e,t,i,r)=>`
  // The whole part and the fractional part are calculated separately due to inaccuracy of floating
  // point division. As an example, f32(21) / f32(7) may evaluate to 2.99... instead of 3, causing an
  // offset-by-one error later in floor().
  let big = (${e}) * (${t});
  let whole = ${r}(big / (${i}));
  let fract = ${r}(big % (${i})) / ${r}(${i});
  return whole + fract;
`,ed=(e,t)=>`fn getOriginalCoordinateFromResizedCoordinate(xResized: u32, xScale: f32, lengthResized: u32,
     lengthOriginal: u32, roiStart: f32, roiEnd: f32) -> ${t} { `+(()=>{switch(e){case"asymmetric":return`
          if (xScale < 1.0 || floor(xScale) != xScale) {
            return ${t}(xResized) / ${t}(xScale);
          } else {
            ${ea("xResized","lengthOriginal","lengthResized",t)}
          }
        `;case"pytorch_half_pixel":return`if (lengthResized > 1) {
                    return (${t}(xResized) + 0.5) / ${t}(xScale) - 0.5;
                  } else {
                    return 0.0;
                  }`;case"tf_half_pixel_for_nn":return`return (${t}(xResized) + 0.5) / ${t}(xScale);`;case"align_corners":return`if (lengthResized == 1) {
                    return 0.0;
                  } else {
                    ${ea("xResized","lengthOriginal - 1","lengthResized - 1",t)}
                  }`;case"tf_crop_and_resize":return`if (lengthResized > 1) {
                    return ${t}(roiStart) * ${t}(lengthOriginal - 1) +
                        (${t}(xResized) * ${t}(roiEnd - roiStart) * ${t}(lengthOriginal - 1)) /
                        ${t}(lengthResized - 1);
                  } else {
                    return 0.5 * ${t}(roiStart + roiEnd) * ${t}(lengthOriginal - 1);
                  }`;case"half_pixel_symmetric":return`const outputWidth = ${t}xScale * ${t}(lengthResized);
                  const adjustment = ${t}(lengthResized) / outputWidth;
                  const center = ${t}(lengthOriginal) / 2;
                  const offset = center * (1 - adjustment);
                  return offset + ((${t}(xResized) + 0.5) / ${t}(xScale)) - 0.5;`;case"half_pixel":return`return ((${t}(xResized) + 0.5) / ${t}(xScale)) - 0.5;`;default:throw new Error(`Coordinate transform mode ${e} is not supported`)}})()+"}",td=(e,t,i)=>`fn getNearestPixelFromOriginal(xOriginal: ${i}, isDownSample: bool) -> ${i} {`+(()=>{switch(e){case"round_prefer_ceil":return"if (fract(xOriginal) == 0.5) {             return ceil(xOriginal);           } else {             return round(xOriginal);           }";case"floor":return"return floor(xOriginal);";case"ceil":return"return ceil(xOriginal);";case"round_prefer_floor":return"if (fract(xOriginal) == 0.5) {                     return floor(xOriginal);                   } else {                     return round(xOriginal);                   }";default:if(t<11)return"if (isDownSample)                     {                       return ceil(xOriginal);                     } else {                       return xOriginal;                     }";throw new Error(`Nearest mode ${e} is not supported`)}})()+"}",rd=(e,t,i)=>{let r=new Array(i).fill(0).concat(new Array(i).fill(1)),n=e.length===0?r:e.slice();return t.length>0?(t.forEach((o,s)=>{r[o]=n[s],r[s+i]=n[t.length+s]}),r):n},id=(e,t,i,r)=>{let n=[];if(i.length>0)if(r.length>0){if(e.forEach(o=>n.push(o)),Math.max(...r)>e.length)throw new Error("axes is out of bound");r.forEach((o,s)=>n[o]=i[s])}else i.forEach(o=>n.push(o));else{if(t.length===0)throw new Error("Resize requires either scales or sizes.");n=e.map((o,s)=>Math.round(o*t[s]))}return n},ad=(e,t,i)=>{let r=(()=>{switch(i.keepAspectRatioPolicy){case"not_larger":return i.axes.length>0?Math.min(...i.axes.map(o=>t[o]),Number.MAX_VALUE):Math.min(...t,Number.MAX_VALUE);case"not_smaller":return i.axes.length>0?Math.max(...i.axes.map(o=>t[o]),Number.MIN_VALUE):Math.max(...t,Number.MIN_VALUE);default:throw new Error(`Keep aspect ratio policy ${i.keepAspectRatioPolicy} is not supported`)}})();t.fill(1,0,t.length);let n=e.slice();return i.axes.length>0?(i.axes.forEach(o=>t[o]=r),i.axes.forEach(o=>n[o]=Math.round(e[o]*t[o]))):(t.fill(r,0,t.length),n.forEach((o,s)=>n[s]=Math.round(o*t[s]))),n},nd=(e,t,i,r,n)=>`
    fn calculateOriginalIndicesFromOutputIndices(output_indices: ${e.type.indices}) -> array<${e.type.value}, ${i.length}> {
      var original_indices: array<${e.type.value}, ${i.length}>;
      for (var i:u32 = 0; i < ${i.length}; i++) {
        var output_index = ${e.indicesGet("output_indices","i")};
        var scale = ${Z("uniforms.scales","i",r)};
        var roi_low = ${Z("uniforms.roi","i",n)};
        var roi_hi = ${Z("uniforms.roi",`i + ${t.length}`,n)};
        if (scale == 1.0) {
          original_indices[i] = ${e.type.value}(output_index);
        } else {
          var input_shape_i = ${Z("uniforms.input_shape","i",t.length)};
          var output_shape_i = ${Z("uniforms.output_shape","i",i.length)};
          original_indices[i] = getOriginalCoordinateFromResizedCoordinate(output_index, scale, output_shape_i,
                                                                           input_shape_i, roi_low, roi_hi);
        }
      }
      return original_indices;
    }`,sd=(e,t,i,r,n,o,s)=>`
    fn calculateInputIndicesFromOutputIndices(output_indices: ${t.type.indices}) -> ${e.type.indices} {
      var input_indices: ${e.type.indices};
      for (var i:u32 = 0; i < ${r.length}; i++) {
        var output_index = ${t.indicesGet("output_indices","i")};
        var input_index: u32;
        var scale = ${Z("uniforms.scales","i",n)};
        if (scale == 1.0) {
          input_index = output_index;
        } else {
          var roi_low = ${Z("uniforms.roi","i",o)};
          var roi_hi = ${Z("uniforms.roi",`i + ${i.length}`,o)};
          var input_shape_i = ${Z("uniforms.input_shape","i",i.length)};
          var output_shape_i = ${Z("uniforms.output_shape","i",r.length)};
          var original_idx = getOriginalCoordinateFromResizedCoordinate(output_index, scale, output_shape_i,
                                                                        input_shape_i, roi_low, roi_hi);
          if (!${s} || (original_idx >= 0 && original_idx < ${t.type.value}(input_shape_i))) {
            if (original_idx < 0) {
              input_index = 0;
            } else if (original_idx > ${t.type.value}(input_shape_i - 1)) {
              input_index = input_shape_i - 1;
            } else {
              input_index = u32(getNearestPixelFromOriginal(original_idx, scale < 1));
            }
          } else {
            input_index = u32(original_idx);
          }
        }
        ${e.indicesSet("input_indices","i","input_index")}
      }
      return input_indices;
    }`,od=(e,t)=>`
    fn checkInputIndices(input_indices: ${e.type.indices}) -> bool {
      for (var i:u32 = 0; i < ${t.length}; i++) {
        var input_index = ${e.indicesGet("input_indices","i")};
        if (input_index < 0 || input_index >= ${Z("uniforms.input_shape","i",t.length)}) {
          return false;
        }
      }
      return true;
    }`,ta=(e,t,i,r)=>e.rank>r?`
    ${e.indicesSet("input_indices",t,"channel")};
    ${e.indicesSet("input_indices",i,"batch")};
`:"",ud=(e,t,i,r,n)=>{let[o,s,l,d]=i.length===2?[-1,0,1,-1]:[0,2,3,1],c=e.type.value;return`
    fn getInputValue(batch: u32, channel: u32, row: u32, col: u32) -> ${c} {
      var input_indices: ${e.type.indices};
      ${e.indicesSet("input_indices",s,`max(0, min(row, ${i[s]} - 1))`)};
      ${e.indicesSet("input_indices",l,`max(0, min(col, ${i[l]} - 1))`)};
      ${ta(e,d,o,2)}
      return ${e.getByIndices("input_indices")};
    }

    fn bilinearInterpolation(output_indices: ${t.type.indices}) -> ${c} {
      var originalIndices = calculateOriginalIndicesFromOutputIndices(output_indices);
      var row:${c} = originalIndices[${s}];
      var col:${c} = originalIndices[${l}];
      ${r?`if (row < 0 || row > (${i[s]} - 1) || col < 0 || col > (${i[l]} - 1)) {
        return ${n};
      }`:""};
      row = max(0, min(row, ${i[s]} - 1));
      col = max(0, min(col, ${i[l]} - 1));
      var row1: u32 = u32(row);
      var col1: u32 = u32(col);
      var row2: u32 = u32(row + 1);
      var col2: u32 = u32(col + 1);
      var channel: u32 = ${i.length>2?`u32(originalIndices[${d}])`:"0"};
      var batch: u32 =  ${i.length>2?`u32(originalIndices[${o}])`:"0"};
      var x11: ${c} = getInputValue(batch, channel, row1, col1);
      var x12: ${c} = getInputValue(batch, channel, row1, col2);
      var x21: ${c} = getInputValue(batch, channel, row2, col1);
      var x22: ${c} = getInputValue(batch, channel, row2, col2);
      var dx1: ${c} = abs(row - ${c}(row1));
      var dx2: ${c} = abs(${c}(row2) - row);
      var dy1: ${c} = abs(col - ${c}(col1));
      var dy2: ${c} = abs(${c}(col2) - col);
      if (row1 == row2) {
        dx1 = 0.5;
        dx2 = 0.5;
      }
      if (col1 == col2) {
        dy1 = 0.5;
        dy2 = 0.5;
      }
      return (x11 * dx2 * dy2 + x12 * dx2 * dy1 + x21 * dx1 * dy2 + x22 * dx1 * dy1);
    }`},ld=(e,t,i,r,n,o,s,l,d,c)=>{let m=i.length===2,g=!0,[y,w]=m?[0,1]:g?[2,3]:[1,2],_=e.type.value,$=S=>{let v=S===y?"row":"col";return`
      fn ${v}CubicInterpolation(input_indices: ${e.type.indices}, output_indices: ${t.type.indices}) -> ${_} {
        var output_index = ${t.indicesGet("output_indices",S)};
        var originalIdx: ${_} = getOriginalCoordinateFromResizedCoordinate(output_index, ${n[S]},
        ${r[S]}, ${i[S]}, ${o[S]}, ${o[S]} + ${i.length});
        var fractOriginalIdx: ${_} = originalIdx - floor(originalIdx);
        var coefs = getCubicInterpolationCoefs(fractOriginalIdx);

        if (${l} && (originalIdx < 0 || originalIdx > (${i[S]} - 1))) {
          return ${d};
        }
        var data: array<${_}, 4> = array<${_}, 4>(0.0, 0.0, 0.0, 0.0);
        for (var i: i32 = -1; i < 3; i++) {
          var ${v}: ${_} = originalIdx + ${_}(i);
          if (${v} < 0 || ${v} >= ${i[S]}) {
            ${c?`coefs[i + 1] = 0.0;
                        continue;`:l?`return ${d};`:`${v} = max(0, min(${v}, ${i[S]} - 1));`};
          }
        var input_indices_copy: ${e.type.indices} = input_indices;
          ${e.indicesSet("input_indices_copy",S,`u32(${v})`)};
          data[i + 1] = ${S===y?e.getByIndices("input_indices_copy"):"rowCubicInterpolation(input_indices_copy, output_indices)"};
        }
        return cubicInterpolation1D(data, coefs);
      }`};return`
    ${$(y)};
    ${$(w)};
  fn getCubicInterpolationCoefs(s: ${_}) -> array<${_}, 4> {
    var absS = abs(s);
    var coeffs: array<${_}, 4> = array<${_}, 4>(0.0, 0.0, 0.0, 0.0);
    var oneMinusAbsS: ${_} = 1.0 - absS;
    var twoMinusAbsS: ${_} = 2.0 - absS;
    var onePlusAbsS: ${_} = 1.0 + absS;
    coeffs[0] = ((${s} * onePlusAbsS - 5 * ${s}) * onePlusAbsS + 8 * ${s}) * onePlusAbsS - 4 * ${s};
    coeffs[1] = ((${s} + 2) * absS - (${s} + 3)) * absS * absS + 1;
    coeffs[2] = ((${s} + 2) * oneMinusAbsS - (${s} + 3)) * oneMinusAbsS * oneMinusAbsS + 1;
    coeffs[3] = ((${s} * twoMinusAbsS - 5 * ${s}) * twoMinusAbsS + 8 * ${s}) * twoMinusAbsS - 4 * ${s};
    return coeffs;
  }

  fn cubicInterpolation1D(x: array<${_}, 4>, coefs: array<${_}, 4>) -> ${_} {
    var coefsSum: ${_} = coefs[0] + coefs[1] + coefs[2] + coefs[3];
    return (x[0] * coefs[0] + x[1] * coefs[1]+ x[2] * coefs[2]+ x[3] * coefs[3]) / coefsSum;
  }

  fn bicubicInterpolation(output_indices: ${t.type.indices}) -> ${_} {
    var input_indices: ${e.type.indices} = output_indices;
    return colCubicInterpolation(input_indices, output_indices);
  }
    `},dd=(e,t,i,r,n)=>{let[o,s,l,d,c]=i.length===3?[-1,0,1,2,-1]:[0,2,3,4,1],m=e.type.value;return`
    fn getInputValue(batch: u32, channel: u32, depth:u32, height: u32, width: u32) -> ${m} {
      var input_indices: ${e.type.indices};
      ${e.indicesSet("input_indices",s,`max(0, min(depth, ${i[s]} - 1))`)};
      ${e.indicesSet("input_indices",l,`max(0, min(height, ${i[l]} - 1))`)};
      ${e.indicesSet("input_indices",d,`max(0, min(width, ${i[d]} - 1))`)};
      ${ta(e,c,o,3)}
      return ${e.getByIndices("input_indices")};
    }

    fn trilinearInterpolation(output_indices: ${t.type.indices}) -> ${m} {
      var originalIndices = calculateOriginalIndicesFromOutputIndices(output_indices);
      var depth:${m} = originalIndices[${s}];
      var height:${m} = originalIndices[${l}];
      var width:${m} = originalIndices[${d}];
      ${r?`if (depth < 0 || depth > (${i[s]} - 1) || height < 0 || height > (${i[l]} - 1) || width < 0 || (width > ${i[d]} - 1)) {
      return ${n};
        }`:""};

    depth = max(0, min(depth, ${i[s]} - 1));
      height = max(0, min(height, ${i[l]} - 1));
      width = max(0, min(width, ${i[d]} - 1));
      var depth1: u32 = u32(depth);
      var height1: u32 = u32(height);
      var width1: u32 = u32(width);
      var depth2: u32 = u32(depth + 1);
      var height2: u32 = u32(height + 1);
      var width2: u32 = u32(width + 1);
      var channel: u32 = ${i.length>3?`u32(originalIndices[${c}])`:"0"};
      var batch: u32 =  ${i.length>3?`u32(originalIndices[${o}])`:"0"};

      var x111: ${m} = getInputValue(batch, channel, depth1, height1, width1);
      var x112: ${m} = getInputValue(batch, channel, depth1, height1, width2);
      var x121: ${m} = getInputValue(batch, channel, depth1, height2, width1);
      var x122: ${m} = getInputValue(batch, channel, depth1, height2, width2);
      var x211: ${m} = getInputValue(batch, channel, depth2, height1, width1);
      var x212: ${m} = getInputValue(batch, channel, depth2, height1, width2);
      var x221: ${m} = getInputValue(batch, channel, depth2, height2, width1);
      var x222: ${m} = getInputValue(batch, channel, depth2, height2, width2);
      var dx1: ${m} = abs(depth - ${m}(depth1));
      var dx2: ${m} = abs(${m}(depth2) - depth);
      var dy1: ${m} = abs(height - ${m}(height1));
      var dy2: ${m} = abs(${m}(height2) - height);
      var dz1: ${m} = abs(width - ${m}(width1));
      var dz2: ${m} = abs(${m}(width2) - width);
      if (depth1 == depth2) {
        dx1 = 0.5;
        dx2 = 0.5;
      }
      if (height1 == height2) {
        dy1 = 0.5;
        dy2 = 0.5;
      }
      if (width1 == width2) {
        dz1 = 0.5;
        dz2 = 0.5;
      }
      return (x111 * dx2 * dy2 * dz2 + x112 * dx2 * dy2 * dz1 + x121 * dx2 * dy1 *dz2 + x122 * dx2 * dy1 * dz1 +
              x211 * dx1 * dy2 * dz2 + x212 * dx1 * dy2 * dz1 + x221 * dx1 * dy1 *dz2 + x222 * dx1 * dy1 * dz1);
    }`},pd=(e,t,i,r,n,o)=>{let s=e.dims,l=rd(o,t.axes,s.length),d=id(s,r,n,t.axes),c=r.slice();r.length===0&&(c=s.map((b,k)=>b===0?1:d[k]/b),t.keepAspectRatioPolicy!=="stretch"&&(d=ad(s,c,t)));let m=Q("output",e.dataType,d.length),g=N("input",e.dataType,s.length),y=O.size(d),w=s.length===d.length&&s.every((b,k)=>b===d[k]),_=t.coordinateTransformMode==="tf_crop_and_resize",$=t.extrapolationValue,S=g.type.value,v=b=>`
      ${w?"":`
      ${ed(t.coordinateTransformMode,S)};
      ${(()=>{switch(t.mode){case"nearest":return`
              ${od(g,s)};
              ${td(t.nearestMode,i,S)};
              ${sd(g,m,s,d,c.length,l.length,_)};
              `;case"linear":return`
              ${nd(m,s,d,c.length,l.length)};
              ${(()=>{if(s.length===2||s.length===4)return`${ud(g,m,s,_,$)}`;if(s.length===3||s.length===5)return`${dd(g,m,s,_,$)}`;throw Error("Linear mode only supports input dims 2, 3, 4 and 5 are supported in linear mode.")})()};
            `;case"cubic":return`
            ${(()=>{if(s.length===2||s.length===4)return`${ld(g,m,s,d,c,l,t.cubicCoeffA,_,t.extrapolationValue,t.excludeOutside)}`;throw Error("Cubic mode only supports input dims 2 and 4 are supported in linear mode.")})()};
            `;default:throw Error("Invalid resize mode")}})()};
      `}
      ${b.registerUniform("output_size","u32").registerUniform("scales","f32",c.length).registerUniform("roi","f32",l.length).declareVariables(g,m)}
      ${b.mainStart()}
        ${b.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
        ${w?"output[global_idx] = input[global_idx];":`
        let output_indices = ${m.offsetToIndices("global_idx")};
        var input_indices: ${g.type.indices};
        ${(()=>{switch(t.mode){case"nearest":return`input_indices = calculateInputIndicesFromOutputIndices(output_indices);
                if (checkInputIndices(input_indices)) {
                  output[global_idx] = ${g.getByIndices("input_indices")};
                } else {
                  output[global_idx] = ${t.extrapolationValue};
                }`;case"linear":return`output[global_idx] = ${s.length===2||s.length===4?"bilinearInterpolation":"trilinearInterpolation"}(output_indices);`;case"cubic":return"output[global_idx] = bicubicInterpolation(output_indices);";default:throw Error(`Unsupported resize mode: ${t.mode}`)}})()};
`}
      }`;return{name:"Resize",shaderCache:{hint:`${t.cacheKey}|${i}|${c.length>0?t.mode==="cubic"?c:c.length:""}|${n.length>0?n:""}|${l.length>0?l:""}|${w}|${t.mode==="nearest"?s.length:s}`,inputDependencies:["rank"]},getShaderSource:v,getRunData:()=>({outputs:[{dims:d,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(y/64)},programUniforms:[{type:12,data:y},{type:1,data:c},{type:1,data:l},...X(s,d)]})}},cd=e=>{let t=e.customDataBuffer;return new Uint32Array(t,t.byteOffset,1)[0]},Hh=(e,t)=>{let i=[],r=[],n=[],o=cd(e);if(t.antialias!==0)throw Error("Only default value (0) for Antialias attribute is supported");Jl(e.inputs,t,o,i,r,n),e.compute(pd(e.inputs[0],t,o,i,r,n),{inputs:[0]})},Fh=e=>{let t=e.antialias,i=e.axes,r=e.coordinateTransformMode,n=e.cubicCoeffA,o=e.excludeOutside!==0,s=e.extrapolationValue,l=e.keepAspectRatioPolicy,d=e.mode,c=e.nearestMode===""?"simple":e.nearestMode;return ge({antialias:t,axes:i,coordinateTransformMode:r,cubicCoeffA:n,excludeOutside:o,extrapolationValue:s,keepAspectRatioPolicy:l,mode:d,nearestMode:c})}}),hd,fd,jh,Fy=V(()=>{"use strict";ie(),ue(),$e(),le(),hd=(e,t)=>{let[i,r,n,o]=e,{numHeads:s,rotaryEmbeddingDim:l}=t;if(i.dims.length!==3&&i.dims.length!==4)throw new Error(`Input 'x' is expected to have 3 or 4 dimensions, got ${i.dims.length}`);if(!O.areEqual(r.dims,[])&&!O.areEqual(r.dims,[1])&&r.dims.length!==2)throw new Error(`Input 'position_ids' is expected to have 0, 1, or 2 dimensions, got ${r.dims.length}`);if(n.dims.length!==2)throw new Error(`Input 'cos_cache' is expected to have 2 dimensions, got ${n.dims.length}`);if(o.dims.length!==2)throw new Error(`Input 'sin_cache' is expected to have 2 dimensions, got ${o.dims.length}`);if(!O.areEqual(n.dims,o.dims))throw new Error("Inputs 'cos_cache' and 'sin_cache' are expected to have the same shape");if(l>0&&s===0)throw new Error("num_heads must be provided if rotary_embedding_dim is specified");let d=i.dims[0],c=i.dims[i.dims.length-2],m=n.dims[0],g=O.sizeFromDimension(i.dims,1)/c,y=l===0?n.dims[1]*2:g/s;if(l>y)throw new Error("rotary_embedding_dim must be less than or equal to head_size");if(r.dims.length===2){if(d!==r.dims[0])throw new Error(`Input 'position_ids' dimension 0 should be of size batch_size, got ${r.dims[0]}`);if(c!==r.dims[1])throw new Error(`Input 'position_ids' dimension 1 should be of size sequence_length, got ${r.dims[1]}`)}if(y/2!==n.dims[1]&&l/2!==n.dims[1])throw new Error(`Input 'cos_cache' dimension 1 should be same as head_size / 2 or rotary_embedding_dim / 2, got ${n.dims[1]}`);if(c>m)throw new Error("Updating cos_cache and sin_cache in RotaryEmbedding is not currently supported")},fd=(e,t)=>{let{interleaved:i,numHeads:r,rotaryEmbeddingDim:n,scale:o}=t,s=e[0].dims[0],l=O.sizeFromDimension(e[0].dims,1),d=e[0].dims[e[0].dims.length-2],c=l/d,m=e[2].dims[1],g=n===0?m*2:c/r,y=new Array(s,d,c/g,g-m),w=O.computeStrides(y),_=[{type:1,data:o},{type:12,data:y},{type:12,data:w},...e[0].dims.length===3?new Array({type:12,data:[l,c,g,1]}):[],...e[0].dims.length===4?new Array({type:12,data:[l,g,d*g,1]}):[],...X(e[0].dims,e[1].dims,e[2].dims,e[3].dims,e[0].dims)],$=S=>{let v=N("input",e[0].dataType,e[0].dims.length),b=N("position_ids",e[1].dataType,e[1].dims.length),k=N("cos_cache",e[2].dataType,e[2].dims.length),C=N("sin_cache",e[3].dataType,e[3].dims.length),I=Q("output",e[0].dataType,e[0].dims.length);return S.registerUniforms([{name:"scale",type:"f32"},{name:"global_shape",type:"u32",length:y.length},{name:"global_strides",type:"u32",length:w.length},{name:"input_output_strides",type:"u32",length:w.length}]),`
        ${S.declareVariables(v,b,k,C,I)}

        ${S.mainStart(Wt)}
          let half_rotary_emb_dim = uniforms.${k.name}_shape[1];
          let bsnh = global_idx / uniforms.global_strides % uniforms.global_shape;
          let size = uniforms.global_shape[0] * uniforms.global_strides[0];
          ${S.guardAgainstOutOfBoundsWorkgroupSizes("size")}

          if (bsnh[3] < half_rotary_emb_dim) {
            let position_ids_idx =
                ${b.broadcastedIndicesToOffset("bsnh.xy",Q("",b.type.tensor,2))};
            let position_id =
                u32(${b.getByOffset("position_ids_idx")}) + select(0, bsnh[1], position_ids_idx == 0);
            let i = dot(bsnh, uniforms.input_output_strides) + select(0, bsnh[3], ${i});
            let j = i + select(half_rotary_emb_dim, 1, ${i});
            let re = ${v.getByOffset("i")} * ${k.get("position_id","bsnh[3]")} -
                ${v.getByOffset("j")} * ${C.get("position_id","bsnh[3]")};
            ${I.setByOffset("i","re")}
            let im = ${v.getByOffset("i")} * ${C.get("position_id","bsnh[3]")} +
                ${v.getByOffset("j")} * ${k.get("position_id","bsnh[3]")};
            ${I.setByOffset("j","im")}
          } else {
            let k = dot(bsnh, uniforms.input_output_strides) + half_rotary_emb_dim;
            ${I.setByOffset("k",v.getByOffset("k"))}
          }
        }`};return{name:"RotaryEmbedding",shaderCache:{hint:ge({interleaved:i}).cacheKey,inputDependencies:["rank","rank","rank","rank"]},getShaderSource:$,getRunData:()=>({outputs:[{dims:e[0].dims,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(O.size(y)/Wt)},programUniforms:_})}},jh=(e,t)=>{hd(e.inputs,t),e.compute(fd(e.inputs,t))}}),md,gd,Kh,jy=V(()=>{"use strict";ie(),ue(),le(),md=e=>{if(!e||e.length<3)throw new Error("layerNorm requires at least 3 inputs.");let t=e[0],i=e[1],r=e[2];if(t.dataType!==i.dataType||t.dataType!==r.dataType)throw new Error("All inputs must have the same data type");if(t.dims.length!==3&&t.dims.length!==2)throw new Error("Input must be 2D or 3D");if(i.dims.length!==3&&i.dims.length!==2)throw new Error("Skip must be 2D or 3D");let n=t.dims[t.dims.length-1],o=t.dims[t.dims.length-2];if(i.dims[i.dims.length-1]!==n)throw new Error("Skip must have the same hidden size as input");if(i.dims[i.dims.length-2]!==o)throw new Error("Skip must have the same sequence length as input");if(r.dims.length!==1)throw new Error("Gamma must be 1D");if(r.dims[r.dims.length-1]!==n)throw new Error("Gamma must have the same hidden size as input");if(e.length>3){let s=e[3];if(s.dims.length!==1)throw new Error("Beta must be 1D");if(s.dims[s.dims.length-1]!==n)throw new Error("Beta must have the same hidden size as input")}if(e.length>4){let s=e[4];if(s.dims.length!==1)throw new Error("Bias must be 1D");if(s.dims[s.dims.length-1]!==n)throw new Error("Bias must have the same hidden size as input")}},gd=(e,t,i,r)=>{let n=t.simplified,o=e[0].dims,s=O.size(o),l=o,d=s,c=o.slice(-1)[0],m=r?o.slice(0,-1).concat(1):[],g=!n&&e.length>3,y=e.length>4,w=r&&i>1,_=r&&i>2,$=i>3,S=64,v=be(c),b=[{type:12,data:d},{type:12,data:v},{type:12,data:c},{type:1,data:t.epsilon}],k=I=>{let E=[{name:"output_size",type:"u32"},{name:"components",type:"u32"},{name:"hidden_size",type:"u32"},{name:"epsilon",type:"f32"}],z=[N("x",e[0].dataType,e[0].dims,v),N("skip",e[1].dataType,e[1].dims,v),N("gamma",e[2].dataType,e[2].dims,v)];g&&z.push(N("beta",e[3].dataType,e[3].dims,v)),y&&z.push(N("bias",e[4].dataType,e[4].dims,v)),z.push(Q("output",e[0].dataType,l,v)),w&&z.push(Q("mean_output",1,m)),_&&z.push(Q("inv_std_output",1,m)),$&&z.push(Q("input_skip_bias_sum",e[0].dataType,l,v));let M=Te(e[0].dataType),W=Te(1,v);return`

      ${I.registerUniforms(E).declareVariables(...z)}
      var<workgroup> sum_shared : array<${W}, ${S}>;
      var<workgroup> sum_squared_shared : array<${W}, ${S}>;

      ${I.mainStart([S,1,1])}
        let ix = local_id.x;
        let iy = global_id.x / ${S};

        let hidden_size_vectorized: u32 = uniforms.hidden_size / uniforms.components;
        var stride = hidden_size_vectorized / ${S};
        let offset = ix * stride + iy * hidden_size_vectorized;
        let offset1d = stride * ix;
        if (ix == ${S-1}) {
          stride = hidden_size_vectorized - stride * ix;
        }
        for (var i: u32 = 0; i < stride; i++) {
          let skip_value = skip[offset + i];
          let bias_value = ${y?"bias[offset1d + i]":M+"(0.0)"};
          let input_value = x[offset + i];
          let value = input_value + skip_value + bias_value;
          ${$?"input_skip_bias_sum[offset + i] = value;":""}
          output[offset + i] = value;
          let f32_value = ${Pt(M,v,"value")};
          sum_shared[ix] += f32_value;
          sum_squared_shared[ix] += f32_value * f32_value;
        }
        workgroupBarrier();

        var reduce_size : u32 = ${S};
        for (var curr_size = reduce_size >> 1;  curr_size > 0; curr_size = reduce_size >> 1) {
          reduce_size = curr_size + (reduce_size & 1);
          if (ix < curr_size) {
            sum_shared[ix] += sum_shared[ix + reduce_size];
            sum_squared_shared[ix] += sum_squared_shared[ix + reduce_size];
          }
          workgroupBarrier();
        }

        let sum = sum_shared[0];
        let square_sum = sum_squared_shared[0];
        let mean = ${mt("sum",v)} / f32(uniforms.hidden_size);
        let inv_std_dev = inverseSqrt(${mt("square_sum",v)} / f32(uniforms.hidden_size) ${n?"":"- mean * mean"} + uniforms.epsilon);
        ${w?"mean_output[global_idx] = mean;":""}
        ${_?"inv_std_output[global_idx] = inv_std_dev;":""}

        for (var i: u32 = 0; i < stride; i++) {
          output[offset + i] = (output[offset + i] ${n?"":`- ${M}(mean)`}) *
            ${M}(inv_std_dev) * gamma[offset1d + i]
            ${g?"+ beta[offset1d + i]":""};
        }
      }`},C=[{dims:l,dataType:e[0].dataType}];return i>1&&C.push({dims:m,dataType:1}),i>2&&C.push({dims:m,dataType:1}),i>3&&C.push({dims:o,dataType:e[0].dataType}),{name:"SkipLayerNormalization",shaderCache:{hint:`${v};${w};${_};${$}`,inputDependencies:e.map((I,E)=>"type")},getShaderSource:k,getRunData:()=>({outputs:C,dispatchGroup:{x:Math.ceil(d/c)},programUniforms:b})}},Kh=(e,t)=>{md(e.inputs);let i=[0];e.outputCount>1&&i.push(-3),e.outputCount>2&&i.push(-3),e.outputCount>3&&i.push(3),e.compute(gd(e.inputs,t,e.outputCount,!1),{outputs:i})}}),yd,Jt,_d,ra,wd,bd,Qh,Zh,Ky=V(()=>{"use strict";ie(),ue(),$e(),le(),yd=(e,t)=>{if(!e||e.length<1)throw new Error("too few inputs");if(t.axes.length!==0){if(t.axes.length!==t.starts.length||t.axes.length!==t.ends.length)throw new Error("axes, starts and ends must have the same length")}else if(t.starts.length!==t.ends.length)throw new Error("starts and ends must have the same length");e.slice(1).forEach((i,r)=>{if(e[r+1].dataType!==6&&e[r+1].dataType!==7)throw new Error(`Input ${r} must be an array of int32 or int64`)})},Jt=(e,t)=>{let i=[];if(e.length>t)if(e[t].dataType===7)e[t].getBigInt64Array().forEach(r=>i.push(Number(r)));else if(e[t].dataType===6)e[t].getInt32Array().forEach(r=>i.push(Number(r)));else throw new Error(`Input ${t} must be an array of int32 or int64`);return i},_d=(e,t)=>{if(e.length>1){let i=Jt(e,1),r=Jt(e,2),n=Jt(e,3);return n.length===0&&(n=[...Array(e[0].dims.length).keys()]),ge({starts:i,ends:r,axes:n})}else return t},ra=(e,t,i,r,n)=>{let o=e;return e<0&&(o+=i[r[t]]),n[t]<0?Math.max(0,Math.min(o,i[r[t]]-1)):Math.max(0,Math.min(o,i[r[t]]))},wd=(e,t,i)=>`fn calculateInputIndices(output_indices: ${t.type.indices}) -> ${e.type.indices} {
          var input_indices: ${e.type.indices};
          var carry = 0u;
          for (var i = ${i.length}; i >= 0; i--) {
            let input_shape_i = ${Z("uniforms.input_shape","i",i.length)};
            let steps_i = ${Z("uniforms.steps","i",i.length)};
            let signs_i = ${Z("uniforms.signs","i",i.length)};
            let starts_i = ${Z("uniforms.starts","i",i.length)};
            var output_index = ${t.indicesGet("output_indices","i")};
            var input_index = output_index * steps_i + starts_i + carry;
            carry = input_index / input_shape_i;
            input_index = input_index % input_shape_i;
            if (signs_i < 0) {
              input_index = input_shape_i - input_index - 1u + starts_i;
            }
            ${e.indicesSet("input_indices","i","input_index")};
          }
          return input_indices;
      }`,bd=(e,t)=>{let i=e[0].dims,r=O.size(i),n=t.axes.length>0?O.normalizeAxes(t.axes,i.length):[...Array(i.length).keys()],o=Jt(e,4);o.forEach(v=>v!==0||(()=>{throw new Error("step cannot be 0")})),o.length===0&&(o=Array(n.length).fill(1));let s=t.starts.map((v,b)=>ra(v,b,i,n,o)),l=t.ends.map((v,b)=>ra(v,b,i,n,o));if(n.length!==s.length||n.length!==l.length)throw new Error("start, ends and axes should have the same number of elements");if(n.length!==i.length)for(let v=0;v<i.length;++v)n.includes(v)||(s.splice(v,0,0),l.splice(v,0,i[v]),o.splice(v,0,1));let d=o.map(v=>Math.sign(v));o.forEach((v,b,k)=>{if(v<0){let C=(l[b]-s[b])/v,I=s[b],E=I+C*o[b];s[b]=E,l[b]=I,k[b]=-v}});let c=i.slice(0);n.forEach((v,b)=>{c[v]=Math.ceil((l[v]-s[v])/o[v])});let m={dims:c,dataType:e[0].dataType},g=Q("output",e[0].dataType,c.length),y=N("input",e[0].dataType,e[0].dims.length),w=O.size(c),_=[{name:"outputSize",type:"u32"},{name:"starts",type:"u32",length:s.length},{name:"signs",type:"i32",length:d.length},{name:"steps",type:"u32",length:o.length}],$=[{type:12,data:w},{type:12,data:s},{type:6,data:d},{type:12,data:o},...X(e[0].dims,c)],S=v=>`
      ${v.registerUniforms(_).declareVariables(y,g)}
        ${wd(y,g,i)}
        ${v.mainStart()}
          ${v.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
          let output_indices = ${g.offsetToIndices("global_idx")};
          let input_indices = calculateInputIndices(output_indices);
          ${g.setByOffset("global_idx",y.getByIndices("input_indices"))}
      }`;return{name:"Slice",shaderCache:{hint:`${d.length}_${s.length}_${o.length}`,inputDependencies:["rank"]},getShaderSource:S,getRunData:()=>({outputs:[m],dispatchGroup:{x:Math.ceil(r/64)},programUniforms:$})}},Qh=(e,t)=>{yd(e.inputs,t);let i=_d(e.inputs,t);e.compute(bd(e.inputs,i),{inputs:[0]})},Zh=e=>{let t=e.starts,i=e.ends,r=e.axes;return ge({starts:t,ends:i,axes:r})}}),$d,vd,Xh,Yh,Qy=V(()=>{"use strict";ie(),ue(),$e(),gt(),le(),$d=e=>{if(!e||e.length!==1)throw new Error("Softmax op requires 1 input.")},vd=(e,t)=>{let i=e.inputs[0],r=i.dims,n=O.size(r),o=r.length,s=O.normalizeAxis(t.axis,o),l=s<r.length-1,d,c=[];l?(c=Array.from({length:o},(z,M)=>M),c[s]=o-1,c[o-1]=s,d=e.compute(De(i,c),{inputs:[i],outputs:[-1]})[0]):d=i;let m=d.dims,g=m[o-1],y=n/g,w=be(g),_=g/w,$=64;y===1&&($=256);let S=(z,M)=>M===4?`max(max(${z}.x, ${z}.y), max(${z}.z, ${z}.w))`:M===2?`max(${z}.x, ${z}.y)`:M===3?`max(max(${z}.x, ${z}.y), ${z}.z)`:z,v=N("x",d.dataType,d.dims,w),b=Q("result",d.dataType,d.dims,w),k=v.type.value,C=Te(d.dataType)==="f32"?`var threadMax = ${k}(-3.402823e+38f);`:`var threadMax = ${k}(-65504.0h);`,I=z=>`
      var<workgroup> rowMaxShared : ${k};
      var<workgroup> rowSumShared : ${k};
      var<workgroup> threadShared : array<${k}, ${$}>;

      fn getValue(row: i32, col: i32, row_stride: i32) -> ${k} {
        let index = row * row_stride + col;
        return x[index];
      }

      fn setValue(row: i32, col: i32, row_stride: i32, value: ${k}) {
        let index = row * row_stride + col;
        result[index] = value;
      }
      ${z.registerUniform("packedCols","i32").declareVariables(v,b)}
      ${z.mainStart($)}
        let gindex = i32(global_idx);
        let lindex = i32(local_idx);
        const wg = ${$};
        let row = gindex / wg;
        let cols = uniforms.packedCols;
        let row_stride : i32 = uniforms.packedCols;

        // find the rows max
        ${C}
        for (var col = lindex; col < cols; col += wg) {
          let value = getValue(row, col, row_stride);
          threadMax = max(threadMax, value);
        }
        if (lindex < cols) {
          threadShared[lindex] = threadMax;
        }
        workgroupBarrier();

        var reduceSize = min(cols, wg);
        for (var currSize = reduceSize >> 1;  currSize > 0; currSize = reduceSize >> 1) {
          reduceSize = currSize + (reduceSize & 1);
          if (lindex < currSize) {
            threadShared[lindex] = max(threadShared[lindex], threadShared[lindex + reduceSize]);
          }
          workgroupBarrier();
        }
        if (lindex == 0) {
          rowMaxShared = ${k}(${S("threadShared[0]",w)});
        }
        workgroupBarrier();

        // find the rows sum
        var threadSum = ${k}(0.0);
        for (var col = lindex; col < cols; col += wg) {
          let subExp = exp(getValue(row, col, row_stride) - rowMaxShared);
          threadSum += subExp;
        }
        threadShared[lindex] = threadSum;
        workgroupBarrier();

        for (var currSize = wg >> 1;  currSize > 0; currSize = currSize >> 1) {
          if (lindex < currSize) {
            threadShared[lindex] = threadShared[lindex] + threadShared[lindex + currSize];
          }
          workgroupBarrier();
        }
        if (lindex == 0) {
          rowSumShared = ${k}(${mt("threadShared[0]",w)});
        }
        workgroupBarrier();

        // calculate final value for each element in the row
        for (var col = lindex; col < cols; col += wg) {
          let value = exp(getValue(row, col, row_stride) - rowMaxShared) / rowSumShared;
          setValue(row, col, row_stride, value);
        }
      }`,E=e.compute({name:"Softmax",shaderCache:{hint:`${w};${$}`,inputDependencies:["type"]},getRunData:()=>({outputs:[{dims:m,dataType:d.dataType}],dispatchGroup:{x:y},programUniforms:[{type:6,data:_}]}),getShaderSource:I},{inputs:[d],outputs:[l?-1:0]})[0];l&&e.compute(De(E,c),{inputs:[E]})},Xh=(e,t)=>{$d(e.inputs),vd(e,t)},Yh=e=>ge({axis:e.axis})}),ia,xd,Sd,kd,Jh,Zy=V(()=>{"use strict";ie(),ue(),le(),ia=e=>Array.from(e.getBigInt64Array(),Number),xd=e=>{if(!e||e.length!==2)throw new Error("Tile requires 2 inputs.");if(e[0].dataType!==1&&e[0].dataType!==10&&e[0].dataType!==6&&e[0].dataType!==12)throw new Error("Tile only support float, float16, int32, and uint32 data types");if(e[1].dataType!==7)throw new Error("Tile `repeats` input should be of int64 data type");if(e[1].dims.length!==1)throw new Error("Tile `repeats` input should be 1-D");if(ia(e[1]).length!==e[0].dims.length)throw new Error("Tile `repeats` input should have same number of elements as rank of input data tensor")},Sd=(e,t)=>{let i=[];for(let r=0;r<e.length;++r)i.push(e[r]*t[r]);return i},kd=(e,t)=>{let i=e[0].dims,r=t??ia(e[1]),n=Sd(i,r),o=O.size(n),s=e[0].dataType,l=N("input",s,i.length),d=Q("output",s,n.length),c=m=>`
      const inputShape = ${l.indices(...i)};
      ${m.registerUniform("output_size","u32").declareVariables(l,d)}
      ${m.mainStart()}
      ${m.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let output_indices = ${d.offsetToIndices("global_idx")};
      var input_indices: ${l.type.indices};
      for (var i = 0; i < ${i.length}; i++) {
        let input_dim_i = ${l.indicesGet("uniforms.input_shape","i")};
        let input_dim_value = ${d.indicesGet("output_indices","i")}  % input_dim_i;

        ${l.indicesSet("input_indices","i","input_dim_value")}
      }
      ${d.setByOffset("global_idx",l.getByIndices("input_indices"))}
    }`;return{name:"Tile",shaderCache:{hint:`${r}`,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:n,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(o/64)},programUniforms:[{type:12,data:o},...X(e[0].dims,n)]}),getShaderSource:c}},Jh=e=>{xd(e.inputs),e.compute(kd(e.inputs),{inputs:[0]})}}),Td,Cd,ef,Xy=V(()=>{"use strict";ie(),ue(),le(),Td=(e,t,i,r,n)=>{let o=Q("output_data",n,i.length,4),s=N("a_data",t[1].dataType,t[1].dims.length,4),l=N("b_data",t[2].dataType,t[2].dims.length,4),d=N("c_data",t[0].dataType,t[0].dims.length,4),c,m=(g,y,w)=>`select(${y}, ${g}, ${w})`;if(!r)c=o.setByOffset("global_idx",m(s.getByOffset("global_idx"),l.getByOffset("global_idx"),d.getByOffset("global_idx")));else{let g=(y,w,_="")=>{let $=`a_data[index_a${w}][component_a${w}]`,S=`b_data[index_b${w}][component_b${w}]`,v=`bool(c_data[index_c${w}] & (0xffu << (component_c${w} * 8)))`;return`
            let output_indices${w} = ${o.offsetToIndices(`global_idx * 4u + ${w}u`)};
            let offset_a${w} = ${s.broadcastedIndicesToOffset(`output_indices${w}`,o)};
            let offset_b${w} = ${l.broadcastedIndicesToOffset(`output_indices${w}`,o)};
            let offset_c${w} = ${d.broadcastedIndicesToOffset(`output_indices${w}`,o)};
            let index_a${w} = offset_a${w} / 4u;
            let index_b${w} = offset_b${w} / 4u;
            let index_c${w} = offset_c${w} / 4u;
            let component_a${w} = offset_a${w} % 4u;
            let component_b${w} = offset_b${w} % 4u;
            let component_c${w} = offset_c${w} % 4u;
            ${y}[${w}] = ${_}(${m($,S,v)});
          `};n===9?c=`
            var data = vec4<u32>(0);
            ${g("data",0,"u32")}
            ${g("data",1,"u32")}
            ${g("data",2,"u32")}
            ${g("data",3,"u32")}
            output_data[global_idx] = dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(data));`:c=`
            ${g("output_data[global_idx]",0)}
            ${g("output_data[global_idx]",1)}
            ${g("output_data[global_idx]",2)}
            ${g("output_data[global_idx]",3)}
          `}return`
        ${e.registerUniform("vec_size","u32").declareVariables(d,s,l,o)}
        ${e.mainStart()}
        ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
        ${c}
      }`},Cd=e=>{let t=e[1].dims,i=e[2].dims,r=e[0].dims,n=e[1].dataType,o=!(O.areEqual(t,i)&&O.areEqual(i,r)),s=t,l=O.size(t);if(o){let c=Ut.calcShape(Ut.calcShape(t,i,!1),r,!1);if(!c)throw new Error("Can't perform where op on the given tensors");s=c,l=O.size(s)}let d=Math.ceil(l/4);return{name:"Where",shaderCache:{inputDependencies:["rank","rank","rank"]},getShaderSource:c=>Td(c,e,s,o,n),getRunData:()=>({outputs:[{dims:s,dataType:n}],dispatchGroup:{x:Math.ceil(l/64/4)},programUniforms:[{type:12,data:d},...X(r,t,i,s)]})}},ef=e=>{e.compute(Cd(e.inputs))}}),tf,Yy=V(()=>{"use strict";py(),Wa(),cy(),hy(),fy(),my(),gy(),$y(),xy(),Sy(),ky(),Ty(),Cy(),Iy(),Ey(),zy(),Ay(),Oy(),Ry(),By(),Ny(),My(),Dy(),Py(),Uy(),$h(),Wy(),qy(),Vy(),Ly(),Gy(),Ua(),Hy(),Fy(),jy(),Ky(),Qy(),Sh(),Zy(),gt(),qa(),Xy(),tf=new Map([["Abs",[Qp]],["Acos",[Zp]],["Acosh",[Xp]],["Add",[Ac]],["ArgMax",[Hp,ma]],["ArgMin",[Gp,ma]],["Asin",[Yp]],["Asinh",[Jp]],["Atan",[ec]],["Atanh",[tc]],["Attention",[Fp]],["AveragePool",[Rh,Oh]],["BatchNormalization",[jp]],["BiasAdd",[Kp]],["BiasSplitGelu",[zc]],["Cast",[ic,rc]],["Ceil",[nc]],["Clip",[ac]],["Concat",[qc,Vc]],["Conv",[$a,ba]],["ConvTranspose",[Yc,Xc]],["Cos",[sc]],["Cosh",[oc]],["CumSum",[Jc,eh]],["DepthToSpace",[th,rh]],["DequantizeLinear",[Wh,qh]],["Div",[Oc]],["Einsum",[ih,ah]],["Elu",[uc,ar]],["Equal",[Rc]],["Erf",[lc]],["Exp",[dc]],["Expand",[nh]],["FastGelu",[sh]],["Floor",[pc]],["FusedConv",[$a,ba]],["Gather",[uh,oh]],["GatherElements",[fh,hh]],["GatherBlockQuantized",[ph,ch]],["GatherND",[lh,dh]],["Gelu",[cc]],["Gemm",[gh,mh]],["GlobalAveragePool",[Nh,Bh]],["GlobalMaxPool",[Uh,Ph]],["Greater",[Dc]],["GreaterOrEqual",[Uc]],["GridSample",[yh,_h]],["GroupQueryAttention",[kh]],["HardSigmoid",[bc,wc]],["InstanceNormalization",[Th]],["LayerNormalization",[Ch]],["LeakyRelu",[hc,ar]],["Less",[Pc]],["LessOrEqual",[Wc]],["Log",[Ic]],["MatMul",[Ih]],["MatMulNBits",[Eh,zh]],["MaxPool",[Mh,Dh]],["Mul",[Bc]],["MultiHeadAttention",[bh,wh]],["Neg",[mc]],["Not",[fc]],["Pad",[Ah]],["Pow",[Nc]],["QuickGelu",[Ec,ar]],["Range",[Vh]],["Reciprocal",[gc]],["ReduceMin",[Up]],["ReduceMean",[Bp]],["ReduceMax",[Pp]],["ReduceSum",[qp]],["ReduceProd",[Wp]],["ReduceL1",[Np]],["ReduceL2",[Mp]],["ReduceLogSum",[Lp]],["ReduceLogSumExp",[Dp]],["ReduceSumSquare",[Vp]],["Relu",[yc]],["Resize",[Hh,Fh]],["RotaryEmbedding",[jh]],["ScatterND",[Gh,Lh]],["Sigmoid",[_c]],["Sin",[$c]],["Sinh",[vc]],["Slice",[Qh,Zh]],["SkipLayerNormalization",[Kh]],["Split",[vh,xh]],["Sqrt",[xc]],["Softmax",[Xh,Yh]],["Sub",[Mc]],["Tan",[Sc]],["Tanh",[kc]],["ThresholdedRelu",[Cc,ar]],["Tile",[Jh]],["Transpose",[vp,xp]],["Where",[ef]]])}),rf,Jy=V(()=>{"use strict";Qe(),st(),le(),rf=class{constructor(e){this.backend=e,this.repo=new Map,this.attributesBound=!1}getArtifact(e){return this.repo.get(e)}setArtifact(e,t){this.repo.set(e,t)}run(e,t,i,r,n){et(e.programInfo.name);let o=this.backend.device,s=this.backend.getComputePassEncoder();this.backend.writeTimestamp(this.backend.pendingDispatchNumber*2);let l=[];for(let c of t)l.push({binding:l.length,resource:{buffer:c.buffer}});for(let c of i)l.push({binding:l.length,resource:{buffer:c.buffer}});n&&l.push({binding:l.length,resource:n});let d=o.createBindGroup({layout:e.computePipeline.getBindGroupLayout(0),entries:l,label:e.programInfo.name});if(this.backend.sessionStatus==="capturing"){let c={kernelId:this.backend.currentKernelId,computePipeline:e.computePipeline,bindGroup:d,dispatchGroup:r};this.backend.capturedCommandList.get(this.backend.currentSessionId).push(c)}s.setPipeline(e.computePipeline),s.setBindGroup(0,d),s.dispatchWorkgroups(...r),this.backend.writeTimestamp(this.backend.pendingDispatchNumber*2+1),this.backend.pendingDispatchNumber++,(this.backend.pendingDispatchNumber>=this.backend.maxDispatchNumber||this.backend.queryType==="at-passes")&&this.backend.endComputePass(),this.backend.pendingDispatchNumber>=this.backend.maxDispatchNumber&&this.backend.flush(),Ke(e.programInfo.name)}dispose(){}build(e,t){et(e.name);let i=this.backend.device,r=[];[{feature:"shader-f16",extension:"f16"},{feature:"subgroups",extension:"subgroups"},{feature:"subgroups-f16",extension:"subgroups_f16"}].forEach(c=>{i.features.has(c.feature)&&r.push(`enable ${c.extension};`)});let n=$p(t,this.backend.device.limits),o=e.getShaderSource(n),s=`${r.join(`
`)}
${n.additionalImplementations}
${o}`,l=i.createShaderModule({code:s,label:e.name});he("verbose",()=>`[WebGPU] ${e.name} shader code: ${s}`);let d=i.createComputePipeline({compute:{module:l,entryPoint:"main"},layout:"auto",label:e.name});return Ke(e.name),{programInfo:e,computePipeline:d,uniformVariablesInfo:n.variablesInfo}}normalizeDispatchGroupSize(e){let t=typeof e=="number"?e:e.x,i=typeof e=="number"?1:e.y||1,r=typeof e=="number"?1:e.z||1,n=this.backend.device.limits.maxComputeWorkgroupsPerDimension;if(t<=n&&i<=n&&r<=n)return[t,i,r];let o=t*i*r,s=Math.ceil(Math.sqrt(o));if(s>n){if(s=Math.ceil(Math.cbrt(o)),s>n)throw new Error("Total dispatch size exceeds WebGPU maximum.");return[s,s,s]}else return[s,s,1]}}}),Id,Ed,zd,Ad,af,e0=V(()=>{"use strict";Qe(),ie(),st(),mp(),ly(),Yy(),Jy(),Id=(e,t)=>{if(t.length!==e.length)throw new Error(`inputDependencies length ${t.length} is not equal to inputTensors length ${e.length}.`);let i=[];for(let r=0;r<e.length;++r){let n=e[r].dataType;switch(t[r]){case"none":{i.push("");break}case"type":{i.push(`${n}`);break}case"rank":{let o=e[r].dims.length;i.push(`${n};${o}`);break}case"dims":{let o=e[r].dims.join(",");i.push(`${n};${o}`);break}default:throw new Error(`unsupported input dependency: ${t[r]}`)}}return i.join("|")},Ed=(e,t,i)=>{let r=e.name;return e.shaderCache?.hint&&(r+="["+e.shaderCache.hint+"]"),r+=":"+i+`:${Id(t,e.shaderCache?.inputDependencies??new Array(t.length).fill("dims"))}`,r},zd=class{constructor(e){e&&(this.architecture=e.architecture,this.vendor=e.vendor)}isArchitecture(e){return this.architecture===e}isVendor(e){return this.vendor===e}},Ad=class{constructor(e){this.subgroupsSupported=e.features.has("subgroups"),this.subgroupsF16Supported=e.features.has("subgroups");let t=e.limits;!this.subgroupsSupported||!t.minSubgroupSize||!t.maxSubgroupSize?this.subgroupSizeRange=void 0:this.subgroupSizeRange=[t.minSubgroupSize,t.maxSubgroupSize]}},af=class{constructor(){this.currentSessionId=null,this.currentKernelId=null,this.commandEncoder=null,this.computePassEncoder=null,this.maxDispatchNumber=16,this.pendingDispatchNumber=0,this.pendingKernels=[],this.pendingQueries=new Map,this.sessionStatus="default",this.capturedCommandList=new Map,this.capturedPendingKernels=new Map,this.sessionExternalDataMapping=new Map}get currentKernelCustomData(){if(this.currentKernelId===null)throw new Error("currentKernelCustomData(): currentKernelId is null. (should not happen)");let e=this.kernelCustomData.get(this.currentKernelId);return e||(e={},this.kernelCustomData.set(this.currentKernelId,e)),e}async initialize(e,t){this.env=e;let i=[],r={requiredLimits:{maxComputeWorkgroupStorageSize:t.limits.maxComputeWorkgroupStorageSize,maxComputeWorkgroupsPerDimension:t.limits.maxComputeWorkgroupsPerDimension,maxStorageBufferBindingSize:t.limits.maxStorageBufferBindingSize,maxBufferSize:t.limits.maxBufferSize,maxComputeInvocationsPerWorkgroup:t.limits.maxComputeInvocationsPerWorkgroup,maxComputeWorkgroupSizeX:t.limits.maxComputeWorkgroupSizeX,maxComputeWorkgroupSizeY:t.limits.maxComputeWorkgroupSizeY,maxComputeWorkgroupSizeZ:t.limits.maxComputeWorkgroupSizeZ},requiredFeatures:i},n=o=>t.features.has(o)&&i.push(o)&&!0;n("chromium-experimental-timestamp-query-inside-passes")||n("timestamp-query"),n("shader-f16"),n("subgroups")&&n("subgroups-f16"),this.device=await t.requestDevice(r),this.deviceInfo=new Ad(this.device),this.adapterInfo=new zd(t.info||await t.requestAdapterInfo()),this.gpuDataManager=gp(this),this.programManager=new rf(this),this.kernels=new Map,this.kernelPersistentData=new Map,this.kernelCustomData=new Map,Na(e.logLevel,!!e.debug),this.device.onuncapturederror=o=>{o.error instanceof GPUValidationError&&console.error(`An uncaught WebGPU validation error was raised: ${o.error.message}`)},Object.defineProperty(this.env.webgpu,"device",{value:this.device,writable:!1,enumerable:!0,configurable:!1}),Object.defineProperty(this.env.webgpu,"adapter",{value:t,writable:!1,enumerable:!0,configurable:!1}),this.setQueryType()}dispose(){typeof this.querySet<"u"&&this.querySet.destroy(),this.gpuDataManager.dispose()}getCommandEncoder(){return this.commandEncoder||(this.commandEncoder=this.device.createCommandEncoder()),this.commandEncoder}getComputePassEncoder(){if(!this.computePassEncoder){let e=this.getCommandEncoder(),t={};this.queryType==="at-passes"&&(t.timestampWrites={querySet:this.querySet,beginningOfPassWriteIndex:this.pendingDispatchNumber*2,endOfPassWriteIndex:this.pendingDispatchNumber*2+1}),this.computePassEncoder=e.beginComputePass(t)}return this.computePassEncoder}endComputePass(){this.computePassEncoder&&(this.computePassEncoder.end(),this.computePassEncoder=null)}flush(){if(!this.commandEncoder)return;et(),this.endComputePass();let e;this.queryType!=="none"&&(this.commandEncoder.resolveQuerySet(this.querySet,0,this.pendingDispatchNumber*2,this.queryResolveBuffer,0),e=this.device.createBuffer({size:this.pendingDispatchNumber*2*8,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),this.pendingQueries.set(e,this.pendingKernels),this.pendingKernels=[],this.commandEncoder.copyBufferToBuffer(this.queryResolveBuffer,0,e,0,this.pendingDispatchNumber*2*8)),this.device.queue.submit([this.commandEncoder.finish()]),this.gpuDataManager.refreshPendingBuffers(),this.commandEncoder=null,this.pendingDispatchNumber=0,this.queryType!=="none"&&e.mapAsync(GPUMapMode.READ).then(()=>{let t=new BigUint64Array(e.getMappedRange()),i=this.pendingQueries.get(e);for(let r=0;r<t.length/2;r++){let n=i[r],o=n.kernelId,s=this.kernels.get(o),l=s.kernelType,d=s.kernelName,c=n.programName,m=n.inputTensorViews,g=n.outputTensorViews,y=t[r*2],w=t[r*2+1];typeof this.queryTimeBase>"u"&&(this.queryTimeBase=y);let _=Number(y-this.queryTimeBase),$=Number(w-this.queryTimeBase);if(!Number.isSafeInteger(_)||!Number.isSafeInteger($))throw new RangeError("incorrect timestamp range");if(this.env.webgpu.profiling?.ondata)this.env.webgpu.profiling.ondata({version:1,inputsMetadata:m.map(S=>({dims:S.dims,dataType:St(S.dataType)})),outputsMetadata:g.map(S=>({dims:S.dims,dataType:St(S.dataType)})),kernelId:o,kernelType:l,kernelName:d,programName:c,startTime:_,endTime:$});else{let S="";m.forEach((b,k)=>{S+=`input[${k}]: [${b.dims}] | ${St(b.dataType)}, `});let v="";g.forEach((b,k)=>{v+=`output[${k}]: [${b.dims}] | ${St(b.dataType)}, `}),console.log(`[profiling] kernel "${o}|${l}|${d}|${c}" ${S}${v}execution time: ${$-_} ns`)}Pr("GPU",`${c}::${y}::${w}`)}e.unmap(),this.pendingQueries.delete(e)}),Ke()}run(e,t,i,r,n,o){et(e.name);let s=[];for(let b=0;b<t.length;++b){let k=t[b].data;if(k===0)continue;let C=this.gpuDataManager.get(k);if(!C)throw new Error(`no GPU data for input: ${k}`);s.push(C)}let{outputs:l,dispatchGroup:d,programUniforms:c}=e.getRunData(t),m=i.length===0?l.map((b,k)=>k):i;if(m.length!==l.length)throw new Error(`Output size ${m.length} must be equal to ${l.length}.`);let g=[],y=[];for(let b=0;b<l.length;++b){if(!Number.isInteger(m[b])||m[b]<-3||m[b]>=o)throw new Error(`Invalid output index: ${m[b]}`);if(m[b]===-3)continue;let k=m[b]===-1,C=m[b]===-2,I=k||C?n(l[b].dataType,l[b].dims):r(m[b],l[b].dataType,l[b].dims);if(g.push(I),I.data===0)continue;let E=this.gpuDataManager.get(I.data);if(!E)throw new Error(`no GPU data for output: ${I.data}`);if(k&&this.temporaryData.push(E),C){let z=this.kernelPersistentData.get(this.currentKernelId);z||(z=[],this.kernelPersistentData.set(this.currentKernelId,z)),z.push(E)}y.push(E)}if(s.length!==t.length||y.length!==g.length){if(y.length===0)return Ke(e.name),g;throw new Error(`Program ${e.name} has zero-sized tensor(s) in inputs or outputs. This is not supported now.`)}let w;if(c){let b=0,k=[];c.forEach(z=>{let M=typeof z.data=="number"?[z.data]:z.data;if(M.length===0)return;let W=z.type===10?2:4,H,Y;z.type===10?(Y=M.length>4?16:M.length>2?8:M.length*W,H=M.length>4?16:W*M.length):(Y=M.length<=2?M.length*W:16,H=16),b=Math.ceil(b/Y)*Y,k.push(b);let te=z.type===10?8:4;b+=M.length>4?Math.ceil(M.length/te)*H:M.length*W});let C=16;b=Math.ceil(b/C)*C;let I=new ArrayBuffer(b);c.forEach((z,M)=>{let W=k[M],H=typeof z.data=="number"?[z.data]:z.data;if(z.type===6)new Int32Array(I,W,H.length).set(H);else if(z.type===12)new Uint32Array(I,W,H.length).set(H);else if(z.type===10)new Uint16Array(I,W,H.length).set(H);else if(z.type===1)new Float32Array(I,W,H.length).set(H);else throw new Error(`Unsupported uniform type: ${St(z.type)}`)});let E=this.gpuDataManager.create(b,GPUBufferUsage.COPY_DST|GPUBufferUsage.UNIFORM);this.device.queue.writeBuffer(E.buffer,0,I,0,b),this.gpuDataManager.release(E.id),w={offset:0,size:b,buffer:E.buffer}}let _=this.programManager.normalizeDispatchGroupSize(d),$=_[1]===1&&_[2]===1,S=Ed(e,t,$),v=this.programManager.getArtifact(S);if(v||(v=this.programManager.build(e,_),this.programManager.setArtifact(S,v),he("info",()=>`[artifact] key: ${S}, programName: ${e.name}`)),c&&v.uniformVariablesInfo){if(c.length!==v.uniformVariablesInfo.length)throw new Error(`Uniform variables count mismatch: expect ${v.uniformVariablesInfo.length}, got ${c.length} in program "${v.programInfo.name}".`);for(let b=0;b<c.length;b++){let k=c[b],C=k.type,I=typeof k.data=="number"?1:k.data.length,[E,z]=v.uniformVariablesInfo[b];if(C!==E||I!==z)throw new Error(`Uniform variable ${b} mismatch: expect type ${E} with size ${z}, got type ${C} with size ${I} in program "${v.programInfo.name}".`)}}if(he("info",()=>`[ProgramManager] run "${e.name}" (key=${S}) with ${_[0]}x${_[1]}x${_[2]}`),this.queryType!=="none"||this.sessionStatus==="capturing"){let b={kernelId:this.currentKernelId,programName:v.programInfo.name,inputTensorViews:t,outputTensorViews:g};this.pendingKernels.push(b),this.sessionStatus==="capturing"&&this.capturedPendingKernels.get(this.currentSessionId).push(b)}return this.programManager.run(v,s,y,_,w),Ke(e.name),g}upload(e,t){this.gpuDataManager.upload(e,t)}memcpy(e,t){this.gpuDataManager.memcpy(e,t)}async download(e,t){await this.gpuDataManager.download(e,t)}alloc(e){return this.gpuDataManager.create(e).id}free(e){return this.gpuDataManager.release(e)}createKernel(e,t,i,r){let n=tf.get(e);if(!n)throw new Error(`kernel not implemented: ${e}`);let o={kernelType:e,kernelName:r,kernelEntry:n[0],attributes:[n[1],i]};this.kernels.set(t,o)}releaseKernel(e){let t=this.kernelPersistentData.get(e);if(t){for(let i of t)this.gpuDataManager.release(i.id);this.kernelPersistentData.delete(e)}this.kernelCustomData.delete(e),this.kernels.delete(e)}computeKernel(e,t,i){let r=this.kernels.get(e);if(!r)throw new Error(`kernel not created: ${e}`);let n=r.kernelType,o=r.kernelName,s=r.kernelEntry,l=r.attributes;if(this.currentKernelId!==null)throw new Error(`kernel "[${n}] ${o}" is not allowed to be called recursively`);this.currentKernelId=e,l[0]&&(l[1]=l[0](l[1]),l[0]=void 0),he("info",()=>`[WebGPU] Start to run kernel "[${n}] ${o}"...`);let d=this.env.debug;this.temporaryData=[];try{return d&&this.device.pushErrorScope("validation"),s(t,l[1]),0}catch(c){return i.push(Promise.resolve(`[WebGPU] Kernel "[${n}] ${o}" failed. ${c}`)),1}finally{d&&i.push(this.device.popErrorScope().then(c=>c?`GPU validation error for kernel "[${n}] ${o}": ${c.message}`:null));for(let c of this.temporaryData)this.gpuDataManager.release(c.id);this.temporaryData=[],this.currentKernelId=null}}registerBuffer(e,t,i,r){let n=this.sessionExternalDataMapping.get(e);n||(n=new Map,this.sessionExternalDataMapping.set(e,n));let o=n.get(t),s=this.gpuDataManager.registerExternalBuffer(i,r,o);return n.set(t,[s,i]),s}unregisterBuffers(e){let t=this.sessionExternalDataMapping.get(e);t&&(t.forEach(i=>this.gpuDataManager.unregisterExternalBuffer(i[0])),this.sessionExternalDataMapping.delete(e))}getBuffer(e){let t=this.gpuDataManager.get(e);if(!t)throw new Error(`no GPU data for buffer: ${e}`);return t.buffer}createDownloader(e,t,i){return async()=>{let r=await ca(this,e,t);return Ma(r.buffer,i)}}writeTimestamp(e){this.queryType==="inside-passes"&&this.computePassEncoder.writeTimestamp(this.querySet,e)}setQueryType(){this.queryType="none",(this.env.webgpu.profiling?.mode==="default"||(typeof this.env.trace>"u"?this.env.wasm.trace:this.env.trace))&&(this.device.features.has("chromium-experimental-timestamp-query-inside-passes")?this.queryType="inside-passes":this.device.features.has("timestamp-query")&&(this.queryType="at-passes"),this.queryType!=="none"&&typeof this.querySet>"u"&&(this.querySet=this.device.createQuerySet({type:"timestamp",count:this.maxDispatchNumber*2}),this.queryResolveBuffer=this.device.createBuffer({size:this.maxDispatchNumber*2*8,usage:GPUBufferUsage.COPY_SRC|GPUBufferUsage.QUERY_RESOLVE})))}captureBegin(){he("info","captureBegin"),this.capturedCommandList.get(this.currentSessionId)||this.capturedCommandList.set(this.currentSessionId,[]),this.capturedPendingKernels.get(this.currentSessionId)||this.capturedPendingKernels.set(this.currentSessionId,[]),this.flush(),this.sessionStatus="capturing"}captureEnd(){he("info","captureEnd"),this.flush(),this.sessionStatus="default"}replay(){he("info","replay"),this.sessionStatus="replaying";let e=this.capturedCommandList.get(this.currentSessionId),t=this.capturedPendingKernels.get(this.currentSessionId),i=e.length;this.pendingKernels=[];for(let r=0;r<i;r++){let n=this.getComputePassEncoder(),o=e[r];this.writeTimestamp(this.pendingDispatchNumber*2),n.setPipeline(o.computePipeline),n.setBindGroup(0,o.bindGroup),n.dispatchWorkgroups(...o.dispatchGroup),this.writeTimestamp(this.pendingDispatchNumber*2+1),this.pendingDispatchNumber++,this.queryType!=="none"&&this.pendingKernels.push(t[r]),(this.pendingDispatchNumber>=this.maxDispatchNumber||this.queryType==="at-passes")&&this.endComputePass(),this.pendingDispatchNumber>=this.maxDispatchNumber&&this.flush()}this.flush(),this.sessionStatus="default"}onCreateSession(){this.gpuDataManager.onCreateSession()}onReleaseSession(e){this.unregisterBuffers(e),this.capturedCommandList.has(e)&&this.capturedCommandList.delete(e),this.capturedPendingKernels.has(e)&&this.capturedPendingKernels.delete(e),this.gpuDataManager.onReleaseSession(e)}onRunStart(e){this.currentSessionId=e,this.setQueryType()}}}),Od,aa,Rd,na,sa,oa,Bd,nf,t0=V(()=>{"use strict";st(),Od=1,aa=()=>Od++,Rd=new Map([["float32",32],["float16",16],["int32",32],["uint32",32],["int64",64],["uint64",64],["int8",8],["uint8",8],["int4",4],["uint4",4]]),na=(e,t)=>{let i=Rd.get(e);if(!i)throw new Error("Unsupported data type.");return t.length>0?Math.ceil(t.reduce((r,n)=>r*n)*i/8):0},sa=class{constructor(e){this.sessionId=e.sessionId,this.mlContext=e.context,this.mlTensor=e.tensor,this.dataType=e.dataType,this.tensorShape=e.shape}get tensor(){return this.mlTensor}get type(){return this.dataType}get shape(){return this.tensorShape}get byteLength(){return na(this.dataType,this.tensorShape)}destroy(){he("verbose",()=>"[WebNN] TensorWrapper.destroy"),this.mlTensor.destroy()}write(e){this.mlContext.writeTensor(this.mlTensor,e)}async read(e){return e?this.mlContext.readTensor(this.mlTensor,e):this.mlContext.readTensor(this.mlTensor)}canReuseTensor(e,t,i){return this.mlContext===e&&this.dataType===t&&this.tensorShape.length===i.length&&this.tensorShape.every((r,n)=>r===i[n])}},oa=class{constructor(e,t){this.tensorManager=e,this.wrapper=t}get tensorWrapper(){return this.wrapper}releaseTensor(){this.tensorWrapper&&(this.tensorManager.releaseTensor(this.tensorWrapper),this.wrapper=void 0)}async ensureTensor(e,t,i,r){let n=this.tensorManager.getMLContext(e);if(this.wrapper){if(this.wrapper.canReuseTensor(n,t,i))return this.wrapper.tensor;if(r){if(this.wrapper.byteLength!==na(t,i))throw new Error("Unable to copy data to tensor with different size.");this.activeUpload=new Uint8Array(await this.wrapper.read())}this.tensorManager.releaseTensor(this.wrapper)}let o=typeof MLTensorUsage>"u"?void 0:MLTensorUsage.READ|MLTensorUsage.WRITE;return this.wrapper=await this.tensorManager.getCachedTensor(e,t,i,o,!0,!0),r&&this.activeUpload&&(this.wrapper.write(this.activeUpload),this.activeUpload=void 0),this.wrapper.tensor}upload(e){if(this.wrapper)if(e.byteLength===this.wrapper.byteLength){this.wrapper.write(e);return}else he("verbose",()=>"Data size does not match tensor size. Releasing tensor."),this.releaseTensor();this.activeUpload?this.activeUpload.set(e):this.activeUpload=new Uint8Array(e)}async download(e){if(this.activeUpload)if(e){e instanceof ArrayBuffer?new Uint8Array(e).set(this.activeUpload):new Uint8Array(e.buffer,e.byteOffset,e.byteLength).set(this.activeUpload);return}else return this.activeUpload.buffer;if(!this.wrapper)throw new Error("Tensor has not been created.");return e?this.wrapper.read(e):this.wrapper.read()}},Bd=class{constructor(e){this.backend=e,this.tensorTrackersById=new Map,this.freeTensors=[],this.externalTensors=new Set}getMLContext(e){let t=this.backend.getMLContext(e);if(!t)throw new Error("MLContext not found for session.");return t}reserveTensorId(){let e=aa();return this.tensorTrackersById.set(e,new oa(this)),e}releaseTensorId(e){let t=this.tensorTrackersById.get(e);t&&(this.tensorTrackersById.delete(e),t.tensorWrapper&&this.releaseTensor(t.tensorWrapper))}async ensureTensor(e,t,i,r,n){he("verbose",()=>`[WebNN] TensorManager.ensureTensor {tensorId: ${t}, dataType: ${i}, shape: ${r}, copyOld: ${n}}`);let o=this.tensorTrackersById.get(t);if(!o)throw new Error("Tensor not found.");return o.ensureTensor(e,i,r,n)}upload(e,t){let i=this.tensorTrackersById.get(e);if(!i)throw new Error("Tensor not found.");i.upload(t)}async download(e,t){he("verbose",()=>`[WebNN] TensorManager.download {tensorId: ${e}, dstBuffer: ${t?.byteLength}}`);let i=this.tensorTrackersById.get(e);if(!i)throw new Error("Tensor not found.");return i.download(t)}releaseTensorsForSession(e){for(let t of this.freeTensors)t.sessionId===e&&t.destroy();this.freeTensors=this.freeTensors.filter(t=>t.sessionId!==e)}registerTensor(e,t,i,r){let n=this.getMLContext(e),o=aa(),s=new sa({sessionId:e,context:n,tensor:t,dataType:i,shape:r});return this.tensorTrackersById.set(o,new oa(this,s)),this.externalTensors.add(s),o}async getCachedTensor(e,t,i,r,n,o){let s=this.getMLContext(e);for(let[d,c]of this.freeTensors.entries())if(c.canReuseTensor(s,t,i)){he("verbose",()=>`[WebNN] Reusing tensor {dataType: ${t}, shape: ${i}}`);let m=this.freeTensors.splice(d,1)[0];return m.sessionId=e,m}he("verbose",()=>`[WebNN] MLContext.createTensor {dataType: ${t}, shape: ${i}}`);let l=await s.createTensor({dataType:t,shape:i,dimensions:i,usage:r,writable:n,readable:o});return new sa({sessionId:e,context:s,tensor:l,dataType:t,shape:i})}releaseTensor(e){this.externalTensors.has(e)&&this.externalTensors.delete(e),this.freeTensors.push(e)}},nf=(...e)=>new Bd(...e)}),Ar,Nd,sf,r0=V(()=>{"use strict";ie(),Et(),mp(),t0(),st(),Ar=new Map([[1,"float32"],[10,"float16"],[6,"int32"],[12,"uint32"],[7,"int64"],[13,"uint64"],[22,"int4"],[21,"uint4"],[3,"int8"],[2,"uint8"],[9,"uint8"]]),Nd=(e,t)=>{if(e===t)return!0;if(e===void 0||t===void 0)return!1;let i=Object.keys(e).sort(),r=Object.keys(t).sort();return i.length===r.length&&i.every((n,o)=>n===r[o]&&e[n]===t[n])},sf=class{constructor(e){this.tensorManager=nf(this),this.mlContextBySessionId=new Map,this.sessionIdsByMLContext=new Map,this.mlContextCache=[],this.sessionGraphInputs=new Map,this.temporaryGraphInputs=[],this.temporarySessionTensorIds=new Map,Na(e.logLevel,!!e.debug)}get currentSessionId(){if(this.activeSessionId===void 0)throw new Error("No active session");return this.activeSessionId}onRunStart(e){he("verbose",()=>`[WebNN] onRunStart {sessionId: ${e}}`),this.activeSessionId=e}onRunEnd(e){he("verbose",()=>`[WebNN] onRunEnd {sessionId: ${e}}`);let t=this.temporarySessionTensorIds.get(e);if(t){for(let i of t)he("verbose",()=>`[WebNN] releasing temporary tensor {tensorId: ${i}}`),this.tensorManager.releaseTensorId(i);this.temporarySessionTensorIds.delete(e),this.activeSessionId=void 0}}async createMLContext(e){if(e instanceof GPUDevice){let i=this.mlContextCache.findIndex(r=>r.gpuDevice===e);if(i!==-1)return this.mlContextCache[i].mlContext;{let r=await navigator.ml.createContext(e);return this.mlContextCache.push({gpuDevice:e,mlContext:r}),r}}else if(e===void 0){let i=this.mlContextCache.findIndex(r=>r.options===void 0&&r.gpuDevice===void 0);if(i!==-1)return this.mlContextCache[i].mlContext;{let r=await navigator.ml.createContext();return this.mlContextCache.push({mlContext:r}),r}}let t=this.mlContextCache.findIndex(i=>Nd(i.options,e));if(t!==-1)return this.mlContextCache[t].mlContext;{let i=await navigator.ml.createContext(e);return this.mlContextCache.push({options:e,mlContext:i}),i}}registerMLContext(e,t){this.mlContextBySessionId.set(e,t);let i=this.sessionIdsByMLContext.get(t);i||(i=new Set,this.sessionIdsByMLContext.set(t,i)),i.add(e),this.temporaryGraphInputs.length>0&&(this.sessionGraphInputs.set(e,this.temporaryGraphInputs),this.temporaryGraphInputs=[])}onReleaseSession(e){this.sessionGraphInputs.delete(e);let t=this.mlContextBySessionId.get(e);if(!t)return;this.tensorManager.releaseTensorsForSession(e),this.mlContextBySessionId.delete(e);let i=this.sessionIdsByMLContext.get(t);if(i.delete(e),i.size===0){this.sessionIdsByMLContext.delete(t);let r=this.mlContextCache.findIndex(n=>n.mlContext===t);r!==-1&&this.mlContextCache.splice(r,1)}}getMLContext(e){return this.mlContextBySessionId.get(e)}reserveTensorId(){return this.tensorManager.reserveTensorId()}releaseTensorId(e){he("verbose",()=>`[WebNN] releaseTensorId {tensorId: ${e}}`),this.tensorManager.releaseTensorId(e)}async ensureTensor(e,t,i,r,n){let o=Ar.get(i);if(!o)throw new Error(`Unsupported ONNX data type: ${i}`);return this.tensorManager.ensureTensor(e??this.currentSessionId,t,o,r,n)}async createTemporaryTensor(e,t,i){he("verbose",()=>`[WebNN] createTemporaryTensor {onnxDataType: ${t}, shape: ${i}}`);let r=Ar.get(t);if(!r)throw new Error(`Unsupported ONNX data type: ${t}`);let n=this.tensorManager.reserveTensorId();await this.tensorManager.ensureTensor(e,n,r,i,!1);let o=this.temporarySessionTensorIds.get(e);return o?o.push(n):this.temporarySessionTensorIds.set(e,[n]),n}uploadTensor(e,t){if(!ke().shouldTransferToMLTensor)throw new Error("Trying to upload to a MLTensor while shouldTransferToMLTensor is false");he("verbose",()=>`[WebNN] uploadTensor {tensorId: ${e}, data: ${t.byteLength}}`),this.tensorManager.upload(e,t)}async downloadTensor(e,t){return this.tensorManager.download(e,t)}createMLTensorDownloader(e,t){return async()=>{let i=await this.tensorManager.download(e);return Ma(i,t)}}registerMLTensor(e,t,i,r){let n=Ar.get(i);if(!n)throw new Error(`Unsupported ONNX data type: ${i}`);let o=this.tensorManager.registerTensor(e,t,n,r);return he("verbose",()=>`[WebNN] registerMLTensor {tensor: ${t}, dataType: ${n}, dimensions: ${r}} -> {tensorId: ${o}}`),o}registerMLConstant(e,t,i,r,n,o){if(!o)throw new Error("External mounted files are not available.");let s=e;e.startsWith("./")&&(s=e.substring(2));let l=o.get(s);if(!l)throw new Error(`File with name ${s} not found in preloaded files.`);if(t+i>l.byteLength)throw new Error("Out of bounds: data offset and length exceed the external file data size.");let d=l.slice(t,t+i).buffer,c;switch(n.dataType){case"float32":c=new Float32Array(d);break;case"float16":c=new Uint16Array(d);break;case"int32":c=new Int32Array(d);break;case"uint32":c=new Uint32Array(d);break;case"int64":c=new BigInt64Array(d);break;case"uint64":c=new BigUint64Array(d);break;case"int8":c=new Int8Array(d);break;case"int4":case"uint4":case"uint8":c=new Uint8Array(d);break;default:throw new Error(`Unsupported data type: ${n.dataType} in creating WebNN Constant from external data.`)}return he("verbose",()=>`[WebNN] registerMLConstant {dataType: ${n.dataType}, shape: ${n.shape}}}`),r.constant(n,c)}registerGraphInput(e){this.temporaryGraphInputs.push(e)}isGraphInput(e,t){let i=this.sessionGraphInputs.get(e);return i?i.includes(t):!1}flush(){}}}),of={};ur(of,{init:()=>uf});var Or,Md,uf,i0=V(()=>{"use strict";ie(),e0(),st(),ue(),r0(),Or=class lf{constructor(t,i,r,n){this.module=t,this.dataType=i,this.data=r,this.dims=n}getFloat32Array(){if(this.dataType!==1)throw new Error("Invalid data type");let t=O.size(this.dims);return t===0?new Float32Array:new Float32Array(this.module.HEAP8.buffer,this.data,t)}getBigInt64Array(){if(this.dataType!==7)throw new Error("Invalid data type");let t=O.size(this.dims);return t===0?new BigInt64Array:new BigInt64Array(this.module.HEAP8.buffer,this.data,t)}getInt32Array(){if(this.dataType!==6)throw new Error("Invalid data type");let t=O.size(this.dims);return t===0?new Int32Array:new Int32Array(this.module.HEAP8.buffer,this.data,t)}getUint16Array(){if(this.dataType!==10&&this.dataType!==4)throw new Error("Invalid data type");let t=O.size(this.dims);return t===0?new Uint16Array:new Uint16Array(this.module.HEAP8.buffer,this.data,t)}reshape(t){if(O.size(t)!==O.size(this.dims))throw new Error("Invalid new shape");return new lf(this.module,this.dataType,this.data,t)}},Md=class{constructor(e,t,i){this.module=e,this.backend=t,this.customDataOffset=0,this.customDataSize=0,this.adapterInfo=t.adapterInfo,this.deviceInfo=t.deviceInfo;let r=e.PTR_SIZE,n=i/e.PTR_SIZE,o=r===4?"i32":"i64";this.opKernelContext=Number(e.getValue(r*n++,o));let s=Number(e.getValue(r*n++,o));this.outputCount=Number(e.getValue(r*n++,o)),this.customDataOffset=Number(e.getValue(r*n++,"*")),this.customDataSize=Number(e.getValue(r*n++,o));let l=[];for(let d=0;d<s;d++){let c=Number(e.getValue(r*n++,o)),m=Number(e.getValue(r*n++,"*")),g=Number(e.getValue(r*n++,o)),y=[];for(let w=0;w<g;w++)y.push(Number(e.getValue(r*n++,o)));l.push(new Or(e,c,m,y))}this.inputs=l}get kernelCustomData(){return this.backend.currentKernelCustomData}get customDataBuffer(){return this.module.HEAPU8.subarray(this.customDataOffset,this.customDataOffset+this.customDataSize)}compute(e,t){let i=t?.inputs?.map(s=>typeof s=="number"?this.inputs[s]:s)??this.inputs,r=t?.outputs??[],n=(s,l,d)=>new Or(this.module,l,this.output(s,d),d),o=(s,l)=>{let d=kt(s,l);if(!d)throw new Error(`Unsupported data type: ${s}`);let c=d>0?this.backend.gpuDataManager.create(d).id:0;return new Or(this.module,s,c,l)};return this.backend.run(e,i,r,n,o,this.outputCount)}output(e,t){let i=this.module.stackSave();try{let r=this.module.PTR_SIZE,n=r===4?"i32":"i64",o=this.module.stackAlloc((1+t.length)*r);this.module.setValue(o,t.length,n);for(let s=0;s<t.length;s++)this.module.setValue(o+r*(s+1),t[s],n);return this.module._JsepOutput(this.opKernelContext,e,o)}catch(r){throw new Error(`Failed to generate kernel's output[${e}] with dims [${t}]. If you are running with pre-allocated output, please make sure the output type/dims are correct. Error: ${r}`)}finally{this.module.stackRestore(i)}}},uf=async(e,t,i,r)=>{let n=t.jsepInit;if(!n)throw new Error("Failed to initialize JSEP. The WebAssembly module is not built with JSEP support.");if(e==="webgpu"){let o=new af;await o.initialize(i,r),n("webgpu",[o,s=>o.alloc(Number(s)),s=>o.free(s),(s,l,d,c=!1)=>{if(c)he("verbose",()=>`[WebGPU] jsepCopyGpuToGpu: src=${Number(s)}, dst=${Number(l)}, size=${Number(d)}`),o.memcpy(Number(s),Number(l));else{he("verbose",()=>`[WebGPU] jsepCopyCpuToGpu: dataOffset=${Number(s)}, gpuDataId=${Number(l)}, size=${Number(d)}`);let m=t.HEAPU8.subarray(Number(s>>>0),Number(s>>>0)+Number(d));o.upload(Number(l),m)}},async(s,l,d)=>{he("verbose",()=>`[WebGPU] jsepCopyGpuToCpu: gpuDataId=${s}, dataOffset=${l}, size=${d}`),await o.download(Number(s),()=>t.HEAPU8.subarray(Number(l)>>>0,Number(l+d)>>>0))},(s,l,d)=>o.createKernel(s,Number(l),d,t.UTF8ToString(t._JsepGetNodeName(Number(l)))),s=>o.releaseKernel(s),(s,l,d,c)=>{he("verbose",()=>`[WebGPU] jsepRun: sessionHandle=${d}, kernel=${s}, contextDataOffset=${l}`);let m=new Md(t,o,Number(l));return o.computeKernel(Number(s),m,c)},()=>o.captureBegin(),()=>o.captureEnd(),()=>o.replay()])}else{let o=new sf(i);n("webnn",[o,()=>o.reserveTensorId(),s=>o.releaseTensorId(s),async(s,l,d,c,m)=>o.ensureTensor(s,l,d,c,m),(s,l)=>{o.uploadTensor(s,l)},async(s,l)=>o.downloadTensor(s,l)])}}}),Dd,ja,Ka,ht,Pd,Gr,Qa,Za,ua,Xa,Ya,Ja,df=V(()=>{"use strict";oy(),uy(),ie(),Et(),za(),fp(),Dd=(e,t)=>{ke()._OrtInit(e,t)!==0&&me("Can't initialize onnxruntime.")},ja=async e=>{Dd(e.wasm.numThreads,Wr(e.logLevel))},Ka=async(e,t)=>{{let i=(i0(),Dr(of)).init;if(t==="webgpu"){if(typeof navigator>"u"||!navigator.gpu)throw new Error("WebGPU is not supported in current environment");let r=e.webgpu.adapter;if(r){if(typeof r.limits!="object"||typeof r.features!="object"||typeof r.requestDevice!="function")throw new Error("Invalid GPU adapter set in `env.webgpu.adapter`. It must be a GPUAdapter object.")}else{let n=e.webgpu.powerPreference;if(n!==void 0&&n!=="low-power"&&n!=="high-performance")throw new Error(`Invalid powerPreference setting: "${n}"`);let o=e.webgpu.forceFallbackAdapter;if(o!==void 0&&typeof o!="boolean")throw new Error(`Invalid forceFallbackAdapter setting: "${o}"`);if(r=await navigator.gpu.requestAdapter({powerPreference:n,forceFallbackAdapter:o}),!r)throw new Error('Failed to get GPU adapter. You may need to enable flag "--enable-unsafe-webgpu" if you are using Chrome.')}await i("webgpu",ke(),e,r)}if(t==="webnn"){if(typeof navigator>"u"||!navigator.ml)throw new Error("WebNN is not supported in current environment");await i("webnn",ke(),e)}}},ht=new Map,Pd=e=>{let t=ke(),i=t.stackSave();try{let r=t.PTR_SIZE,n=t.stackAlloc(2*r);t._OrtGetInputOutputCount(e,n,n+r)!==0&&me("Can't get session input/output count.");let o=r===4?"i32":"i64";return[Number(t.getValue(n,o)),Number(t.getValue(n+r,o))]}finally{t.stackRestore(i)}},Gr=e=>{let t=ke(),i=t._malloc(e.byteLength);if(i===0)throw new Error(`Can't create a session. failed to allocate a buffer of size ${e.byteLength}.`);return t.HEAPU8.set(e,i),[i,e.byteLength]},Qa=async(e,t)=>{let i,r,n=ke();Array.isArray(e)?[i,r]=e:e.buffer===n.HEAPU8.buffer?[i,r]=[e.byteOffset,e.byteLength]:[i,r]=Gr(e);let o=0,s=0,l=0,d=[],c=[],m=[];try{if([s,d]=hp(t),t?.externalData&&n.mountExternalData){let b=[];for(let k of t.externalData){let C=typeof k=="string"?k:k.path;b.push(Ba(typeof k=="string"?k:k.data).then(I=>{n.mountExternalData(C,I)}))}await Promise.all(b)}for(let b of t?.executionProviders??[])if((typeof b=="string"?b:b.name)==="webnn"){if(n.shouldTransferToMLTensor=!1,typeof b!="string"){let k=b,C=k?.context,I=k?.gpuDevice,E=k?.deviceType,z=k?.powerPreference;C?n.currentContext=C:I?n.currentContext=await n.jsepCreateMLContext(I):n.currentContext=await n.jsepCreateMLContext({deviceType:E,powerPreference:z})}else n.currentContext=await n.jsepCreateMLContext();break}o=await n._OrtCreateSession(i,r,s),o===0&&me("Can't create a session."),n.jsepOnCreateSession?.(),n.currentContext&&(n.jsepRegisterMLContext(o,n.currentContext),n.currentContext=void 0,n.shouldTransferToMLTensor=!0);let[g,y]=Pd(o),w=!!t?.enableGraphCapture,_=[],$=[],S=[];for(let b=0;b<g;b++){let k=n._OrtGetInputName(o,b);k===0&&me("Can't get an input name."),c.push(k),_.push(n.UTF8ToString(k))}for(let b=0;b<y;b++){let k=n._OrtGetOutputName(o,b);k===0&&me("Can't get an output name."),m.push(k);let C=n.UTF8ToString(k);$.push(C);{if(w&&t?.preferredOutputLocation===void 0){S.push("gpu-buffer");continue}let I=typeof t?.preferredOutputLocation=="string"?t.preferredOutputLocation:t?.preferredOutputLocation?.[C]??"cpu";if(I!=="cpu"&&I!=="cpu-pinned"&&I!=="gpu-buffer"&&I!=="ml-tensor")throw new Error(`Not supported preferred output location: ${I}.`);if(w&&I!=="gpu-buffer")throw new Error(`Not supported preferred output location: ${I}. Only 'gpu-buffer' location is supported when enableGraphCapture is true.`);S.push(I)}}let v=null;return S.some(b=>b==="gpu-buffer"||b==="ml-tensor")&&(l=n._OrtCreateBinding(o),l===0&&me("Can't create IO binding."),v={handle:l,outputPreferredLocations:S,outputPreferredLocationsEncoded:S.map(b=>pa(b))}),ht.set(o,[o,c,m,v,w,!1]),[o,_,$]}catch(g){throw c.forEach(y=>n._OrtFree(y)),m.forEach(y=>n._OrtFree(y)),l!==0&&n._OrtReleaseBinding(l)!==0&&me("Can't release IO binding."),o!==0&&n._OrtReleaseSession(o)!==0&&me("Can't release session."),g}finally{n._free(i),s!==0&&n._OrtReleaseSessionOptions(s)!==0&&me("Can't release session options."),d.forEach(g=>n._free(g)),n.unmountExternalData?.()}},Za=e=>{let t=ke(),i=ht.get(e);if(!i)throw new Error(`cannot release session. invalid session id: ${e}`);let[r,n,o,s,l]=i;s&&(l&&t._OrtClearBoundOutputs(s.handle)!==0&&me("Can't clear bound outputs."),t._OrtReleaseBinding(s.handle)!==0&&me("Can't release IO binding.")),t.jsepOnReleaseSession?.(e),n.forEach(d=>t._OrtFree(d)),o.forEach(d=>t._OrtFree(d)),t._OrtReleaseSession(r)!==0&&me("Can't release session."),ht.delete(e)},ua=async(e,t,i,r,n,o=!1)=>{if(!e){t.push(0);return}let s=ke(),l=s.PTR_SIZE,d=e[0],c=e[1],m=e[3],g=m,y,w;if(d==="string"&&(m==="gpu-buffer"||m==="ml-tensor"))throw new Error("String tensor is not supported on GPU.");if(o&&m!=="gpu-buffer")throw new Error(`External buffer must be provided for input/output index ${n} when enableGraphCapture is true.`);if(m==="gpu-buffer"){let S=e[2].gpuBuffer;w=kt(Mt(d),c);let v=s.jsepRegisterBuffer;if(!v)throw new Error('Tensor location "gpu-buffer" is not supported without using WebGPU.');y=v(r,n,S,w)}else if(m==="ml-tensor"){let S=e[2].mlTensor;w=kt(Mt(d),c);let v=s.jsepRegisterMLTensor;if(!v)throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');y=v(r,S,Mt(d),c)}else{let S=e[2];if(Array.isArray(S)){w=l*S.length,y=s._malloc(w),i.push(y);for(let v=0;v<S.length;v++){if(typeof S[v]!="string")throw new TypeError(`tensor data at index ${v} is not a string`);s.setValue(y+v*l,Ee(S[v],i),"*")}}else{let v=s.jsepIsGraphInput;if(d!=="string"&&v){let b=s._OrtGetInputName(r,n),k=s.UTF8ToString(b);if(v(r,k)){let C=Mt(d);w=kt(C,c),g="ml-tensor";let I=s.jsepCreateTemporaryTensor,E=s.jsepUploadTensor;if(!I||!E)throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');let z=await I(r,C,c);E(z,new Uint8Array(S.buffer,S.byteOffset,S.byteLength)),y=z}else w=S.byteLength,y=s._malloc(w),i.push(y),s.HEAPU8.set(new Uint8Array(S.buffer,S.byteOffset,w),y)}else w=S.byteLength,y=s._malloc(w),i.push(y),s.HEAPU8.set(new Uint8Array(S.buffer,S.byteOffset,w),y)}}let _=s.stackSave(),$=s.stackAlloc(4*c.length);try{c.forEach((v,b)=>s.setValue($+b*l,v,l===4?"i32":"i64"));let S=s._OrtCreateTensor(Mt(d),y,w,$,c.length,pa(g));S===0&&me(`Can't create tensor for input/output. session=${r}, index=${n}.`),t.push(S)}finally{s.stackRestore(_)}},Xa=async(e,t,i,r,n,o)=>{let s=ke(),l=s.PTR_SIZE,d=ht.get(e);if(!d)throw new Error(`cannot run inference. invalid session id: ${e}`);let c=d[0],m=d[1],g=d[2],y=d[3],w=d[4],_=d[5],$=t.length,S=r.length,v=0,b=[],k=[],C=[],I=[],E=s.stackSave(),z=s.stackAlloc($*l),M=s.stackAlloc($*l),W=s.stackAlloc(S*l),H=s.stackAlloc(S*l);try{[v,b]=cp(o);for(let P=0;P<$;P++)await ua(i[P],k,I,e,t[P],w);for(let P=0;P<S;P++)await ua(n[P],C,I,e,$+r[P],w);for(let P=0;P<$;P++)s.setValue(z+P*l,k[P],"*"),s.setValue(M+P*l,m[t[P]],"*");for(let P=0;P<S;P++)s.setValue(W+P*l,C[P],"*"),s.setValue(H+P*l,g[r[P]],"*");if(y&&!_){let{handle:P,outputPreferredLocations:j,outputPreferredLocationsEncoded:re}=y;if(m.length!==$)throw new Error(`input count from feeds (${$}) is expected to be always equal to model's input count (${m.length}).`);for(let F=0;F<$;F++){let de=t[F];await s._OrtBindInput(P,m[de],k[F])!==0&&me(`Can't bind input[${F}] for session=${e}.`)}for(let F=0;F<S;F++){let de=r[F];n[F]?.[3]?s._OrtBindOutput(P,g[de],C[F],0)!==0&&me(`Can't bind pre-allocated output[${F}] for session=${e}.`):s._OrtBindOutput(P,g[de],0,re[de])!==0&&me(`Can't bind output[${F}] to ${j[F]} for session=${e}.`)}ht.set(e,[c,m,g,y,w,!0])}s.jsepOnRunStart?.(c);let Y;y?Y=await s._OrtRunWithBinding(c,y.handle,S,W,v):Y=await s._OrtRun(c,M,z,$,H,S,W,v),Y!==0&&me("failed to call OrtRun().");let te=[];for(let P=0;P<S;P++){let j=Number(s.getValue(W+P*l,"*"));if(j===C[P]){te.push(n[P]);continue}let re=s.stackSave(),F=s.stackAlloc(4*l),de=!1,pe,K=0;try{s._OrtGetTensorData(j,F,F+l,F+2*l,F+3*l)!==0&&me(`Can't access output tensor data on index ${P}.`);let ce=l===4?"i32":"i64",U=Number(s.getValue(F,ce));K=s.getValue(F+l,"*");let L=s.getValue(F+l*2,"*"),B=Number(s.getValue(F+l*3,ce)),ee=[];for(let Ie=0;Ie<B;Ie++)ee.push(Number(s.getValue(L+Ie*l,ce)));s._OrtFree(L)!==0&&me("Can't free memory for tensor dims.");let ve=ee.reduce((Ie,xe)=>Ie*xe,1);pe=St(U);let Re=y?.outputPreferredLocations[r[P]];if(pe==="string"){if(Re==="gpu-buffer"||Re==="ml-tensor")throw new Error("String tensor is not supported on GPU.");let Ie=[];for(let xe=0;xe<ve;xe++){let tt=s.getValue(K+xe*l,"*"),Oe=s.getValue(K+(xe+1)*l,"*"),lr=xe===ve-1?void 0:Oe-tt;Ie.push(s.UTF8ToString(tt,lr))}te.push([pe,ee,Ie,"cpu"])}else if(Re==="gpu-buffer"&&ve>0){let Ie=s.jsepGetBuffer;if(!Ie)throw new Error('preferredLocation "gpu-buffer" is not supported without using WebGPU.');let xe=Ie(K),tt=kt(U,ve);if(tt===void 0||!Oa(pe))throw new Error(`Unsupported data type: ${pe}`);de=!0,te.push([pe,ee,{gpuBuffer:xe,download:s.jsepCreateDownloader(xe,tt,pe),dispose:()=>{s._OrtReleaseTensor(j)!==0&&me("Can't release tensor.")}},"gpu-buffer"])}else if(Re==="ml-tensor"&&ve>0){let Ie=s.jsepEnsureTensor;if(!Ie)throw new Error('preferredLocation "ml-tensor" is not supported without using WebNN.');if(kt(U,ve)===void 0||!Ra(pe))throw new Error(`Unsupported data type: ${pe}`);let xe=await Ie(e,K,U,ee,!1);de=!0,te.push([pe,ee,{mlTensor:xe,download:s.jsepCreateMLTensorDownloader(K,pe),dispose:()=>{s.jsepReleaseTensorId(K),s._OrtReleaseTensor(j)}},"ml-tensor"])}else{let Ie=Aa(pe),xe=new Ie(ve);new Uint8Array(xe.buffer,xe.byteOffset,xe.byteLength).set(s.HEAPU8.subarray(K,K+xe.byteLength)),te.push([pe,ee,xe,"cpu"])}}finally{s.stackRestore(re),pe==="string"&&K&&s._free(K),de||s._OrtReleaseTensor(j),s.jsepOnRunEnd?.(c)}}return y&&!w&&(s._OrtClearBoundOutputs(y.handle)!==0&&me("Can't clear bound outputs."),ht.set(e,[c,m,g,y,w,!1])),te}finally{s.stackRestore(E),k.forEach(Y=>s._OrtReleaseTensor(Y)),C.forEach(Y=>s._OrtReleaseTensor(Y)),I.forEach(Y=>s._free(Y)),v!==0&&s._OrtReleaseRunOptions(v),b.forEach(Y=>s._free(Y))}},Ya=e=>{let t=ke(),i=ht.get(e);if(!i)throw new Error("invalid session id");let r=i[0],n=t._OrtEndProfiling(r);n===0&&me("Can't get an profile file name."),t._OrtFree(n)},Ja=e=>{let t=[];for(let i of e){let r=i[2];!Array.isArray(r)&&"buffer"in r&&t.push(r.buffer)}return t}}),ft,We,Nt,er,tr,Rr,la,Br,$t,vt,Ud,pf,cf,hf,ff,mf,gf,yf,_f=V(()=>{"use strict";Qe(),df(),Et(),Ia(),ft=()=>!!ye.wasm.proxy&&typeof document<"u",Nt=!1,er=!1,tr=!1,Br=new Map,$t=(e,t)=>{let i=Br.get(e);i?i.push(t):Br.set(e,[t])},vt=()=>{if(Nt||!er||tr||!We)throw new Error("worker not ready")},Ud=e=>{switch(e.data.type){case"init-wasm":Nt=!1,e.data.err?(tr=!0,la[1](e.data.err)):(er=!0,la[0]()),Rr&&(URL.revokeObjectURL(Rr),Rr=void 0);break;case"init-ep":case"copy-from":case"create":case"release":case"run":case"end-profiling":{let t=Br.get(e.data.type);e.data.err?t.shift()[1](e.data.err):t.shift()[0](e.data.out);break}default:}},pf=async()=>{if(!er){if(Nt)throw new Error("multiple calls to 'initWasm()' detected.");if(tr)throw new Error("previous call to 'initWasm()' failed.");if(Nt=!0,ft())return new Promise((e,t)=>{We?.terminate(),dp().then(([i,r])=>{try{We=r,We.onerror=o=>t(o),We.onmessage=Ud,la=[e,t];let n={type:"init-wasm",in:ye};!n.in.wasm.wasmPaths&&(i||import.meta.url?.startsWith("file:"))&&(n.in.wasm.wasmPaths={wasm:new URL("ort-wasm-simd-threaded.jsep.wasm",import.meta.url).href}),We.postMessage(n),Rr=i}catch(n){t(n)}},t)});try{await Ea(ye.wasm),await ja(ye),er=!0}catch(e){throw tr=!0,e}finally{Nt=!1}}},cf=async e=>{if(ft())return vt(),new Promise((t,i)=>{$t("init-ep",[t,i]);let r={type:"init-ep",in:{epName:e,env:ye}};We.postMessage(r)});await Ka(ye,e)},hf=async e=>ft()?(vt(),new Promise((t,i)=>{$t("copy-from",[t,i]);let r={type:"copy-from",in:{buffer:e}};We.postMessage(r,[e.buffer])})):Gr(e),ff=async(e,t)=>{if(ft()){if(t?.preferredOutputLocation)throw new Error('session option "preferredOutputLocation" is not supported for proxy.');return vt(),new Promise((i,r)=>{$t("create",[i,r]);let n={type:"create",in:{model:e,options:{...t}}},o=[];e instanceof Uint8Array&&o.push(e.buffer),We.postMessage(n,o)})}else return Qa(e,t)},mf=async e=>{if(ft())return vt(),new Promise((t,i)=>{$t("release",[t,i]);let r={type:"release",in:e};We.postMessage(r)});Za(e)},gf=async(e,t,i,r,n,o)=>{if(ft()){if(i.some(s=>s[3]!=="cpu"))throw new Error("input tensor on GPU is not supported for proxy.");if(n.some(s=>s))throw new Error("pre-allocated output tensor is not supported for proxy.");return vt(),new Promise((s,l)=>{$t("run",[s,l]);let d=i,c={type:"run",in:{sessionId:e,inputIndices:t,inputs:d,outputIndices:r,options:o}};We.postMessage(c,Ja(d))})}else return Xa(e,t,i,r,n,o)},yf=async e=>{if(ft())return vt(),new Promise((t,i)=>{$t("end-profiling",[t,i]);let r={type:"end-profiling",in:e};We.postMessage(r)});Ya(e)}}),da,Wd,wf,a0=V(()=>{"use strict";Qe(),_f(),ie(),Ca(),fp(),da=(e,t)=>{switch(e.location){case"cpu":return[e.type,e.dims,e.data,"cpu"];case"gpu-buffer":return[e.type,e.dims,{gpuBuffer:e.gpuBuffer},"gpu-buffer"];case"ml-tensor":return[e.type,e.dims,{mlTensor:e.mlTensor},"ml-tensor"];default:throw new Error(`invalid data location: ${e.location} for ${t()}`)}},Wd=e=>{switch(e[3]){case"cpu":return new Ve(e[0],e[2],e[1]);case"gpu-buffer":{let t=e[0];if(!Oa(t))throw new Error(`not supported data type: ${t} for deserializing GPU tensor`);let{gpuBuffer:i,download:r,dispose:n}=e[2];return Ve.fromGpuBuffer(i,{dataType:t,dims:e[1],download:r,dispose:n})}case"ml-tensor":{let t=e[0];if(!Ra(t))throw new Error(`not supported data type: ${t} for deserializing MLTensor tensor`);let{mlTensor:i,download:r,dispose:n}=e[2];return Ve.fromMLTensor(i,{dataType:t,dims:e[1],download:r,dispose:n})}default:throw new Error(`invalid data location: ${e[3]}`)}},wf=class{async fetchModelAndCopyToWasmMemory(e){return hf(await Ba(e))}async loadModel(e,t){et();let i;typeof e=="string"?i=await this.fetchModelAndCopyToWasmMemory(e):i=e,[this.sessionId,this.inputNames,this.outputNames]=await ff(i,t),Ke()}async dispose(){return mf(this.sessionId)}async run(e,t,i){et();let r=[],n=[];Object.entries(e).forEach(g=>{let y=g[0],w=g[1],_=this.inputNames.indexOf(y);if(_===-1)throw new Error(`invalid input '${y}'`);r.push(w),n.push(_)});let o=[],s=[];Object.entries(t).forEach(g=>{let y=g[0],w=g[1],_=this.outputNames.indexOf(y);if(_===-1)throw new Error(`invalid output '${y}'`);o.push(w),s.push(_)});let l=r.map((g,y)=>da(g,()=>`input "${this.inputNames[n[y]]}"`)),d=o.map((g,y)=>g?da(g,()=>`output "${this.outputNames[s[y]]}"`):null),c=await gf(this.sessionId,n,l,s,d,i),m={};for(let g=0;g<c.length;g++)m[this.outputNames[s[g]]]=o[g]??Wd(c[g]);return Ke(),m}startProfiling(){}endProfiling(){yf(this.sessionId)}}}),bf={};ur(bf,{OnnxruntimeWebAssemblyBackend:()=>Sa,initializeFlags:()=>xa,wasmBackend:()=>$f});var xa,Sa,$f,n0=V(()=>{"use strict";Qe(),_f(),a0(),xa=()=>{if((typeof ye.wasm.initTimeout!="number"||ye.wasm.initTimeout<0)&&(ye.wasm.initTimeout=0),ye.wasm.simd===!1&&console.warn('Deprecated property "env.wasm.simd" is set to false. non-SIMD build is no longer provided, and this setting will be ignored.'),typeof ye.wasm.proxy!="boolean"&&(ye.wasm.proxy=!1),typeof ye.wasm.trace!="boolean"&&(ye.wasm.trace=!1),typeof ye.wasm.numThreads!="number"||!Number.isInteger(ye.wasm.numThreads)||ye.wasm.numThreads<=0)if(typeof self<"u"&&!self.crossOriginIsolated)ye.wasm.numThreads=1;else{let e=typeof navigator>"u"?Lg("node:os").cpus().length:navigator.hardwareConcurrency;ye.wasm.numThreads=Math.min(4,Math.ceil((e||1)/2))}},Sa=class{async init(e){xa(),await pf(),await cf(e)}async createInferenceSessionHandler(e,t){let i=new wf;return await i.loadModel(e,t),Promise.resolve(i)}},$f=new Sa});Qe();Qe();Qe();var s0="1.21.0";{let e=(n0(),Dr(bf)).wasmBackend;Dt("webgpu",e,5),Dt("webnn",e,5),Dt("cpu",e,10),Dt("wasm",e,10)}Object.defineProperty(ye.versions,"web",{value:s0,enumerable:!0});ye.wasm.wasmPaths="https://cdn.jsdelivr.net/npm/onnxruntime-web@1.21.0/dist/";ye.wasm.numThreads=1;var At=null,en=null;async function u0(e){if(At)return{cached:!0};let t=performance.now(),i=await fetch("/u2netp.onnx"),r=Number(i.headers.get("content-length")||0),n=i.body.getReader(),o=[],s=0;for(;;){let{done:c,value:m}=await n.read();if(c)break;o.push(m),s+=m.length,e&&e(s,r)}let l=new Uint8Array(s),d=0;for(let c of o)l.set(c,d),d+=c.length;return At=await Hr.create(l,{executionProviders:["wasm"]}),en=At.inputNames[0],{cached:!1,bytes:s,downloadMs:Math.round(performance.now()-t),input:en,outputs:At.outputNames}}async function R0(e){At||await u0();let t=320,i=document.createElement("canvas");i.width=t,i.height=t;let r=i.getContext("2d");r.fillStyle="#ffffff",r.fillRect(0,0,t,t);let n=Math.min(t/e.width,t/e.height),o=e.width*n,s=e.height*n;r.drawImage(e,(t-o)/2,(t-s)/2,o,s);let l=r.getImageData(0,0,t,t).data,d=[.485,.456,.406],c=[.229,.224,.225],m=new Float32Array(3*t*t);for(let j=0;j<t*t;j++)for(let re=0;re<3;re++)m[re*t*t+j]=(l[j*4+re]/255-d[re])/c[re];let g=performance.now(),y=await At.run({[en]:new Ve("float32",m,[1,3,t,t])}),w=Math.round(performance.now()-g),_=At.outputNames[0],$=y[_].data,S=1/0,v=-1/0;for(let j=0;j<$.length;j++)$[j]<S&&(S=$[j]),$[j]>v&&(v=$[j]);let b=v-S||1,k=document.createElement("canvas");k.width=t,k.height=t;let C=k.getContext("2d"),I=C.createImageData(t,t);for(let j=0;j<t*t;j++){let re=Math.max(0,Math.min(1,($[j]-S)/b));I.data[j*4]=255,I.data[j*4+1]=255,I.data[j*4+2]=255,I.data[j*4+3]=Math.round(re*255)}C.putImageData(I,0,0);let E=document.createElement("canvas");E.width=e.width,E.height=e.height;let z=E.getContext("2d");z.drawImage(e,0,0);let M=document.createElement("canvas");M.width=e.width,M.height=e.height;let W=M.getContext("2d");W.imageSmoothingEnabled=!0,W.drawImage(k,(e.width-e.width*1)/2,0,e.width,e.height),W.clearRect(0,0,e.width,e.height);let H=(t-o)/2,Y=(t-s)/2;W.drawImage(k,H,Y,o,s,0,0,e.width,e.height);let te=W.getImageData(0,0,e.width,e.height),P=z.getImageData(0,0,e.width,e.height);for(let j=0;j<e.width*e.height;j++){let re=te.data[j*4+3]/255,F=re<.08?0:re>.92?1:(re-.08)/.84;P.data[j*4+3]=Math.round(F*255)}return z.putImageData(P,0,0),{canvas:E,runMs:w,maskMin:S,maskMax:v}}export{R0 as cutout,u0 as loadModel};
/*! Bundled license information:

onnxruntime-web/dist/ort.bundle.min.mjs:
  (*!
   * ONNX Runtime Web v1.21.0
   * Copyright (c) Microsoft Corporation. All rights reserved.
   * Licensed under the MIT License.
   *)

onnxruntime-web/dist/ort.bundle.min.mjs:
  (**
   * @license
   * Copyright 2021 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)
  (**
   * @license
   * Copyright 2020 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)
  (**
   * @license
   * Copyright 2019 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)
*/
