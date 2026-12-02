
var express = require('express');
var bodyParser = require('body-parser');
var app = express();

const PORT = process.env.PORT || 5050;
var startPage = 'index.html';

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static('./public'));

const { addResource } = require('./utils/AddResourceUtil');
const { readResources } = require('./utils/ReadResourceUtil');
const { editResource } = require('./utils/EditResourceUtil');
const { deleteResource } = require('./utils/DeleteResourceUtil');

// CREATE
app.post('/add-resource', addResource);

// READ
app.get('/resources', readResources);

// UPDATE
app.put('/edit-resource/:id', editResource);

// DELETE
app.delete('/delete-resource/:id', deleteResource);

app.get('/', (req, res) => {
    res.sendFile(__dirname + '/public/' + startPage);
});

const server = app.listen(PORT, function () {
    const address = server.address();

    const baseUrl = `http://${address.address == '::'
        ? 'localhost'
        : address.address}:${address.port}`;

    console.log(`Demo project at: ${baseUrl}`);
});

module.exports = { app, server };
