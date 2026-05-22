function ajouterTache() {
    const taskField = document.getElementById('taskField');

    if (taskField.value.trim()) {
        const newTask = document.createElement('li');
        newTask.innerHTML = taskField.value.trim();

        attacherSwipe(newTask);

        document.getElementById('enCoursList').append(newTask);
        rafraichir();

        taskField.value = '';
        taskField.focus();
    }
}

function reinitialiser() {
    document.getElementById('taskField').value = '';
    document.getElementById('enCoursList').innerHTML = '';
    document.getElementById('termineesList').innerHTML = '';
    rafraichir();
    document.getElementById('taskField').focus();
}

function attacherSwipe(task) {
    $(task).on('swipeleft', function () {
        $(this).appendTo('#termineesList');
        rafraichir();
    });

    $(task).on('swiperight', function () {
        $(this).appendTo('#enCoursList');
        rafraichir();
    });
}

function rafraichir() {
    $('#enCoursList').listview('refresh');
    $('#termineesList').listview('refresh');
    document.getElementById('enCoursCount').innerHTML = document.querySelectorAll('#enCoursList > li').length;
    document.getElementById('termineesCount').innerHTML = document.querySelectorAll('#termineesList > li').length;
}
