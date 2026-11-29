
const modules = {
  fundamentals: {
    code: "MODULE 01",
    title: "Cybersecurity Fundamentals",
    category: "FOUNDATION LEVEL",
    intro: "Learn the essential principles behind protecting information, systems, and networks.",
    lessons: [
      {
        title: "Introduction to Cybersecurity",
        summary: "Understand cybersecurity and its importance.",
        body: `<p><strong>Cybersecurity</strong> is the practice of protecting computers, networks, applications, and data from unauthorized access, attacks, damage, or theft.</p>
        <p><strong>Objectives of cybersecurity:</strong></p>
        <ul><li>Protect sensitive information.</li><li>Prevent unauthorized access.</li><li>Maintain system availability.</li><li>Detect and respond to security incidents.</li></ul>
        <p>Cybersecurity is important in banking, healthcare, education, government, business, and everyday digital communication.</p>`
      },
      {
        title: "CIA Triad",
        summary: "Confidentiality, Integrity, and Availability.",
        body: `<p>The <strong>CIA Triad</strong> is a fundamental model used in information security.</p>
        <ul><li><strong>Confidentiality:</strong> Information is accessible only to authorized users. Example: encryption and access control.</li>
        <li><strong>Integrity:</strong> Information remains accurate and is not modified without authorization. Example: hashes and digital signatures.</li>
        <li><strong>Availability:</strong> Systems and information remain accessible when needed. Example: backups and redundancy.</li></ul>
        <p><strong>Remember:</strong> Confidentiality = secrecy, Integrity = accuracy, Availability = accessibility.</p>`
      },
      {
        title: "Threats, Vulnerabilities & Risk",
        summary: "Understand the basic components of security risk.",
        body: `<p><strong>Threat:</strong> A potential cause of harm to a system or organization.</p>
        <p><strong>Vulnerability:</strong> A weakness that could be exploited by a threat.</p>
        <p><strong>Exploit:</strong> A method or technique used to take advantage of a vulnerability.</p>
        <p><strong>Risk:</strong> The possibility of loss or damage when a threat exploits a vulnerability.</p>
        <p><strong>Risk management</strong> involves identifying, assessing, treating, and monitoring security risks.</p>`
      }
    ]
  },
  networking: {
    code: "MODULE 02",
    title: "Computer Networking",
    category: "FOUNDATION LEVEL",
    intro: "Understand how devices communicate and how network traffic moves between systems.",
    lessons: [
      {
        title: "Networking Fundamentals",
        summary: "Networks, IP addresses, and communication.",
        body: `<p>A <strong>computer network</strong> is a group of connected devices that communicate and share resources.</p>
        <ul><li><strong>LAN:</strong> Local Area Network, covering a small geographical area.</li><li><strong>WAN:</strong> Wide Area Network, covering large geographical areas.</li><li><strong>IP address:</strong> A logical address used to identify a device on a network.</li><li><strong>MAC address:</strong> A hardware address associated with a network interface.</li><li><strong>Router:</strong> Forwards packets between networks.</li><li><strong>Switch:</strong> Connects devices within a local network.</li></ul>`
      },
      {
        title: "OSI & TCP/IP Models",
        summary: "Study network communication layers.",
        body: `<p>The <strong>OSI model</strong> has seven layers:</p>
        <ul><li>7. Application – network services for applications.</li><li>6. Presentation – data formatting and encryption.</li><li>5. Session – manages communication sessions.</li><li>4. Transport – end-to-end delivery.</li><li>3. Network – logical addressing and routing.</li><li>2. Data Link – frames and MAC addressing.</li><li>1. Physical – transmission of raw bits.</li></ul>
        <p>The <strong>TCP/IP model</strong> commonly uses four layers: Application, Transport, Internet, and Network Access.</p>`
      },
      {
        title: "Protocols & Ports",
        summary: "Learn commonly used network protocols.",
        body: `<p>A <strong>network protocol</strong> is a set of rules that governs communication between devices.</p>
        <ul><li><strong>HTTP – Port 80:</strong> Web communication.</li><li><strong>HTTPS – Port 443:</strong> Encrypted web communication.</li><li><strong>FTP – Port 21:</strong> File transfer control.</li><li><strong>SSH – Port 22:</strong> Secure remote access.</li><li><strong>DNS – Port 53:</strong> Domain name resolution.</li><li><strong>SMTP – Port 25:</strong> Email transmission.</li></ul>
        <p>A port identifies a communication endpoint associated with a service.</p>`
      }
    ]
  },
  linux: {
    code: "MODULE 03",
    title: "Linux & Operating Systems",
    category: "TECHNICAL LEVEL",
    intro: "Develop command-line knowledge and understand Linux system administration basics.",
    lessons: [
      {
        title: "Introduction to Linux",
        summary: "Linux architecture and distributions.",
        body: `<p><strong>Linux</strong> is an open-source, Unix-like operating system built around the Linux kernel.</p>
        <p>Its major components include:</p>
        <ul><li><strong>Kernel:</strong> Manages hardware and system resources.</li><li><strong>Shell:</strong> Provides an interface for commands.</li><li><strong>File system:</strong> Organizes files and directories.</li><li><strong>Utilities:</strong> Programs that perform system tasks.</li></ul>
        <p>Examples of Linux distributions include Ubuntu, Debian, Fedora, and Kali Linux.</p>`
      },
      {
        title: "Essential Linux Commands",
        summary: "Learn common terminal commands.",
        body: `<p>Common Linux commands include:</p>
        <ul><li><code>pwd</code> – Displays the current directory.</li><li><code>ls</code> – Lists directory contents.</li><li><code>cd</code> – Changes the current directory.</li><li><code>mkdir</code> – Creates a directory.</li><li><code>touch</code> – Creates an empty file.</li><li><code>cat</code> – Displays file contents.</li><li><code>cp</code> – Copies files.</li><li><code>mv</code> – Moves or renames files.</li><li><code>whoami</code> – Displays the current username.</li></ul>`
      },
      {
        title: "Users & File Permissions",
        summary: "Understand access permissions in Linux.",
        body: `<p>Linux supports multiple users and permission levels.</p>
        <p>Three common permission types:</p>
        <ul><li><strong>r – Read:</strong> Permission to read a file.</li><li><strong>w – Write:</strong> Permission to modify a file.</li><li><strong>x – Execute:</strong> Permission to execute a file.</li></ul>
        <p>Permissions are assigned to the owner, group, and others.</p>
        <p>Example: <code>chmod 755 file.sh</code> gives the owner read, write, and execute permissions, while group and others receive read and execute permissions.</p>`
      }
    ]
  },
  cryptography: {
    code: "MODULE 04",
    title: "Cryptography",
    category: "TECHNICAL LEVEL",
    intro: "Learn how cryptographic techniques protect information and secure communication.",
    lessons: [
      {
        title: "Cryptography Fundamentals",
        summary: "Plaintext, ciphertext, encryption, and decryption.",
        body: `<p><strong>Cryptography</strong> is the science of securing information using mathematical techniques.</p>
        <ul><li><strong>Plaintext:</strong> Original readable information.</li><li><strong>Ciphertext:</strong> Encrypted, unreadable information.</li><li><strong>Encryption:</strong> Converting plaintext into ciphertext.</li><li><strong>Decryption:</strong> Converting ciphertext back into plaintext.</li><li><strong>Key:</strong> Information used by a cryptographic algorithm.</li></ul>
        <p>Cryptography supports confidentiality, integrity, authentication, and non-repudiation.</p>`
      },
      {
        title: "Symmetric & Asymmetric Encryption",
        summary: "Compare two major encryption approaches.",
        body: `<p><strong>Symmetric encryption</strong> uses the same secret key for encryption and decryption. Example: AES.</p>
        <p><strong>Asymmetric encryption</strong> uses a mathematically related public and private key pair. Example: RSA.</p>
        <ul><li>Symmetric encryption is generally faster.</li><li>Asymmetric cryptography helps with key exchange and digital signatures.</li><li>Public keys can be shared; private keys must remain protected.</li></ul>`
      },
      {
        title: "Hashing & Digital Signatures",
        summary: "Understand hashes and authentication.",
        body: `<p><strong>Hashing</strong> converts input data into a fixed-length digest using a hash function.</p>
        <p>Important properties include deterministic output, preimage resistance, and collision resistance.</p>
        <p>Examples: SHA-256 and SHA-3.</p>
        <p><strong>Digital signatures</strong> use asymmetric cryptography to help verify message authenticity and integrity and support non-repudiation.</p>
        <p>A hash is not the same as encryption: hashing is designed to be one-way, while encryption is reversible with the appropriate key.</p>`
      }
    ]
  },
  ethical: {
    code: "MODULE 05",
    title: "Ethical Hacking",
    category: "TECHNICAL LEVEL",
    intro: "Explore authorized security testing and the responsible identification of weaknesses.",
    lessons: [
      {
        title: "Introduction to Ethical Hacking",
        summary: "Purpose, principles, and authorization.",
        body: `<p><strong>Ethical hacking</strong> is the authorized process of assessing systems to identify security weaknesses and help improve their protection.</p>
        <p>Key principles:</p>
        <ul><li>Obtain written permission before testing.</li><li>Follow the agreed scope and rules.</li><li>Avoid unnecessary disruption or data access.</li><li>Document findings accurately.</li><li>Report vulnerabilities responsibly.</li></ul>
        <p>Testing without authorization can be illegal, even when the intention is educational.</p>`
      },
      {
        title: "Reconnaissance",
        summary: "Understand information gathering.",
        body: `<p><strong>Reconnaissance</strong> is the information-gathering stage of a security assessment.</p>
        <p>Two common types:</p>
        <ul><li><strong>Passive reconnaissance:</strong> Collecting information without directly interacting with the target system.</li><li><strong>Active reconnaissance:</strong> Interacting with the target, which requires explicit authorization.</li></ul>
        <p>Assessment scope and permission should be established before any active testing.</p>`
      },
      {
        title: "Security Assessment & Reporting",
        summary: "Understand findings and remediation.",
        body: `<p>A security assessment identifies and evaluates weaknesses in a system.</p>
        <p>A professional report typically includes:</p>
        <ul><li>Executive summary.</li><li>Assessment scope and methodology.</li><li>Identified vulnerabilities.</li><li>Risk and potential impact.</li><li>Evidence collected safely.</li><li>Recommended remediation steps.</li></ul>
        <p>The goal is to help the organization reduce risk, not simply to demonstrate an attack.</p>`
      }
    ]
  },
  websecurity: {
    code: "MODULE 06",
    title: "Web Application Security",
    category: "TECHNICAL LEVEL",
    intro: "Understand web technologies and common application security weaknesses.",
    lessons: [
      {
        title: "How Web Applications Work",
        summary: "Clients, servers, HTTP, and requests.",
        body: `<p>A web application typically uses a client-server architecture.</p>
        <ul><li><strong>Client:</strong> The browser or application making a request.</li><li><strong>Server:</strong> Processes requests and returns responses.</li><li><strong>HTTP:</strong> A protocol used for web communication.</li><li><strong>HTTPS:</strong> HTTP protected by TLS encryption.</li><li><strong>Cookie:</strong> Data stored by the browser and sent with applicable requests.</li></ul>`
      },
      {
        title: "Common Web Vulnerabilities",
        summary: "Learn about common application risks.",
        body: `<p>Common web application security issues include:</p>
        <ul><li><strong>SQL Injection:</strong> Improper handling of input can allow unintended database queries.</li><li><strong>Cross-Site Scripting (XSS):</strong> Untrusted content can execute as script in a user's browser.</li><li><strong>Broken Access Control:</strong> Users can access resources beyond their permissions.</li><li><strong>Security Misconfiguration:</strong> Insecure application or server settings.</li></ul>
        <p>Use the OWASP Top 10 as a useful starting point for studying web application risks.</p>`
      },
      {
        title: "Secure Web Development",
        summary: "Learn application protection practices.",
        body: `<p>Secure development aims to prevent vulnerabilities throughout the software development lifecycle.</p>
        <ul><li>Validate input on the server side.</li><li>Use parameterized database queries.</li><li>Apply authentication and authorization correctly.</li><li>Use secure session management.</li><li>Keep dependencies updated.</li><li>Use HTTPS and secure configuration.</li><li>Log security events without exposing sensitive data.</li></ul>`
      }
    ]
  },
  forensics: {
    code: "MODULE 07",
    title: "Digital Forensics",
    category: "ADVANCED LEVEL",
    intro: "Learn the foundations of digital evidence collection and incident investigation.",
    lessons: [
      {
        title: "Introduction to Digital Forensics",
        summary: "Understand digital evidence and investigations.",
        body: `<p><strong>Digital forensics</strong> is the process of identifying, preserving, examining, and presenting digital evidence.</p>
        <p>It may involve computers, mobile devices, storage media, networks, and cloud systems.</p>
        <p>The purpose is to establish reliable facts while preserving evidence integrity.</p>`
      },
      {
        title: "Evidence Preservation",
        summary: "Learn evidence handling and chain of custody.",
        body: `<p>Digital evidence must be handled carefully to maintain its reliability.</p>
        <ul><li>Document the original state of evidence.</li><li>Use approved acquisition procedures.</li><li>Preserve original data where possible.</li><li>Use cryptographic hashes to verify integrity.</li><li>Maintain a chain-of-custody record.</li></ul>
        <p><strong>Chain of custody</strong> documents who collected, handled, transferred, and stored evidence.</p>`
      },
      {
        title: "Incident Response & Log Analysis",
        summary: "Understand security event investigation.",
        body: `<p><strong>Incident response</strong> is the organized approach to handling security incidents.</p>
        <p>Common phases include preparation, detection and analysis, containment, eradication, recovery, and lessons learned.</p>
        <p><strong>Log analysis</strong> involves reviewing system and application records to identify unusual activity, errors, and possible security incidents.</p>`
      }
    ]
  },
  malware: {
    code: "MODULE 08",
    title: "Malware Analysis",
    category: "ADVANCED LEVEL",
    intro: "Study malicious software, its behavior, and defensive analysis methods.",
    lessons: [
      {
        title: "Types of Malware",
        summary: "Understand common malicious software categories.",
        body: `<p><strong>Malware</strong> is software intentionally designed to disrupt, damage, spy on, or gain unauthorized access to systems.</p>
        <ul><li><strong>Virus:</strong> Attaches to files or programs and spreads when executed.</li><li><strong>Worm:</strong> Can spread independently across systems.</li><li><strong>Trojan:</strong> Disguises itself as legitimate software.</li><li><strong>Ransomware:</strong> Restricts access to data and demands payment.</li><li><strong>Spyware:</strong> Secretly collects information.</li></ul>`
      },
      {
        title: "Static & Dynamic Analysis",
        summary: "Compare malware analysis methods.",
        body: `<p><strong>Static analysis</strong> examines a suspicious file without executing it. It may inspect metadata, strings, file structure, and hashes.</p>
        <p><strong>Dynamic analysis</strong> observes behavior while a sample runs in a controlled, isolated environment.</p>
        <p>Dynamic analysis should only be performed in properly isolated environments with suitable safeguards.</p>`
      },
      {
        title: "Malware Detection & Defense",
        summary: "Learn indicators and protective measures.",
        body: `<p>Malware defense uses multiple layers of protection.</p>
        <ul><li>Endpoint protection and antivirus software.</li><li>Regular operating system and software updates.</li><li>Network monitoring and traffic analysis.</li><li>Application control and least privilege.</li><li>Secure backups and recovery planning.</li><li>Security awareness and phishing prevention.</li></ul>
        <p>Indicators of compromise can include unusual processes, unexpected connections, suspicious files, and abnormal system activity.</p>`
      }
    ]
  },
  networksecurity: {
    code: "MODULE 09",
    title: "Network Security",
    category: "ADVANCED LEVEL",
    intro: "Explore network protection technologies and methods for monitoring security.",
    lessons: [
      {
        title: "Network Security Fundamentals",
        summary: "Understand network protection.",
        body: `<p><strong>Network security</strong> involves policies, technologies, and controls that protect network infrastructure and data.</p>
        <p>Its goals include preventing unauthorized access, protecting information in transit, and maintaining network availability.</p>
        <p>Common controls include firewalls, secure protocols, access control, monitoring, and segmentation.</p>`
      },
      {
        title: "Firewalls, IDS & IPS",
        summary: "Understand important network defense tools.",
        body: `<p><strong>Firewall:</strong> Filters network traffic according to security rules.</p>
        <p><strong>IDS (Intrusion Detection System):</strong> Monitors activity and generates alerts when suspicious behavior is detected.</p>
        <p><strong>IPS (Intrusion Prevention System):</strong> Monitors activity and can automatically block detected threats.</p>
        <p>These controls complement each other and are not substitutes for secure system configuration.</p>`
      },
      {
        title: "VPNs & Network Monitoring",
        summary: "Explore secure connections and monitoring.",
        body: `<p><strong>VPN (Virtual Private Network)</strong> creates a protected connection over an underlying network.</p>
        <p>Network monitoring helps administrators understand traffic patterns, identify unusual activity, and investigate incidents.</p>
        <ul><li>Monitor network traffic.</li><li>Review security logs.</li><li>Identify abnormal connections.</li><li>Apply network segmentation.</li><li>Use secure communication protocols.</li></ul>`
      }
    ]
  },
  advanced: {
    code: "MODULE 10",
    title: "Advanced Cybersecurity",
    category: "ADVANCED LEVEL",
    intro: "Discover modern security architecture, governance, and enterprise defense strategies.",
    lessons: [
      {
        title: "Security Architecture",
        summary: "Understand how security controls work together.",
        body: `<p><strong>Security architecture</strong> is the structured design of security controls, policies, and technologies used to protect an organization.</p>
        <p>It considers people, processes, applications, networks, infrastructure, and data.</p>
        <p>A good architecture uses defense in depth, least privilege, secure defaults, and continuous monitoring.</p>`
      },
      {
        title: "Zero Trust Security",
        summary: "Learn the zero trust approach.",
        body: `<p><strong>Zero Trust</strong> is a security approach based on the principle of never automatically trusting a user or device simply because it is inside a network.</p>
        <ul><li>Verify explicitly.</li><li>Use least-privilege access.</li><li>Assume breach.</li><li>Continuously evaluate access and security signals.</li></ul>
        <p>Zero Trust is an architecture and strategy, not a single product.</p>`
      },
      {
        title: "Cloud Security & Governance",
        summary: "Explore modern organizational security.",
        body: `<p><strong>Cloud security</strong> protects cloud-hosted infrastructure, applications, identities, and data.</p>
        <p><strong>Security governance</strong> defines the policies, responsibilities, and processes that guide security decisions.</p>
        <ul><li>Identity and access management.</li><li>Data encryption and protection.</li><li>Secure cloud configuration.</li><li>Compliance and risk management.</li><li>Monitoring and incident response.</li></ul>`
      }
    ]
  }
};

