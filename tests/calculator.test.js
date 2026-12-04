import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {calculate, simulate, number, categoryResult} from '../src/modules/calculator.js';
const data=name=>JSON.parse(readFileSync(new URL('../src/data/'+name+'.json',import.meta.url)));
const demo=data('demo'),real=data('emission-factors');
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-6, a+' ≠ '+b);
const row=(factor,amount,extra={})=>({factor,amount,...extra});
const entry=(...rows)=>({rows});
function fixture(){return {electricity:entry(row('demo-electric',100)),transport:entry(row('demo-passenger',200,{trips:1,period:'month'})),food:entry(row('demo-food',10))};}
function base(s){return calculate(s,demo,'demo');}
test('fixture sintetis 80 + 20 + 20, proyeksi 1440, simulasi 100',()=>{const r=base(fixture());near(r.groups.CO2e.total,120);near(r.groups.CO2e.annual,1440);near(simulate(r.lines,'electricity',25).CO2e.total,100);near(r.groups.CO2e.parts.electricity,80);});
test('rumah tangga dialokasi tepat sekali',()=>{const s=fixture();Object.assign(s.electricity.rows[0],{amount:200,household:true,people:2});near(base(s).groups.CO2e.total,120);s.electricity.rows[0].household=false;near(base(s).groups.CO2e.total,200);});
test('vehicle-km dibagi dan passenger-km mempertahankan okupansi bawaan',()=>{const s=fixture();const t=s.transport.rows[0];t.people=2;near(base(s).groups.CO2e.parts.transport,20);t.factor='demo-vehicle';near(base(s).groups.CO2e.parts.transport,10);});
for(const [period,scale] of [['day',365/12],['week',52/12],['month',1]])test('frekuensi '+period,()=>{const s=fixture();Object.assign(s.transport.rows[0],{period,amount:2.75,trips:3});near(base(s).groups.CO2e.parts.transport,2.75*3*.1*scale);});
test('beberapa perjalanan dan pangan',()=>{const s=fixture();s.transport.rows.push({...s.transport.rows[0]});s.food.rows.push({...s.food.rows[0]});near(base(s).groups.CO2e.total,160);});
test('nol eksplisit dan tiga kategori dilewati',()=>{const s=fixture();Object.values(s).forEach(c=>c.rows[0].amount=0);near(base(s).groups.CO2e.total,0);Object.values(s).forEach(c=>c.skip=true);assert.deepEqual(base(s).groups,{});});
for(const v of ['', ' ',null,undefined,-1,Infinity,NaN,{},[]])test('validasi angka '+String(v)+' ('+typeof v+')',()=>assert.throws(()=>number(v,'nilai')));
for(const p of [0,1.2,-1,''])test('validasi okupansi '+p,()=>{const s=fixture();Object.assign(s.transport.rows[0],{factor:'demo-vehicle',people:p});assert.throws(()=>base(s));});
test('nilai ekstrem dan overflow agregasi terdeteksi',()=>{const s=fixture();s.electricity.rows[0].amount=Number.MAX_VALUE;assert.throws(()=>base(s));s.electricity.rows[0].amount=Number.MAX_SAFE_INTEGER/2;assert.throws(()=>base(s));});
test('faktor hilang, null, belum diverifikasi, gas atau satuan keliru',()=>{const c=fixture().electricity;for(const override of [null,{value:null},{value:NaN},{unit:'kg'},{gasBasis:'CH4'}])assert.throws(()=>categoryResult('electricity',c,override?[{...demo[0],...override}]:[],'demo'));assert.throws(()=>categoryResult('electricity',c,demo,'production'));assert.throws(()=>categoryResult('electricity',entry(row(real[0].id,1)),real,'demo'));assert.throws(()=>categoryResult('electricity',entry(row(real[0].id,1)),[{...real[0],verified:false}],'production'));});
test('periode tidak dikenal dan frekuensi kosong ditolak',()=>{const s=fixture();s.transport.rows[0].period='year';assert.throws(()=>base(s));Object.assign(s.transport.rows[0],{period:'day',trips:''});assert.throws(()=>base(s));});
test('delapan faktor produksi memiliki nilai, basis dan rujukan lengkap',()=>{assert.equal(real.filter(f=>f.verified).length,8);for(const f of real.filter(f=>f.verified)){for(const key of ['id','category','unit','geography','year','sourceTitle','page','scope','gasBasis'])assert.ok(f[key]);assert.ok(f.sourceUrl.startsWith('https://'));assert.ok(f.assumptions.length);assert.ok(Number.isFinite(f.value));}});
test('produksi nasional dan substitusi Jamali menghasilkan subtotal gas independen',()=>{const s={electricity:entry(row('id-grid-national',200,{household:true,people:2})),transport:entry(row('id-motor-ron92',10,{trips:20,people:1,period:'month'}),row('uk-local-bus',20,{trips:1,period:'month'})),food:entry(row('world-rice',10),row('world-tofu',2))};const r=calculate(s,real,'production');near(r.groups.CO2e.total,148.2502);near(simulate(r.lines,'electricity',25).CO2e.total,128.5002);s.electricity.rows[0].factor='id-grid-jamali';const split=calculate(s,real,'production');near(split.groups.CO2.total,87);near(split.groups.CO2e.total,69.2502);});
test('simulasi 0%, 100%, masukan di luar rentang',()=>{const {lines}=base(fixture());near(simulate(lines,'electricity',0).CO2e.total,120);near(simulate(lines,'electricity',100).CO2e.total,40);assert.throws(()=>simulate(lines,'food',101));});

