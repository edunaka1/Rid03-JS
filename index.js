function removeTask(event) {
    const button = event.target;
    const taskDetails = button.parentElement;
    
    const label = taskDetails.querySelector('label');
    label.style.textDecoration = 'line-through';
    setTimeout(() => {
        taskDetails.remove();
    }, 500);
    button.remove();    


}

        const buttons = document.querySelectorAll('button');
        buttons.forEach( button => {
            button.addEventListener( 'click',removeTask);

            });

  



 


    const taskButtons = document.querySelectorAll('.task-details button');
    taskButtons.forEach(button => button.addEventListener('click', removeTask));

    
    const form = document.querySelector('.form-tarefas');
    const cards = document.querySelector('.cards');
    if (form && cards) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const inputs = form.querySelectorAll('input[type="text"]');
            const name = inputs[0] ? inputs[0].value.trim() : '';
            const tag = inputs[1] ? inputs[1].value.trim() : '';
            
            
   
            if (!name) return;

                  // Limit to 3 tasks
        const currentTasks = cards.querySelectorAll('.task-details').length;
        if (currentTasks >= 3) {
            alert('Máximo de 3 tarefas atingido!');
            return;
        }

            const taskDetails = document.createElement('div');
            taskDetails.className = 'task-details';


            const label = document.createElement('label');
            label.textContent = name;

   

            const img = document.createElement('img');
            img.src = 'checked.png';
            img.alt = '';

            const p = document.createElement('p');
            p.textContent = tag;

            const h5 = document.createElement('h5');
            const now = new Date();
            h5.textContent = `criado em: ${now.getDate()}\\${String(now.getMonth()+1).padStart(2,'0')}\\${now.getFullYear()}`;

            const button = document.createElement('button');
            button.id = 'Concluir';
            button.textContent = 'Concluir';
            button.addEventListener('click', removeTask);


    

    
   
            taskDetails.appendChild(label);
            taskDetails.appendChild(img);
            taskDetails.appendChild(p);
            taskDetails.appendChild(h5);
            taskDetails.appendChild(button);

            cards.appendChild(taskDetails);

            if (inputs[0]) inputs[0].value = '';
            if (inputs[1]) inputs[1].value = '';
      });
 }


const fractions = [
    { num: 0, den: 1 },
    { num: 1, den: 1 },
    { num: 2, den: 2 }
];
let fractionIndex = 0;

function updateFooterFraction() {
    const footer = document.getElementById('fraction-footer');
    if (footer) {
        const frac = fractions[fractionIndex];
        footer.textContent = `${frac.num}/${frac.den} concluidas`;
        fractionIndex = (fractionIndex + 1) % fractions.length;
    }
}

document.body.addEventListener('click', updateFooterFraction);


updateFooterFraction();
     
