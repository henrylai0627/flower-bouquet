"use strict";
/* ---------- 花材資料 ----------
   size:花頭真實直徑(cm)，用嚟保持花同花之間嘅比例
   up:側面影嘅花，唔可以亂轉
   colors:[id, 名, 色板, 色系, 是否原相顏色] */
// h:配材每枝嘅高度(畫布單位)，多過一個即係一枝有幾串；stack:沿枝向下排，唔係散開
const FLOWERS = [
  {id:"rose",name:"玫瑰",group:"主花",size:7,colors:[["red","紅","#b3142b","red"],["burgundy","酒紅","#6b1024","red"],["hotpink","桃紅","#d62f74","pink"],["pink","粉紅","#ea86a8","pink"],["blush","淺粉","#f6cdd4","pink"],["lilac","粉紫","#cf87c6","purple",1],["purple","深紫","#7a3f93","purple"],["blue","藍","#4a72c4","blue"],["white","白","#f3ece0","white"],["champagne","香檳","#ecc9a4","peach"],["latte","奶茶","#c9a08a","peach"],["peach","蜜桃","#f5ae8a","peach"],["coral","珊瑚","#f0705e","orange"],["orange","橙","#ee7a3c","orange"],["yellow","黃","#f4cd4a","yellow"],["green","淺綠","#c3d19a","green"]]},
  {id:"gardenrose",name:"庭園玫瑰",group:"主花",size:9.5,colors:[ // 第 6 項係品種名，相係該品種嘅真花
    ["juliet","蜜桃杏","#c89130","peach",1,"Juliet"],
    ["patience","奶白","#cfc2af","white",1,"Patience"],
    ["keira","淺粉","#d3bebe","pink",1,"Keira"],
    ["miranda","粉紅","#d76b91","pink",1,"Miranda"],
    ["claire","白","#adaaa3","white",1,"Claire Austin"],
    ["mimi","白綠粉芯","#a79d91","white",1,"Mimi Eden"],
    ["heritage","淺粉","#cdb8bb","pink",1,"Heritage"],
    ["eden","粉紅奶白邊","#d6a6c2","pink",1,"Eden (Pierre de Ronsard)"],
    ["sweden","嫩粉","#c2929a","pink",1,"Queen of Sweden"],
    ["olivia","粉紅","#b98aba","pink",1,"Olivia Rose Austin"],
    ["baronesse","深粉","#dc5d8c","pink",1,"Baronesse"],
    ["alexandra","玫瑰粉","#d0456e","pink",1,"Alexandra of Kent"],
    ["boscobel","珊瑚粉","#c84161","pink",1,"Boscobel"],
    ["evelyn","杏粉","#d9b6a2","peach",1,"Evelyn"],
    ["abraham","杏粉橙","#9c494d","peach",1,"Abraham Darby"],
    ["drums","奶茶杏紫邊","#ccad97","peach",1,"Distant Drums"],
    ["caramel","奶油杏粉芯","#d6bd98","peach",1,"Caramel Antike"],
    ["jude","奶油黃","#bbad72","peach",1,"Jude the Obscure"],
    ["koko","奶茶","#db9c70","peach",1,"Koko Loko"],
    ["julia","焦糖","#c28147","orange",1,"Julia's Rose"],
    ["romantic","磚橙粉","#a4392d","orange",1,"Romantic Antike"],
    ["augusta","橙粉","#e27e64","orange",1,"Augusta Luise"],
    ["margareta","杏橙","#db9d49","orange",1,"Crown Princess Margareta"],
    ["shalott","橙","#c7732d","orange",1,"Lady of Shalott"],
    ["pat","銅橙","#c77535","orange",1,"Pat Austin"],
    ["golden","金黃","#f2b23e","yellow",1,"Golden Celebration"],
    ["graham","黃","#c39329","yellow",1,"Graham Thomas"],
    ["dijon","芥末黃","#a27e3c","yellow",1,"Honey Dijon"],
    ["piano","紅","#cd0b3c","red",1,"Piano"],
    ["rededen","桃紅紅","#c6173a","red",1,"Red Eden"],
    ["darcey","玫紅","#c9024e","red",1,"Darcey Bussell"],
    ["falstaff","深玫紅","#a50435","red",1,"Falstaff"],
    ["munstead","深酒紅","#550614","red",1,"Munstead Wood"],
    ["novalis","粉紫","#b99cae","purple",1,"Novalis"],
    ["pink","粉紅","#d9517b","pink",1],["blush","淺粉","#f6cfd3","pink"],["red","紅","#b01c34","red"],["white","白","#f4ebe2","white"],["peach","蜜桃","#f4b691","peach"],["yellow","黃","#f3cf62","yellow"],["lilac","粉紫","#c79ad0","purple"]]},
  {id:"peony",name:"牡丹",group:"主花",size:12,up:1,colors:[["pink","桃紅","#c02a72","pink",1],["blush","淺粉","#f4bccb","pink"],["white","白","#f5ece6","white"],["coral","珊瑚","#f0806f","orange"]]},
  {id:"hydrangea",name:"繡球",group:"主花",size:15,colors:[["blue","藍","#5674c9","blue",1],["pink","粉紅","#e79ab8","pink"],["white","白","#eef0e6","white"],["purple","紫","#9a76c0","purple"],["green","綠","#bccb8c","green"]]},
  {id:"sunflower",name:"向日葵",group:"主花",size:13,colors:[["yellow","黃","#eab414","yellow",1]]},
  {id:"lily",name:"百合",group:"主花",size:13,colors:[["orange","橙","#f2852b","orange",1],["white","白","#f5efe6","white"],["pink","粉紅","#ee9db8","pink"]]},
  {id:"orchid",name:"蝴蝶蘭",group:"主花",size:9,up:1,colors:[["pink","桃紅","#cf4fa0","pink",1],["white","白","#f6f1ef","white"],["yellow","黃","#f1d873","yellow"]]},
  {id:"calla",name:"馬蹄蘭",group:"主花",size:10,up:1,colors:[["white","白","#f3f1ee","white",1],["pink","粉紅","#e98fae","pink"],["yellow","黃","#f3c93c","yellow"],["purple","深紫","#6a2a5e","purple"]]},
  {id:"dahlia",name:"大麗花",group:"主花",size:10,colors:[["pink","粉紅","#dd4b86","pink",1],["burgundy","酒紅","#7a1532","red"],["white","白","#f3e9e2","white"],["peach","蜜桃","#f3ab86","peach"]]},
  {id:"mum",name:"菊花",group:"主花",size:9,up:1,colors:[["peach","蜜桃","#f3c79d","peach",1],["white","白","#f5f0e6","white"],["pink","粉紅","#eda0bd","pink"],["yellow","黃","#f3c93f","yellow"],["green","青綠","#bfd07a","green"],["burgundy","酒紅","#7c1a30","red"]]},
  {id:"protea",name:"帝王花",group:"主花",size:12,up:1,colors:[["pink","粉紅","#d99384","pink",1]]},
  {id:"anthurium",name:"紅掌",group:"主花",size:11,up:1,colors:[["red","紅","#c4200f","red",1],["pink","粉紅","#ee8fa6","pink"],["white","白","#f3efe8","white"],["green","青綠","#b7cd83","green"]]},
  {id:"strelitzia",name:"天堂鳥",group:"主花",size:17,up:1,colors:[["orange","橙","#f0951c","orange",1]]},
  {id:"gladiolus",name:"劍蘭",group:"主花",size:19,up:1,colors:[["yellow","淺黃","#eadb7c","yellow",1],["pink","粉紅","#ee93ae","pink"],["white","白","#f4f1e8","white"],["red","紅","#c42434","red"]]},
  {id:"leucospermum",name:"針墊花",group:"主花",size:10,up:1,colors:[["orange","橙","#c8651f","orange",1]]},
  {id:"camellia",name:"山茶花",group:"主花",size:8,colors:[["red","紅","#e0303f","red",1],["pink","粉紅","#ef9db2","pink"],["white","白","#f5f0ea","white"]]},
  {id:"ranunculus",name:"陸蓮",group:"襯花",size:6,colors:[["red","紅","#c22a1c","red",1],["pink","粉紅","#f3a3b8","pink"],["white","白","#f3eadb","white"],["yellow","黃","#f5c63d","yellow"],["orange","橙","#f08a4b","orange"]]},
  {id:"lisianthus",name:"洋桔梗",group:"襯花",size:7.5,colors:[["white","白","#f1eef0","white",1],["purple","紫","#9446c4","purple",1],["picotee","白底紫邊","#4b3191","purple",1],["pink","粉紅","#efa3bb","pink"],["champagne","香檳","#ecd0ac","peach"],["green","淺綠","#ccd9a2","green"]]},
  {id:"tulip",name:"鬱金香",group:"襯花",size:5.5,up:1,colors:[["red","紅","#c9202c","red"],["pink","粉紅","#f08fb0","pink"],["white","白","#f2eddf","white"],["yellow","黃","#f5c531","yellow"],["purple","紫","#7d3f8c","purple"]]},
  {id:"carnation",name:"康乃馨",group:"襯花",size:6,colors:[["white","白","#f2f2f6","white",1],["pink","粉紅","#ee8fae","pink"],["red","紅","#c01c30","red"],["champagne","香檳","#eccfae","peach"]]},
  {id:"gerbera",name:"太陽菊",group:"襯花",size:9,colors:[["red","紅","#e0221c","red",1],["yellow","黃","#f3d53c","yellow",1],["orange","橙","#f48a1f","orange",1],["pink","粉紅白邊","#e6728f","pink",1]]},
  {id:"anemone",name:"銀蓮花",group:"襯花",size:7,colors:[["red","紅","#e01212","red",1],["white","白","#f1eef0","white"],["purple","紫","#7a55b0","purple"],["pink","粉紅","#ec8fb4","pink"]]},
  {id:"alstroemeria",name:"水仙百合",group:"襯花",size:6,up:1,colors:[["pink","珊瑚粉","#dd5f69","pink",1],["white","白","#f5ece4","white"],["orange","橙","#ef8a45","orange"],["purple","紫","#a86bb5","purple"]]},
  {id:"poppy",name:"虞美人",group:"襯花",size:7.5,colors:[["red","橙紅","#f0553a","red",1],["pink","粉紅","#f3a2ac","pink"],["yellow","黃","#f5c94a","yellow"],["white","白","#f4eee6","white"]]},
  {id:"delphinium",name:"飛燕草",group:"襯花",size:9,up:1,colors:[["blue","藍","#2f86dc","blue",1],["purple","紫","#7b5cc0","purple"],["pink","粉紅","#eaa2c0","pink"],["white","白","#eef0f3","white"]]},
  {id:"daisy",name:"洋甘菊",group:"襯花",size:4,colors:[["white","白","#f4f6f6","white",1]]},
  {id:"stock",name:"紫羅蘭",group:"襯花",size:14,up:1,colors:[["pink","桃紅","#d8348a","pink",1],["white","白","#f5f0ec","white"],["purple","紫","#8b5bb8","purple"],["peach","蜜桃","#f2b595","peach"]]},
  {id:"snapdragon",name:"金魚草",group:"襯花",size:14,up:1,colors:[["pink","粉紅","#d9689a","pink",1],["white","白","#f5f1ea","white"],["yellow","黃","#f3cd4f","yellow"],["red","紅","#b8283c","red"]]},
  {id:"hyacinth",name:"風信子",group:"襯花",size:12,up:1,colors:[["blue","藍","#2a35cf","blue",1],["pink","粉紅","#eb8db2","pink"],["white","白","#f1f0f2","white"],["purple","紫","#8455b4","purple"]]},
  {id:"celosia",name:"雞冠花",group:"襯花",size:8.5,up:1,colors:[["red","紅","#b5122a","red",1],["pink","桃紅","#d94b8a","pink"],["yellow","黃","#e9b534","yellow"],["orange","橙","#e8703a","orange"]]},
  {id:"scabiosa",name:"松蟲草",group:"襯花",size:6,colors:[["blue","藍紫","#7a68d0","purple",1],["white","白","#f2f0f3","white"],["pink","粉紅","#e99fbd","pink"]]},
  {id:"statice",name:"星辰花",group:"點綴",size:8,up:1,colors:[["white","淺紫白","#cfcbdc","white",1],["purple","紫","#7d5bbd","purple"],["pink","粉紅","#e18db4","pink"],["yellow","黃","#ecc94b","yellow"]]},
  {id:"gypsophila",name:"滿天星",group:"點綴",filler:1,h:[370,320,300],colors:[["white","白","#f7f7f2","white",1]]},
  {id:"eucalyptus",name:"尤加利葉",group:"葉材",filler:1,h:[520],colors:[["green","灰綠","#8fa398","green",1]]},
  {id:"craspedia",name:"金槌花",group:"點綴",size:3.6,colors:[["yellow","黃","#e0ac05","yellow",1]]},
  {id:"gomphrena",name:"千日紅",group:"點綴",size:5.5,up:1,colors:[["purple","紫紅","#b524b8","purple",1],["pink","粉紅","#ee9cbc","pink"],["white","白","#f3eeea","white"]]},
  {id:"cotton",name:"棉花",group:"點綴",size:6.5,up:1,colors:[["white","白","#f7f3ee","white",1]]},
  {id:"hypericum",name:"火龍珠",group:"點綴",size:4.5,up:1,colors:[["red","紅","#cf2418","red",1]]},
  {id:"lagurus",name:"兔尾草",group:"點綴",size:6.5,up:1,colors:[["cream","米白","#dcd8a8","white",1],["pink","粉紅","#e2a3ad","pink"],["brown","啡","#b98a63","peach"]]},
  {id:"leucadendron",name:"木百合",group:"點綴",size:12,up:1,colors:[["orange","橙紅","#e2683a","orange",1]]},
  {id:"waxflower",name:"蠟花",group:"點綴",filler:1,h:[330],colors:[["purple","淺紫","#b06aa8","purple",1],["white","白","#f3eef0","white"],["pink","粉紅","#ee9dbb","pink"]]},
  {id:"ammi",name:"蕾絲花",group:"點綴",filler:1,h:[360,320,300],colors:[["white","白綠","#dfe6d8","white",1]]},
  {id:"eryngium",name:"刺芹",group:"點綴",filler:1,h:[430],colors:[["blue","藍灰","#6f83ad","blue",1]]},
  {id:"astilbe",name:"泡盛草",group:"點綴",filler:1,h:[300,260,250],colors:[["pink","粉紅","#cf6f92","pink",1],["white","白","#f2ebe2","white"],["red","酒紅","#a92742","red"]]},
  {id:"fern",name:"高山羊齒",group:"葉材",filler:1,h:[430],colors:[["green","綠","#4d9a48","green",1]]},
  {id:"ruscus",name:"假葉樹",group:"葉材",filler:1,h:[170,185,200],stack:1,colors:[["green","綠","#6f9f35","green",1]]},
  {id:"ivy",name:"常春藤",group:"葉材",filler:1,h:[480],colors:[["green","綠","#5d7a3c","green",1]]},
  {id:"willow",name:"銀柳",group:"點綴",filler:1,h:[690],tall:120,stem:"#4a3428",colors:[["silver","銀灰","#a9a6a4","white",1]]},
  {id:"olive",name:"橄欖葉",group:"葉材",filler:1,h:[380],colors:[["green","灰綠","#7c9a86","green",1]]},
  {id:"monstera",name:"龜背葉",group:"葉材",filler:1,h:[330],base:.72,colors:[["green","綠","#6f9a2e","green",1]]},
  {id:"salal",name:"沙巴葉",group:"葉材",filler:1,h:[300],colors:[["green","綠","#3f8f3f","green",1]]},
  {id:"aspidistra",name:"一葉蘭",group:"葉材",filler:1,h:[430],colors:[["green","綠白間","#55754a","green",1]]},
  {id:"tea",name:"茶葉",group:"葉材",filler:1,h:[230,230],stack:1,colors:[["green","嫩綠","#8bbf2a","green",1]]},
  {id:"wheat",name:"小麥",group:"點綴",filler:1,h:[215,200,190],stem:"#c4a060",colors:[["gold","麥金","#c98f45","yellow",1]]},
  {id:"goldenrod",name:"一枝黃花",group:"點綴",filler:1,h:[430],colors:[["yellow","黃","#d9b93a","yellow",1]]},
  {id:"dusty",name:"銀葉菊",group:"葉材",filler:1,h:[330,300,280],colors:[["silver","銀灰","#b9c4b8","green",1]]}
];
const F = Object.fromEntries(FLOWERS.map(f => [f.id, f]));
const color = (id, c) => F[id].colors.find(x => x[0] === c);
const label = (id, c) => { const x = color(id, c); return x[5] ? `${F[id].name} ${x[5]}` : x[1] + (/[色邊芯]$/.test(x[1]) ? "" : "色") + F[id].name; };

