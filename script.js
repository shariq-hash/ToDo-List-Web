 const form = document.getElementById('taskForm');
    const taskInput = document.getElementById('taskInput');
    const taskList = document.getElementById('taskList');

    function addTask(text) {
      const li = document.createElement('li');

      const span = document.createElement('span');
      span.textContent = text;
      span.addEventListener('click', () => li.classList.toggle('completed'));

      const actions = document.createElement('div');
      actions.classList.add('actions');

      const editBtn = document.createElement('button');
      editBtn.textContent = 'Edit';
      editBtn.classList.add('edit');
      editBtn.addEventListener('click', () => {
        const newText = prompt('Edit your task:', span.textContent);
        if(newText) span.textContent = newText;
      });

      const deleteBtn = document.createElement('button');
      deleteBtn.textContent = 'Delete';
      deleteBtn.addEventListener('click', () => {
        li.style.transition = 'opacity 0.5s';
        li.style.opacity = '0';
        setTimeout(() => li.remove(), 500);
      });

      actions.appendChild(editBtn);
      actions.appendChild(deleteBtn);

      li.appendChild(span);
      li.appendChild(actions);

      taskList.appendChild(li);
    }

    form.addEventListener('submit', e => {
      e.preventDefault();
      const text = taskInput.value.trim();
      if(text){
        addTask(text);
        taskInput.value = '';
      }
    });