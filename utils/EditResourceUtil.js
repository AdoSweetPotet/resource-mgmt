
const fs = require('fs').promises;
const path = require('path');

const RESOURCES_FILE = path.join(__dirname, 'resources.json');

async function editResource(req, res) {
    try {
        const { id } = req.params;
        const { name, location, description } = req.body;

        const data = await fs.readFile(RESOURCES_FILE, 'utf8');
        const resources = JSON.parse(data);

        const index = resources.findIndex(
            resource => String(resource.id) === String(id)
        );

        if (index === -1) {
            return res.status(404).json({
                message: 'Resource not found'
            });
        }

        resources[index].name = name;
        resources[index].location = location;
        resources[index].description = description;

        await fs.writeFile(
            RESOURCES_FILE,
            JSON.stringify(resources, null, 2),
            'utf8'
        );

        return res.status(200).json(resources[index]);

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            message: error.message
        });
    }
}

module.exports = { editResource };