const PAPERS = [["kraft","牛皮啡","#c49a6c"],["white","米白","#f3efe6"],["pink","粉紅","#eec4cb"],["sage","灰綠","#a9b8a6"],["blue","霧藍","#adc0d0"],["lilac","淺紫","#cbbcd8"],["black","黑","#2c2c2f"],["cream","奶茶","#dcc7b0"],["wine","酒紅","#7c2436"],["forest","墨綠","#37543f"],["navy","藏青","#2e3c5a"],["yellow","鵝黃","#f0dc9a"],["peach","蜜桃","#f2c3a4"],["none","唔包",""]];
const PMATS = [["matte","霧面紙"],["kraft","牛皮紙紋"],["tissue","雪梨紙"],["crepe","皺紋紙"],["pearl","珠光紙"],["cello","玻璃紙"],["mesh","網紗"],["news","英文報紙"],["stripe","條紋"],["dots","波點"],["gingham","格仔"]];
const RMATS = [["satin","緞面"],["velvet","絲絨"],["rib","羅紋"],["organza","雪紗"],["jute","麻繩"]];
const RSTYLES = [["classic","蝴蝶結"],["double","雙層花結"],["long","長尾小結"],["simple","簡單綁結"]];
const RIBBONS = [["white","白","#f8f5ee"],["champagne","香檳","#dcc19a"],["pink","粉紅","#dd8ba0"],["red","酒紅","#8d1f36"],["green","墨綠","#2f5a45"],["blue","灰藍","#6b8bab"],["black","黑","#26262a"],["gold","金","#c79a3c"],["blush","淺粉","#f0c9cc"],["lilac","粉紫","#b79ad0"],["orange","橙","#dd7a3c"],["navy","藏青","#27385f"],["natural","原麻","#b8935a"],["none","唔要",""]];

