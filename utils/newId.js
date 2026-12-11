
const path = require("node:path");
const fs = require("node:fs/promises");
const generateName = require("./randomName");
const genToken = require("./genPrivateKey");

async function registerNewUser() {
    try {
        let name;
        let UserPath;

        // phine unused usernamesss
        while (true) {
            name = generateName();
            UserPath = path.join(__dirname, "..", "upload", name);

            try {
                await fs.access(UserPath);
            } catch {
                break;
            }
        }

        const UserMetaPath = path.join(UserPath, "meta.json");
        const privateKey = genToken();

        await fs.mkdir(UserPath, { recursive: false });

        const userData = {
            id: name,
            privateKey
        };

        await fs.writeFile(
            UserMetaPath,
            JSON.stringify(userData, null, 2),
            "utf8"
        );

        return {
            success: true,
            message: "registered yay",
            privateKey,
            publicName: name
        };

    } catch (error) {
        console.error("Registration failed:", error);

        return {
            success: false,
            message: "something messed up while registering",
            privateKey: undefined,
            publicName: undefined
        };
    }
}

module.exports = registerNewUser;
