
const fs = require('fs').promises;
const path = require('path');

const RESOURCES_FILE = path.join(__dirname, 'resources.json');

async function readResources(req, res) {
    try {
        const data = await fs.readFile(RESOURCES_FILE, 'utf8');
        const resources = JSON.parse(data);

        return res.status(200).json(resources);
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            message: error.message
        });
    }
}

module.exports = { readResources };
