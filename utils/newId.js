
const path = require("node:path");
const fs = require("node:fs/promises");
const generateName = require("./randomName");
const genToken = require("./genPrivateKey");
const { addUserToIndex, userExistsInIndex } = require("./addToIndex");
const hashPrivateKey = require("./hashPrivateKeys");

async function registerNewUser({ ipAddress = null, region = null } = {}, userSetUserId) {
    try {
        let name;
        let UserPath;

        // phine unused usernamesss
/*        while (true) {
            name = userSetUserId || generateName();

            if (userSetUserId) {
                const existingUser = await User.findOne({ id: userSetUserId });

                if (existingUser) {
                  // only returns false on this im lazy to handel all that shit
                    return false
                }
            }

            UserPath = path.join(__dirname, "..", "upload", name);

            try {
                await fs.access(UserPath);
            } catch {
                break;
            }
        }
*/
        if (userSetUserId) {
            if (await userExistsInIndex(userSetUserId)) {
                return false;
            }

            name = userSetUserId;
            UserPath = path.join(__dirname, "..", "upload", name);

            try {
                await fs.access(UserPath);
                return false;
            } catch (error) {
                if (error.code !== "ENOENT") throw error;
            }
        } else {
            while (true) {
                name = generateName();
                UserPath = path.join(__dirname, "..", "upload", name);

                try {
                    await fs.access(UserPath);
                } catch (error) {
                    if (error.code === "ENOENT") break;
                    throw error;
                }
            }
        }
        const UserMetaPath = path.join(UserPath, "meta.json");
        const privateKeyPlain = genToken();
        const privateKey = await hashPrivateKey(privateKeyPlain);

        await fs.mkdir(UserPath, { recursive: false });

        const userData = {
            id: name,
            // we save it hashed now :3
            privateKey,
            pfpId: "default",
            banned: false,
            ipAddress,
            region
        };

        await fs.writeFile(
            UserMetaPath,
            JSON.stringify(userData, null, 2),
            "utf8"
        );

        const indexed = await addUserToIndex(name, privateKey, {
            ipAddress,
            region,
            pfpId: "default"
        });
        if (!indexed) {
            throw new Error("Failed to add user to index");
        }

        return {
            success: true,
            message: "registered yay",
            privateKey: privateKeyPlain,
            publicName: name,
            pfpId: "default"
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
