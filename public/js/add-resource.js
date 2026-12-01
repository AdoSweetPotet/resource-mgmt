
// VIEW RESOURCES
function viewResources() {

    fetch('/resources')
        .then(response => response.json())
        .then(resources => {

            const table = document.getElementById('tableContent');
            table.innerHTML = '';

            resources.forEach(resource => {

                const row = document.createElement('tr');

                const values = [
                    resource.id,
                    resource.name,
                    resource.location,
                    resource.description,
                    resource.owner
                ];

                values.forEach(value => {
                    const cell = document.createElement('td');
                    cell.textContent = value ?? '';
                    row.appendChild(cell);
                });

                const actions = document.createElement('td');

                const editButton = document.createElement('button');
                editButton.textContent = 'Edit';
                editButton.className = 'btn btn-warning btn-sm mr-2';
                editButton.onclick = () => openEditModal(resource);

                const deleteButton = document.createElement('button');
                deleteButton.textContent = 'Delete';
                deleteButton.className = 'btn btn-danger btn-sm';
                deleteButton.onclick = () => deleteResource(resource.id);

                actions.appendChild(editButton);
                actions.appendChild(deleteButton);

                row.appendChild(actions);
                table.appendChild(row);
            });
        })
        .catch(error => console.error('Error loading resources:', error));
}


// CREATE RESOURCE
function addResource() {

    const jsonData = {
        name: document.getElementById('name').value,
        location: document.getElementById('location').value,
        description: document.getElementById('description').value,
        owner: document.getElementById('owner').value
    };

    if (!jsonData.name || !jsonData.location ||
        !jsonData.description || !jsonData.owner) {

        alert('All fields are required!');
        return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(jsonData.owner)) {
        alert('Please enter a valid email address for owner!');
        return;
    }

    fetch('/add-resource', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(jsonData)
    })
    .then(response => {
        if (!response.ok) {
            throw new Error('Unable to add resource');
        }
        return response.json();
    })
    .then(() => {

        alert('Added Resource: ' + jsonData.name + '!');

        document.getElementById('name').value = '';
        document.getElementById('location').value = '';
        document.getElementById('description').value = '';
        document.getElementById('owner').value = '';

        $('#resourceModal').modal('hide');

        viewResources();
    })
    .catch(error => {
        console.error(error);
        alert('Unable to add resource!');
    });
}


// OPEN EDIT MODAL
function openEditModal(resource) {

    document.getElementById('editId').value = resource.id;
    document.getElementById('editName').value = resource.name;
    document.getElementById('editLocation').value = resource.location;
    document.getElementById('editDescription').value = resource.description;

    $('#editResourceModal').modal('show');
}


// UPDATE RESOURCE
function updateResource() {

    const id = document.getElementById('editId').value;

    const updatedData = {
        name: document.getElementById('editName').value,
        location: document.getElementById('editLocation').value,
        description: document.getElementById('editDescription').value
    };

    fetch('/edit-resource/' + encodeURIComponent(id), {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(updatedData)
    })
    .then(response => {
        if (!response.ok) {
            throw new Error('Unable to update resource');
        }
        return response.json();
    })
    .then(() => {

        alert('Resource updated successfully!');

        $('#editResourceModal').modal('hide');

        viewResources();
    })
    .catch(error => {
        console.error(error);
        alert('Unable to update resource!');
    });
}


// DELETE RESOURCE
function deleteResource(id) {

    if (!confirm('Are you sure you want to delete this resource?')) {
        return;
    }

    fetch('/delete-resource/' + encodeURIComponent(id), {
        method: 'DELETE'
    })
    .then(response => {
        if (!response.ok) {
            throw new Error('Unable to delete resource');
        }
        return response.json();
    })
    .then(() => {

        alert('Resource deleted successfully!');

        viewResources();
    })
    .catch(error => {
        console.error(error);
        alert('Unable to delete resource!');
    });
}


// LOAD RESOURCES WHEN PAGE OPENS
document.addEventListener('DOMContentLoaded', viewResources);
