import { useState } from "react";
import axios from "axios";

export default function App() {

  const [loading, setLoading] = useState(false);

  const [result, setResult] = useState(null);

  const [quizStarted, setQuizStarted] = useState(false);

  const [timeLeft, setTimeLeft] = useState(40);

  const startQuiz = () => {

    setQuizStarted(true);

    let timer = 40;

    const interval = setInterval(() => {

      timer--;

      setTimeLeft(timer);

      if (timer <= 0) {
        clearInterval(interval);
      }

    }, 1000);
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    setLoading(true);

    const formData = new FormData(e.target);

    try {

      const response = await axios.post(
        "http://127.0.0.1:8000/api/v1/assessments/",
        formData
      );

      const assessmentId = response.data.assessment_id;

      setTimeout(async () => {

        const resultResponse = await axios.get(
          `http://127.0.0.1:8000/api/v1/assessments/${assessmentId}`
        );

        setResult(resultResponse.data.result);

        setLoading(false);

      }, 3000);

    } catch (err) {

      console.log(err);

      alert("Backend connection failed");

      setLoading(false);
    }
  };

  return (

    <div style={styles.page}>

      <div style={styles.glow1}></div>

      <div style={styles.glow2}></div>

      <h1 style={styles.title}>
        Interview Preparation Intelligence
      </h1>

      <p style={styles.subtitle}>
        Upload your resume, videos, and portfolio to receive recruiter-grade company-specific interview analysis.
      </p>

      <form onSubmit={handleSubmit} style={styles.card}>

        <div style={styles.grid}>

          <input
            type="text"
            name="company_name"
            placeholder="Company Name"
            required
            style={styles.input}
          />

          <input
            type="text"
            name="github_url"
            placeholder="GitHub URL"
            style={styles.input}
          />

          <input
            type="text"
            name="portfolio_url"
            placeholder="Portfolio URL"
            style={styles.input}
          />

          <input
            type="file"
            name="resume"
            required
            style={styles.input}
          />

          <input
            type="file"
            name="intro_video"
            required
            style={styles.input}
          />

          <input
            type="file"
            name="code_video"
            required
            style={styles.input}
          />

        </div>

        <button type="submit" style={styles.button}>
          Run AI Analysis
        </button>

      </form>

      {loading && (

        <div style={styles.loading}>
          Running recruiter intelligence...
        </div>

      )}

      {result && (

        <div style={styles.resultCard}>

          <h2 style={styles.resultTitle}>
            Overall Score: {result.overallscore}%
          </h2>

          <div style={styles.scoreGrid}>

            <Score title="Resume" value={result.resumescore} />

            <Score title="Communication" value={result.communicationscore} />

            <Score title="Technical" value={result.technicalscore} />

            <Score title="Company Fit" value={result.companyfitscore} />

          </div>

          <Section
            title="Unique Strength"
            items={[result.uniquestrength]}
          />

          <Section
            title="Red Flags"
            items={result.redflags}
          />

          <Section
            title="Improvement Points"
            items={result.improvementpoints}
          />

          <Section
            title="Resume Intelligence"
            items={result.resume_feedback}
          />

          <Section
            title="GitHub Analysis"
            items={result.github_analysis}
          />

          <Section
            title="Communication Analysis"
            items={result.communication_analysis}
          />

          <Section
            title="Technical Video Analysis"
            items={result.technical_video_analysis}
          />

          <Section
            title="Company Fit Analysis"
            items={result.company_fit_analysis}
          />

          <Section
            title="Final Verdict"
            items={[result.finalverdict]}
          />

          {/* QUIZ */}

          <div style={styles.quizCard}>

            <h2>Aptitude Challenge</h2>

            {!quizStarted ? (

              <button
                onClick={startQuiz}
                style={styles.button}
              >
                Start 40s Quiz
              </button>

            ) : (

              <div>

                <h3>
                  Time Remaining: {timeLeft}s
                </h3>

                {result.quiz.questions.map((q, index) => (

                  <div key={index} style={styles.question}>

                    <h4>{q.question}</h4>

                    {q.options.map((option, i) => (

                      <button
                        key={i}
                        onClick={() => alert(`Selected: ${option}`)}
                        style={{
                          width: "100%",
                          padding: "12px",
                          marginTop: "10px",
                          borderRadius: "10px",
                          border: "none",
                          cursor: "pointer",
                          background: "#1f2937",
                          color: "white",
                          textAlign: "left"
                        }}
                      >
                        {option}
                      </button>

                    ))}

                  </div>

                ))}

                <button
                  style={styles.button}
                  onClick={() =>
                    alert("Quiz Submitted! Recruiter analysis generated.")
                  }
                >
                  Submit Quiz
                </button>

                <div style={{marginTop: "30px"}}>

                  <h2>Quiz Analysis</h2>

                  {result.quiz.analysis.map((a, i) => (

                    <p key={i}>
                      • {a}
                    </p>

                  ))}

                </div>

              </div>

            )}

          </div>

        </div>

      )}

    </div>
  );
}

