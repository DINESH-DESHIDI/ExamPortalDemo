const { exec } = require("child_process");
const fs = require("fs");
const os = require("os");
const path = require("path");
const { promisify } = require("util");

const execAsync = promisify(exec);

async function runPython(code) {
    // Create temporary directory
    const tempDir = fs.mkdtempSync(
        path.join(os.tmpdir(), "exam-")
    );

    const filePath = path.join(tempDir, "main.py");

    fs.writeFileSync(filePath, code);

    try {
        const command = `docker run --rm -v "${tempDir}:/app" python:3.10 python /app/main.py`;

        const { stdout, stderr } = await execAsync(command);

        fs.rmSync(tempDir, {
            recursive: true,
            force: true,
        });

        return {
            stdout,
            stderr,
        };
    } catch (err) {

        fs.rmSync(tempDir, {
            recursive: true,
            force: true,
        });

        return {
            stdout: "",
            stderr:
                err.stderr ||
                err.message,
        };
    }
}

module.exports = {
    runPython,
};