const RECIPES = [
  ["Juliet 婚禮","Juliet、Patience 配 Keira 同尤加利",{"gardenrose-juliet":5,"gardenrose-patience":4,"gardenrose-keira":3,"waxflower-pink":3,"eucalyptus-green":4},"cream","champagne",{pmat:"tissue",rmat:"organza"}],
  ["英式花園","Queen of Sweden、Boscobel 配 Claire Austin",{"gardenrose-sweden":3,"gardenrose-boscobel":2,"gardenrose-claire":3,"gardenrose-abraham":2,"waxflower-pink":3,"eucalyptus-green":4},"cream","blush",{pmat:"tissue",rmat:"organza"}],
  ["新年銀柳","銀柳、劍蘭、菊花，擺年花啱",{"willow-silver":4,"gladiolus-red":3,"mum-yellow":4,"lily-orange":3,"salal-green":3},"wine","gold",{pmat:"pearl"}],
  ["橄欖小麥","白玫瑰襯橄欖葉同小麥，自然啲",{"rose-white":5,"lisianthus-champagne":4,"wheat-gold":4,"olive-green":5,"craspedia-yellow":3},"cream","natural",{pmat:"tissue",rmat:"jute"}],
  ["花墟報紙束","劍蘭、百合配英文報紙同麻繩",{"gladiolus-white":3,"lily-pink":3,"stock-purple":3,"gomphrena-purple":4,"fern-green":4},"white","natural",{pmat:"news",rmat:"jute"}],
  ["熱帶島嶼","天堂鳥、紅掌，夠晒搶眼",{"strelitzia-orange":3,"anthurium-red":4,"leucospermum-orange":3,"craspedia-yellow":5,"ruscus-green":4,"fern-green":2},"forest","gold",{pmat:"matte",rmat:"rib"}],
  ["韓系輕紗","淺粉配網紗同雪紗大蝴蝶結",{"rose-blush":5,"lisianthus-white":4,"scabiosa-pink":3,"stock-white":2,"waxflower-pink":3,"dusty-silver":3},"pink","blush",{pmat:"mesh",rmat:"organza",rstyle:"double"}],
  ["冬日棉花","棉花、兔尾草、火龍珠",{"cotton-white":5,"rose-burgundy":4,"lagurus-cream":5,"hypericum-red":5,"eucalyptus-green":4},"kraft","red",{pmat:"kraft",rmat:"velvet"}],
  ["溫柔粉白","粉紅配白，最穩陣",{"gardenrose-olivia":3,"rose-white":5,"ranunculus-pink":4,"gypsophila-white":4,"eucalyptus-green":3},"white","pink"],
  ["香檳日落","蜜桃、香檳同珊瑚色",{"dahlia-peach":2,"rose-champagne":5,"peony-coral":2,"ranunculus-orange":4,"eucalyptus-green":4},"kraft","champagne"],
  ["藍白清新","藍繡球做主角",{"hydrangea-blue":2,"rose-white":5,"anemone-white":3,"gypsophila-white":3,"eucalyptus-green":3},"blue","white"],
  ["經典紅玫瑰","一打紅玫瑰加滿天星",{"rose-red":12,"gypsophila-white":5},"black","red"],
  ["陽光向日葵","黃橙色，好有精神",{"sunflower-yellow":3,"gerbera-orange":3,"rose-yellow":4,"eucalyptus-green":4},"kraft","green"],
  ["薰紫花園","深淺紫，用白色隔開",{"hydrangea-purple":1,"rose-lilac":5,"tulip-purple":4,"carnation-white":3,"eucalyptus-green":3},"lilac","white"],
  ["奶茶復古","奶茶玫瑰襯香檳洋桔梗",{"rose-latte":5,"lisianthus-champagne":4,"mum-peach":2,"rose-burgundy":2,"eucalyptus-green":3},"kraft","red"],
  ["田園野花","小花為主，自然隨意",{"daisy-white":7,"delphinium-blue":3,"poppy-red":3,"lisianthus-white":3,"statice-purple":3,"gypsophila-white":3},"white","green"]
];
/* 每個主色系：[配搭名, 原因, 花材...] */
const PAIRS = {
  red:[["紅配白","白色令紅色更鮮明",["rose-white",3],["gypsophila-white",3]],["深淺紅","酒紅加層次，成束更有深度",["dahlia-burgundy",2],["ranunculus-red",3]],["紅配粉","同色系，浪漫啲",["ranunculus-pink",3],["carnation-pink",2]]],
  pink:[["粉配白","乾淨柔和，好難襯錯",["rose-white",3],["gypsophila-white",3]],["粉配粉紫","相近色，過渡自然",["rose-lilac",3],["anemone-purple",2]],["粉配蜜桃","暖色粉，似夕陽",["gardenrose-evelyn",2],["rose-champagne",3]]],
  orange:[["橙配香檳","降低飽和度，冇咁搶眼",["rose-champagne",3],["dahlia-peach",2]],["橙配黃","活潑夏日感",["ranunculus-yellow",3],["gerbera-yellow",2]],["橙配藍","對比色，好搶眼",["hydrangea-blue",1],["eucalyptus-green",2]]],
  yellow:[["黃配白","清爽，似春天",["tulip-white",3],["gypsophila-white",3]],["黃配橙","同屬暖色，有精神",["gerbera-orange",2],["ranunculus-orange",3]],["黃配紫","對比色，兩邊都會更鮮",["tulip-purple",3],["anemone-purple",2]]],
  peach:[["蜜桃配白","低調優雅",["gardenrose-claire",2],["rose-white",3]],["蜜桃配珊瑚","同色系加深一級",["peony-coral",2],["ranunculus-orange",2]],["蜜桃配粉紫","有少少復古感",["rose-lilac",3],["eucalyptus-green",2]]],
  purple:[["紫配白","白色幫紫色提亮",["rose-white",3],["gypsophila-white",3]],["紫配粉","柔和嘅相近色",["ranunculus-pink",3],["gardenrose-olivia",2]],["紫配黃","對比色，好醒目",["ranunculus-yellow",3],["rose-yellow",2]]],
  blue:[["藍配白","清新，做新娘花都啱",["rose-white",4],["anemone-white",2]],["藍配紫","冷色過渡",["tulip-purple",3],["rose-lilac",2]],["藍配蜜桃","一冷一暖，好平衡",["gardenrose-evelyn",2],["rose-champagne",3]]],
  white:[["全白加綠","最簡潔，靠葉材做層次",["eucalyptus-green",3],["carnation-white",2]],["白配淺粉","加少少暖意",["peony-blush",2],["ranunculus-pink",3]],["白配藍","清爽冷色",["hydrangea-blue",1],["gypsophila-white",2]]],
  green:[["綠配白","自然清新",["rose-white",4],["anemone-white",2]],["綠配粉","綠葉襯到粉色更嫩",["gardenrose-olivia",2],["ranunculus-pink",3]],["綠配蜜桃","柔和戶外感",["dahlia-peach",2],["rose-champagne",3]]]
};

/* ---------- 狀態 ---------- */
const W = 1000, H = 1250, BIND = {x:500, y:985}, DOME = {x:500, y:425}, MAX = 60;
const LOOK = {pmat:"matte", rmat:"satin", rstyle:"classic"}; // 舊版存低嘅花束冇呢三項，用返預設
const blank = () => ({items:[], paper:"kraft", ribbon:"champagne", ...LOOK, seed:1, unit:20, manual:false});
let S = blank();
let sel = -1, past = [], picked = {};
const $ = id => document.getElementById(id), cv = $("cv"), ctx = cv.getContext("2d");
const IMG = {};
const rng = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const key = i => i.f + "-" + i.c;
const isFill = i => !!F[i.f].filler;
const radius = i => F[i.f].size / 2 * S.unit * (i.s || 1);
const counts = () => { const o = {}; for (const i of S.items) o[key(i)] = (o[key(i)] || 0) + 1; return o; };
const store = { get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } } };

function remember() { past.push(JSON.stringify(S)); if (past.length > 40) past.shift(); }
function commit() { store.set("bouquet-now", S); draw(); refresh(); }

