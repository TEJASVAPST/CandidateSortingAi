const express = require("express");
const Candidate = require("../models/Candidate");

const router = express.Router();


// ADD CANDIDATE

router.post("/", async (req, res) => {

    try {

        const candidate = new Candidate({
            name: req.body.name,
            email: req.body.email,
            skills: req.body.skills,
            experience: req.body.experience,
            bio: req.body.bio
        });

        const savedCandidate = await candidate.save();

        res.status(201).json(savedCandidate);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});


// GET ALL CANDIDATES

router.get("/", async (req, res) => {

    try {

        const candidates = await Candidate.find();

        res.status(200).json(candidates);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});


module.exports = router;