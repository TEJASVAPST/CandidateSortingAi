import { useEffect, useState } from "react";
import axios from "axios";

function App() {

    const [candidates, setCandidates] = useState([]);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        skills: "",
        experience: "",
        bio: ""
    });

    const [jobData, setJobData] = useState({
        requiredSkills: "",
        minExperience: ""
    });

    const [matchedCandidates, setMatchedCandidates] = useState([]);

    const [aiRecommendation, setAiRecommendation] = useState("");



    // FETCH CANDIDATES

    const fetchCandidates = async () => {

        try {

            const response = await axios.get(
                "https://candidatesortingai-backend.onrender.com/api/candidates"
            );

            setCandidates(response.data);

        } catch (error) {

            console.log(error);

        }

    };



    useEffect(() => {

        fetchCandidates();

    }, []);




    // HANDLE FORM INPUT

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

    };



    // ADD CANDIDATE

    const addCandidate = async (e) => {

        e.preventDefault();

        try {

            await axios.post(
                "https://candidatesortingai-backend.onrender.com/api/candidates",
                {
                    ...formData,
                    skills: formData.skills.split(","),
                    experience: Number(formData.experience)
                }
            );

            alert("Candidate Added");

            fetchCandidates();

        } catch (error) {

            console.log(error);

        }

    };




    // JOB INPUT

    const handleJobChange = (e) => {

        setJobData({
            ...jobData,
            [e.target.name]: e.target.value
        });

    };




    // MATCH CANDIDATES

    const matchCandidates = async () => {

        try {

            const response = await axios.post(
                "https://candidatesortingai-backend.onrender.com/api/match",
                {
                    requiredSkills:
                        jobData.requiredSkills.split(","),

                    minExperience:
                        Number(jobData.minExperience)
                }
            );

            setMatchedCandidates(response.data);

        } catch (error) {

            console.log(error);

        }

    };




    // AI SHORTLIST

    const aiShortlist = async () => {

        try {

            const response = await axios.post(
                "https://candidatesortingai-backend.onrender.com/api/ai/shortlist",
                {
                    requiredSkills:
                        jobData.requiredSkills.split(","),

                    minExperience:
                        Number(jobData.minExperience)
                }
            );

            setAiRecommendation(
                response.data.recommendation
            );

        } catch (error) {

            console.log(error);

        }

    };



    return (

        <div style={{ padding: "20px" }}>

            <h1>Candidate Shortlisting System</h1>


            <hr />


            <h2>Add Candidate</h2>

            <form onSubmit={addCandidate}>

                <input
                    type="text"
                    name="name"
                    placeholder="Name"
                    onChange={handleChange}
                />

                <br /><br />

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    onChange={handleChange}
                />

                <br /><br />

                <input
                    type="text"
                    name="skills"
                    placeholder="Skills comma separated"
                    onChange={handleChange}
                />

                <br /><br />

                <input
                    type="number"
                    name="experience"
                    placeholder="Experience"
                    onChange={handleChange}
                />

                <br /><br />

                <textarea
                    name="bio"
                    placeholder="Bio"
                    onChange={handleChange}
                />

                <br /><br />

                <button type="submit">
                    Add Candidate
                </button>

            </form>



            <hr />


            <h2>All Candidates</h2>

            {
                candidates.map((candidate) => (

                    <div key={candidate._id}>

                        <h3>{candidate.name}</h3>

                        <p>{candidate.email}</p>

                        <p>
                            Skills:
                            {candidate.skills.join(", ")}
                        </p>

                        <p>
                            Experience:
                            {candidate.experience}
                        </p>

                        <hr />

                    </div>

                ))
            }



            <h2>Job Requirements</h2>

            <input
                type="text"
                name="requiredSkills"
                placeholder="Required Skills"
                onChange={handleJobChange}
            />

            <br /><br />

            <input
                type="number"
                name="minExperience"
                placeholder="Minimum Experience"
                onChange={handleJobChange}
            />

            <br /><br />

            <button onClick={matchCandidates}>
                Match Candidates
            </button>

            <button onClick={aiShortlist}>
                AI Shortlist
            </button>



            <hr />


            <h2>Matched Candidates</h2>

            {
                matchedCandidates.map((candidate) => (

                    <div key={candidate.id}>

                        <h3>{candidate.name}</h3>

                        <p>
                            Match Score:
                            {candidate.matchScore}%
                        </p>

                        <p>
                            Matched Skills:
                            {candidate.matchedSkills.join(", ")}
                        </p>

                        <hr />

                    </div>

                ))
            }



            <h2>AI Recommendation</h2>

            <pre>
                {aiRecommendation}
            </pre>

        </div>

    );

}

export default App;