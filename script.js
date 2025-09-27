const btn = document.getElementById('gerarBtn');
const res = document.getElementById('resultado');


btn.addEventListener('click', gerarTabuada);


function gerarTabuada(){
const n = Number(document.getElementById('numero').value) || 0;
res.innerHTML = '';


for(let i=1;i<=10;i++){
const linha = document.createElement('div');
linha.className = 'linha';


const left = document.createElement('div');
left.className = 'left';
left.textContent = `${n} x ${i}`;


const right = document.createElement('div');
right.className = 'right';
right.textContent = `${n*i}`;


linha.appendChild(left);
linha.appendChild(right);
res.appendChild(linha);


setTimeout(()=> linha.classList.add('show'), i * 80);
}
}