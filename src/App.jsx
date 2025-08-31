import { useState, useEffect } from 'react'
import "prismjs/themes/prism-tomorrow.css"
import Editor from "react-simple-code-editor"
import prism from "prismjs"
import Markdown from "react-markdown"
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github-dark.css";
import axios from 'axios'
import './App.css'

// import Prism languages you need
import "prismjs/components/prism-clike"
import "prismjs/components/prism-c"
import "prismjs/components/prism-cpp"
import "prismjs/components/prism-java"
import "prismjs/components/prism-sql"
import "prismjs/components/prism-javascript"
import "prismjs/components/prism-typescript"
import "prismjs/components/prism-python"
import "prismjs/components/prism-csharp"


function App() {

  const [code, setCode] = useState(`function sum() {
  return 1 + 1
}`)
  const [review, setReview] = useState(``)
  const [loading, setLoading] = useState(false)  // ✅ loader state
  const [language, setLanguage] = useState("javascript") // ✅ selected language

  useEffect(() => {
    prism.highlightAll()
  }, [language, code])

  async function reviewCode() {
    setLoading(true)
    try {
      const response = await axios.post('http://localhost:5050/ai/get-review', { code, language })
      setReview(response.data)
    } catch (err) {
      console.error(err)
      setReview("⚠️ Error while fetching review.")
    }
    setLoading(false)
  }
  

  return (
    <>
      <main>
      
        <div className="left">
          {/* ✅ Language Dropdown */}
          <div className="language-select" style={{ marginRight: "8px", fontSize: "14px" }}>
            <label style={{ marginRight: "8px" }}>Language:</label>
            <select value={language} onChange={(e) => setLanguage(e.target.value)}>
              <option value="c">C</option>
              <option value="cpp">C++</option>
              <option value="java">Java</option>
              <option value="sql">SQL</option>
              <option value="javascript">JavaScript</option>
              <option value="typescript">TypeScript</option>
              <option value="python">Python</option>
              <option value="csharp">C#</option>
              
            </select>
          </div>

          <div className="code">
            <Editor
              value={code}
              onValueChange={code => setCode(code)}
              highlight={code => prism.highlight(code, prism.languages[language] || prism.languages.javascript, language)}
              padding={10}
              style={{
                fontFamily: '"Fira code", "Fira Mono", monospace',
                fontSize: 16,
                border: "1px solid #ddd",
                borderRadius: "5px",
                height: "100%",
                width: "100%",
                overflow: "auto",
                background: "#1e1e1e",
                color: "#f8f8f2"
              }}
            />
          </div>
          <div onClick={reviewCode} className="review">
            {loading ? <span className="loader"></span> : "Review"} {/* ✅ circular loader */}
          </div>
        </div>

        <div className="right">
          {loading ? (
            <div className="loader big-loader"></div>  // ✅ big loader in right section
          ) : (
            <Markdown rehypePlugins={[rehypeHighlight]}>
              {review}
            </Markdown>
          )}
        </div>
      </main>
    </>
  )
}

export default App
