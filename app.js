const STORAGE_KEY = 'cite-des-ombres-save-v1';
const today = () => new Date().toLocaleDateString('en-CA');
const defaultState = () => ({
  name: 'Le Novice', outfit: 'streetwear', hair: 'fade', aura: 'mystery',
  xp: 0, level: 1, coins: 100, reputation: 0, questsCompleted: 0,
  owned: [], equipped: '', questDate: today(), completedToday: []
});
let state = loadState();
const quests = [
  {id:'wander', icon:'⌖', title:'Faire un tour du quartier', detail:'Ta première exploration commence ici.', xp:35, coins:20, rep:5},
  {id:'challenge', icon:'⚡', title:'Relever le défi du soir', detail:'Prouve que tu as ce qu’il faut.', xp:45, coins:25, rep:8},
  {id:'identity', icon:'✦', title:'Affirmer ton identité', detail:'Un vrai habitant soigne son style.', xp:30, coins:15, rep:5}
];
const shop = [
  {id:'chain', icon:'⛓', name:'Chaîne argentée', desc:'Un détail qui fait la différence.', price:55},
  {id:'neon', icon:'◈', name:'Lueur néon', desc:'Une aura qui ne passe pas inaperçue.', price:75},
  {id:'crown', icon:'♛', name:'Couronne urbaine', desc:'Pour ceux qui visent le sommet.', price:120}
];
function loadState(){
  try { const saved = JSON.parse(localStorage.getItem(STORAGE_KEY)); return saved ? {...defaultState(), ...saved} : defaultState(); }
  catch { return defaultState(); }
}
function save(){ localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
function levelGoal(level=state.level){ return 100 + (level-1)*35; }
function checkNewDay(){ if(state.questDate !== today()){ state.questDate=today(); state.completedToday=[]; save(); } }
function el(id){ return document.getElementById(id); }
function render(){
  checkNewDay();
  el('characterName').textContent=state.name;
  el('levelTag').textContent=`NIV. ${state.level}`;
  el('styleLabel').textContent=({streetwear:'Streetwear luxe',techwear:'Techwear futuriste',elegant:'Élégant chic',sport:'Sportwear premium'})[state.outfit];
  el('reputation').innerHTML=`${state.reputation} <small>REP</small>`;
  el('xpNow').textContent=state.xp; el('xpGoal').textContent=levelGoal();
  el('xpBar').style.width=`${Math.min(100,state.xp/levelGoal()*100)}%`;
  el('coinStat').textContent=state.coins; el('headerCoins').textContent=state.coins;
  el('questStat').textContent=state.questsCompleted; el('levelStat').textContent=state.level;
  const avatar=el('avatarStage'); avatar.dataset.outfit=state.outfit; avatar.dataset.hair=state.hair; avatar.dataset.aura=state.aura;
  el('questList').innerHTML=quests.map(q=>{
    const done=state.completedToday.includes(q.id);
    return `<div class="quest-item"><div class="quest-symbol">${q.icon}</div><div class="quest-info"><strong>${q.title}</strong><small>${q.detail}</small></div><span class="quest-reward">+${q.xp} XP · +${q.coins} ◆</span><button class="quest-button" data-quest="${q.id}" ${done?'disabled':''}>${done?'Terminée':'Faire'}</button></div>`;
  }).join('');
  const count=state.completedToday.length; el('questCount').textContent=`${count} / ${quests.length}`;
  el('shopItems').innerHTML=shop.map(item=>{
    const owned=state.owned.includes(item.id);
    return `<div class="shop-item"><div class="item-art">${item.icon}</div><strong>${item.name}</strong><small>${item.desc}</small><button class="buy-button" data-item="${item.id}" ${owned?'disabled':''}>${owned?'Possédé':`Acheter · ${item.price} ◆`}</button></div>`;
  }).join('');
}
function toast(message){ const node=el('toast'); node.textContent=message; node.classList.add('show'); clearTimeout(toast.timer); toast.timer=setTimeout(()=>node.classList.remove('show'),2400); }
function addXP(amount){
  state.xp+=amount;
  while(state.xp>=levelGoal()) { state.xp-=levelGoal(); state.level++; state.coins+=25; toast(`Niveau ${state.level} atteint ! +25 pièces bonus`); }
}
function completeQuest(id){
  const quest=quests.find(q=>q.id===id);
  if(!quest || state.completedToday.includes(id)) return;
  state.completedToday.push(id); state.questsCompleted++; state.coins+=quest.coins; state.reputation+=quest.rep; addXP(quest.xp); save(); render();
  toast(`Quête terminée : +${quest.xp} XP et +${quest.coins} pièces !`);
}
function buyItem(id){
  const item=shop.find(x=>x.id===id);
  if(!item || state.owned.includes(id)) return;
  if(state.coins<item.price){toast('Pas assez de pièces. Accomplis quelques quêtes !');return;}
  state.coins-=item.price; state.owned.push(id); state.equipped=id; save(); render(); toast(`${item.name} ajouté à ta collection !`);
}
function openModal(){
  el('nameInput').value=state.name; el('outfitSelect').value=state.outfit; el('hairSelect').value=state.hair; el('auraSelect').value=state.aura;
  el('customizeModal').hidden=false; el('nameInput').focus();
}
function closeModal(){el('customizeModal').hidden=true;}
el('openCustomize').addEventListener('click',openModal);
el('closeCustomize').addEventListener('click',closeModal);
el('customizeModal').addEventListener('click',e=>{if(e.target===el('customizeModal'))closeModal();});
el('saveCharacter').addEventListener('click',()=>{
  const name=el('nameInput').value.trim();
  if(name) state.name=name;
  state.outfit=el('outfitSelect').value; state.hair=el('hairSelect').value; state.aura=el('auraSelect').value;
  save();render();closeModal();toast('Ton personnage a été mis à jour.');
});
el('questList').addEventListener('click',e=>{const button=e.target.closest('[data-quest]');if(button)completeQuest(button.dataset.quest);});
el('shopItems').addEventListener('click',e=>{const button=e.target.closest('[data-item]');if(button)buyItem(button.dataset.item);});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal();});
render();
