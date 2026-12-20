
import { useState } from "react";
import "./App.css";

const initialForm = {
  studentName: "",
  email: "",
  courseName: "",
  rating: 0,
  feedback: "",
};

function App() {
  const [formData, setFormData] = useState(initialForm);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setMessage("");
  };

  const handleRating = (rating) => {
    setFormData((prev) => ({
      ...prev,
      rating,
    }));

    setMessage("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (
      !formData.studentName.trim() ||
      !formData.email.trim() ||
      !formData.courseName.trim() ||
      !formData.feedback.trim() ||
      formData.rating < 1 ||
      formData.rating > 5
    ) {
      setStatus("error");
      setMessage("Please complete all required fields.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(formData.email.trim())) {
      setStatus("error");
      setMessage("Please enter a valid email address.");
      return;
    }

    const webhookUrl = import.meta.env.VITE_N8N_WEBHOOK_URL;

    if (!webhookUrl) {
      setStatus("error");
      setMessage("The feedback service is not connected yet.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(webhookUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Submission failed");
      }

      setStatus("success");
      setMessage("Thank you! Your feedback has been received.");
      setFormData(initialForm);
    } catch {
      setStatus("error");
      setMessage("Unable to submit feedback. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="page">
      <div className="feedback-card">
        <header className="header">
          <div className="brand">StudentVoice</div>
          <span className="subtitle">Student Feedback Portal</span>

          <h1>Share your experience</h1>

          <p>
            Your feedback helps us improve the learning
            experience for every student.
          </p>
        </header>

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="studentName">Student Name *</label>
            <input
              id="studentName"
              name="studentName"
              type="text"
              placeholder="Enter your full name"
              value={formData.studentName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address *</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="student@example.com"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="courseName">Course Name *</label>
            <input
              id="courseName"
              name="courseName"
              type="text"
              placeholder="Enter your course name"
              value={formData.courseName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>How would you rate your experience? *</label>

            <div className="rating" role="group" aria-label="Rating">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  className={
                    star <= formData.rating
                      ? "star active"
                      : "star"
                  }
                  aria-label={`Rate ${star} out of 5`}
                  aria-pressed={formData.rating === star}
                  onClick={() => handleRating(star)}
                >
                  ★
                </button>
              ))}
            </div>

            <div className="rating-labels">
              <span>Very poor</span>
              <span>Excellent</span>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="feedback">Feedback Message *</label>
            <textarea
              id="feedback"
              name="feedback"
              placeholder="Tell us about your learning experience..."
              rows="5"
              value={formData.feedback}
              onChange={handleChange}
              required
            />
          </div>

          {message && (
            <div className={`message ${status}`} role="status">
              {message}
            </div>
          )}

          <button
            className="submit-btn"
            type="submit"
            disabled={loading}
          >
            {loading ? "Submitting..." : "Submit Feedback"}
          </button>
        </form>

        <footer>
          StudentVoice — Helping us improve together.
        </footer>
      </div>
    </main>
  );
}

export default App;
