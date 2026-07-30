
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { generateSummary } from "../services/gemini";

const ResumeForm = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    education: "",
    experience: "",
    skills: "",
    projects: "",
    certifications: "",
  });

  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const saveResume = () => {
  const resumeData = {
    ...formData,
    summary,
  };

  localStorage.setItem("resume", JSON.stringify(resumeData));
  navigate("/resume-preview");
};

  const handleAISummary = async () => {
    try {
      setLoading(true);

      const result = await generateSummary(formData);

      setSummary(result);
    } catch (error) {
      console.error(error);
      alert("Failed to generate AI summary.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10">
      <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-lg p-8">

        <h1 className="text-4xl font-bold text-center text-blue-700">
          Smart Resume Builder
        </h1>

        <p className="text-center text-gray-500 mt-2 mb-8">
          Create your AI-powered professional resume
        </p>

        {/* Personal Information */}

        <h2 className="text-2xl font-semibold border-b pb-2 mb-5">
          Personal Information
        </h2>

        <div className="grid md:grid-cols-2 gap-4 mb-8">

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            className="border rounded-lg p-3"
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            className="border rounded-lg p-3"
            onChange={handleChange}
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            className="border rounded-lg p-3"
            onChange={handleChange}
          />

        </div>

        {/* Education */}

        <h2 className="text-2xl font-semibold border-b pb-2 mb-5">
          Education
        </h2>

        <textarea
          name="education"
          rows="3"
          placeholder="Enter your education details"
          className="border rounded-lg p-3 w-full mb-8"
          onChange={handleChange}
        />

        {/* Experience */}

        <h2 className="text-2xl font-semibold border-b pb-2 mb-5">
          Experience
        </h2>

        <textarea
          name="experience"
          rows="3"
          placeholder="Enter your work experience"
          className="border rounded-lg p-3 w-full mb-8"
          onChange={handleChange}
        />

        {/* Skills */}

        <h2 className="text-2xl font-semibold border-b pb-2 mb-5">
          Skills
        </h2>

        <textarea
          name="skills"
          rows="3"
          placeholder="Example: React, Java, Node.js, MongoDB..."
          className="border rounded-lg p-3 w-full mb-8"
          onChange={handleChange}
        />

        {/* Projects */}

        <h2 className="text-2xl font-semibold border-b pb-2 mb-5">
          Projects
        </h2>

        <textarea
          name="projects"
          rows="3"
          placeholder="Describe your projects"
          className="border rounded-lg p-3 w-full mb-8"
          onChange={handleChange}
        />

        {/* Certifications */}

        <h2 className="text-2xl font-semibold border-b pb-2 mb-5">
          Certifications
        </h2>

        <textarea
          name="certifications"
          rows="3"
          placeholder="List your certifications"
          className="border rounded-lg p-3 w-full mb-8"
          onChange={handleChange}
        />

        {/* Buttons */}

        <div className="flex flex-wrap gap-4">

          <button
            onClick={saveResume}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg"
          >
            Save Resume
          </button>

          <button
            onClick={handleAISummary}
            disabled={loading}
            className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg"
          >
            {loading ? "Generating..." : "✨ Generate AI Summary"}
          </button>

        </div>

        {/* AI Summary */}

        {summary && (
          <div className="mt-10 bg-blue-50 border border-blue-200 rounded-lg p-6">
            <h2 className="text-2xl font-bold text-blue-700 mb-3">
              AI Generated Professional Summary
            </h2>

            <p className="text-gray-700 whitespace-pre-line leading-7">
              {summary}
            </p>
          </div>
        )}

      </div>
    </div>
  );
};

export default ResumeForm;