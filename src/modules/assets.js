const packed=document.querySelector('#packed-assets');
const files=packed?JSON.parse(packed.textContent):null;
export function asset(path){return files?.[path] ?? new URL(path,document.baseURI).href;}
export async function loadJson(path){
  if(files && Object.hasOwn(files,path))return files[path];
  const response=await fetch(asset(path));
  if(!response.ok)throw Error('Data lokal gagal dimuat.');
  return response.json();
}