const STORAGE_KEY = "darktrace_learning_progress_v1";
const TOTAL_LESSONS = Object.values(modules).reduce((sum, module) => sum + module.lessons.length, 0);

let progress = {};
let activeModule = null;
let activeLessonIndex = null;
let toastTimer;

try {
  progress = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
  if (!progress || typeof progress !== "object" || Array.isArray(progress)) progress = {};
} catch {
  progress = {};
}

function saveProgress() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

function getCompletedCount() {
  return Object.values(progress).filter(Boolean).length;
}

function getModuleCompleted(id) {
  return modules[id].lessons.filter((_, index) => progress[`${id}-${index}`]).length;
}

function updateDashboard() {
  const completed = getCompletedCount();
  const percentage = Math.round((completed / TOTAL_LESSONS) * 100);

  document.getElementById("completedCount").textContent = completed;
  document.getElementById("progressCount").textContent = `${percentage}%`;
  document.getElementById("sidebarCompleted").textContent = `${completed} lessons`;
  document.getElementById("sidebarProgress").textContent = `${percentage}%`;
  document.getElementById("ringNumber").textContent = `${percentage}%`;
  document.getElementById("progressFoot").textContent = `${completed} / ${TOTAL_LESSONS} LESSONS`;
  document.getElementById("mainProgressBar").style.width = `${percentage}%`;
  document.getElementById("progressRing").style.background =
    `conic-gradient(var(--red) ${percentage}%, #292e36 ${percentage}%)`;

  document.getElementById("progressMessage").textContent =
    percentage === 100 ? "Excellent work. All lessons completed!" :
    percentage >= 50 ? "You're making solid progress." :
    percentage > 0 ? "Keep building your knowledge." :
    "Your journey starts here.";

  Object.keys(modules).forEach(id => {
    const count = getModuleCompleted(id);
    const total = modules[id].lessons.length;
    document.getElementById(`count-${id}`).textContent = `${count} / ${total} completed`;
    document.getElementById(`bar-${id}`).style.width = `${(count / total) * 100}%`;
  });

  if (activeModule) updateModalProgress();
}

