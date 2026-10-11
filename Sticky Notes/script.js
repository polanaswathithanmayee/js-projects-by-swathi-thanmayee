let task = document.querySelector('textarea');
let addBtn = document.querySelector('.add-button');
let notesContainer = document.querySelector('.notes-container');
let count =0;
addBtn.addEventListener('click',()=>{
    count++;

    let note = document.createElement('div');
    note.classList.add('note');
    let text = document.createElement('p');
    text.classList.add('note-text');
    text.textContent = task.value;
    task.value="";

    let deleteBtn = document.createElement('button');
    deleteBtn.classList.add('delete-button');
    deleteBtn.textContent = 'X';
    note.appendChild(deleteBtn);
    note.appendChild(text);
    if(count%2==0){
        note.style.backgroundColor = "#fefffe";
    }
    else{
        note.style.backgroundColor = "#d1e1ff";
    }
    deleteBtn.addEventListener('click',()=>{
        count--;
        note.remove();
    });
    notesContainer.appendChild(note);
});