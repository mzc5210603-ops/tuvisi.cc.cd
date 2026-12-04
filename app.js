/* RANKLY */
(function(){
'use strict';
var $=function(s){return document.querySelector(s)};
var KEY='rankly_list';
var items;
try{items=JSON.parse(localStorage.getItem(KEY)||'[]')}catch(e){items=[]}
if(!items.length)items=['深夜写代码时的第一首歌','最想定居的城市','一周里最期待的一天','手机里最常用的 App','重启人生想学的技能'];
function save(){localStorage.setItem(KEY,JSON.stringify(items))}
function render(){
  $('#list').innerHTML=items.map(function(t,i){
    return '<div class="row"><span class="num">'+(i+1)+'</span><span class="txt">'+escapeHtml(t)+'</span><button class="up" data-i="'+i+'">↑</button><button class="down" data-i="'+i+'">↓</button><button class="del" data-i="'+i+'">×</button></div>';
  }).join('')||'<div style="text-align:center;color:#5c83ad;padding:30px;font-size:12px">列表空了，添加一个吧</div>';
  Array.prototype.forEach.call(document.querySelectorAll('.up'),function(b){b.addEventListener('click',function(){var i=+b.getAttribute('data-i');if(i>0){var t=items[i];items[i]=items[i-1];items[i-1]=t;save();render()}})});
  Array.prototype.forEach.call(document.querySelectorAll('.down'),function(b){b.addEventListener('click',function(){var i=+b.getAttribute('data-i');if(i<items.length-1){var t=items[i];items[i]=items[i+1];items[i+1]=t;save();render()}})});
  Array.prototype.forEach.call(document.querySelectorAll('.del'),function(b){b.addEventListener('click',function(){items.splice(+b.getAttribute('data-i'),1);save();render()})});
}
function add(){
  var v=$('#itemInput').value.trim();if(!v)return;items.push(v);save();render();$('#itemInput').value='';
}
$('#add').addEventListener('click',add);
$('#itemInput').addEventListener('keydown',function(e){if(e.key==='Enter')add()});
$('#reset').addEventListener('click',function(){items=['深夜写代码时的第一首歌','最想定居的城市','一周里最期待的一天','手机里最常用的 App','重启人生想学的技能'];save();render()});
$('#copy').addEventListener('click',function(){
  var t=$('#title').value+'\n\n'+items.map(function(x,i){return (i+1)+'. '+x}).join('\n');
  if(navigator.clipboard)navigator.clipboard.writeText(t);
});
function escapeHtml(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
render();
})();
