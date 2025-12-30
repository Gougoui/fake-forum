fetch('data/comments.json').then(r=>r.json()).then(d=>{
  window.jsonData=d;
  render('hot');
});
function sortBy(type){
  document.querySelectorAll('.tabs button').forEach(b=>b.classList.remove('active'));
  event.target.classList.add('active');
  render(type);
}
function render(type){
  const list=document.getElementById('comment-list');
  list.innerHTML='';
  let arr=[...window.jsonData];
  if(type==='hot') arr.sort((a,b)=>b.like-a.like);
  document.getElementById('count').textContent=arr.length;
  arr.forEach(c=>list.appendChild(createCmt(c)));
}
function createCmt(o){
  const div=document.createElement('div');div.className='cmt';
  div.innerHTML=`
    <div class="cmt-header">
      <img class="avatar" src="img/${o.avatar}" alt="">
      <span class="name">${o.name}</span>
      <span class="time">${o.time}</span>
    </div>
    <div class="text">${o.text}</div>
    ${o.reply?o.reply.map(r=>`<div class="reply"><b>${r.name}：</b>${r.text}</div>`).join(''):''}
  `;
  return div;
}