function updateModalProgress() {
  if (!activeModule) return;
  const module = modules[activeModule];
  const completed = getModuleCompleted(activeModule);
  const percentage = Math.round((completed / module.lessons.length) * 100);
  document.getElementById("modalProgressBar").style.width = `${percentage}%`;
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
}

function openModule(id) {
  if (!modules[id]) return;
  activeModule = id;
  activeLessonIndex = null;

  const module = modules[id];
  document.getElementById("modalCode").textContent = module.code;
  document.getElementById("modalTitle").textContent = module.title;
  document.getElementById("modalCategory").textContent = module.category;
  document.getElementById("modalIntro").textContent = module.intro;
  document.getElementById("lessonList").classList.remove("hidden");
  document.getElementById("lessonDetail").classList.add("hidden");

  renderLessonList();
  updateModalProgress();

  document.getElementById("lessonModal").classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function renderLessonList() {
  const module = modules[activeModule];
  const list = document.getElementById("lessonList");

  list.innerHTML = module.lessons.map((lesson, index) => {
    const done = !!progress[`${activeModule}-${index}`];
    return `
      <button class="lesson-item" data-lesson-index="${index}">
        <span class="lesson-number">${String(index + 1).padStart(2, "0")}</span>
        <span class="lesson-item-main">
          <strong>${lesson.title}</strong>
          <small>${lesson.summary}</small>
        </span>
        <span class="lesson-check">${done ? "✓" : "○"}</span>
      </button>`;
  }).join("");

  list.querySelectorAll("[data-lesson-index]").forEach(button => {
    button.addEventListener("click", () => {
      openLesson(Number(button.dataset.lessonIndex));
    });
  });
}

function openLesson(index) {
  const module = modules[activeModule];
  const lesson = module.lessons[index];
  activeLessonIndex = index;

  document.getElementById("lessonList").classList.add("hidden");
  document.getElementById("lessonDetail").classList.remove("hidden");
  document.getElementById("lessonTitle").textContent = lesson.title;
  document.getElementById("lessonBody").innerHTML = lesson.body;

  const completeButton = document.getElementById("completeLesson");
  const isDone = !!progress[`${activeModule}-${index}`];

  completeButton.textContent = isDone ? "Completed ✓" : "Mark as complete ✓";
  completeButton.disabled = isDone;
  completeButton.style.opacity = isDone ? ".65" : "1";
  completeButton.style.cursor = isDone ? "default" : "pointer";
  updateModalProgress();
}

function closeModal() {
  document.getElementById("lessonModal").classList.add("hidden");
  document.body.style.overflow = "";
  activeModule = null;
  activeLessonIndex = null;
}

document.querySelectorAll("[data-open-module]").forEach(button => {
  button.addEventListener("click", () => openModule(button.dataset.openModule));
});

document.getElementById("closeModal").addEventListener("click", closeModal);
document.getElementById("lessonModal").addEventListener("click", event => {
  if (event.target.id === "lessonModal") closeModal();
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !document.getElementById("lessonModal").classList.contains("hidden")) {
    closeModal();
  }
});

