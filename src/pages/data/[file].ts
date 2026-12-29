import {dataset} from '../../../scripts/dataset.mjs';
import type {APIRoute} from 'astro';

export function getStaticPaths(){
  const {file}=dataset();
  return [file,'SHA256SUMS.txt'].map(file=>({params:{file}}));
}
export const GET:APIRoute=({params})=>{
  const {file,json,checksum}=dataset();
  return params.file===file?new Response(json,{headers:{'Content-Type':'application/json'}}):new Response(checksum);
};
