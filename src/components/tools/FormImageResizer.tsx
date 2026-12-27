import React, { useEffect, useRef, useState } from 'react';
import { Download, FileImage, RefreshCcw, Shield } from 'lucide-react';
import { bestJpeg, fitRect } from '../../lib/form-image.js';

const presets = {
  photo: [{label:'200 × 230 px · 20–50 KB',w:200,h:230,min:20,max:50},{label:'413 × 531 px · ≤50 KB',w:413,h:531,min:0,max:50},{label:'600 × 600 px · ≤100 KB',w:600,h:600,min:0,max:100}],
  signature: [{label:'140 × 60 px · 10–20 KB',w:140,h:60,min:10,max:20},{label:'200 × 80 px · ≤50 KB',w:200,h:80,min:0,max:50},{label:'600 × 200 px · ≤100 KB',w:600,h:200,min:0,max:100}]
};
const field = 'w-full rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-2 text-gray-900 dark:text-white';
export function FormImageResizer({kind}:{kind:'photo'|'signature'}) {
  const [options,setOptions]=useState(presets[kind][0]);
  const [mode,setMode]=useState<'crop'|'contain'>(kind==='photo'?'crop':'contain');
  const [position,setPosition]=useState({x:50,y:50});
  const [file,setFile]=useState<File|null>(null);
  const [source,setSource]=useState('');
  const [result,setResult]=useState<{url:string;size:number;w:number;h:number}|null>(null);
  const [error,setError]=useState('');
  const [busy,setBusy]=useState(false);
  const operation=useRef(0);
  useEffect(()=>{
    if (!file) {setSource('');return;}
    const url=URL.createObjectURL(file);setSource(url);
    return ()=>URL.revokeObjectURL(url);
  },[file]);
  useEffect(()=>()=>{if(result)URL.revokeObjectURL(result.url)},[result]);
  useEffect(()=>()=>{operation.current++},[]);
  const resetResult=()=>{operation.current++;setResult(null);setError('');setBusy(false)};
  const update=(key:'w'|'h'|'min'|'max',value:string)=>{resetResult();setOptions(o=>({...o,[key]:value===''?0:Number(value)}))};
  const select=(f?:File)=>{if(!f)return;resetResult();if(!['image/jpeg','image/png','image/webp'].includes(f.type)||f.size>20*1024*1024){setError('Choose a JPG, PNG or WebP image up to 20 MB.');setFile(null);return;}setFile(f)};
  function trySample() {
    const canvas=document.createElement('canvas');canvas.width=kind==='photo'?400:500;canvas.height=kind==='photo'?460:150;
    const c=canvas.getContext('2d');if(!c)return;
    c.fillStyle='white';c.fillRect(0,0,canvas.width,canvas.height);
    if(kind==='photo'){
      c.fillStyle='#dbeafe';c.fillRect(0,0,400,460);
      c.fillStyle='#2563eb';c.beginPath();c.arc(200,155,65,0,Math.PI*2);c.fill();c.fillRect(95,245,210,180);
    }else{
      c.strokeStyle='#1e293b';c.lineWidth=7;c.beginPath();c.moveTo(20,120);c.lineTo(100,25);c.lineTo(160,105);c.lineTo(245,45);c.lineTo(300,105);c.lineTo(475,70);c.stroke();
    }
    c.fillStyle='#334155';c.font='16px sans-serif';c.fillText('DEMO ONLY',12,canvas.height-10);
    canvas.toBlob(b=>{if(b)select(new File([b],'demo-image.jpg',{type:'image/jpeg'}))},'image/jpeg',0.95);
  }
  async function process(){
    if(!source)return;
    resetResult();const ticket=operation.current;
    const {w,h,min,max}=options;
    if(!Number.isInteger(w)||!Number.isInteger(h)||w<1||h<1||w>3000||h>3000||!Number.isFinite(min)||!Number.isFinite(max)||min<0||max<1||max>5000||min>max){setError('Enter dimensions from 1 to 3000 pixels and a valid size range (1–5000 KB maximum).');return;}
    setBusy(true);
    try{
      const img=new Image();img.src=source;await img.decode();
      if(img.naturalWidth*img.naturalHeight>60_000_000)throw Error('Image is too large to process safely. Resize it first.');
      const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;
      const ctx=canvas.getContext('2d');if(!ctx)throw Error('Image processing is not supported by this browser.');
      ctx.fillStyle='#ffffff';ctx.fillRect(0,0,w,h);ctx.imageSmoothingQuality='high';
      const box=fitRect(img.naturalWidth,img.naturalHeight,w,h,mode,position.x/100,position.y/100);
      ctx.drawImage(img,box.x,box.y,box.w,box.h);
      const jpeg=await bestJpeg(q=>new Promise<Blob>((resolve,reject)=>canvas.toBlob(b=>b&&b.type==='image/jpeg'?resolve(b):reject(Error('JPEG export failed.')),'image/jpeg',q)),Math.floor(max*1000));
      if(operation.current!==ticket)return;
      if(!jpeg)throw Error('This image cannot fit the maximum KB at the selected dimensions. Choose a higher maximum or smaller dimensions if your form permits.');
      setResult({url:URL.createObjectURL(jpeg),size:jpeg.size,w,h});
    }catch(e){if(operation.current===ticket)setError(e instanceof Error?e.message:'Could not read this image. Try another JPG, PNG or WebP.');}
    finally{if(operation.current===ticket)setBusy(false)}
  }
  const meetsMin=result!==null&&result.size>=options.min*1000;
  const label=kind==='photo'?'Photo':'Signature';
  return <div className="rounded-3xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5 sm:p-8 shadow-lg space-y-6">
    <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300"><Shield size={18}/> Your selected image is processed on this device.</div>
    <div className="flex flex-wrap gap-2">{presets[kind].map(p=><button type="button" key={p.label} onClick={()=>{resetResult();setOptions(p)}} className="rounded-xl border border-blue-300 dark:border-blue-700 px-3 py-2 text-sm font-semibold text-blue-700 dark:text-blue-300 hover:bg-blue-50 dark:hover:bg-blue-950">{p.label}</button>)}</div>
    <p className="text-sm text-gray-600 dark:text-gray-400">Example sizes only. Use the dimensions, file size and format in your current application instructions.</p>
    <div className="grid gap-6 md:grid-cols-2">
      <div className="space-y-3">
        <label className="block border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-2xl p-5 text-center cursor-pointer">
          <FileImage className="mx-auto mb-3 text-blue-600" size={32}/><span className="font-semibold">Choose {label.toLowerCase()}</span><span className="block text-sm text-gray-500">JPG, PNG or WebP · max 20 MB</span>
          <input className="block w-full mt-3 text-sm" aria-label={'Choose '+label.toLowerCase()} type="file" accept="image/jpeg,image/png,image/webp" onChange={e=>select(e.target.files?.[0])}/>
        </label>
        <button type="button" className="text-sm font-semibold text-blue-700 dark:text-blue-300 underline" onClick={trySample}>Try a sample image</button>
        {source&&<img src={source} alt={'Original '+label.toLowerCase()} className="max-h-64 mx-auto object-contain rounded-lg bg-white"/>}
      </div>
      <div className="grid grid-cols-2 gap-3 items-start">
        {([['w','Width (px)'],['h','Height (px)'],['min','Minimum KB (optional)'],['max','Maximum KB']] as const).map(([key,name])=><label key={key} className="text-sm font-semibold">{name}<input type="number" min={key==='min'?0:1} max={key==='w'||key==='h'?3000:5000} value={options[key]||''} onChange={e=>update(key,e.target.value)} className={field}/></label>)}
        <label className="col-span-2 text-sm font-semibold">Fit image<select value={mode} onChange={e=>{resetResult();setMode(e.target.value as 'crop'|'contain')}} className={field}><option value="crop">Crop to fill (no stretching)</option><option value="contain">Keep whole image with white margins</option></select></label>
        {mode==='crop'&&<>{(['x','y'] as const).map(axis=><label key={axis} className="text-sm font-semibold">{axis==='x'?'Horizontal crop':'Vertical crop'}<input type="range" min="0" max="100" value={position[axis]} className="w-full" onChange={e=>{resetResult();setPosition(p=>({...p,[axis]:Number(e.target.value)}))}}/></label>)}</>}
        <button type="button" disabled={!source||busy} onClick={process} className="col-span-2 rounded-xl bg-blue-600 text-white py-3 font-bold disabled:opacity-50 flex justify-center items-center gap-2">{busy?<RefreshCcw className="animate-spin" size={18}/>:null}{busy?'Processing…':'Resize and compress JPG'}</button>
      </div>
    </div>
    {error&&<p role="alert" className="p-3 rounded-xl bg-red-50 dark:bg-red-950 text-red-800 dark:text-red-200">{error}</p>}
    {result&&<div className="rounded-2xl border border-gray-200 dark:border-gray-700 p-4 space-y-3" aria-live="polite">
      <img src={result.url} alt={'Resized '+label.toLowerCase()} className="max-h-64 mx-auto bg-white object-contain"/>
      <p className="text-center font-semibold">{result.w} × {result.h} px · {(result.size/1000).toFixed(2)} KB ({result.size.toLocaleString()} bytes) · JPEG</p>
      <p className={meetsMin?'text-green-700 dark:text-green-300':'text-amber-700 dark:text-amber-300'}>{meetsMin?'Within the selected size limit. Check the preview and your application requirements.':'Below your minimum KB. Try a different source or settings permitted by the form. The download is not within the requested range.'}</p>
      <a href={result.url} download={kind+'-'+result.w+'x'+result.h+'.jpg'} className="inline-flex items-center gap-2 rounded-xl bg-gray-900 dark:bg-blue-600 px-5 py-3 text-white font-bold"><Download size={18}/> Download JPG</a>
    </div>}
  </div>
}
