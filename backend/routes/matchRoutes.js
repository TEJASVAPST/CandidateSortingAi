const express = require("express");
const Candidate = require("../models/Candidate");
const getAIShortlist = require("../services/aiService");

const router = express.Router();


// BASIC MATCHING API

router.post("/match", async (req, res) => {

    try {

        const requiredSkills = req.body.requiredSkills;
        const minExperience = req.body.minExperience;

        const candidates = await Candidate.find();

        const rankedCandidates = candidates
            .map((candidate) => {

                const matchedSkills = candidate.skills.filter((skill) =>
                    requiredSkills.includes(skill)
                );

                const score =
                    matchedSkills.length / requiredSkills.length;

                return {
                    id: candidate._id,
                    name: candidate.name,
                    email: candidate.email,
                    skills: candidate.skills,
                    experience: candidate.experience,
                    bio: candidate.bio,
                    matchedSkills: matchedSkills,
                    matchScore: Math.round(score * 100)
                };

            })
            .filter(
                (candidate) =>
                    candidate.experience >= minExperience
            )
            .sort(
                (a, b) =>
                    b.matchScore - a.matchScore
            );

        res.status(200).json(rankedCandidates);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});


// AI SHORTLIST API

router.post("/ai/shortlist", async (req, res) => {

    try {

        const requiredSkills = req.body.requiredSkills;
        const minExperience = req.body.minExperience;

        const candidates = await Candidate.find({
            experience: {
                $gte: minExperience
            }
        });

        const aiResult = await getAIShortlist(
            {
                requiredSkills,
                minExperience
            },
            candidates
        );

        res.status(200).json({
            recommendation: aiResult
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});

module.exports = router;