document.getElementById("backToLessons").addEventListener("click", () => {
  activeLessonIndex = null;
  document.getElementById("lessonDetail").classList.add("hidden");
  document.getElementById("lessonList").classList.remove("hidden");
  renderLessonList();
});

document.getElementById("completeLesson").addEventListener("click", () => {
  if (!activeModule || activeLessonIndex === null) return;

  const key = `${activeModule}-${activeLessonIndex}`;
  if (progress[key]) return;

  progress[key] = true;
  saveProgress();
  updateDashboard();
  renderLessonList();
  openLesson(activeLessonIndex);
  showToast("Lesson marked as completed.");
});

// Search and category filters
let selectedFilter = "all";

function filterModules() {
  const query = document.getElementById("moduleSearch").value.toLowerCase().trim();
  let visible = 0;

  document.querySelectorAll(".module-card").forEach(card => {
    const matchesCategory = selectedFilter === "all" || card.dataset.category === selectedFilter;
    const matchesSearch = card.dataset.search.includes(query);
    const show = matchesCategory && matchesSearch;
    card.style.display = show ? "" : "none";
    if (show) visible++;
  });

  document.getElementById("emptyState").classList.toggle("hidden", visible > 0);
}

document.getElementById("moduleSearch").addEventListener("input", filterModules);

