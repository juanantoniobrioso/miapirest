document.addEventListener('DOMContentLoaded', function () {
const putButton = document.getElementById('put-button');
const deleteButton = document.getElementById('delete-button');
// Ejemplo PUT
putButton.addEventListener('click', function () {
fetch('procesar.php', {
    method: 'PUT',
    headers: {
        'Content-Type': 'application/json',
    },
    body: JSON.stringify({ nombre: 'Nuevo Nombre' }),
})

.then(response => response.text())
.then(data => alert('Respuesta PUT: ' + data))
.catch(error => console.error('Error:', error));
});

// Ejemplo DELETE
deleteButton.addEventListener('click', function () {
fetch('procesar.php', {
    method: 'DELETE'
})

.then(response => response.text())
.then(data => alert('Respuesta DELETE: ' + data))
.catch(error => console.error('Error:', error));
});
});