

import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

import { useState } from 'react';
import Chatbot from './chatbot';
import './App.css';

function App() {
  const [activePage, setActivePage] = useState('Dashboard');

  // PDF states
  const [file, setFile] = useState(null);
  const [summary, setSummary] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Quiz states
  const [quizTopic, setQuizTopic] = useState('');
  const [quiz, setQuiz] = useState([]);
  const [quizLoading, setQuizLoading] = useState(false);
  const [quizError, setQuizError] = useState('');
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [score, setScore] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  // Study Planner states
  const [task, setTask] = useState('');
  const [studyDate, setStudyDate] = useState('');
  const [studyTime, setStudyTime] = useState('');
  const [tasks, setTasks] = useState([]);

  // PDF summarizer
  async function summarizePDF() {
    if (!file) {
      setError('Please select a PDF file first.');
      return;
    }

    setLoading(true);
    setError('');
    setSummary('');

    try {
      const formData = new FormData();
      formData.append('pdf', file);

      const response = await fetch(
        'https://studyai-backend-9amq.onrender.com/api/summarize-pdf',
        {
          method: 'POST',
          body: formData
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Unable to summarize PDF.');
      }

      setSummary(data.summary);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  // Generate quiz
  async function generateQuiz() {
    if (!quizTopic.trim()) {
      setQuizError('Please enter a quiz topic.');
      return;
    }

    setQuizLoading(true);
    setQuizError('');
    setQuiz([]);
    setSubmitted(false);
    setSelectedAnswers({});
    setScore(0);

    try {
      const response = await fetch(
        'https://studyai-backend-9amq.onrender.com/api/generate-quiz',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ topic: quizTopic })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Unable to generate quiz.');
      }

      setQuiz(data.quiz || []);
    } catch (err) {
      setQuizError(err.message);
    } finally {
      setQuizLoading(false);
    }
  }

  // Submit quiz
  function submitAnswers() {
    let total = 0;

    quiz.forEach((question, index) => {
      if (selectedAnswers[index] === question.answer) {
        total++;
      }
    });

    setScore(total);
    setSubmitted(true);
  }

  // Add study task
  function addTask() {
    if (!task.trim() || !studyDate || !studyTime) {
      alert('Please fill in all details.');
      return;
    }

    const newTask = {
      id: Date.now(),
      name: task,
      date: studyDate,
      time: studyTime,
      completed: false
    };

    setTasks([...tasks, newTask]);
    setTask('');
    setStudyDate('');
    setStudyTime('');
  }

  // Mark task completed or incomplete
  function toggleTask(id) {
    setTasks(
      tasks.map(item =>
        item.id === id
          ? { ...item, completed: !item.completed }
          : item
      )
    );
  }

  // Delete task
  function deleteTask(id) {
    setTasks(tasks.filter(item => item.id !== id));
  }

  const completedTasks = tasks.filter(item => item.completed).length;

  return (
    <div className="app">

      {/* Sidebar */}
      <aside className="sidebar">
        <h2>🎓 StudyAI</h2>

        <div
          className={`menu ${activePage === 'Dashboard' ? 'active' : ''}`}
          onClick={() => setActivePage('Dashboard')}
        >
          🏠 Dashboard
        </div>

        <div
          className={`menu ${activePage === 'AI Assistant' ? 'active' : ''}`}
          onClick={() => setActivePage('AI Assistant')}
        >
          🤖 AI Assistant
        </div>

        <div
          className={`menu ${activePage === 'Notes Summarizer' ? 'active' : ''}`}
          onClick={() => setActivePage('Notes Summarizer')}
        >
          📄 Notes Summarizer
        </div>

        <div
          className={`menu ${activePage === 'Quiz Generator' ? 'active' : ''}`}
          onClick={() => setActivePage('Quiz Generator')}
        >
          📝 Quiz Generator
        </div>

        <div
          className={`menu ${activePage === 'Study Planner' ? 'active' : ''}`}
          onClick={() => setActivePage('Study Planner')}
        >
          📅 Study Planner
        </div>

        <div
          className={`menu ${activePage === 'My Progress' ? 'active' : ''}`}
          onClick={() => setActivePage('My Progress')}
        >
          📊 My Progress
        </div>
      </aside>

      {/* Main content */}
      <main className="main">

        {/* Dashboard */}
        
{activePage === 'Dashboard' && (
  <section className="dashboard">

    <div className="welcome-banner">
      <h1>Welcome to StudyAI! 👋</h1>
      <p>Your personal AI-powered learning companion.</p>
      <p>Learn smarter, practice better and achieve more!</p>
    </div>

    <h2>Learning Overview</h2>

    <div className="stats-grid">
      <div className="stat-card">
        <h3>📚 Study Tasks</h3>
        <h2>{tasks.length}</h2>
        <p>Total tasks</p>
      </div>

      <div className="stat-card">
        <h3>✅ Completed</h3>
        <h2>{completedTasks}</h2>
        <p>Tasks completed</p>
      </div>

      <div className="stat-card">
        <h3>📝 Quiz Score</h3>
        <h2>{submitted ? `${score}/${quiz.length}` : '—'}</h2>
        <p>Last quiz result</p>
      </div>

      <div className="stat-card">
        <h3>📄 Notes</h3>
        <h2>{summary ? '1' : '0'}</h2>
        <p>Summaries prepared</p>
      </div>
    </div>

    <h2>Explore Your Learning Tools</h2>

    <div className="dashboard-cards">

      <div className="card dashboard-card"
        onClick={() => setActivePage('AI Assistant')}>
        <h2>🤖</h2>
        <h3>AI Assistant</h3>
        <p>Ask questions and learn with AI.</p>
        <span>Start Learning →</span>
      </div>

      <div className="card dashboard-card"
        onClick={() => setActivePage('Notes Summarizer')}>
        <h2>📄</h2>
        <h3>Notes Summarizer</h3>
        <p>Convert lengthy PDF notes into summaries.</p>
        <span>Summarize Notes →</span>
      </div>

      <div className="card dashboard-card"
        onClick={() => setActivePage('Quiz Generator')}>
        <h2>📝</h2>
        <h3>Quiz Generator</h3>
        <p>Generate quizzes and test your knowledge.</p>
        <span>Take a Quiz →</span>
      </div>

      <div className="card dashboard-card"
        onClick={() => setActivePage('Study Planner')}>
        <h2>📅</h2>
        <h3>Study Planner</h3>
        <p>Organize your daily study schedule.</p>
        <span>Plan Studies →</span>
      </div>

    </div>

  </section>
)}

{activePage === 'AI Assistant' && (
  <section>
    <Chatbot />
  </section>
)}
        

        {/* Notes Summarizer */}
        {activePage === 'Notes Summarizer' && (
          <section>
            <h1>📄 Notes Summarizer</h1>
            <p>Upload your PDF and get an AI-generated summary.</p>

            <input
              type="file"
              accept=".pdf,application/pdf"
              onChange={(e) => setFile(e.target.files[0])}
            />

            <br /><br />

            <button onClick={summarizePDF} disabled={loading}>
              {loading ? 'Summarizing...' : 'Summarize PDF'}
            </button>

            {error && <p style={{ color: 'red' }}>{error}</p>}

            {summary && (
  <div
    className="card"
    style={{
      width: '100%',
      maxWidth: '900px',
      boxSizing: 'border-box',
      margin: '25px auto',
      padding: '25px',
      background: 'white',
      borderRadius: '12px',
      overflow: 'hidden'
    }}
  >
    <h2
      style={{
        textAlign: 'center',
        marginBottom: '20px',
        color: '#333'
      }}
    >
      📄 Your Summary
    </h2>

    <div
      style={{
        textAlign: 'left',
        lineHeight: '1.8',
        fontSize: '16px',
        color: '#444',
        whiteSpace: 'pre-wrap',
        overflowWrap: 'anywhere',
        wordBreak: 'normal',
        width: '100%',
        boxSizing: 'border-box'
      }}
    >
      <ReactMarkdown remarkPlugins={[remarkGfm]}>
  {summary}
</ReactMarkdown>
    </div>
  </div>
)}
          </section>
        )}

        {/* Quiz Generator */}
        {activePage === 'Quiz Generator' && (
          <section>
            <h1>📝 AI Quiz Generator</h1>

            <p>Enter a topic and test your knowledge with StudyAI!</p>

            <input
              type="text"
              placeholder="Enter quiz topic..."
              value={quizTopic}
              onChange={(e) => setQuizTopic(e.target.value)}
            />

            <button onClick={generateQuiz} disabled={quizLoading}>
              {quizLoading ? 'Generating...' : 'Generate Quiz'}
            </button>

            {quizError && (
              <p style={{ color: 'red' }}>{quizError}</p>
            )}

            {quiz.map((question, index) => (
              <div className="card" key={index}>
                <h3>
                  Question {index + 1}: {question.question}
                </h3>

                {question.options.map((option, optionIndex) => (
                  <label
                    key={optionIndex}
                    style={{
                      display: 'block',
                      padding: '10px',
                      margin: '8px 0',
                      cursor: submitted ? 'default' : 'pointer',
                      background: submitted
                        ? optionIndex === question.answer
                          ? '#d4edda'
                          : selectedAnswers[index] === optionIndex
                            ? '#f8d7da'
                            : '#f5f5f5'
                        : selectedAnswers[index] === optionIndex
                          ? '#e0e7ff'
                          : '#f5f5f5',
                      borderRadius: '8px'
                    }}
                  >
                    <input
                      type="radio"
                      name={`question-${index}`}
                      checked={selectedAnswers[index] === optionIndex}
                      disabled={submitted}
                      onChange={() =>
                        setSelectedAnswers({
                          ...selectedAnswers,
                          [index]: optionIndex
                        })
                      }
                    />

                    {' '}{option}

                    {submitted && optionIndex === question.answer && ' ✓ Correct answer'}

                    {submitted &&
                      selectedAnswers[index] === optionIndex &&
                      optionIndex !== question.answer &&
                      ' ✗ Incorrect'}
                  </label>
                ))}
              </div>
            ))}

            {quiz.length > 0 && !submitted && (
              <button onClick={submitAnswers}>
                Submit Answers
              </button>
            )}

            {submitted && (
              <div className="card">
                <h2>Your Score: {score} / {quiz.length}</h2>
                <p>
                  {score === quiz.length
                    ? 'Excellent work! 🎉'
                    : 'Good effort! Keep practising. 💪'}
                </p>

                <button onClick={generateQuiz}>
                  Generate New Quiz
                </button>
              </div>
            )}
          </section>
        )}

        {/* Study Planner */}
        {activePage === 'Study Planner' && (
          <section style={{ padding: '25px' }}>
            <h1>📅 Study Planner</h1>

            <p>Plan your studies and manage your daily tasks.</p>

            <div
              className="card"
              style={{
                background: 'white',
                padding: '25px',
                borderRadius: '12px',
                marginTop: '20px'
              }}
            >
              <h2>Add a Study Task</h2>

              <label>Subject or Task Name</label>

              <input
                type="text"
                placeholder="Example: Study Java Programming"
                value={task}
                onChange={(e) => setTask(e.target.value)}
                style={{
                  display: 'block',
                  width: '100%',
                  padding: '12px',
                  margin: '10px 0'
                }}
              />

              <label>Study Date</label>

              <input
                type="date"
                value={studyDate}
                onChange={(e) => setStudyDate(e.target.value)}
                style={{
                  display: 'block',
                  padding: '12px',
                  margin: '10px 0'
                }}
              />

              <label>Study Time</label>

              <input
                type="time"
                value={studyTime}
                onChange={(e) => setStudyTime(e.target.value)}
                style={{
                  display: 'block',
                  padding: '12px',
                  margin: '10px 0'
                }}
              />

              <button onClick={addTask}>
                ➕ Add Task
              </button>
            </div>

            <div className="card" style={{ marginTop: '20px' }}>
              <h2>My Study Tasks</h2>

              <p>
                Completed: {completedTasks} / {tasks.length}
              </p>

              {tasks.length === 0 ? (
                <p>No study tasks added yet. Add your first task!</p>
              ) : (
                tasks.map((item) => (
                  <div
                    key={item.id}
                    style={{
                      padding: '15px',
                      margin: '12px 0',
                      background: '#f5f5f5',
                      borderRadius: '8px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      flexWrap: 'wrap',
                      gap: '10px'
                    }}
                  >
                    <div>
                      <h3
                        style={{
                          textDecoration: item.completed
                            ? 'line-through'
                            : 'none'
                        }}
                      >
                        {item.name}
                      </h3>

                      <p>📅 {item.date}</p>
                      <p>⏰ {item.time}</p>

                      <label>
                        <input
                          type="checkbox"
                          checked={item.completed}
                          onChange={() => toggleTask(item.id)}
                        />
                        {' '}Mark as completed
                      </label>
                    </div>

                    <button onClick={() => deleteTask(item.id)}>
                      🗑️ Delete
                    </button>
                  </div>
                ))
              )}
            </div>
          </section>
        )}

        {/* My Progress */}
        {activePage === 'My Progress' && (
          <section>
            <h1>📊 My Learning Progress</h1>

            <div className="card">
              <h3>Study Planner</h3>
              <p>Study tasks completed: {completedTasks}</p>
              <p>Total study tasks: {tasks.length}</p>
            </div>

            <div className="card">
              <h3>Quiz Performance</h3>
              <p>Last quiz score: {submitted ? `${score}/${quiz.length}` : 'Not attempted'}</p>
            </div>

            <div className="card">
              <h3>Notes Summarizer</h3>
              <p>{summary ? 'Notes summarized successfully!' : 'No notes summarized yet.'}</p>
            </div>
          </section>
        )}

      </main>
    </div>
  );
}

export default App;
