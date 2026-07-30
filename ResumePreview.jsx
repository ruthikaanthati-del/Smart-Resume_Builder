import React from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

const ResumePreview = () => {
  const resume = JSON.parse(localStorage.getItem("resume"));

  if (!resume) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h2 className="text-2xl font-bold text-red-600">
          No Resume Found!
        </h2>
      </div>
    );
  }

  const downloadPDF = async () => {
    const input = document.getElementById("resume");

    const canvas = await html2canvas(input, {
      scale: 2,
      useCORS: true,
    });

    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF("p", "mm", "a4");

    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight =
      (canvas.height * pdfWidth) / canvas.width;

    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);

    pdf.save(`${resume.name}_Resume.pdf`);
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10">

      <div className="max-w-5xl mx-auto mb-6 flex justify-end">
        <button
          onClick={downloadPDF}
          className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold"
        >
          Download PDF
        </button>
      </div>

      <div
        id="resume"
        className="max-w-5xl mx-auto bg-white shadow-xl rounded-xl p-10"
      >

        <h1 className="text-4xl font-bold text-center text-blue-700">
          {resume.name}
        </h1>

        <div className="text-center mt-3 text-gray-600">
          <p>{resume.email}</p>
          <p>{resume.phone}</p>
        </div>

        <hr className="my-8" />
        <section className="mb-6">
  <h2 className="text-2xl font-bold text-blue-700 border-b pb-2">
    Professional Summary
  </h2>

  <p className="mt-3 whitespace-pre-line">
    {resume.summary}
  </p>
</section>

        <section className="mb-6">
          <h2 className="text-2xl font-bold text-blue-700 border-b pb-2">
            Education
          </h2>

          <p className="mt-3 whitespace-pre-line">
            {resume.education}
          </p>
        </section>

        <section className="mb-6">
          <h2 className="text-2xl font-bold text-blue-700 border-b pb-2">
            Experience
          </h2>

          <p className="mt-3 whitespace-pre-line">
            {resume.experience}
          </p>
        </section>

        <section className="mb-6">
          <h2 className="text-2xl font-bold text-blue-700 border-b pb-2">
            Skills
          </h2>

          <p className="mt-3 whitespace-pre-line">
            {resume.skills}
          </p>
        </section>

        <section className="mb-6">
          <h2 className="text-2xl font-bold text-blue-700 border-b pb-2">
            Projects
          </h2>

          <p className="mt-3 whitespace-pre-line">
            {resume.projects}
          </p>
        </section>

        <section className="mb-6">
          <h2 className="text-2xl font-bold text-blue-700 border-b pb-2">
            Certifications
          </h2>

          <p className="mt-3 whitespace-pre-line">
            {resume.certifications}
          </p>
        </section>

      </div>

    </div>
  );
};

export default ResumePreview;