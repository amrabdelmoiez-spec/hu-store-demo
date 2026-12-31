const DAY=864e5,SZ=['S','M','L','XL','2XL'];
const seed=()=>{const st=(...a)=>Object.fromEntries(SZ.map((s,i)=>[s,a[i]]));const P=[
{k:'vars',c:'jk',n:['جاكيت جامعي عنابي','Maroon varsity jacket'],p:289,o:0,s:st(2,5,6,3,0),nw:1,d:['جسم صوف وأكمام جلد صناعي ورقع مطرزة','Wool body, faux leather sleeves and stitched patches']},
{k:'tee1',c:'ts',n:['تيشيرت أسود سادة','Plain black t-shirt'],p:79,o:99,s:st(8,14,11,9,4),col:'tee',cl:['أسود','Black','#161616'],d:['قطن 100% وزن 220 جرام','100% cotton, 220 gsm']},
{k:'hood2',c:'hd',n:['هودي أسود','Black hoodie'],p:159,o:0,s:st(3,7,2,5,1),nw:1,col:'hood',cl:['أسود','Black','#161616'],d:['قماش مبطن بجيب أمامي وقصة واسعة','Fleece lined, front pocket, relaxed cut']},
{k:'jean',c:'pt',n:['جينز واسع كحلي','Navy baggy jeans'],p:169,o:0,s:st(4,6,8,3,2),nw:1,d:['قصة واسعة من الركبة لتحت','Loose from the knee down']},
{k:'tee3',c:'ts',n:['تيشيرت واسع نعناعي','Mint oversized t-shirt'],p:99,o:0,s:st(3,5,6,1,2),col:'tee',cl:['نعناعي','Mint','#A9D6C5'],d:['قصة واسعة وكتف ساقط','Oversized with a dropped shoulder']},
{k:'lea',c:'jk',n:['جاكيت جلد صناعي','Faux leather jacket'],p:349,o:429,s:st(1,3,4,2,1),d:['أكتاف مبطنة وسحاب كامل','Padded shoulders, full zip']},
{k:'short',c:'pt',n:['شورت كارجو بيج','Tan cargo shorts'],p:89,o:0,s:st(5,9,7,6,3),d:['جيوب جانبية وخصر مطاط','Side pockets, elastic waist']},
{k:'hood1',c:'hd',n:['هودي أبيض','White hoodie'],p:159,o:189,s:st(2,4,5,0,1),col:'hood',cl:['أبيض','White','#F7F7F7'],d:['قماش مبطن بقصة واسعة','Fleece lined, relaxed cut']},
{k:'polo',c:'ts',n:['بولو كحلي','Navy polo'],p:119,o:0,s:st(4,8,9,5,2),d:['نسيج بيكيه يحافظ على شكله','Piqué knit that keeps its shape']},
{k:'linen',c:'sh',n:['قميص كتان رمادي','Grey linen shirt'],p:149,o:0,s:st(3,6,6,4,2),nw:1,d:['كتان خفيف للصيف وكم يتثني','Light summer linen with roll-up sleeves']},
{k:'tee2',c:'ts',n:['تيشيرت أبيض سادة','Plain white t-shirt'],p:79,o:99,s:st(6,12,10,7,5),col:'tee',cl:['أبيض','White','#F7F7F7'],d:['قطن 100% وزن 220 جرام','100% cotton, 220 gsm']}];
const now=Date.now(),L=(k,s,q=1)=>({k,s,q,p:P.find(p=>p.k===k).p});
return {v:2,lang:'ar',seq:2418,P,cart:[],fav:['vars'],fit:null,user:{n:'فهد الحربي',t:'55 123 4567',a:'حي النرجس، شارع أنس بن مالك، الرياض'},cp:[{c:'HU10',v:10,on:1}],set:{ship:25,free:300,vat:15},
O:[{id:2417,n:'فهد الحربي',t:'55 123 4567',src:'app',ts:now-20*36e5,st:'ship',it:[L('hood2','L'),L('tee1','L',2)],dl:'home',a:'حي النرجس، الرياض',pay:'mada',mine:1,h:[now-20*36e5,now-18*36e5,now-3*36e5]},
{id:2416,n:'سلطان العتيبي',t:'50 222 1188',src:'app',ts:now-2*36e5,st:'new',it:[L('vars','M')],dl:'home',a:'حي الياسمين، الرياض',pay:'tabby',h:[now-2*36e5]},
{id:2415,n:'عبدالله الشمري',t:'53 410 7720',src:'app',ts:now-4*36e5,st:'prep',it:[L('jean','L'),L('polo','L')],dl:'branch',a:'',pay:'apple',h:[now-4*36e5,now-3*36e5]},
{id:2409,n:'فهد الحربي',t:'55 123 4567',src:'app',ts:now-12*DAY,st:'done',it:[L('linen','L')],dl:'home',a:'حي النرجس، الرياض',pay:'mada',mine:1,h:[now-12*DAY,now-12*DAY+36e5,now-11*DAY,now-10*DAY]},
{id:2414,n:'بيع الفرع',src:'pos',ts:now-1.5*36e5,st:'done',it:[L('tee1','XL',2),L('short','L')],pay:'cash',h:[]},{id:2413,n:'بيع الفرع',src:'pos',ts:now-2.6*36e5,st:'done',it:[L('lea','M')],pay:'mada',h:[]}],
X:[{id:1,o:2405,n:'ماجد القحطاني',k:'tee3',f:'M',t:'L',st:'new',ts:now-7*36e5}],
wk:[[1840,2260],[1420,1980],[2110,2540],[1660,2010],[2380,3120],[2960,4180]]}};
const CAT=[['all',['الكل','All']],['ts',['تيشيرتات','T-shirts']],['hd',['هوديات','Hoodies']],['jk',['جاكيتات','Jackets']],['sh',['قمصان','Shirts']],['pt',['بناطيل وشورتات','Bottoms']]];
