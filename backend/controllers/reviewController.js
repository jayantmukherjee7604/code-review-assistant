import { groqChat } from "../services/groqService.js";

export const reviewCode = async (req, res) => {
  try {
    if (!req.file)
      return res.status(400).json({ error: "No file uploaded" });

    const code = req.file.buffer.toString("utf8");

    const prompt = `
Review the following code and return a detailed analysis in plain text.

CODE:
${code}
`;

    const review = await groqChat([{ role: "user", content: prompt }]);

    console.log("RAW REVIEW =", review);

    return res.json({ review });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: err.message });
  }
};