function Score({ title, value }) {

  return (

    <div style={styles.scoreBox}>

      <h3>{title}</h3>

      <p>{value}</p>

    </div>
  );
}

function Section({ title, items }) {

  return (

    <div style={styles.section}>

      <h2>{title}</h2>

      {items.map((item, index) => (

        <p key={index}>
          • {item}
        </p>

      ))}

    </div>
  );
}

const styles = {

  page: {
    minHeight: "100vh",
    background: "#0B1020",
    color: "white",
    padding: "40px",
    fontFamily: "Arial",
    position: "relative",
    overflow: "hidden"
  },

  glow1: {
    position: "absolute",
    width: "400px",
    height: "400px",
    background: "purple",
    filter: "blur(140px)",
    opacity: 0.25,
    top: "-100px",
    left: "-100px"
  },

  glow2: {
    position: "absolute",
    width: "400px",
    height: "400px",
    background: "magenta",
    filter: "blur(140px)",
    opacity: 0.25,
    bottom: "-100px",
    right: "-100px"
  },

  title: {
    fontSize: "42px",
    fontWeight: "bold",
    textAlign: "center",
    background: "linear-gradient(to right, #ff4fd8, #7d5cff)",
    WebkitBackgroundClip: "text",
    color: "transparent",
    marginBottom: "20px"
  },

  subtitle: {
    textAlign: "center",
    color: "#ccc",
    marginBottom: "40px",
    fontSize: "18px"
  },

  card: {
    background: "white",
    padding: "40px",
    borderRadius: "24px",
    maxWidth: "1000px",
    margin: "0 auto",
    color: "black"
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "20px"
  },

  input: {
    padding: "16px",
    borderRadius: "12px",
    border: "1px solid #ccc"
  },

  button: {
    width: "100%",
    padding: "18px",
    marginTop: "25px",
    border: "none",
    borderRadius: "14px",
    background: "linear-gradient(to right, #ff4fd8, #7d5cff)",
    color: "white",
    fontWeight: "bold",
    cursor: "pointer",
    fontSize: "18px"
  },

  loading: {
    marginTop: "30px",
    textAlign: "center",
    fontSize: "22px"
  },

  resultCard: {
    maxWidth: "1100px",
    margin: "40px auto",
    background: "rgba(255,255,255,0.06)",
    padding: "40px",
    borderRadius: "24px",
    backdropFilter: "blur(10px)"
  },

  resultTitle: {
    fontSize: "48px",
    marginBottom: "30px"
  },

  scoreGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(4,1fr)",
    gap: "20px",
    marginBottom: "30px"
  },

  scoreBox: {
    background: "rgba(255,255,255,0.06)",
    padding: "20px",
    borderRadius: "16px",
    textAlign: "center"
  },

  section: {
    marginBottom: "30px",
    lineHeight: "1.8"
  },

  quizCard: {
    marginTop: "40px",
    padding: "30px",
    background: "rgba(255,255,255,0.06)",
    borderRadius: "20px"
  },

  question: {
    marginTop: "20px",
    padding: "20px",
    background: "rgba(255,255,255,0.05)",
    borderRadius: "12px"
  }
};