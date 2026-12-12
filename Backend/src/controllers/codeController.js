const {
    runCode,
} = require("../services/judge0Service");

const executeCode = async (
    req,
    res
) => {
    try {
        const {
            sourceCode,
            languageId,
            stdin,
        } = req.body;

        const result =
            await runCode(
                sourceCode,
                languageId,
                stdin
            );

        res.json(result);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

module.exports = {
    executeCode,
};