/* ---------- 自動排位 ---------- */
function arrange() {
  const r = rng(S.seed * 7919), heads = S.items.filter(i => !isFill(i));
  const area = heads.reduce((a, i) => a + (F[i.f].size / 2) ** 2, 0);
  // 花束半徑隨花量增加，但有上限；花多時成束縮細少少
  const R = Math.min(330, 135 + 46 * Math.sqrt(Math.sqrt(area) * 1.6));
  S.unit = area ? Math.min(27, R / Math.sqrt(area) * .98) : 20;
  // 大花行先(近中間)，同款花分散
  const order = heads.map(i => [i, F[i.f].size + r() * 4]).sort((a, b) => b[1] - a[1]).map(x => x[0]);
  const placed = [], n = order.length;
  const slots = order.map((_, k) => { const a = k * 2.39996 + S.seed, d = R * .86 * Math.sqrt((k + (n > 1 ? .35 : 0)) / Math.max(n, 1)); return {x: DOME.x + Math.cos(a) * d * (n > 1), y: DOME.y + Math.sin(a) * d * .88 * (n > 1), d}; });
  for (const it of order) {
    const big = F[it.f].size >= 9; let best = 0, bs = -1e9;
    slots.forEach((s, k) => {
      let near = 900; for (const p of placed) if (p.f === it.f) near = Math.min(near, Math.hypot(p.x - s.x, p.y - s.y) * (p.c === it.c ? 1 : 1.3));
      const v = Math.min(near, 330) - s.d * (big ? .75 : -.1) + r() * 40; if (v > bs) { bs = v; best = k; }
    });
    const s = slots.splice(best, 1)[0]; it.x = s.x; it.y = s.y; it.s = .94 + r() * .12; it.a = F[it.f].up ? (r() - .5) * .3 : r() * 6.283; placed.push(it);
  }
  for (let k = 0; k < 160; k++) {
    for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) {
      const p = placed[a], q = placed[b]; let dx = q.x - p.x, dy = (q.y - p.y) * 1.08, d = Math.hypot(dx, dy) || 1, need = (radius(p) + radius(q)) * .83;
      if (d < need) { const m = (need - d) / d * .26; dx *= m; dy *= m; p.x -= dx; p.y -= dy; q.x += dx; q.y += dy; }
    }
    for (const p of placed) { p.x += (DOME.x - p.x) * .018; p.y += (DOME.y - p.y) * .02; }
  }
  // 確保成束唔會出界
  let ext = 1; for (const p of placed) ext = Math.max(ext, (Math.hypot(p.x - DOME.x, p.y - DOME.y) + radius(p) * .9) / 350);
  if (ext > 1) { S.unit /= ext; for (const p of placed) { p.x = DOME.x + (p.x - DOME.x) / ext; p.y = DOME.y + (p.y - DOME.y) / ext; } }
  const reach = placed.length ? Math.max(...placed.map(p => Math.hypot(p.x - DOME.x, p.y - DOME.y) + radius(p))) : 230;
  const fills = FLOWERS.filter(f => f.filler && S.items.some(i => i.f === f.id)).map(f => f.id);
  for (const id of fills) { // 唔同配材錯開角度，唔好疊埋
    const L = S.items.filter(i => i.f === id), sh = fills.length > 1 ? (fills.indexOf(id) / (fills.length - 1) - .5) * .16 : 0;
    L.forEach((it, k) => {
      const t = L.length === 1 ? .28 : k / (L.length - 1), a = (t - .5) * (id === "gypsophila" ? .7 : .8) + sh + (r() - .5) * .08;
      const len = BIND.y - DOME.y + reach * (1.02 - Math.abs(a) * .95) + r() * 30;
      const far = Math.min(960, len + (F[id].tall || 0)); it.x = BIND.x + Math.sin(a) * far; it.y = BIND.y - Math.cos(a) * far; it.a = (r() - .5) * .16; it.s = .92 + r() * .16; it.flip = r() > .5 ? 1 : 0;
    });
  }
  // 後面先畫：配材、高位、低位
  S.items.sort((a, b) => (isFill(b) - isFill(a)) || (a.f === "gypsophila") - (b.f === "gypsophila") || a.y - b.y);
  S.manual = false;
}
/* 執過位之後加花：搵最鬆動嘅位，唔會郁亂其他花 */
function squeeze(it) {
  const r = rng(S.items.length * 31 + S.seed), heads = S.items.filter(i => !isFill(i));
  it.s = 1; it.a = F[it.f].up || isFill(it) ? 0 : r() * 6.283; it.flip = r() > .5 ? 1 : 0;
  if (isFill(it)) { const a = (r() - .5) * .75; it.x = BIND.x + Math.sin(a) * 830; it.y = BIND.y - Math.cos(a) * 830; S.items.unshift(it); return; }
  let bs = -1e9; for (let k = 0; k < 150; k++) {
    const a = r() * 6.283, d = 290 * Math.sqrt(r()), x = DOME.x + Math.cos(a) * d, y = DOME.y + Math.sin(a) * d * .9;
    let gap = 300; for (const p of heads) gap = Math.min(gap, Math.hypot(p.x - x, p.y - y) - radius(p)); const v = gap - d * .15; if (v > bs) { bs = v; it.x = x; it.y = y; }
  }
  S.items.push(it);
}

