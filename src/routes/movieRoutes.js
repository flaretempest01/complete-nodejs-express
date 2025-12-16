import express from "express";

const router = express.Router();

router.get("/", (req, res) => {
    res.send("Movie Route");
});

export default router;
