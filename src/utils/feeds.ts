import {SITE_ORIGIN,SITE_TITLE} from '../consts';

export const xml=(s:string)=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
  .replaceAll('"','&quot;').replaceAll("'","&apos;");
export const documentResponse=(s:string,rss=false)=>new Response(s,{headers:{
  'Content-Type':(rss?'application/rss+xml':'application/xml')+'; charset=utf-8'
}});
type Item={title:string,href:string,description:string,date:string,id?:string,image?:string,category:string};

export function feed(site:URL|undefined, path:string, title:string, description:string, items:Item[]){
  const url=(href:string)=>xml(new URL(href,site??SITE_ORIGIN).href);
  return documentResponse(`<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:media="http://search.yahoo.com/mrss/">
<channel>
  <title>${xml(SITE_TITLE+' · '+title)}</title>
  <link>${url(path)}</link>
  <description>${xml(description)}</description>
  <language>en</language>
  <atom:link href="${url(path+'rss.xml')}" rel="self" type="application/rss+xml"/>
  ${items.map(i=>`<item>
    <title>${xml(i.title)}</title>
    <link>${url(i.href)}</link>
    <guid isPermaLink="${!i.id}">${i.id?xml(i.id):url(i.href)}</guid>
    <pubDate>${new Date(i.date).toUTCString()}</pubDate>
    <category>${xml(i.category)}</category>
    <description>${xml(i.description)}</description>
    ${i.image?'<media:content medium="image" type="image/png" width="1200" height="630" url="'+url(i.image)+'"/>':''}
  </item>`).join('\n')}
</channel>
</rss>`,true);
}