/* ---------- 繪圖 ---------- */
const shadeCache = {};
function sprite(k, dark) { // 邊位嘅花暗少少，砌出圓拱感
  const q = Math.round(dark * 5); if (!q) return IMG[k];
  const id = k + q; if (shadeCache[id]) return shadeCache[id];
  const im = IMG[k], c = document.createElement("canvas"); c.width = im.width; c.height = im.height;
  const g = c.getContext("2d"); g.drawImage(im, 0, 0); g.globalCompositeOperation = "source-atop"; g.fillStyle = `rgba(38,28,42,${q * .055})`; g.fillRect(0, 0, c.width, c.height);
  return shadeCache[id] = c;
}
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const tone = (h, k) => { const c = hex(h).map(v => Math.round(k > 0 ? v + (255 - v) * k : v * (1 + k))); return `rgb(${c})`; };
function poly(g, p) { g.beginPath(); p.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); }
let grain;
function paperTexture(g) { // 紙紋
  if (!grain) { grain = document.createElement("canvas"); grain.width = grain.height = 220; const q = grain.getContext("2d"), d = q.createImageData(220, 220), r = rng(5); for (let i = 0; i < d.data.length; i += 4) { const v = r() > .5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * 15; } q.putImageData(d, 0, 0); }
  g.fillStyle = g.createPattern(grain, "repeat"); g.fill();
}
const sheer = () => S.pmat === "cello" || S.pmat === "mesh";
const tiles = {};
function tile(m, h) { // 每種紙嘅紋理，2 倍解像度，左右上下接得返
  const id = m + h; if (tiles[id]) return tiles[id];
  const n = 480, c = document.createElement("canvas"); c.width = c.height = n; const g = c.getContext("2d"), r = rng(m.length * 97 + 3), light = hex(h).reduce((a, b) => a + b) > 590;
  const ink = (a, k = 0) => light ? tone(h, -.3 - k).replace("rgb", "rgba").replace(")", `,${a})`) : `rgba(255,255,255,${a})`;
  const wrap = f => { for (const x of [-n, 0, n]) for (const y of [-n, 0, n]) { g.save(); g.translate(x, y); f(); g.restore(); } };
  if (m === "kraft") for (let i = 0; i < 1500; i++) { const x = r() * n, y = r() * n, a = r() * 6.3, l = 3 + r() * 13; g.strokeStyle = r() > .5 ? `rgba(60,35,10,${.05 + r() * .16})` : `rgba(255,240,215,${.05 + r() * .18})`; g.lineWidth = .8 + r(); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(a) * l * .5 + r() * 4, y + Math.sin(a) * l * .5, x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke(); }
  if (m === "tissue") for (let i = 0; i < 46; i++) { // 揸皺過嘅摺痕：一光一暗
    const x = r() * n, y = r() * n, a = r() * 6.3, l = 50 + r() * 130, b = a + (r() - .5), x1 = x + Math.cos(a) * l, y1 = y + Math.sin(a) * l, x2 = x1 + Math.cos(b) * l * .5, y2 = y1 + Math.sin(b) * l * .5;
    wrap(() => { for (const [o, s] of [[0, "rgba(255,255,255,.5)"], [2.5, "rgba(40,30,40,.13)"]]) { g.strokeStyle = s; g.lineWidth = 2; g.beginPath(); g.moveTo(x + o, y + o); g.lineTo(x1 + o, y1 + o); g.lineTo(x2 + o, y2 + o); g.stroke(); } });
  }
  if (m === "crepe") for (let x = 0; x < n; x += 5) { const p = r() * 6.3, k = .10 + r() * .17; for (const [o, s] of [[0, `rgba(25,15,20,${k})`], [2.4, `rgba(255,255,255,${k + .06})`]]) { g.strokeStyle = s; g.lineWidth = 2; g.beginPath(); for (let y = 0; y <= n; y += 12) g.lineTo(x + o + Math.sin(y / n * 12.566 + p) * 1.6, y); g.stroke(); } }
  if (m === "pearl") for (let i = 0; i < 5200; i++) { g.fillStyle = r() > .3 ? `rgba(255,255,255,${r() * .5})` : `rgba(40,30,60,${r() * .12})`; g.fillRect(r() * n, r() * n, 1.6, 1.6); }
  if (m === "mesh") { g.strokeStyle = tone(h, light ? -.16 : .25); g.globalAlpha = .75; g.lineWidth = 1.5; for (let i = -n; i < n * 2; i += 12) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i + n, n); g.moveTo(i, 0); g.lineTo(i - n, n); g.stroke(); } }
  if (m === "stripe") { g.fillStyle = ink(.75); for (let x = 0; x < n; x += 48) g.fillRect(x, 0, 14, n); }
  if (m === "dots") { g.fillStyle = ink(.85); for (let y = 0; y < 10; y++) for (let x = 0; x < 6; x++) { g.beginPath(); g.arc(x * 80 + (y % 2 ? 60 : 20), y * 48 + 24, 11, 0, 7); g.fill(); } }
  if (m === "gingham") { g.fillStyle = ink(.42); for (let x = 0; x < n; x += 60) { g.fillRect(x, 0, 30, n); g.fillRect(0, x, n, 30); } }
  if (m === "news") {
    const T = "fresh flowers arrive at dawn and the whole street wakes up to the scent of roses lilies and wet leaves while buyers walk between buckets choosing stems for the day a good bouquet starts with one main bloom then adds smaller heads and something green to let it breathe".split(" ");
    g.fillStyle = light ? "rgba(35,32,30,.72)" : "rgba(255,255,255,.7)"; let k = 0; const H = ["THE FLOWER POST", "MARKET MORNING", "ROSES IN BLOOM", "GARDEN NOTES"];
    for (let c0 = 0; c0 < 3; c0++) { let y = 26; const x = c0 * 160 + 8; for (let b = 0; b < 2; b++) {
      g.font = "700 17px Georgia,serif"; g.fillText(H[(c0 + b * 2) % 4], x, y, 144); g.fillRect(x, y + 6, 144, 1.5); y += 22; g.font = "10.5px Georgia,serif";
      for (let l = 0; l < 15 && y < 474; l++, y += 12.6) { let t = ""; while (g.measureText(t + T[k % T.length]).width < 142) t += T[k++ % T.length] + " "; g.fillText(t, x, y, 144); } y += 16;
    } g.fillRect(x + 150, 8, 1, 464); }
  }
  return tiles[id] = c;
}
function sheet(g, pts, h, x0, y0, x1, y1, a, b, blur = 16) {
  const m = S.pmat, cx = pts.reduce((q, p) => q + p[0], 0) / pts.length, cy = pts.reduce((q, p) => q + p[1], 0) / pts.length, rot = Math.atan2(cx - BIND.x, BIND.y - cy) * .8;
  g.save(); if (sheer()) blur *= .4; g.shadowColor = "#1c1a1840"; g.shadowBlur = blur; g.shadowOffsetY = 5; const l = g.createLinearGradient(x0, y0, x1, y1);
  if (m === "pearl") { [[0, .3], [.22, -.05], [.38, .5], [.52, .02], [.7, .34], [.86, -.14], [1, .12]].forEach(([p, v]) => l.addColorStop(p, tone(h, v))); }
  else { l.addColorStop(0, tone(h, a)); l.addColorStop(.55, tone(h, (a + b) / 2 + .03)); l.addColorStop(1, tone(h, b)); }
  g.globalAlpha = {cello: .2, mesh: .22, tissue: .9}[m] || 1; g.fillStyle = l; poly(g, pts); g.fill(); g.shadowColor = "transparent"; g.globalAlpha = 1;
  if (m !== "matte" && m !== "cello") { const p = g.createPattern(tile(m, h), "repeat"); p.setTransform(new DOMMatrix().translate(BIND.x, BIND.y).rotate(rot * 57.3).scale(.5)); g.fillStyle = p; g.fill(); }
  if (m === "cello") { // 玻璃紙：反光條同光邊
    g.save(); g.clip(); g.globalCompositeOperation = "screen"; const r = rng(Math.round(cx));
    for (let i = 0; i < 9; i++) { const t = rot + (r() - .5) * 1.1, w = .008 + r() * .035, L = 950, q = g.createLinearGradient(BIND.x, BIND.y, BIND.x + Math.sin(t) * L, BIND.y - Math.cos(t) * L); q.addColorStop(0, "#ffffff55"); q.addColorStop(.3 + r() * .3, `rgba(255,255,255,${.25 + r() * .4})`); q.addColorStop(1, "#ffffff10"); g.fillStyle = q; poly(g, [[BIND.x, BIND.y], [BIND.x + Math.sin(t - w) * L, BIND.y - Math.cos(t - w) * L], [BIND.x + Math.sin(t + w) * L, BIND.y - Math.cos(t + w) * L]]); g.fill(); }
    g.restore(); poly(g, pts);
  }
  if (sheer()) { g.strokeStyle = m === "cello" ? "#ffffffcc" : tone(h, -.12); g.lineWidth = 2; g.stroke(); } else if (m !== "news") paperTexture(g);
  if (m === "news" || m === "stripe" || m === "dots" || m === "gingham") { const q = g.createLinearGradient(x0, y0, x1, y1); q.addColorStop(0, "#ffffff18"); q.addColorStop(1, "#1c14182e"); g.fillStyle = q; poly(g, pts); g.fill(); }
  g.restore();
}
function span() { // 花束闊度，決定包裝紙大細
  const h = S.items.filter(i => !isFill(i)); if (!h.length) return 250;
  return Math.max(190, Math.min(370, Math.max(...h.map(p => Math.abs(p.x - 500) + radius(p) * .8))));
}
function backPaper(g, w, h) {
  const t = DOME.y - w * .82;
  sheet(g, [[BIND.x, BIND.y], [500 - w - 70, 500], [500 - w * .92, t + 120], [500 - w * .35, t - 5], [500 + 30, t + 60]], h, 100, 300, 600, 900, -.1, -.24);
  sheet(g, [[BIND.x, BIND.y], [500 + w + 70, 490], [500 + w * .95, t + 100], [500 + w * .4, t - 25], [500 - 60, t + 50]], h, 900, 250, 400, 900, .02, -.2);
  g.save(); g.lineWidth = 2; if (!sheer()) for (const [x, y] of [[-w * .75, t + 130], [-w * .2, t + 50], [w * .3, t + 20], [w * .8, t + 110]]) { g.strokeStyle = tone(h, -.28); g.globalAlpha = .35; g.beginPath(); g.moveTo(BIND.x, BIND.y); g.lineTo(500 + x, y); g.stroke(); g.strokeStyle = "#fff"; g.globalAlpha = .18; g.beginPath(); g.moveTo(BIND.x + 3, BIND.y); g.lineTo(503 + x, y); g.stroke(); } g.restore();
}
function frontPaper(g, w, h) {
  const top = DOME.y + w * .62;
  sheet(g, [[BIND.x + 34, BIND.y + 12], [BIND.x - 34, BIND.y + 12], [500 - w * .55, top + 90], [500 + w * .1, top + 55], [500 + w + 52, top - 95], [500 + w + 78, 505]], h, 900, 500, 420, 950, .1, -.12, 22);
  sheet(g, [[BIND.x + 34, BIND.y + 12], [BIND.x - 34, BIND.y + 12], [500 - w - 78, 505], [500 - w - 50, top - 105], [500 - w * .1, top + 30], [500 + w * .42, top + 125]], h, 90, 480, 620, 950, .16, -.08, 22);
  // 反摺邊
  sheet(g, [[500 - w - 78, 505], [500 - w - 50, top - 105], [500 - w * .1, top + 30], [500 - w * .2, top + 72]], h, 120, 500, 500, 780, .34, .12, 8);
  g.save(); g.lineWidth = 2.5; g.globalAlpha = sheer() ? .1 : .28; for (const [x, y] of [[-w * .72, top + 40], [-w * .38, top + 60], [w * .3, top + 105], [w * .72, top + 40]]) { g.strokeStyle = tone(h, -.4); g.beginPath(); g.moveTo(BIND.x + x * .06, BIND.y); g.quadraticCurveTo(500 + x * .4, BIND.y - 110, 500 + x, y); g.stroke(); } g.restore();
}
function stems(g, below) {
  g.save(); g.lineCap = "round"; const list = below ? S.items : S.items.filter(i => !isFill(i));
  list.forEach((p, k) => {
    const dx = Math.max(-1, Math.min(1, (p.x - 500) / 350)), bx = BIND.x + dx * 20; g.lineWidth = Math.max(6, S.unit * .42);
    const L = g.createLinearGradient(bx - 5, 0, bx + 6, 0); L.addColorStop(0, "#7ba05a"); L.addColorStop(1, "#486c39"); g.strokeStyle = below ? L : "#54783f";
    g.beginPath(); if (below) { g.moveTo(bx, BIND.y); g.lineTo(BIND.x - dx * 105 + (k % 3 - 1) * 9, 1165 + (k * 37 % 30)); } else { g.moveTo(p.x, p.y); g.quadraticCurveTo(BIND.x + dx * 110, BIND.y - 200, bx, BIND.y); } g.stroke();
  }); g.restore();
}
const tints = {};
function tint(st, m, h, n = 768) { // tools/ribbon.py 出嘅灰階圖(左明暗、右反光)，喺度上色
  const id = [st, m, h, n].join(); if (tints[id]) return tints[id];
  const im = IMG[`bow-${st}-${m}`], c = document.createElement("canvas"); c.width = n * 2; c.height = n; const g = c.getContext("2d", {willReadFrequently: true}); g.drawImage(im, 0, 0, n * 2, n);
  const d = g.getImageData(0, 0, n * 2, n).data, o = g.createImageData(n, n), q = o.data, lin = v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4, b = hex(h).map(v => lin(v / 255)), mean = (b[0] + b[1] + b[2]) / 3;
  const out = new Uint8ClampedArray(1025); for (let i = 0; i < 1025; i++) { const v = i / 1024; out[i] = 255 * (v <= .0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - .055); }
  const base = b.map(v => { const t = new Float32Array(256); for (let i = 0; i < 256; i++) { const k = i / 255 * 1.2; t[i] = v ** (1 + .35 * (1 - Math.min(k, 1))) * (.2 + 1.22 * k ** 1.55); } return t; });
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const i = (y * n * 2 + x) * 4, j = i + n * 4, k = (y * n + x) * 4, a = d[i + 3]; if (!a) continue; const s = d[j] / 255; for (let e = 0; e < 3; e++) q[k + e] = out[Math.min(1024, (base[e][d[i]] + s * (.5 * b[e] + .05 + .1 * (1 - mean))) * 1024 | 0)]; q[k + 3] = a; }
  c.width = n; g.putImageData(o, 0, 0); return tints[id] = c;
}
function ribbon(g, h) { // 320×320 單位，個結喺 (160,95)
  g.save(); g.shadowColor = S.rmat === "organza" ? "#1c1a1833" : "#1c1a1866"; g.shadowBlur = 14; g.shadowOffsetY = 6; g.drawImage(tint(S.rstyle, S.rmat, h), BIND.x - 160, BIND.y - 95, 320, 320); g.restore();
}
function drawFill(g, it) {
  const f = F[it.f], hs = f.h, im = IMG[key(it)], dx = it.x - BIND.x, dy = it.y - BIND.y, ang = Math.atan2(dx, -dy), one = hs.length === 1, st = f.stack, wood = one || st;
  for (let k = 0; k < hs.length; k++) {
    const h = hs[k] * it.s, w = h * im.width / im.height, off = one || st ? 0 : [0, -.1, .1][k], len = Math.hypot(dx, dy) - (st ? k * 105 : one ? 0 : [0, 95, 60][k]);
    g.save(); g.translate(BIND.x, BIND.y); g.rotate(ang + off); g.strokeStyle = f.stem || (wood ? "#7c8f6a" : "#7f9268"); g.lineWidth = wood ? 5 : 3; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -len + h * (f.base || .9)); g.stroke();
    g.translate(0, -len + h); g.rotate(it.a * (st ? .5 : 1) + off * 2); g.scale((it.flip ? -1 : 1) * (k % 2 ? -1 : 1), 1); g.shadowColor = "#1c241e40"; g.shadowBlur = 8; g.shadowOffsetY = 4;
    g.drawImage(im, -w * (it.f === "eucalyptus" ? .42 : .5), -h, w, h); g.restore();
  }
}
function drawHead(g, it) {
  const R = radius(it), dx = (it.x - DOME.x) / 360, dy = (it.y - DOME.y) / 360, d = Math.min(1, Math.hypot(dx, dy)), im = sprite(key(it), d * d * .8 + Math.max(0, dy) * .3), up = F[it.f].up;
  const k = 2 * R / Math.max(im.width, im.height), w = im.width * k, h = im.height * k;
  g.save(); g.translate(it.x, it.y); g.shadowColor = "#1a151c8c"; g.shadowBlur = R * .26; g.shadowOffsetY = R * .1;
  if (up) g.rotate(Math.atan2(it.x - BIND.x, BIND.y - it.y) * .9 + it.a);
  else { const t = Math.atan2(dy, dx); g.rotate(t); g.scale(1 - .24 * d * d, 1); g.rotate(-t + it.a); } // 邊位嘅花向外側
  g.drawImage(im, -w / 2, -h / 2, w, h); g.restore();
}
function scene(g, mark) {
  const w = span(), p = PAPERS.find(x => x[0] === S.paper)[2], rb = S.ribbon !== "none" && S.ribbon, any = S.items.length;
  if (any) {
    g.save(); g.filter = "none"; const sh = g.createRadialGradient(500, 1190, 10, 500, 1190, 260); sh.addColorStop(0, "#27352d38"); sh.addColorStop(1, "#27352d00"); g.scale(1, .16); g.translate(0, 6250); g.fillStyle = sh; g.fillRect(200, 900, 600, 600); g.restore();
    stems(g, true);
    if (p) { // 伸出紙角嘅葉材畫喺包裝紙後面，唔會有齊口切痕
      g.save(); g.beginPath(); g.rect(-200, 490, 1400, 800); g.clip(); for (const it of S.items) if (isFill(it)) drawFill(g, it); g.restore(); backPaper(g, w, p);
    } stems(g, false);
    // 有包裝紙時，葉材唔可以喺紙角下面穿出嚟
    const mask = new Path2D(); mask.rect(-200, -200, 1400, 690); mask.moveTo(500 - w - 78, 490); mask.lineTo(500 + w + 78, 490); mask.lineTo(BIND.x, BIND.y); mask.closePath();
    for (const it of S.items) if (isFill(it)) { g.save(); if (p) g.clip(mask); drawFill(g, it); g.restore(); } else drawHead(g, it);
    if (p) frontPaper(g, w, p); if (rb) ribbon(g, RIBBONS.find(x => x[0] === rb)[2]);
  }
  if (mark && sel >= 0 && S.items[sel]) {
    const it = S.items[sel], R = isFill(it) ? 60 : radius(it) + 5, y = isFill(it) ? it.y + 60 : it.y;
    g.save(); g.lineWidth = 7; g.strokeStyle = "#fff"; g.beginPath(); g.arc(it.x, y, R, 0, 7); g.stroke(); g.lineWidth = 3; g.strokeStyle = "#24483a"; g.stroke(); g.restore();
  }
}
let queued = false;
function draw() { if (queued) return; queued = true; requestAnimationFrame(() => { queued = false; ctx.setTransform(cv.width / W, 0, 0, cv.height / H, 0, 0); ctx.clearRect(0, 0, W, H); scene(ctx, true); }); }
function fit() { const b = cv.parentElement.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1), h = Math.min(b.height, b.width * H / W); cv.style.height = h + "px"; cv.style.width = h * W / H + "px"; cv.height = Math.round(h * dpr); cv.width = Math.round(h * W / H * dpr); draw(); }

