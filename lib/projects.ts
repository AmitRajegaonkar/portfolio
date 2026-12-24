export interface Project {
  slug: string;
  title: string;
  outcome: string;
  description: string;
  problem: string;
  whatIBuilt: string;
  architecture?: string;
  imageDescriptions?: string[];
  screenshotLayout?: "dashboard" | "landscape";
  whatILearned: string;
  stack: string[];
  status: string;
  timeline: string;
  role: string;
  images: string[];
  /** Optional YouTube/Vimeo demo URLs — shown on the project detail page. */
  videos?: string[];
  /** Optional GitHub repo URL — shown as an icon link on the project card. */
  github?: string;
  featured: boolean;
}

export const projects: Project[] = [
  {
    slug: "yapper",
    title: "Yapper — Local Voice Dictation for Windows",
    outcome: "Working desktop app · Local AI",
    description: "Dictate in English or Roman-script Hinglish directly into the active Windows app, with speech processing on your computer.",
    problem: "I can talk through an idea faster than I can type it. I wanted to dictate in the editor I already had open, switch between English and Hinglish, and keep my audio off cloud services.",
    whatIBuilt: "Hold a configurable shortcut, speak and release to insert text. Double-tap to start or stop hands-free recording. A floating pill shows the microphone waveform as you speak.\n\nYou can choose a microphone, add technical terms to the recognition vocabulary and set up replacements in a personal dictionary. The dashboard lets you search dictations and review activity and word counts.",
    architecture: "The Electron interface starts a Python process and exchanges one JSON message per line over standard input and output. Python handles the shortcut, captures microphone audio and runs speech recognition. Moonshine is the English default. Whisper models also support Roman-script Hinglish.\n\nAn optional second step runs the S1-mini GGUF model through llama.cpp to punctuate and format English text, remove fillers and apply spoken corrections. Hinglish skips this step.\n\nSetup from source and model downloads require internet access. After that, dictation runs locally. Yapper never uploads or saves audio. Preferences live in a local configuration file. Electron stores transcript history in an unencrypted SQLite database, and you can pause or delete that history.",
    whatILearned: "The window that had focus when I started speaking might be different by the time the transcript is ready. Pasting blindly could send a private note into a chat.\n\nYapper records the target window and focused control at the start of dictation and checks them again before pasting. If insertion is unsafe, it leaves the transcript on the clipboard and shows a card with a Copy button.",
    stack: ["Python", "Electron", "JavaScript", "SQLite", "Moonshine", "Whisper", "llama.cpp", "S1-mini GGUF"],
    status: "Working desktop app · Source checkout",
    timeline: "2026",
    role: "Applied AI & Desktop Developer",
    images: ["/imgs/yapper/1.jpg", "/imgs/yapper/2.png"],
    imageDescriptions: ["Yapper dictation pill with a live waveform", "Yapper dashboard preview showing history and activity with sample data"],
    github: "https://github.com/AmitRajegaonkar/yapper",
    featured: true,
  },
  {
    slug: "macropad",
    title: "BLOKY — Your Workflow Partner",
    outcome: "30+ paid orders fulfilled · Active business",
    description: "A desktop companion app and programmable macropad that work together to switch controls for the active app, launch workflows, and show key assignments in real time.",
    problem: "Creators switch between tools with different shortcuts throughout the day. I wanted their controls to follow the active application so they could move between tasks without switching layouts by hand.",
    whatIBuilt: "I built a desktop companion app that works with RP2040 firmware to change the macropad's keymap when the active application changes. The app includes a workflow launcher that opens a set of tools in one press and an on-screen overlay that shows the current key assignments.\n\nThe macropad has nine programmable mechanical keys and three rotary knobs. I wrote the firmware in C, designed the PCB in KiCad, and modeled and printed the enclosure in-house. I marketed Bloky, manufactured each unit and fulfilled 30+ paid orders, earning Amarklab’s first revenue.",
    whatILearned: "Layer switching broke when the companion app and firmware both tried to control the active layer. That taught me to define which component owns shared state and test how both components behave during a change.\n\nA customer also reported missed inputs that I couldn't reproduce at my desk. The cause was a debounce timing issue that only appeared under their usage patterns. Customer feedback exposed mechanical issues too, including rotary knobs that felt loose to several customers.\n\nManufacturing surfaced its own problems. A routing mistake cost me the first batch of PCBs, and the printed enclosure needed three revisions to seat the board correctly. Shipping the product meant testing the complete experience, from how it fit together to how it worked on a customer's desk.",
    stack: ["Companion App", "RP2040", "C", "KiCad", "Fusion 360", "3D Printing"],
    status: "Active Business",
    timeline: "2025 – Present",
    role: "Product Engineer & Founder",
    images: ["/imgs/BLOKY/top sticker.png", "/imgs/BLOKY/1.jpg", "/imgs/BLOKY/2.jpeg", "/imgs/BLOKY/3.jpg", "/imgs/BLOKY/4.jpg", "/imgs/BLOKY/5.jpg"],
    videos: ["https://www.youtube.com/watch?v=LwpTli61jWA", "https://www.youtube.com/watch?v=6WICJG6bfh4"],
    github: "https://www.amarklab.in",
    featured: true,
  },
  {
    slug: "cadence",
    title: "Cadence — AI Speaking Coach",
    outcome: "Practice, review, repeat · Optional AI feedback",
    description: "A Windows app for turning scattered thoughts into clearer spoken answers through practice and quick feedback.",
    problem: "I can understand a topic deeply and still struggle to explain it. My answers wander around the point instead of conveying it clearly.",
    whatIBuilt: "Cadence lets you record speaking drills or rehearse an answer with prompts and a scrolling pace guide. You can replay each take and try again. Yapper can transcribe recordings locally, and an optional AI coach can suggest topics, review your words and recommend the next exercise.",
    architecture: "Electron and React run alongside a local FastAPI service. WAV recordings stay on disk, SQLite holds practice history, and provider keys use Windows Credential Manager. The AI provider receives your transcript and exercise context only when you request feedback. Audio and private notes stay local.",
    whatILearned: "I learned to record a rough answer, review it and try again instead of waiting to get it right in my head. A rough take you can improve beats a perfect answer you never give.",
    stack: ["Python", "FastAPI", "Electron", "React", "TypeScript", "SQLite", "Yapper", "OpenAI-compatible APIs"],
    status: "Unsigned Windows release candidate",
    timeline: "2026",
    role: "AI Software Engineer",
    screenshotLayout: "dashboard",
    images: ["/imgs/cadence/1.png", "/imgs/cadence/2.png", "/imgs/cadence/3.png"],
    imageDescriptions: [
      "Cadence dashboard with speaking drills, topic practice and weekly progress",
      "Pace control drill with a scrolling script set to 130 words per minute",
      "Interview rehearsal with prompts for situation, task, action and result",
    ],
    featured: false,
  },
  {
    slug: "lifelog",
    title: "LifeLog — Offline Video Journal",
    outcome: "Capture daily life locally · Windows & Android",
    description: "A private video journal for recording daily life, thoughts and experiences without a cloud account.",
    problem: "I wanted to document my daily life consistently, but journaling apps felt inconvenient. I wanted a lasting, searchable record of my experiences without relying on cloud services.",
    whatIBuilt: "I built a Windows video recorder that captures webcam and microphone input, lets you switch devices and adjust camera exposure, and burns a CCTV-style timestamp into each MP4. An Android recorder can capture clips independently and sync them to the Windows library over local Wi-Fi.",
    architecture: "Python, PySide6 and OpenCV handle the Windows interface and camera. PyAV uses FFmpeg libraries to encode synchronized H.264 video and AAC audio; SQLite tracks the local library. The Android app records offline in Java. Local speech-to-text and personal knowledge retrieval (RAG) are planned; neither is implemented yet.",
    whatILearned: "I learned to manage real cameras and microphones, keep audio and video in sync, compress recordings and recover interrupted files. Designing the local recording pipeline also gave me a foundation for future transcription and search.",
    stack: ["Python", "Java", "OpenCV", "SQLite", "PySide6", "PyAV", "FFmpeg", "Android"],
    status: "Windows & Android · v0.4",
    timeline: "2026",
    role: "Desktop & Android Developer",
    screenshotLayout: "landscape",
    images: ["/imgs/lifelog/1.png", "/imgs/lifelog/2.png", "/imgs/lifelog/3.png"],
    imageDescriptions: [
      "LifeLog on Android with a test camera feed and microphone controls",
      "Windows library showing a recording imported from a phone",
      "Android confirmation after verifying a recording on the paired computer",
    ],
    featured: false,
  },
  {
    slug: "mp-police",
    title: "Face Recognition System — MP Police",
    outcome: "Prototype validated in a live demo with MP Police",
    description: "A Python and OpenCV prototype for on-device identity verification, demonstrated live to Madhya Pradesh Police officials.",
    problem: "Identity verification depended on three parts working together. The Raspberry Pi had to capture a face, the recognition software had to compare it with stored data, and the device had to display the result.",
    whatIBuilt: "I worked with the backend engineer to connect the database and Python recognition workflow to the Raspberry Pi. My responsibility was to get the device and backend exchanging data throughout an identity check.\n\nI helped validate the complete workflow, from camera input to the match shown on screen, and took part in a live demonstration for MP Police officials.",
    whatILearned: "False negatives increased in corridors with inconsistent lighting, changing camera angles, and people walking past. Testing with field footage helped guide face alignment and confidence threshold adjustments. The live demo taught me to show stakeholders how the system performed under those conditions and explain where matching could fail.",
    stack: ["Python", "OpenCV", "dlib", "Face Recognition", "NumPy", "Raspberry Pi", "Database Integration"],
    status: "Validated prototype",
    timeline: "December 2024 – March 2025",
    role: "Computer Vision & Backend Developer",
    images: ["/imgs/MP PILICE/1.png", "/imgs/MP PILICE/2.jpg", "/imgs/MP PILICE/3.png"],
    videos: ["https://www.youtube.com/watch?v=f65qSEVRlbc", "https://www.youtube.com/watch?v=3kfNwn2S5Nk"],
    github: "https://github.com/AmitRajegaonkar/SIH",
    featured: false,
  },
  {
    slug: "rfid-system",
    title: "RFID College Management System",
    outcome: "Reduced manual attendance tracking by about 80%",
    description: "A Python backend turns RFID taps from ESP32 readers into live attendance and management records for college staff.",
    problem: "Manual tracking at Vishwaniketan Institute was slow and error-prone — attendance, library, fees, and student records all managed separately with no unified system. Students had no single place to access college-related information. I noticed the gap and built the infrastructure to close it.",
    whatIBuilt: "I built and deployed a Python backend that receives RFID tap events from battery-powered ESP32 readers over MQTT. The backend logs events in SQL and exposes records through REST APIs for the staff dashboard. A tap can surface the relevant attendance, library, or fee information in real time.\n\nI installed the readers on campus and tested the path from a card tap to the dashboard on site.",
    whatILearned: "The first version lost taps when campus Wi-Fi dropped. I added a queue on each ESP32 so the reader could buffer events and send them over MQTT when the connection returned.\n\nOne reader still failed intermittently. After two days of debugging the software, I measured the voltage rail and traced the brownouts to a USB power adapter. I learned to check power alongside network and application logs.",
    stack: ["Python", "SQL", "REST APIs", "MQTT", "ESP32", "RFID"],
    status: "Deployed",
    timeline: "February 2024 – November 2024",
    role: "Backend Developer",
    images: ["/imgs/INSTITUTE MANGAGEMENT/1.png", "/imgs/INSTITUTE MANGAGEMENT/2.jpeg", "/imgs/INSTITUTE MANGAGEMENT/3.jpg", "/imgs/INSTITUTE MANGAGEMENT/4.jpg"],
    videos: ["https://www.youtube.com/watch?v=yXRm09KZ-aM"],
    github: "https://github.com/AmitRajegaonkar/sarvalink",
    featured: false,
  },
  {
    slug: "mall-assistant",
    title: "Smart Mall Navigation Assistant",
    outcome: "Voice-guided product lookup prototype",
    description: "A voice assistant that transcribes shopper questions with Whisper, uses Gemini to identify what they're looking for, and retrieves product locations from a structured database.",
    problem: "Shoppers often know what they need but have no idea which aisle to try. Store staff can’t answer every question, especially during busy hours.",
    whatIBuilt: "I built a handheld and kiosk prototype on a Raspberry Pi. Whisper transcribes spoken queries and the Gemini API extracts the shopper's intent. The navigation logic uses that intent to look up product locations, recommendations, and product information in a local structured database, then formats the answer for the shopper.",
    whatILearned: "An early version let Gemini answer location questions directly, and it sometimes invented aisles. I limited Gemini to intent parsing and used the product database to supply locations.\n\nI cached common queries locally so the kiosk could answer repeat requests faster.",
    stack: ["Python", "Whisper", "Gemini API", "Structured Database", "Raspberry Pi", "ESP32"],
    status: "Working prototype",
    timeline: "2024 – 2025",
    role: "AI & Product Developer",
    images: ["/imgs/MALLBOT/1.jpg", "/imgs/MALLBOT/2.jpg"],
    videos: ["https://youtube.com/shorts/jWcWz5S0oS0?feature=share"],
    github: "https://github.com/AmitRajegaonkar/bazaarbot",
    featured: false,
  },
  {
    slug: "3d-printer",
    title: "DIY FDM 3D Printer",
    outcome: "Still printing Amarklab product parts today",
    description: "A from-scratch FDM printer I built, calibrated, and debugged to produce parts reliably for Amarklab.",
    problem: "Manufacturing costs for hardware prototypes were too high. I needed a printer I could tune completely for my use case.",
    whatIBuilt: "I built the printer around RAMPS 1.4 and a Raspberry Pi, with a frame and printed components modeled in Fusion 360. I calibrated motion and hotend temperature control, then tuned slicer profiles for the parts I produce for Amarklab.",
    whatILearned: "I solved first-layer adhesion issues by measuring the nozzle gap and adjusted the hotend's PID settings to control temperature. Debugging failed prints taught me to check variables such as belt tension, nozzle wear, and gantry alignment before changing firmware settings.",
    stack: ["RAMPS 1.4", "Fusion 360", "C", "Raspberry Pi", "Printer Firmware"],
    status: "Active · Amarklab manufacturing",
    timeline: "2025 – Present",
    role: "Independent Builder",
    images: ["/imgs/3D PRINTER/1.png", "/imgs/3D PRINTER/2.jpeg"],
    videos: ["https://www.youtube.com/watch?v=4C1tLUDOt28", "https://www.youtube.com/watch?v=92R1-NDQa0o"],
    featured: false,
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