document.querySelectorAll(".filter-btn").forEach(button => {
  button.addEventListener("click", () => {
    selectedFilter = button.dataset.filter;
    document.querySelectorAll(".filter-btn").forEach(item => item.classList.remove("selected"));
    button.classList.add("selected");
    filterModules();
  });
});

// Sidebar navigation
const sidebar = document.getElementById("sidebar");
document.getElementById("mobileMenu").addEventListener("click", () => {
  sidebar.classList.toggle("open");
});

document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", () => {
    sidebar.classList.remove("open");
    document.querySelectorAll(".nav-link").forEach(item => item.classList.remove("active"));
    link.classList.add("active");
    document.getElementById("breadcrumbCurrent").textContent =
      link.textContent.trim().toUpperCase();
  });
});

// Date
document.getElementById("todayDate").textContent =
  new Intl.DateTimeFormat("en-IN", { day: "2-digit", month: "short", year: "numeric" }).format(new Date());

// Educational terminal simulation
const terminalOutput = document.getElementById("terminalOutput");
const terminalInput = document.getElementById("terminalInput");

const terminalCommands = {
  help: `Available educational commands:
  help       - Show available commands
  clear      - Clear the terminal
  whoami     - Display the current user
  pwd        - Show the example current directory
  ls         - List example files
  date       - Show the current date
  uname      - Display example system information
  history    - Show example command history`,
  whoami: "student",
  pwd: "/home/student",
  ls: "Documents   Downloads   projects   notes.txt",
  uname: "Linux darktrace-academy 6.1.0-education x86_64",
  history: "1  help\n2  whoami\n3  pwd",
  date: new Date().toString()
};

function addTerminalLine(content, className = "") {
  const line = document.createElement("p");
  if (className) line.className = className;
  line.textContent = content;
  terminalOutput.appendChild(line);
  terminalOutput.scrollTop = terminalOutput.scrollHeight;
}

document.getElementById("terminalForm").addEventListener("submit", event => {
  event.preventDefault();
  const command = terminalInput.value.trim().toLowerCase();
  if (!command) return;

  addTerminalLine(`student@darktrace:~$ ${command}`);

  if (command === "clear") {
    terminalOutput.innerHTML = "";
    terminalInput.value = "";
    return;
  }

  if (command === "help") {
    addTerminalLine(terminalCommands.help);
  } else if (Object.prototype.hasOwnProperty.call(terminalCommands, command)) {
    addTerminalLine(terminalCommands[command], "terminal-success");
  } else {
    addTerminalLine(`Command not found: ${command}. Type help to see available commands.`, "terminal-error");
  }

  terminalInput.value = "";
});

// Initial dashboard render
updateDashboard();