/* ---------- 改花 ---------- */
function change(fn) { remember(); fn(); sel = Math.min(sel, S.items.length - 1); commit(); }
function add(k, n = 1) {
  const room = MAX - S.items.length; if (room <= 0) return toast(`一束最多 ${MAX} 枝`);
  const [f, c] = k.split("-"); change(() => { const m = S.manual; for (let i = 0; i < Math.min(n, room); i++) { const it = {f, c}; m ? squeeze(it) : S.items.push(it); } if (!m) arrange(); sel = -1; });
}
function remove(k) {
  const i = S.items.map(key).lastIndexOf(k); if (i < 0) return;
  change(() => { S.items.splice(i, 1); if (!S.manual) arrange(); sel = -1; });
}
function loadRecipe(r) {
  change(() => { S.items = Object.entries(r[2]).flatMap(([k, n]) => Array.from({length: n}, () => { const [f, c] = k.split("-"); return {f, c}; })); Object.assign(S, LOOK, {paper: r[3], ribbon: r[4]}, r[5]); S.seed = 1; arrange(); sel = -1; });
}

/* ---------- 拖動 ---------- */
let drag = null;
const at = e => { const b = cv.getBoundingClientRect(); return {x: (e.clientX - b.left) / b.width * W, y: (e.clientY - b.top) / b.height * H}; };
function hit(p) {
  for (let i = S.items.length - 1; i >= 0; i--) { const t = S.items[i]; if (!isFill(t) && Math.hypot(t.x - p.x, t.y - p.y) < radius(t) * .92) return i; }
  let b = -1, bd = 95; S.items.forEach((t, i) => { if (isFill(t)) { const d = Math.hypot(t.x - p.x, t.y + 60 - p.y); if (d < bd) { bd = d; b = i; } } }); return b;
}
cv.addEventListener("pointerdown", e => { const p = at(e), i = hit(p); sel = i; if (i >= 0) { const t = S.items[i]; drag = {ox: t.x - p.x, oy: t.y - p.y, moved: false, before: JSON.stringify(S)}; cv.setPointerCapture(e.pointerId); } draw(); toolbar(); });
cv.addEventListener("pointermove", e => {
  const p = at(e); if (!drag) { if (e.pointerType === "mouse") cv.style.cursor = hit(p) >= 0 ? "grab" : ""; return; }
  const t = S.items[sel], x = p.x + drag.ox, y = p.y + drag.oy; if (!drag.moved && Math.hypot(x - t.x, y - t.y) < 6) return;
  if (!drag.moved) { drag.moved = true; past.push(drag.before); } t.x = Math.max(60, Math.min(940, x)); t.y = Math.max(40, Math.min(840, y)); S.manual = true; draw();
});
const drop = () => { if (drag?.moved) commit(); drag = null; };
cv.addEventListener("pointerup", drop); cv.addEventListener("pointercancel", drop);
cv.addEventListener("keydown", e => {
  if (!S.items.length) return; const d = {ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, -12], ArrowDown: [0, 12]}[e.key];
  if (e.key === "n" || e.key === "Enter") { sel = (sel + 1) % S.items.length; draw(); toolbar(); e.preventDefault(); }
  else if (e.key === "Escape") { sel = -1; draw(); toolbar(); }
  else if (sel >= 0 && d) { e.preventDefault(); change(() => { S.items[sel].x += d[0]; S.items[sel].y += d[1]; S.manual = true; }); }
  else if (sel >= 0 && (e.key === "Delete" || e.key === "Backspace")) { e.preventDefault(); act("del"); }
});
function act(a) {
  if (sel < 0) return; change(() => {
    const t = S.items[sel]; S.manual = true;
    if (a === "small") t.s = Math.max(.55, t.s * .9); if (a === "big") t.s = Math.min(1.7, t.s * 1.1); if (a === "turn") t.a += F[t.f].up || isFill(t) ? .2 : .5;
    if (a === "front") { S.items.splice(sel, 1); S.items.push(t); sel = S.items.length - 1; } if (a === "back") { S.items.splice(sel, 1); S.items.unshift(t); sel = 0; }
    if (a === "del") { S.items.splice(sel, 1); sel = -1; }
  });
}
$("tools").onclick = e => { const a = e.target.dataset.act; if (a) act(a); };
function toolbar() { const t = S.items[sel]; $("tools").hidden = !t; if (t) $("selName").textContent = label(t.f, t.c); }

/* ---------- 介面 ---------- */
const el = (h) => { const t = document.createElement("template"); t.innerHTML = h.trim(); return t.content.firstChild; };
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}[c]));
const src = k => window.FLOWER_IMG[k];
let toastT; function toast(m) { const t = $("toast"); t.textContent = m; t.classList.add("on"); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("on"), 2400); }

