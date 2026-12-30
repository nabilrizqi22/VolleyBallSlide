/* penulis PDF minimal: satu gambar JPEG per halaman 16:9 */
export function makePdf(imgs){
 const enc=new TextEncoder(),parts=[],off=[];let len=0;
 const put=x=>{const b=typeof x==='string'?enc.encode(x):x;parts.push(b);len+=b.length};
 const obj=(id,...body)=>{off[id]=len;put(`${id} 0 obj\n`);body.forEach(put);put('\nendobj\n')};
 put('%PDF-1.4\n');obj(1,'<</Type/Catalog/Pages 2 0 R>>');
 obj(2,`<</Type/Pages/Count ${imgs.length}/Kids[${imgs.map((_,i)=>3+i*3+' 0 R').join(' ')}]>>`);
 imgs.forEach((m,i)=>{const p=3+i*3,cmd='q 960 0 0 540 0 0 cm /I Do Q';
  obj(p,`<</Type/Page/Parent 2 0 R/MediaBox[0 0 960 540]/Resources<</XObject<</I ${p+2} 0 R>>>>/Contents ${p+1} 0 R>>`);
  obj(p+1,`<</Length ${cmd.length}>>stream\n${cmd}\nendstream`);
  obj(p+2,`<</Type/XObject/Subtype/Image/Width ${m.w}/Height ${m.h}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${m.data.length}>>stream\n`,m.data,'\nendstream')});
 const x=len,n=off.length;put(`xref\n0 ${n}\n0000000000 65535 f \n`);for(let i=1;i<n;i++)put(String(off[i]).padStart(10,'0')+' 00000 n \n');
 put(`trailer\n<</Size ${n}/Root 1 0 R>>\nstartxref\n${x}\n%%EOF`);
 return new Blob(parts,{type:'application/pdf'});
}
