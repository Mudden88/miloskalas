function checkAnswer(event) {
    event.preventDefault();
    const formdata = new FormData(event.target);
    const password = 'Nyckel1'
    const answer = formdata.get('answer');

    if (answer === password) {
        setTimeout(() => {
            window.location.href = 'success.html';
        }, 1000);
    } else {
        alert('Incorrect!');
    }
}