/* 分段掣：揀花分類、包裝紙/絲帶 共用 */
function seg(name, list, cur, pick) {
  const d = el(`<div class="seg" role="group" aria-label="${name}">${list.map(([id, t, n]) => `<button type="button" data-s="${id}" aria-pressed="${id === cur}">${t}${n ? `<em>${n}</em>` : ""}</button>`).join("")}</div>`);
  d.onclick = e => { const b = e.target.closest("button"); if (b) pick(b.dataset.s); }; return d;
}
const CATS = ["主花", "襯花", "點綴", "葉材"], COLS = 4; // COLS 要同 styles.css .grid 一致
let cat = CATS[0], openF = {"主花": "rose"}, credits;
for (const f of FLOWERS) picked[f.id] = f.colors[0][0];
const stepper = (k, n) => { const t = label(...k.split("-")); return `<div class="step" data-k="${k}"><button type="button" data-d="-1" aria-label="減一枝${t}" ${n ? "" : "disabled"}>−</button><output>${n}</output><button type="button" data-d="1" class="plus" aria-label="加一枝${t}">+</button></div>`; };
const num = n => n ? `<em>${n}</em>` : "";
const kindsOf = (q, x, c) => q.colors.some(y => y[5]) ? `<div class="kinds">${q.colors.filter(y => y[5]).map(y => `<button type="button" data-c="${y[0]}" aria-pressed="${y === x}" aria-label="${y[5]}，${y[1]}"><img alt="" src="${src(q.id + "-" + y[0])}"><span lang="en">${y[5]}</span>${num(c[q.id + "-" + y[0]])}</button>`).join("")}</div><p class="note">其他顏色（冇指定品種）</p>` : "";
const swatches = (q, x, c) => { const L = q.colors.filter(y => !y[5]); return q.colors.length > 1 ? `<div class="sw">${L.map(y => `<button type="button" data-c="${y[0]}" aria-pressed="${y === x}" aria-label="${y[1]}色" title="${y[1]}"><i style="background:${y[2]}"></i>${num(c[q.id + "-" + y[0]])}</button>`).join("")}</div>` : ""; };
function pageFlowers() {
  const p = $("p-flowers"), c = counts(), total = S.items.length, at = document.activeElement, foc = p.contains(at) && ["s", "f", "c", "d"].map(x => at.dataset[x] && `[data-${x}="${at.dataset[x]}"]`).find(Boolean), fk = at?.closest?.("[data-k]")?.dataset.k;
  const sum = id => S.items.reduce((a, i) => a + (i.f === id), 0);
  p.replaceChildren(seg("花材分類", [...CATS.map(x => [x, x]), ["picked", "已揀", total]], cat, x => { cat = x; pageFlowers(); p.scrollTop = 0; }));
  if (cat === "picked") {
    if (!total) p.append(el(`<p class="blank">未揀花。<br>喺上面揀個分類開始。</p>`));
    else p.append(el(`<ul class="chosen">${FLOWERS.flatMap(f => f.colors.map(x => f.id + "-" + x[0])).filter(k => c[k]).map(k => `<li><img alt="" src="${src(k)}"><b>${label(...k.split("-"))}</b>${stepper(k, c[k])}</li>`).join("")}</ul>`));
  } else {
    const L = FLOWERS.filter(f => f.group === cat), o = L.findIndex(f => f.id === openF[cat]), grid = el(`<div class="grid"></div>`);
    L.forEach((f, i) => {
      const n = sum(f.id); grid.append(el(`<button type="button" class="tile" data-f="${f.id}" aria-expanded="${i === o}"><img alt="" src="${src(f.id + "-" + picked[f.id])}"><span>${f.name}</span>${n ? `<em aria-label="已揀 ${n} 枝">${n}</em>` : ""}</button>`));
      if (o >= 0 && i === Math.min(L.length - 1, (Math.floor(o / COLS) + 1) * COLS - 1)) { // 詳情展開喺嗰行下面
        const q = L[o], x = color(q.id, picked[q.id]), k = q.id + "-" + x[0];
        grid.append(el(`<div class="detail" style="--at:${o % COLS}"><div class="flower-head"><b>${q.name}<small>${x[5] ? `<span lang="en">${x[5]}</span>・${x[1]}` : x[1] + (x[4] ? "・原相顏色" : "・調色")}</small></b>${stepper(k, c[k] || 0)}</div>${kindsOf(q, x, c)}${swatches(q, x, c)}</div>`));
      }
    }); p.append(grid);
  }
  p.append(credits ||= el(`<details><summary>相片來源同版權</summary><p>花材相片嚟自 Wikimedia Commons 同 Flickr，標示 BY-NC 嘅相只限非商業用途。全部已去背、裁切；標示「調色」嘅顏色由真花相調出嚟，同實物可能有偏差。改過嘅相沿用原本嘅授權條款。</p><ul>${window.FLOWER_CREDITS.map(x => `<li><a target="_blank" rel="noopener" href="${esc(x.page)}">${esc(x.title)}</a>，${esc(x.author || "不詳")}，${x.licenseUrl ? `<a target="_blank" rel="noopener" href="${esc(x.licenseUrl)}">${esc(x.license)}</a>` : esc(x.license)}</li>`).join("")}</ul></details>`));
  if (foc) (p.querySelector(fk && foc.startsWith("[data-d") ? `[data-k="${fk}"] ${foc}:not(:disabled)` : foc) || p.querySelector(fk ? `[data-k="${fk}"] .plus` : ".seg [aria-pressed=true]"))?.focus({preventScroll: true});
}
$("p-flowers").onclick = e => {
  const b = e.target.closest("button"); if (!b) return; const d = b.dataset;
  if (d.d) { const k = b.parentElement.dataset.k; d.d > 0 ? add(k) : remove(k); }
  else if (d.c) { picked[openF[cat]] = d.c; pageFlowers(); }
  else if (d.f) { openF[cat] = openF[cat] === d.f ? "" : d.f; const c = counts(); if (!c[d.f + "-" + picked[d.f]]) picked[d.f] = F[d.f].colors.find(x => c[d.f + "-" + x[0]])?.[0] || picked[d.f]; pageFlowers(); $("p-flowers").querySelector(".detail")?.scrollIntoView({block: "nearest"}); }
};
function mainFamily() { // 用花頭面積計主色；白同綠唔當主色，除非得佢哋
  const o = {}; for (const i of S.items) if (!isFill(i)) { const g = color(i.f, i.c)[3]; o[g] = (o[g] || 0) + F[i.f].size ** 2 * (g === "white" || g === "green" ? .25 : 1); }
  return Object.entries(o).sort((a, b) => b[1] - a[1])[0]?.[0];
}
const pics = ks => `<span class="pics">${ks.slice(0, 3).map(k => `<img alt="" src="${src(k)}">`).join("")}</span>`;
function pageMatch() {
  const p = $("p-match"), fam = mainFamily(); p.replaceChildren();
  if (fam) {
    p.append(el(`<h2>襯你而家束花</h2>`));
    for (const [n, why, ...fl] of PAIRS[fam]) { const b = el(`<button type="button" class="recipe">${pics(fl.map(x => x[0]))}<span><b>${n}</b><small>${why}</small><small>${fl.map(([k, q]) => label(...k.split("-")) + " ×" + q).join("、")}</small></span><span class="add">加入</span></button>`); b.onclick = () => { if (S.items.length + fl.reduce((a, x) => a + x[1], 0) > MAX) return toast(`一束最多 ${MAX} 枝`); change(() => { const m = S.manual; for (const [k, q] of fl) for (let i = 0; i < q; i++) { const [f, c] = k.split("-"), it = {f, c}; m ? squeeze(it) : S.items.push(it); } if (!m) arrange(); sel = -1; }); toast("加咗" + n); }; p.append(b); }
  }
  p.append(el(`<h2>現成配搭</h2>`), el(`<p class="note">會換走而家束花，唔啱可以撳「還原」。</p>`));
  for (const r of RECIPES) { const b = el(`<button type="button" class="recipe">${pics(Object.keys(r[2]))}<span><b>${r[0]}</b><small>${r[1]}</small></span><span class="add">試下</span></button>`); b.onclick = () => loadRecipe(r); p.append(b); }
}
const chipImg = {};
function chip(id, fn) { if (!chipImg[id]) { const c = document.createElement("canvas"); c.width = 160; c.height = 120; fn(c.getContext("2d")); chipImg[id] = c.toDataURL(); } return `url(${chipImg[id]}) center/cover`; }
const hexOf = (L, id, d) => L.find(x => x[0] === id)[2] || d;
function paperChip(m) { const h = hexOf(PAPERS, S.paper, "#c49a6c"); return chip("p" + m + h, g => { // 用真正包花嗰段程式畫，揀到乜見到乜
  g.fillStyle = "#7f9a83"; g.fillRect(0, 0, 160, 120); const old = S.pmat; S.pmat = m; g.save(); g.scale(.8, .8); g.translate(-400, -780); sheet(g, [[380, 770], [620, 770], [620, 950], [380, 950]], h, 380, 770, 620, 950, .12, -.1); g.restore(); S.pmat = old; }); }
