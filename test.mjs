import test from "node:test";import assert from "node:assert/strict";import{permissions,knownMask,parseBits,decode,encode,toggle,invite,presets}from"./permissions.mjs";
test("公式フラグ52件・重複なし",()=>{assert.equal(permissions.length,52);assert.equal(new Set(permissions.map(p=>p.value)).size,52);assert.equal(permissions.find(p=>p.key==="ADMINISTRATOR").value,8n);assert.equal(permissions.find(p=>p.key==="BYPASS_SLOWMODE").value,4503599627370496n);assert.equal(knownMask&(1n<<47n),0n)});
test("個別権限を往復",()=>{for(const p of permissions)assert.deepEqual(decode(encode([p.bit])).selected,[p])});
test("高位ビット・大小混在",()=>{let v=encode([6,11,40,52]);assert.equal(v,4504699139000384n);assert.equal(parseBits(v.toString()),v);assert.equal(parseBits("0x"+v.toString(16)),v)});
test("未定義ビットの保持",()=>{let v=(1n<<70n)|(1n<<47n);let x=toggle(v,10,true);assert.equal(decode(x).unknown,v);assert.deepEqual(decode(x).selected.map(p=>p.bit),[10]);assert.equal(toggle(x,10,false),v)});
test("不正な権限値",()=>{for(const v of ["","-1","1.2","1e2","0x","0b1","x","9".repeat(79),"0x"+"f".repeat(65)])assert.throws(()=>parseBits(v))});
test("招待リンクのパラメータ",()=>{let u=new URL(invite("123456789012345678",3072n));assert.equal(u.origin,"https://discord.com");assert.equal(u.searchParams.get("permissions"),"3072");assert.equal(u.searchParams.get("scope"),"bot applications.commands");assert.equal(u.searchParams.get("integration_type"),"0");assert.equal(new URL(invite("123456789012345678",0n,false)).searchParams.get("scope"),"bot")});
test("不正なアプリIDを拒否",()=>{for(const v of ["123","0"+"1".repeat(17),"123456789012345678&scope=identify","https://x","99999999999999999999"])assert.throws(()=>invite(v,0n))});
test("プリセットは管理者を含まない",()=>{for(const v of Object.values(presets))assert.equal(encode(v)&8n,0n)});
