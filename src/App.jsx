import React, { useState, useEffect, useRef } from 'react';
// Main component - renders an interactive terminal-style portfolio
// Users can type commands to explore different sections (about, projects, etc.)
const TerminalPortfolio = () => {
  // Current text in the input field
  const [input, setInput] = useState('');
  
  // All lines displayed in terminal (inputs, outputs, errors)
  const [history, setHistory] = useState([]);
  
  // Stores previously entered commands for arrow key navigation
  const [commandHistory, setCommandHistory] = useState([]);
  
  // Tracks position when scrolling through command history with arrow keys
  // -1 means we're not currently browsing history
  const [historyIndex, setHistoryIndex] = useState(-1);
  
  // Refs for focusing input and auto-scrolling terminal
  const inputRef = useRef(null);
  const terminalRef = useRef(null);

  // Welcome banner with ASCII art name and profile photo
  // Shows on initial load and after 'clear' command
  const bannerOutput = () => (
  <div className="text-green-400 font-mono">
    <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-6 px-2">
      {/* Circular Photo */}
      <div className="flex-shrink-0">
        <img 
          src="/img.jpg" 
          alt="Vishva Patel" 
          className="w-32.5 h-32 rounded-full border-4 border-cyan-400 object-cover shadow-lg shadow-cyan-400/50"
        />
      </div>
      
      {/* ASCII art name - responsive text sizing for different screen widths */}
      <div className="mt-3 overflow-x-auto flex max-w-full">
        <pre className="text-[4.4px] xs:text-[5.4px] sm:text-[5.8px] md:text-[7.8px] lg:text-[11px] leading-tight whitespace-pre">
  {`
  ██╗   ██╗ ██╗ ███████╗ ██╗  ██╗ ██╗   ██╗  █████╗        ██████╗   █████╗  ████████╗ ███████╗ ██╗          
  ██║   ██║ ██║ ██╔════╝ ██║  ██║ ██║   ██║ ██╔══██╗       ██╔══██╗ ██╔══██╗ ╚══██╔══╝ ██╔════╝ ██║     
  ██║   ██║ ██║ ███████╗ ███████║ ██║   ██║ ███████║       ██████╔╝ ███████║    ██║    █████╗   ██║     
  ╚██╗ ██╔╝ ██║ ╚════██║ ██╔══██║ ╚██╗ ██╔╝ ██╔══██║       ██╔═══╝  ██╔══██║    ██║    ██╔══╝   ██║     
   ╚████╔╝  ██║ ███████║ ██║  ██║  ╚████╔╝  ██║  ██║       ██║      ██║  ██║    ██║    ███████╗ ███████╗
    ╚═══╝   ╚═╝ ╚══════╝ ╚═╝  ╚═╝   ╚═══╝   ╚═╝  ╚═╝       ╚═╝      ╚═╝  ╚═╝    ╚═╝    ╚══════╝ ╚══════╝
  `}
        </pre>
      </div>
    </div>
    
    {/* Intro text and help hint */}
    <div className="text-center space-y-1 px-2">
      <div className="text-cyan-400 text-xs sm:text-base">
        <br></br>Hello, I'm a <b>Security Engineering</b> enthusiast, <br></br>exploring the intersection of <b>security</b> and <b>AI</b> to solve real-world problems.
      </div>

      <div className="text-gray-400 text-xs sm:text-base">
        Type '<span className="text-yellow-400">help</span>' to see available commands
      </div>
    </div>
  </div>
);
  
  // Command definitions - each has a description (shown in help) and execute function
  // execute() returns JSX that gets rendered as command output
  const commands = {
    help: {
      description: 'Display all available commands',
      execute: () => {
        const cmds = Object.keys(commands);
        return (
          <div className="space-y-2">
            <div className="text-green-400 font-bold">Available Commands:</div>
            {cmds.map((cmd) => (
              <div key={cmd} className="ml-4">
                <span className="text-cyan-400">{cmd.padEnd(15)}</span>
                <span className="text-gray-300">- {commands[cmd].description}</span>
              </div>
            ))}
          </div>
        );
      }
    },
    whoami: {
      description: 'Display information about Vishva',
      execute: () => (
        <div className="space-y-2">
          <div className="text-green-400 text-lg font-bold">Vishva Patel</div>
          <div className="text-cyan-400">Cybersecurity Graduate @ NYU</div>
          <div className="text-gray-300 mt-3">
            I build cyber-focused AI systems that catch what traditional security tools miss.
          </div>
          <div className="text-gray-300 mt-2">
            Where most see logs and alerts, I see patterns. I turn network traffic
            into intelligence and malware into data, detecting threats with near-perfect accuracy before they become breaches.
          </div>
          <div className="text-yellow-400 mt-3">
            📍 Brooklyn, New York
          </div>
        </div>
      )
    },
    about: {
      description: 'Learn more about Vishva\'s background',
      execute: () => (
        <div className="space-y-3">
          <div className="text-green-400 font-bold text-lg">About Me</div>
          <div className="text-gray-300">
            I'm a cybersecurity graduate student at NYU who works at the intersection 
            of security operations, threat detection, and applied machine learning. 
            I build intelligent defense systems that don't just alert, but detect, 
            explain, and respond to real attacks at scale.
          </div>
          <div className="text-gray-300">
            <span className="font-semibold">My approach:</span> automate 
            what's repetitive, detect what's hidden, and respond faster than adversaries 
            can adapt.
          </div>
          <div className="text-gray-300">
            I've worked hands-on with network traffic analysis, digital forensics, and 
            intrusion detection. I enjoy turning noisy security data into actionable signals.
          </div>
          <div className="text-gray-300">
            My background spans SOC-style workflows (traffic analysis, forensics, incident 
            reporting) as well as AI engineering, including feature engineering, model tuning, 
            and explainability techniques like SHAP and LIME.
          </div>
          <div className="text-yellow-400 mt-3">
            💡 Fun fact: I've published peer-reviewed research on AI-powered botnet detection!
          </div>
        </div>
      )
    },
    education: {
      description: 'View educational background',
      execute: () => (
        <div className="space-y-4">
          <div className="text-green-400 font-bold text-lg">Education</div>
          
          {/* NYU - current program */}
          <div className="border-l-2 border-cyan-400 pl-4">
            <div className="text-cyan-400 font-semibold">New York University</div>
            <div className="text-yellow-400">Master of Science - Cybersecurity</div>
            <div className="text-gray-400 text-sm">2025 - 2027</div>
            <div className="text-gray-300 mt-1">
              Focus: Security Operations, Threat Detection, Applied AI in Security
            </div>
          </div>

          {/* Undergrad in India */}
          <div className="border-l-2 border-cyan-400 pl-4">
            <div className="text-cyan-400 font-semibold">Pandit Deendayal Energy University</div>
            <div className="text-yellow-400">Bachelor of Technology - Computer Engineering</div>
            <div className="text-gray-400 text-sm">2021 - 2025 | GPA: 9.4/10.0</div>
          </div>
        </div>
      )
    },
    experience: {
      description: 'View work experience',
      execute: () => (
        <div className="space-y-4">
          <div className="text-green-400 font-bold text-lg">Experience</div>
          
          {/* Current position - colored border to distinguish */}
          <div className="border-l-2 border-green-400 pl-4">
            <div className="text-cyan-400 font-semibold">OSIRIS Lab - NYU</div>
            <div className="text-yellow-400">Lab Member</div>
            <div className="text-gray-400 text-sm">September 2025 - Present | Brooklyn, NY</div>
            <div className="text-gray-300 mt-2 space-y-1">
              <div>• Participate in CTF competitions representing NYU</div>
              <div>• Engage in cybersecurity research and threat analysis discussions</div>
              <div>• Support collaborative lab activities through technical discussions and brainstorming</div>
              <div>• Develop hands-on skills in offensive and defensive security</div>
            </div>
          </div>

          {/* Previous internship */}
          <div className="border-l-2 border-blue-400 pl-4">
            <div className="text-cyan-400 font-semibold">Anblicks</div>
            <div className="text-yellow-400">Machine Learning Intern</div>
            <div className="text-gray-400 text-sm">May 2024 - August 2024 | Ahmedabad, India</div>
            <div className="text-gray-300 mt-2 space-y-1">
              <div>• Engineered CNN model for pneumonia detection, achieving 93.6% accuracy on 5,800+ chest X-ray images</div>
              <div>• Improved model accuracy by 6.5% through preprocessing and optimization</div>
              <div>• Integrated Vision Transformers (ViT) for enhanced feature extraction</div>
              <div>• Reduced training time by 18% through GPU pipeline optimization</div>
              <div className="text-green-400 text-sm mt-1">
                <a href="https://pneumo-ai-smoky.vercel.app/" target="_blank" rel="noopener noreferrer" className="hover:underline"> <u>View Deployment</u></a>
              </div>
            </div>
          </div>
        </div>
      )
    },
    projects: {
      description: 'View notable projects',
      execute: () => (
        <div className="space-y-4">
          <div className="text-green-400 font-bold text-lg">Projects</div>
          
          {/* Botnet detection - main research project */}
          <div className="border-l-2 border-purple-400 pl-4">
            <div className="text-cyan-400 font-semibold">AI-Powered Botnet & Intrusion Detection System</div>
            <div className="text-gray-400 text-sm">January 2025 - May 2025</div>
            <div className="text-gray-300 mt-2 space-y-1">
              <div>• Built AI-driven detection pipeline using CICIDS-2017 and CTU-NCC datasets with 125K+ network flows</div>
              <div>• Designed hybrid RF + KNN model achieving 99.9% classification accuracy with PCA and GAN-based balancing</div>
              <div>• Applied SHAP and LIME for explainability, reducing false positives by 15% and improving analyst trust</div>
              <div>• Deployed real-time threat monitoring dashboard with alerting for abnormal behavior investigation</div>
              <div className="text-green-400 text-sm mt-1">
                <a href="https://netguard-ai-six.vercel.app/" target="_blank" rel="noopener noreferrer" className="hover:underline"> <u>View Deployment</u></a>
              </div>
            </div>
            <div className="text-yellow-400 text-sm mt-2">
              Technologies: Python, Random Forest, KNN, SHAP, LIME, PCA, GAN
            </div>
            <div className="text-green-400 text-sm mt-1">
              📄 <a href="https://doi.org/10.36948/ijfmr.2025.v07i02.39353" target="_blank" rel="noopener noreferrer" className="hover:underline">Published peer-reviewed research paper</a>
            </div>
          </div>

          {/* Blockchain voting system */}
          <div className="border-l-2 border-purple-400 pl-4">
            <div className="text-cyan-400 font-semibold">BlockBallot – Decentralized Blockchain-Based Voting System</div>
            <div className="text-gray-400 text-sm">August 2024 - December 2024</div>
            <div className="text-gray-300 mt-2 space-y-1">
              <div>• Designed decentralized voting platform using Ethereum and Solidity to eliminate centralized trust</div>
              <div>• Implemented tamper-proof smart contracts with double-vote prevention and immutable storage</div>
              <div>• Built React + Web3.js frontend with MetaMask authentication for secure, real-time voting</div>
              <div>• Developed Node.js + MongoDB backend with admin dashboard for election management and validation</div>
            </div>
            <div className="text-yellow-400 text-sm mt-2">
              Technologies: Solidity, Ethereum, React, Web3.js, Node.js, MongoDB, MetaMask
            </div>
          </div>

          {/* Forensics work */}
          <div className="border-l-2 border-purple-400 pl-4">
            <div className="text-cyan-400 font-semibold">Forensic Security Operations & Incident Analysis</div>
            <div className="text-gray-400 text-sm">August 2024 - December 2024</div>
            <div className="text-gray-300 mt-2 space-y-1">
              <div>• Conducted 25+ digital forensic investigations using Autopsy, Wireshark, and FTK Imager</div>
              <div>• Analyzed disk images and network traffic to identify IoCs and reconstruct attack timelines</div>
              <div>• Built forensic reports and dashboards, reducing incident documentation time by 30%</div>
              <div>• Improved investigation efficiency by 22% through preprocessing workflows and red/blue team simulations</div>
            </div>
            <div className="text-yellow-400 text-sm mt-2">
              Technologies: Autopsy, Wireshark, FTK Imager, Digital Forensics, Network Analysis
            </div>
          </div>

          {/* University management system */}
          <div className="border-l-2 border-purple-400 pl-4">
            <div className="text-cyan-400 font-semibold">University Web Information Management System</div>
            <div className="text-gray-400 text-sm">January 2024 - May 2024</div>
            <div className="text-gray-300 mt-2 space-y-1">
              <div>• Engineered full-stack application managing university records with normalized relational database schemas</div>
              <div>• Built RESTful APIs enabling reliable real-time data exchange between frontend and backend</div>
              <div>• Optimized frontend performance through caching, routing optimization, and asset minification</div>
              <div>• Conducted system testing improving reliability and deployed scalable production-ready solution</div>
            </div>
            <div className="text-yellow-400 text-sm mt-2">
              Technologies: Node.js, React, RESTful APIs, SQL, Full-Stack Development
            </div>
          </div>
        </div>
      )
    },
    certifications: {
      description: 'View certifications',
      execute: () => (
        <div className="space-y-3">
          <div className="text-green-400 font-bold text-lg">Certifications</div>
          <div className="space-y-2">
            <div className="flex items-start">
              <span className="text-green-400 mr-2 mt-1">✓</span>
              <div>
                <span className="text-cyan-400">Ethical Hacker</span>
                <div className="text-gray-400 text-sm">Cisco | 2025</div>
              </div>
            </div>
            <div className="flex items-start">
              <span className="text-green-400 mr-2 mt-1">✓</span>
              <div>
                <span className="text-cyan-400">Introduction to Cybersecurity</span>
                <div className="text-gray-400 text-sm">Cisco | 2025</div>
              </div>
            </div>
            <div className="flex items-start">
              <span className="text-green-400 mr-2 mt-1">✓</span>
              <div>
                <span className="text-cyan-400">ANZ Australia - Cyber Security Management Job Simulation</span>
                <div className="text-gray-400 text-sm">Forage | 2025</div>
              </div>
            </div>
            <div className="flex items-start">
              <span className="text-green-400 mr-2 mt-1">✓</span>
              <div>
                <span className="text-cyan-400">Deloitte Australia - Cyber Job Simulation</span>
                <div className="text-gray-400 text-sm">Forage | 2025</div>
              </div>
            </div>
            <div className="flex items-start">
              <span className="text-green-400 mr-2 mt-1">✓</span>
              <div>
                <span className="text-cyan-400">McKinsey.org Forward Program</span>
                <div className="text-gray-400 text-sm">McKinsey & Company | 2025</div>
              </div>
            </div>
            <div className="flex items-start">
              <span className="text-green-400 mr-2 mt-1">✓</span>
              <div>
                <span className="text-cyan-400">Privacy and Security in Online Social Media</span>
                <div className="text-gray-400 text-sm">NPTEL | 2024</div>
              </div>
            </div>
          </div>
        </div>
      )
    },
    skills: {
      description: 'View technical skills',
      execute: () => (
        <div className="space-y-4">
          <div className="text-green-400 font-bold text-lg">Technical Skills</div>
          
          <div>
            <div className="text-cyan-400 font-semibold">Programming Languages:</div>
            <div className="text-gray-300 ml-4">Python (TypeScript, Regex), C, Java, SQL, HTML5, CSS, JavaScript, Solidity</div>
          </div>

          <div>
            <div className="text-cyan-400 font-semibold">Cybersecurity:</div>
            <div className="text-gray-300 ml-4">
              Network Traffic Analysis, Digital Forensics, Intrusion Detection, Threat Detection,
              SOC Operations, Incident Response, CTF Competitions
            </div>
          </div>

          <div>
            <div className="text-cyan-400 font-semibold">Security Tools:</div>
            <div className="text-gray-300 ml-4">
              FTK Imager, Autopsy, Cellebrite UFED, SIEM, Wireshark, Nmap, Metasploit, 
              Snort, Suricata, Burp Suite
            </div>
          </div>

          <div>
            <div className="text-cyan-400 font-semibold">Machine Learning & AI:</div>
            <div className="text-gray-300 ml-4">
              CNNs, Vision Transformers, Feature Engineering, Model Tuning, Scikit-learn,
              PyTorch, XAI (SHAP, LIME), Hyperparameter Optimization
            </div>
          </div>

          <div>
            <div className="text-cyan-400 font-semibold">Development:</div>
            <div className="text-gray-300 ml-4">
              Full-Stack Development, Blockchain, Web3, Smart Contracts
            </div>
          </div>

          <div>
            <div className="text-cyan-400 font-semibold">Software & Platforms:</div>
            <div className="text-gray-300 ml-4">
              Docker, Kubernetes, Tableau, Power BI, n8n, Git, Jenkins
            </div>
          </div>
        </div>
      )
    },
    contact: {
      description: 'Get contact information',
      execute: () => (
        <div className="space-y-3">
          <div className="text-green-400 font-bold text-lg">Contact Information</div>
          <div className="space-y-2">
            <div className="flex items-center">
              <span className="text-cyan-400 w-32">Email:</span>
              <a href="mailto:vishvapatel05@gmail.com" className="text-yellow-400 hover:underline">
                vishvapatel05@gmail.com
              </a>
            </div>
            <div className="flex items-center">
              <span className="text-cyan-400 w-32">LinkedIn:</span>
              <a 
                href="https://www.linkedin.com/in/vishva-patel-3b54ab22b" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-yellow-400 hover:underline"
              >
                linkedin.com/in/vishva-patel-3b54ab22b
              </a>
            </div>

            <div className="flex items-center">
              <span className="text-cyan-400 w-32">Github: </span>
              <a 
                href="https://github.com/vis-05" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-yellow-400 hover:underline"
              >
                github.com/vis-05
              </a>
            </div>
            <div className="flex items-center">
              <span className="text-cyan-400 w-32">Google Scholar:</span>
              <a 
                href="https://scholar.google.com/citations?user=UPSi3acAAAAJ&hl=en" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-yellow-400 hover:underline"
              >
                 View Publications
              </a>
            </div>
            <div className="flex items-center">
              <span className="text-cyan-400 w-32">Location:</span>
              <span className="text-gray-300">Brooklyn, New York, USA</span>
            </div>
          </div>
        </div>
      )
    },
    publications: {
      description: 'View published research',
      execute: () => (
        <div className="space-y-3">
          <div className="text-green-400 font-bold text-lg">Publications</div>
          <div className="border-l-2 border-yellow-400 pl-4">
            <a 
              href="https://doi.org/10.36948/ijfmr.2025.v07i02.39353" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-cyan-400 font-semibold hover:underline"
            >
              Enhancing Botnet Detection With Machine Learning And Explainable AI: 
              A Step Towards Trustworthy AI Security
            </a>
            <div className="text-gray-300 mt-2">
              Peer-reviewed research paper on AI-powered botnet detection, focusing on
              building security systems that are both effective and interpretable using
              explainability techniques.
            </div>
            <div className="text-yellow-400 text-sm mt-2">
              📄 Published Research | Machine Learning + Cybersecurity
            </div>
          </div>
        </div>
      )
    },
    clear: {
      description: 'Clear the terminal screen',
      execute: () => 'CLEAR_KEEP_BANNER'
    },
    // Easter egg for people who try sudo
    sudo: {
      description: 'Nice try! 😄',
      execute: () => (
        <div className="text-red-400">
          <div>sudo: Permission denied</div>
          <div className="mt-2 text-yellow-400">
            Nice try! But you'll need more than that to hack this terminal 😄
          </div>
        </div>
      )
    }
  };

  // Show the welcome banner when component first mounts
  useEffect(() => {
    setHistory([
      { type: 'output', content: bannerOutput() }
    ]);
  }, []);

  // Auto-scroll to bottom whenever new content is added
  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [history]);

  // Process a command string and update history with the result
  const handleCommand = (cmd) => {
    const trimmedCmd = cmd.trim().toLowerCase();
    
    // Add the command itself to history (shows what user typed)
    setHistory(prev => [...prev, { type: 'input', content: cmd }]);

    // Special handling for clear - reset to just the banner
    if (trimmedCmd === 'clear') {
      setHistory([{ type: 'output', content: bannerOutput() }]);
      return;
    }

    // Ignore empty input
    if (trimmedCmd === '') {
      return;
    }

    // Check if command exists and run it
    if (commands[trimmedCmd]) {
      const output = commands[trimmedCmd].execute();
      if (output !== null && output !== 'CLEAR_KEEP_BANNER') {
        setHistory(prev => [...prev, { type: 'output', content: output }]);
      }
    } else {
      // Unknown command - show error with hint
      setHistory(prev => [...prev, { 
        type: 'error', 
        content: (
          <div>
            <span className="text-indigo-400">Command not found: {trimmedCmd}</span>
            <div className="text-gray-400 mt-1">Type 'help' to see available commands</div>
          </div>
        )
      }]);
    }
  };

  // Handle keyboard input - Enter to submit, arrows for history navigation
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      if (input.trim()) {
        // Save command to history for arrow key recall
        setCommandHistory(prev => [...prev, input]);
        setHistoryIndex(-1);
        handleCommand(input);
        setInput('');
      }
    } else if (e.key === 'ArrowUp') {
      // Navigate backward through command history
      e.preventDefault();
      if (commandHistory.length > 0) {
        const newIndex = historyIndex === -1 ? commandHistory.length - 1 : Math.max(0, historyIndex - 1);
        setHistoryIndex(newIndex);
        setInput(commandHistory[newIndex]);
      }
    } else if (e.key === 'ArrowDown') {
      // Navigate forward through command history
      e.preventDefault();
      if (historyIndex !== -1) {
        const newIndex = historyIndex + 1;
        if (newIndex >= commandHistory.length) {
          // Past the end - clear input
          setHistoryIndex(-1);
          setInput('');
        } else {
          setHistoryIndex(newIndex);
          setInput(commandHistory[newIndex]);
        }
      }
    }
  };

  return (
    // Full screen container with gradient background
    <div className="h-screen max-h-screen overflow-hidden bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 p-2 sm:p-4 flex items-center justify-center font-mono">
      {/* Decorative blurred circles in background for visual interest */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-10 left-10 w-64 h-64 bg-green-500 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-500 rounded-full filter blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-500 rounded-full filter blur-3xl"></div>
      </div>

      {/* Main terminal window */}
      <div className="w-full max-w-full sm:max-w-5xl relative z-10 px-2 sm:px-0">
        <div className="bg-gray-800/80 backdrop-blur-xl rounded-lg shadow-2xl border border-gray-700/50 overflow-hidden mx-2 sm:mx-0">
          {/* Window title bar with traffic light buttons (macOS style) */}
          <div className="bg-gray-700/90 px-4 py-2 flex items-center border-b border-gray-600/50">
            <div className="flex space-x-2">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
            </div>
            <div className="flex-1 text-center text-gray-300 text-sm">
              vishva@portfolio:~
            </div>
          </div>

          {/* Terminal content area - scrollable */}
          <div 
            ref={terminalRef}
            className="bg-gray-900/90 p-2 sm:p-4 h-[500px] sm:h-[650px] overflow-y-auto text-xs sm:text-sm"
            onClick={() => inputRef.current?.focus()}
          >
            {/* Render all history items */}
            {history.map((item, index) => (
              <div key={index} className="mb-4">
                {/* User input lines show with prompt */}
                {item.type === 'input' && (
                  <div className="flex items-center">
                    <span className="text-red-400 mr-2">visitor@portfolio:~$</span>
                    <span className="text-white">{item.content}</span>
                  </div>
                )}
                {/* Command output */}
                {item.type === 'output' && (
                  <div className="mt-2 mb-4">{item.content}</div>
                )}
                {/* Error messages */}
                {item.type === 'error' && (
                  <div className="mt-2 mb-4">{item.content}</div>
                )}
              </div>
            ))}

            {/* Current input line - always at bottom */}
            <div className="flex items-center">
              <span className="text-red-400 mr-2">visitor@portfolio:~$</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyPress}
                className="flex-1 bg-transparent border-none outline-none text-white caret-green-400"
                autoFocus
                spellCheck={false}
              />
            </div>
          </div>
        </div>

        {/* Hint about arrow key navigation */}
        <div className="mt-4 text-center text-gray-400 text-sm">
          <span className="text-cyan-400">Tip:</span> Use arrow keys to navigate command history
        </div>
      </div>
    </div>
  );
};

export default TerminalPortfolio;