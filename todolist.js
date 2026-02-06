const input = document.getElementById('taskInput')
const bouton = document.getElementById('addBtn')
const ul = document.getElementById('taskList')
const toutes = document.getElementById('toutes')
const faire = document.getElementById('faire')
const faites = document.getElementById('faites')

let tab = JSON.parse(localStorage.getItem('tab')) || []

function sauvegarde (){
  localStorage.setItem('tab',JSON.stringify(tab))
}

function ajoute_tache(){
  const valeur = input.value.trim()

  if(valeur === ''){
    alert('le champ est vide')
    return
  }
  const objet = {
    text : valeur ,
    done : false
  }
  tab.push(objet)
  
  sauvegarde()
  affiche()
}

function affiche(array = tab){
  ul.innerHTML=''
  for(let tableau of array ){
    const li = document.createElement('li')
    const span = document.createElement('span')
    span.textContent = tableau.text

    if(tableau.done){
      span.classList.add('done')
    }

    const checkbox = document.createElement('input')
    checkbox.type = 'checkbox'
    checkbox.checked = tableau.done

    input.value = ''

    checkbox.addEventListener('change',()=>{
        tableau.done = checkbox.checked
        sauvegarde()
    })

    checkbox.addEventListener('change',()=>{
      if(checkbox.checked){
        span.classList.add('done')
      }else{
        span.classList.remove('done')
      }
    })

    li.appendChild(span)
    li.appendChild(checkbox)
    ul.appendChild(li)
  }
  sauvegarde()
}

  bouton.addEventListener('click',ajoute_tache)
  input.addEventListener('keydown',(e)=>{
    if(e.key ==='Enter'){
      ajoute_tache()
    }
  })

  toutes.addEventListener('click',()=>{
    affiche(tab)
  })
  faire.addEventListener('click',()=>{
    const tableau = tab.filter(t=>!t.done)
    affiche(tableau)
  })
  faites.addEventListener('click',()=>{
     const tableau = tab.filter(t=>t.done)
     affiche(tableau)
  })

  affiche()