const bowChip = (st, m) => { const h = hexOf(RIBBONS, S.ribbon, "#dcc19a"); return chip("r" + st + m + h, g => { g.fillStyle = "#e6ece8"; g.fillRect(0, 0, 160, 120); g.drawImage(tint(st, m, h, 160), 20, st === "simple" ? 5 : 0, 120, 120); }); };
let wrapSec = "paper";
function pageWrap() {
  const p = $("p-wrap"), none = "repeating-linear-gradient(45deg,#fff 0 6px,#e4e9e6 6px 8px)"; p.replaceChildren(seg("包裝", [["paper", "包裝紙"], ["ribbon", "絲帶"]], wrapSec, x => { wrapSec = x; pageWrap(); p.scrollTop = 0; p.querySelector(`[data-s=${x}]`).focus({preventScroll: true}); }));
  for (const [t, list, k, bg, base] of [
    ["材質", PMATS, "pmat", x => paperChip(x[0]), "paper"], ["顏色", PAPERS, "paper", x => x[2] || none],
    ["綁法", RSTYLES, "rstyle", x => bowChip(x[0], S.rmat), "ribbon"], ["材質", RMATS, "rmat", x => bowChip(S.rstyle, x[0]), "ribbon"], ["顏色", RIBBONS, "ribbon", x => x[2] || none]].filter(x => (x[4] || x[2]) === wrapSec)) {
    const off = base && S[base] === "none", d = el(`<div class="chips${base ? " pic" : ""}" data-k="${k}">${list.map(x => `<button type="button" data-v="${x[0]}" aria-pressed="${!off && S[k] === x[0]}"><i style="background:${bg(x)}"></i>${x[1]}</button>`).join("")}</div>`);
    d.onclick = e => { const b = e.target.closest("button"); if (!b) return; change(() => { S[k] = b.dataset.v; if (off) S[base] = blank()[base]; }); p.querySelector(`[data-k=${k}] [data-v="${b.dataset.v}"]`)?.focus({preventScroll: true}); }; p.append(el(`<h2>${t}</h2>`), d);
  }
  p.append(el(`<p class="note">包裝紙同絲帶係電腦畫嘅效果圖，唔係相片。</p>`));
}
const nameOf = (L, id) => L.find(x => x[0] === id)[1];
const paperText = () => S.paper === "none" ? nameOf(PAPERS, "none") : nameOf(PMATS, S.pmat) + "・" + nameOf(PAPERS, S.paper);
const ribbonText = () => S.ribbon === "none" ? nameOf(RIBBONS, "none") : nameOf(RMATS, S.rmat) + "・" + nameOf(RIBBONS, S.ribbon) + "・" + nameOf(RSTYLES, S.rstyle);
const listOf = () => Object.entries(counts()).sort((a, b) => FLOWERS.indexOf(F[a[0].split("-")[0]]) - FLOWERS.indexOf(F[b[0].split("-")[0]])).map(([k, n]) => [label(...k.split("-")), n]);
const listText = () => "花束清單\n" + listOf().map(([a, n]) => `${a} × ${n}`).join("\n") + `\n包裝紙：${paperText()}\n絲帶：${ribbonText()}`;
function pageSave() {
  const p = $("p-save"), L = listOf(), dis = L.length ? "" : "disabled"; const old = p.querySelector(".name")?.value || ""; p.replaceChildren();
  p.append(el(`<h2>花材清單</h2>`), L.length ? el(`<ul class="list">${L.map(([a, n]) => `<li><span>${a}</span><b>${n} 枝</b></li>`).join("")}</ul>`) : el(`<p class="note">未有花。去「花材」揀返幾枝先。</p>`));
  const s = el(`<div><button type="button" class="main" ${dis}>分享圖片同清單</button><div class="row"><button type="button" class="ghost" ${dis}>下載圖片</button><button type="button" class="ghost" ${dis}>複製清單</button></div><h2>儲存呢束花</h2><label for="nm">名</label><input class="name" id="nm" maxlength="24" placeholder="例如：媽咪生日"><button type="button" class="main" ${dis}>儲存</button></div>`);
  const [share, dl, copy, save] = s.querySelectorAll("button"); s.querySelector("input").value = old; p.append(s);
  dl.onclick = async () => { const a = document.createElement("a"), u = URL.createObjectURL(await poster()); a.href = u; a.download = "我的花束.png"; a.click(); setTimeout(() => URL.revokeObjectURL(u), 5000); };
  const doCopy = async () => { try { await navigator.clipboard.writeText(listText()); toast("清單已複製"); } catch { const t = document.createElement("textarea"); t.value = listText(); document.body.append(t); t.select(); const ok = document.execCommand("copy"); t.remove(); toast(ok ? "清單已複製" : "複製唔到，可以改用下載圖片"); } }; copy.onclick = doCopy;
  share.onclick = async () => { const f = new File([await poster()], "bouquet.png", {type: "image/png"}); if (navigator.canShare?.({files: [f]})) { try { await navigator.share({files: [f], text: listText()}); } catch (e) { if (e.name !== "AbortError") toast("分享唔到，可以改用下載圖片"); } } else { dl.click(); toast("呢部機唔支援直接分享，已改為下載圖片"); } };
  save.onclick = () => { const all = store.get("bouquets", []), c = document.createElement("canvas"); c.width = 240; c.height = 300; const g = c.getContext("2d"); g.fillStyle = "#e8eeea"; g.fillRect(0, 0, 240, 300); g.scale(.24, .24); scene(g); all.unshift({id: Date.now(), name: s.querySelector("input").value.trim() || "花束 " + (all.length + 1), img: c.toDataURL("image/jpeg", .82), s: JSON.stringify(S)}); if (!store.set("bouquets", all)) return toast("呢度儲存唔到，可以改用下載圖片"); s.querySelector("input").value = ""; pageSave(); toast("已儲存"); };
  const all = store.get("bouquets", []); if (all.length) {
    const g = el(`<div class="saved"></div>`); for (const b of all) { const d = el(`<div><button type="button" class="open"><img alt="" src="${esc(b.img)}">${esc(b.name)}</button><button type="button" class="rm" aria-label="刪除${esc(b.name)}">刪除</button></div>`); d.querySelector(".open").onclick = () => { change(() => { S = {...LOOK, ...JSON.parse(b.s)}; sel = -1; }); toast("已打開" + b.name); }; const rm = d.querySelector(".rm"); rm.onclick = () => { if (!rm.dataset.ok) { rm.dataset.ok = 1; rm.textContent = "再撳一下確認刪除"; return; } store.set("bouquets", store.get("bouquets", []).filter(x => x.id !== b.id)); pageSave(); }; g.append(d); }
    p.append(el(`<h2>已儲存</h2>`), g);
  }
}
function poster() { // 圖片連花材清單，去花店可以直接俾人睇
  const L = listOf(), rows = Math.ceil(L.length / 2), h = H + 120 + rows * 46 + 60, c = document.createElement("canvas"); c.width = 1200; c.height = h * 1.2; const g = c.getContext("2d"); g.scale(1.2, 1.2);
  const b = g.createRadialGradient(500, 480, 50, 500, 480, 850); b.addColorStop(0, "#f3f6f3"); b.addColorStop(1, "#dfe6e1"); g.fillStyle = b; g.fillRect(0, 0, W, H); g.fillStyle = "#fff"; g.fillRect(0, H, W, h); scene(g);
  const ff = '"PingFang HK","Microsoft JhengHei","Noto Sans HK",sans-serif'; g.fillStyle = "#24483a"; g.font = `700 32px ${ff}`; g.fillText("花材清單", 60, H + 62); g.fillStyle = "#1b2a23"; g.font = `25px ${ff}`;
  L.forEach(([a, n], i) => g.fillText(`${a} × ${n}`, 60 + (i % 2) * 450, H + 115 + (i >> 1) * 46, 430)); g.fillStyle = "#5b6b63"; g.font = `22px ${ff}`; g.fillText(`包裝紙：${paperText()}　絲帶：${ribbonText()}`, 60, H + 115 + rows * 46 + 6);
  g.font = `13px ${ff}`; g.fillText("相片：Wikimedia Commons / Flickr (CC)，作者見 app 內版權頁", 60, h - 14);
  return new Promise(r => c.toBlob(r, "image/png"));
}
function refresh() { const n = S.items.length; $("count").textContent = n ? n + " 枝" : ""; $("loading").hidden = true; $("empty").hidden = !!n; $("undo").disabled = !past.length; $("shuffle").disabled = $("reset").disabled = !n; toolbar(); pageFlowers(); pageMatch(); pageWrap(); pageSave(); }
$("undo").onclick = () => { if (!past.length) return; S = JSON.parse(past.pop()); sel = -1; commit(); };
$("shuffle").onclick = () => change(() => { S.seed++; arrange(); sel = -1; });
$("reset").onclick = () => { change(() => { S = blank(); sel = -1; }); tab(tabs[0]); toast("已清空，撳「還原」可以攞返"); };
const tabs = [...document.querySelectorAll("[role=tab]")];
function tab(t) { for (const x of tabs) { const on = x === t; x.setAttribute("aria-selected", on); x.tabIndex = on ? 0 : -1; $(x.getAttribute("aria-controls")).hidden = !on; } }
tabs.forEach((t, i) => { t.onclick = () => tab(t); t.onkeydown = e => { const d = {ArrowRight: 1, ArrowLeft: -1}[e.key]; if (d) { const n = tabs[(i + d + tabs.length) % tabs.length]; tab(n); n.focus(); } }; });

(async () => {
  await Promise.all(Object.entries(window.FLOWER_IMG).map(([k, u]) => { const i = IMG[k] = new Image(); i.src = u; return i.decode(); }));
  tab(tabs[0]); const old = store.get("bouquet-now", null); if (Array.isArray(old?.items)) { S = {...LOOK, ...old}; commit(); } else { loadRecipe(RECIPES.find(r => r[0] === "溫柔粉白")); past = []; refresh(); }
  new ResizeObserver(fit).observe(cv.parentElement); fit(); document.body.dataset.ready = 1;
})();
