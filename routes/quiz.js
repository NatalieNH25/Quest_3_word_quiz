const express = require("express");
const router = express.Router();
const words = require("../data/words");

// Get a random word and answer choices
async function getWords() {
    const randomIndex = Math.floor(Math.random() * words.length);
    const selectedWord = words[randomIndex];

    const otherWords = words.filter(
        item => item.word !== selectedWord.word
    );

    const shuffled = otherWords.sort(() => Math.random() - 0.5);

    const choices = [
        selectedWord.word,
        ...shuffled.slice(0, 3).map(item => item.word)
    ].sort(() => Math.random() - 0.5);

    return { selectedWord, choices };
}

// GET: Display a new quiz question
router.get("/", async (req, res) => {
    try {
        const { selectedWord, choices } = await getWords();

        res.render("quiz", {
            word: selectedWord,
            choices,
            score: 0,
            total: 0,
            result: null
        });
    } catch (error) {
        res.status(500).send("Unable to load quiz.");
    }
});

// POST: Check answer and load another question
router.post("/", async (req, res) => {
    try {
        const answeredWord = words.find(
            item => item.word === req.body.word
        );

        if (!answeredWord) {
            return res.status(400).send("Invalid quiz question.");
        }

        const userAnswer = req.body.answer;
        const isCorrect = userAnswer === answeredWord.word;

        const score = Number(req.body.score || 0) +
            (isCorrect ? 1 : 0);

        const total = Number(req.body.total || 0) + 1;

        const { selectedWord, choices } = await getWords();

        res.render("quiz", {
            word: selectedWord,
            choices,
            score,
            total,
            result: {
                isCorrect,
                correctAnswer: answeredWord.word,
                definition: answeredWord.definition,
                userAnswer
            }
        });
    } catch (error) {
        res.status(500).send("Unable to process your answer.");
    }
});

module.exports = router;
