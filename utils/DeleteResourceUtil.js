
const fs = require('fs').promises;
const path = require('path');

const RESOURCES_FILE = path.join(__dirname, 'resources.json');

async function deleteResource(req, res) {
    try {
        const { id } = req.params;

        const data = await fs.readFile(RESOURCES_FILE, 'utf8');
        const resources = JSON.parse(data);

        const updatedResources = resources.filter(
            resource => String(resource.id) !== String(id)
        );

        if (updatedResources.length === resources.length) {
            return res.status(404).json({
                message: 'Resource not found'
            });
        }

        await fs.writeFile(
            RESOURCES_FILE,
            JSON.stringify(updatedResources, null, 2),
            'utf8'
        );

        return res.status(200).json({
            message: 'Resource deleted successfully'
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            message: error.message
        });
    }
}

module.exports = { deleteResource };
