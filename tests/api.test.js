import {test} from 'node:test';import assert from 'node:assert/strict';import {loadProducts,selectProducts} from '../src/api.js';
const items=[{id:1,title:'Phone',price:20,category:'tech',stock:2,rating:4},{id:2,title:'Chair',price:10,category:'home',stock:0,rating:5}];
test('receive products',async()=>assert.deepEqual(await loadProducts(undefined,async()=>({ok:true,json:async()=>({products:items})})),items));
test('HTTP error',async()=>assert.rejects(loadProducts(undefined,async()=>({ok:false,status:404})),/404/));
test('invalid response',async()=>assert.rejects(loadProducts(undefined,async()=>({ok:true,json:async()=>({})})),/API/));
test('search',()=>assert.deepEqual(selectProducts(items,'PHONE'),[items[0]]));
test('category and stock',()=>assert.deepEqual(selectProducts(items,'','home','default',true),[]));
test('sort without mutation',()=>{assert.deepEqual(selectProducts(items,'','','asc'),[items[1],items[0]]);assert.equal(items[0].id,1)});
