export async function loadProducts(signal, request = fetch) {
 const response = await request('https://dummyjson.com/products?limit=0', {signal});
 if (!response.ok) throw new Error(`HTTP ${response.status}`);
 const data = await response.json();
 if (!Array.isArray(data.products)) throw new Error('Некорректный ответ API');
 return data.products.filter(p => p && Number.isInteger(p.id) && typeof p.title === 'string' && Number.isFinite(p.price));
}
export function selectProducts(items, query='', category='', sort='default', available=false) {
 const q=query.trim().toLowerCase();
 const result=items.filter(p=>(!category || p.category===category)&&(!available || p.stock>0)&&`${p.title} ${p.description??''}`.toLowerCase().includes(q));
 if(sort==='asc') result.sort((a,b)=>a.price-b.price);
 if(sort==='desc') result.sort((a,b)=>b.price-a.price);
 if(sort==='rating') result.sort((a,b)=>(b.rating??0)-(a.rating??0));
 return result;
}
