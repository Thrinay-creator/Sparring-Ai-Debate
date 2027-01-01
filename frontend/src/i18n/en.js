export default {
  // Brand & General
  brand: "Sparring",
  tagline: "Practice the argument before the moment that matters.",
  subtitle: "Defend your position against an AI adversary that probes your reasoning, identifies logical fallacies, and delivers a diagnostic report on your argument strength.",
  badge: "AI Debate Practice & Argument Strengthener",
  vs: "vs",
  you: "You",
  aiOpponent: "Sparring AI",
  round: "Round",
  of: "of",

  // Setup Page
  setup: {
    topicLabel: "Debate Topic",
    topicHint: "Select a preset or enter your own",
    topicPlaceholder: "E.g., Should social media algorithms be legally regulated?",
    curatedPrompts: "Curated Debate Prompts",
    stanceLabel: "Your Stance",
    stanceHint: "Opponent stance auto-inverts",
    forLabel: "FOR (Affirmative)",
    forDesc: "You defend the premise. The AI will challenge your arguments.",
    againstLabel: "AGAINST (Negative)",
    againstDesc: "You reject the premise. The AI will defend the affirmative case.",
    for: "FOR",
    against: "AGAINST",
    pro: "PRO",
    con: "CON",
    youStance: "You",
    opponentStance: "Sparring AI",
    difficultyLabel: "Opponent Difficulty",
    difficultyHint: "Select opponent rigor & demeanor",
    enterChamber: "Enter Debate Chamber",
    roundsRule: "6 rounds maximum. 1 user argument + 1 AI rebuttal per round.",
    recentReports: "Recent Sparring Reports",
    history: "History",
    guest: "Guest",
    view: "View",
    score: "Score"
  },

  // Difficulties
  difficulties: {
    NEWBIE: {
      label: "Debate Newbie",
      description: "Friendly and encouraging. Offers simple, single-issue rebuttals and asks clarifying questions.",
      tone: "Constructive & Accessible"
    },
    SHARP: {
      label: "Sharp Rival",
      description: "Challenges hidden assumptions, points out weak evidence, and introduces targeted counterexamples.",
      tone: "Rigorously Analytical"
    },
    RUTHLESS: {
      label: "Ruthless Lawyer",
      description: "Surgically precise. Attacks unproven premises, exposes contradictions, and concedes nothing without proof.",
      tone: "Unforgiving & Precise"
    }
  },

  // Debate Chamber
  debate: {
    chamberActive: "Debate Chamber Active",
    chamberActiveDesc: "Opponent stance: {stance}. Respond directly to challenges. 6 rounds total.",
    openingPrompt: "I will be defending the opposing position ({stance}). State your opening case with your best rationale and evidence.",
    argQuality: "Arg Quality",
    thinking: "Sparring AI is analyzing your logic...",
    finishingTitle: "Six Rounds Complete",
    finishingDesc: "Adjudicating complete debate transcript... Evaluating logic consistency, evidence rigor, and fallacies.",
    stopSpeaking: "Stop Speaking",
    muteVoice: "Mute AI voice",
    unmuteVoice: "Unmute AI voice",
    themePreferences: "Theme Preferences",
    finishDebate: "Finish Debate",
    finishTitle: "End Debate Early?",
    finishDesc: "You've only completed {rounds} of 6 rounds. Completing more exchanges gives the AI adjudicator richer evidence to assess your logical consistency and debate endurance.",
    keepSparring: "Keep Sparring",
    concludeReport: "Conclude & View Report",
    leaveTitle: "Leave this debate?",
    leaveDesc: "Your current debate is still in progress. Leaving will conclude this session and return you to the home page.",
    leaveConfirm: "Leave to Home",
    inputPlaceholder: "Defend your stance... (Press Enter to submit, Shift+Enter for newline)",
    inputSpeaking: "AI is speaking rebuttal...",
    inputThinking: "Sparring AI is formulating its counterargument...",
    listeningMsg: "Listening to your argument... Speak clearly into microphone",
    processingSpeech: "Processing speech...",
    aiSpeakingMsg: "AI is speaking rebuttal... (Microphone temporarily paused to avoid feedback)",
    minChars: "(min {min} chars)",
    chars: "chars",
    sendArgument: "Send Argument",
    retryTurn: "Retry Turn",
    dictateMic: "Dictate argument via microphone",
    dictateMicAria: "Dictate argument via microphone",
    stopListening: "Stop listening",
    returnHome: "Return to Home",
    stopSpeechAudio: "Stop AI speech audio",
    concludeTooltip: "Conclude debate and get feedback",
    concludeDisabledTooltip: "Available after submitting your opening argument"
  },

  // Voice & Speech
  voice: {
    notSupported: "Voice input is not supported in this browser. You can continue with text.",
    permissionDenied: "Microphone access denied. Please check browser permissions.",
    langNotSupported: "Speech recognition in {lang} ({locale}) is not supported on this browser.",
    voiceUnavailable: "Browser voice for {lang} is not installed on this device. Audio output will be muted, but text debate continues.",
    genericError: "Voice recognition note: {error}"
  },

  // Summary Page
  summary: {
    completeBadge: "Debate Complete & Adjudicated",
    startNew: "Start New Debate",
    compositeProficiency: "Composite Argument Proficiency",
    compositeDesc: "Calculated across deductive rigor, empirical grounding, fallacy resistance, and rebuttal efficacy.",
    dimensionalBreakdown: "Argument Dimensional Breakdown",
    scale: "Scale: 0 – 100",
    logicLabel: "Logic & Structural Consistency",
    logicDesc: "Validity of causal claims and avoidance of formal non-sequiturs.",
    evidenceLabel: "Empirical Evidence & Specificity",
    evidenceDesc: "Concrete operational backing vs unverified generalizations.",
    persuasivenessLabel: "Rhetorical Persuasiveness",
    persuasivenessDesc: "Force of counterargument handling, clarity, and framing.",
    strengthsTitle: "Demonstrated Strengths",
    noStrengths: "No distinct strengths noted.",
    weaknessesTitle: "Vulnerabilities & Logical Gaps",
    noWeaknesses: "No significant vulnerabilities detected.",
    fallaciesTitle: "Logical Fallacy Audit",
    noFallacies: "No clear logical fallacies detected. Your arguments maintained structural discipline.",
    suggestionsTitle: "Actionable Argument Enhancements",
    noSuggestions: "No specific suggestions available.",
    reviewTranscript: "Review Full Debate Transcript ({count} turns)",
    startAnother: "Start Another Sparring Session",
    guestPrompt: "Create an account to save your debate history across devices.",
    createAccountBtn: "Create Account",
    continueGuestBtn: "Continue as Guest"
  },

  // Settings Modal
  settings: {
    title: "Preferences",
    profileInfo: "Profile Information",
    guestUser: "Guest User",
    guestMode: "Guest Mode • Local browser storage",
    active: "Active",
    provider: "Provider:",
    status: "Status:",
    authenticated: "Authenticated",
    appearance: "Appearance & Theme",
    appearanceDesc: "Customize the debate chamber visual presentation.",
    light: "Light",
    lightDesc: "Clean, high-contrast debate paper aesthetic",
    dark: "Dark",
    darkDesc: "Sophisticated dim chamber ambiance (default)",
    system: "System",
    systemDesc: "Automatically synchronizes with your device preference",
    language: "Debate & Interface Language",
    languageDesc: "Controls UI text and the AI opponent's debate language.",
    voiceSpeed: "AI Voice Speed",
    voiceSpeedDesc: "Controls the playback rate of spoken rebuttals.",
    done: "Done",
    close: "Close settings"
  },

  // Authentication
  auth: {
    loginTitle: "Welcome to Sparring",
    loginSubtitle: "Sign in to practice debate and track your argument mastery.",
    signupTitle: "Create your Sparring account",
    signupSubtitle: "Join the debate chamber and refine your rhetorical strength.",
    email: "Email Address",
    emailPlaceholder: "",
    password: "Password",
    passwordPlaceholder: "",
    confirmPassword: "Confirm Password",
    loginBtn: "Login",
    signupBtn: "Create Account",
    noAccount: "Don't have an account?",
    createAccount: "Create account",
    hasAccount: "Already have an account?",
    signIn: "Sign in",
    logout: "Logout",
    guest: "Guest",
    continueGuest: "Continue as Guest",
    loggedInAs: "Logged in as"
  },

  // Landing Page Comprehensive Localizations
  landing: {
    nav: {
      debate: "Debate Arena",
      howItWorks: "How It Works",
      intelligence: "Intelligence",
      voice: "Voice Arena",
      motions: "Motions",
      history: "History",
      signIn: "Sign In",
      startDebating: "Start Debating"
    },
    hero: {
      badge: "AI-POWERED DEBATE ARENA",
      version: "GEN 3.5",
      titleLine1: "THINK SHARPER.",
      titleLine2: "DEBATE SMARTER.",
      subtitle: "Challenge your assumptions, sharpen your arguments, and test your reasoning against an AI that argues back.",
      startDebate: "Start a Debate",
      seeHowItWorks: "See How It Works",
      press: "Press",
      toLaunch: "to launch arena"
    },
    visual: {
      liveDebate: "LIVE DEBATE",
      round: "ROUND 01 / 06",
      verified: "AI COUNTER-ARGUMENT VERIFIED",
      synthesized: "AI REBUTTAL SYNTHESIZED",
      strength: "Argument Strength",
      evidence: "Evidence",
      rebuttal: "Rebuttal Precision",
      motion1: "Should artificial intelligence replace traditional education?",
      userArg1: "AI can personalize education at a scale human teachers cannot, adapting to individual pacing and removing socioeconomic barriers.",
      aiCounter1: "Personalization alone doesn't guarantee understanding. Human teachers provide contextual empathy, moral reasoning, and collaborative social dynamics that software cannot replicate.",
      motion2: "Should companies adopt a mandatory 4-day workweek?",
      userArg2: "Compressed schedules boost focused productivity, reduce chronic burnout, and measurably elevate employee retention rates.",
      aiCounter2: "While knowledge sectors benefit, service economies face severe coverage shortfalls. Without matching productivity gains, labor costs rise and service access diminishes."
    },
    trust: {
      tagline: "BUILT FOR PEOPLE WHO WANT TO THINK BETTER",
      cap1Label: "REAL-TIME",
      cap1Title: "AI Debate Engine",
      cap1Desc: "Instant opposing arguments tailored to your stance",
      cap2Label: "VOICE",
      cap2Title: "Live Speech & Audio",
      cap2Desc: "Speak naturally and listen to spoken AI rebuttals",
      cap3Label: "MULTILINGUAL",
      cap3Title: "English, Telugu, Hindi",
      cap3Desc: "Native debate reasoning across multiple languages",
      cap4Label: "ANALYTICS",
      cap4Title: "Fallacy & Logic Radar",
      cap4Desc: "Automated scoring across evidence, logic, and persuasion"
    },
    problem: {
      badge: "THE COGNITIVE PROBLEM",
      title: "\"Most AI conversations are too comfortable.\"",
      subtitle: "AI usually answers your question. Sparring challenges your answer.",
      tradTitle: "Traditional AI Chat",
      tradSub: "Passive Echo Chamber",
      standard: "STANDARD",
      tradStep1: "You ask a question.",
      tradStep2: "AI generates an agreeable answer.",
      tradStep3: "Conversation quietly ends.",
      tradResult: "Result: Unchallenged assumptions & intellectual comfort",
      sparringTitle: "Sparring Arena",
      sparringSub: "Adversarial AI Opponent",
      dialectic: "DIALECTIC",
      sparringStep1: "You propose a stance.",
      sparringStep2: "AI pinpoints logical flaws & counterargues.",
      sparringStep3: "Forensic report exposes vulnerabilities.",
      sparringResult: "Result: Bulletproof reasoning & sharp rhetoric"
    },
    howItWorks: {
      badge: "THE 4-STEP ARENA",
      title: "\"Enter the arena.\"",
      subtitle: "From opening premise to closing critique in four rigorous steps.",
      step1Tag: "TOPIC SELECTION",
      step1Title: "CHOOSE A MOTION",
      step1Desc: "Pick from curated philosophical, technological, and societal dilemmas, or propose your own custom motion.",
      step2Tag: "STANCE & DIFFICULTY",
      step2Title: "TAKE A SIDE",
      step2Desc: "Stake your ground — FOR or AGAINST. Select your AI adversary's demeanor from Debate Newbie to Ruthless Lawyer.",
      step3Tag: "ADVERSARIAL ROUNDS",
      step3Title: "FACE AI",
      step3Desc: "Exchange arguments across structured rounds. AI analyzes premises, attacks weak evidence, and issues surgical counterpoints.",
      step4Tag: "PERFORMANCE REPORT",
      step4Title: "ANALYZE",
      step4Desc: "Receive comprehensive cognitive evaluations, fallacy diagnostics, and radar breakdowns of your logical persuasion.",
      stepLabel: "STEP {num} / 04",
      selectFirstTopic: "SELECT YOUR FIRST TOPIC"
    },
    demo: {
      badge: "INTERACTIVE SIMULATION",
      title: "Experience a live debate exchange.",
      subtitle: "Test the AI's counterarguments on tuition-free higher education.",
      motionLabel: "Motion: Higher education should be completely tuition-free.",
      switchStance: "Switch Stance:",
      forOption: "Argue FOR",
      againstOption: "Argue AGAINST",
      placeholder: "Type your debate counterpoint or pick a sample below...",
      send: "Send Argument",
      simulatedScore: "Diagnostic Score: {score}/100",
      readyToStart: "Ready to challenge your own views on any motion?",
      launchWithMotion: "Launch Arena with This Motion"
    },
    metrics: {
      badge: "DIAGNOSTIC REASONING ENGINE",
      title: "\"More than a debate. A mirror for your reasoning.\"",
      subtitle: "Sparring evaluates your argument structure across 5 algorithmic dimensions to expose vulnerabilities before you speak in public.",
      dim1Label: "ARGUMENT STRENGTH",
      dim1Desc: "Measures structural coherence, relevance to the motion, and absence of circular assertions.",
      dim2Label: "REBUTTAL PRECISION",
      dim2Desc: "Evaluates whether your point directly counters the AI's latest premise rather than deflecting.",
      dim3Label: "EVIDENCE QUALITY",
      dim3Desc: "Scores concrete examples, statistical plausibility, and causal backing over mere assertion.",
      dim4Label: "LOGICAL CONSISTENCY",
      dim4Desc: "Ensures later turns don't contradict your opening premises or concede foundational points.",
      dim5Label: "PERSUASIVENESS",
      dim5Desc: "Calculates rhetorical clarity, tone calibration, and effective emotional grounding.",
      pass: "EVALUATION: PASS",
      fallacyRadar: "Automated Fallacy Radar",
      fallacyDesc: "Identifies 10 common logical fallacies including straw man, slippery slope, false dilemma, and ad hominem."
    },
    voice: {
      badge: "REAL-TIME VOICE ARENA",
      title: "\"Speak your argument.\"",
      subtitle: "Debate naturally with voice input and AI voice responses.",
      liveStudio: "VOICE STUDIO / LIVE",
      session: "SESSION: 00:24",
      vocalizing: "AI IS VOCALIZING REBUTTAL...",
      listening: "LISTENING TO DEBATER...",
      quote: "\"Your argument is being analyzed in real-time. The AI opponent evaluates premises before replying with natural voice.\"",
      speed: "SPEED:",
      sampleAudio: "Sample Audio"
    },
    multilingual: {
      badge: "NATIVE MULTILINGUAL DIALECTIC",
      title: "\"Your language. Your argument.\"",
      subtitle: "Sparring reasons, listens, and articulates rebuttals natively in multiple languages without clumsy literal translation.",
      activeArena: "ACTIVE LANGUAGE ARENA",
      hearRebuttal: "Hear Spoken Rebuttal",
      debaterArg: "Debater Argument ({lang}):",
      aiOpponentCounter: "AI Opponent Rebuttal ({lang}):"
    },
    topics: {
      badge: "CURATED MOTIONS",
      title: "\"Explore the battlegrounds.\"",
      subtitle: "Choose a controversial premise, take a stand, and test your defense against our AI adversary.",
      all: "ALL",
      categories: {
        TECHNOLOGY: "TECHNOLOGY",
        SOCIETY: "SOCIETY",
        EDUCATION: "EDUCATION",
        BUSINESS: "BUSINESS",
        ETHICS: "ETHICS"
      },
      rounds: "6 ROUNDS",
      challengeMotion: "Challenge this motion"
    },
    history: {
      badge: "PERSISTENT COGNITIVE RECORD",
      title: "\"Track your intellectual evolution.\"",
      subtitle: "Review past rounds, analyze previous fallacies, and track your scoring trends over time.",
      viewLiveHistory: "VIEW YOUR LIVE DEBATE HISTORY",
      sampleLogs: "SAMPLE DEBATE LOGS",
      stance: "STANCE: {stance}",
      rounds: "8 ROUNDS",
      fallaciesFound: "0 fallacies",
      fallacyFlagged: "1 fallacy flagged",
      strongDefense: "STRONG DEFENSE",
      masterClass: "MASTER CLASS",
      resilient: "RESILIENT",
      daysAgo: "{count} days ago",
      weekAgo: "1 week ago"
    },
    differentiation: {
      badge: "THE PHILOSOPHICAL SHIFT",
      titleLine1: "\"Don't just ask AI.",
      titleLine2: "Challenge it.\"",
      step1Title: "THINK",
      step1Sub: "Question assumptions.",
      step1Desc: "Surface the silent premises and logical leaps in your thinking. Sparring doesn't nod along; it probes where your evidence is thinnest.",
      step2Title: "CHALLENGE",
      step2Sub: "Defend against counterarguments.",
      step2Desc: "Experience relentless adversarial dialectic. The AI opponent anticipates common defenses and introduces surgical counterexamples.",
      step3Title: "IMPROVE",
      step3Sub: "Learn from every round.",
      step3Desc: "Walk away with an unvarnished audit of your debate performance: logical consistency score, evidence strength, and identified fallacies.",
      systemCapability: "SYSTEM CAPABILITY",
      active: "ACTIVE"
    },
    finalCta: {
      title: "\"Your next argument starts here.\"",
      subtitle: "Choose a motion. Take a side. See how well you can defend it.",
      startFirstDebate: "START YOUR FIRST DEBATE",
      noSetup: "No setup required. Instant AI sparring in your browser."
    },
    footer: {
      tagline: "\"Think sharper. Debate smarter.\" An adversarial AI platform built to stress-test your logic, detect fallacies, and sharpen intellectual clarity.",
      product: "Product",
      debateArena: "Debate Arena",
      howItWorks: "How It Works",
      intelligence: "Debate Intelligence",
      voiceSynthesis: "Voice Synthesis",
      curatedMotions: "Curated Motions",
      resources: "Resources",
      philosophy: "Philosophy",
      documentation: "Documentation",
      history: "Debate History",
      legal: "Legal & Privacy",
      privacy: "Privacy Policy",
      terms: "Terms of Service",
      openSource: "Open Source & Ethics",
      languages: "Languages",
      allRightsReserved: "All rights reserved. Adversarial AI Debate & Cognitive Arena."
    }
  },

  // Loading Screen
  loading: {
    badge: "CHAMBER INITIALIZATION",
    title: "Entering the Chamber...",
    subtitle: "Calibrating the adversarial dialectic engine and loading debate telemetry.",
    tip1: "AI opponents evaluate deductive rigor, empirical grounding, and fallacy resistance.",
    tip2: "Support for English, Telugu, and Hindi with native speech synthesis.",
    tip3: "Select Ruthless Lawyer difficulty to test bulletproof rhetorical defense."
  },

  // Running / Adjudication Screen
  running: {
    badge: "ADJUDICATION IN PROGRESS",
    title: "Adjudicating Your Debate...",
    subtitle: "The cognitive audit engine is dissecting your arguments across 5 dimensions and auditing fallacies.",
    step1: "Transcribing dialectic exchange & structuring turns",
    step2: "Scanning premises for cognitive and logical fallacies",
    step3: "Scoring empirical evidence, consistency & rebuttal precision",
    step4: "Synthesizing final forensic performance report",
    motion: "Motion Under Review:",
    completedTurns: "Rounds Completed: {count}",
    pleaseWait: "Please wait while your performance report is compiled...",
    cancelDebate: "Cancel and return to setup"
  },

  // 404 Not Found Page
  notFound: {
    badge: "404 / PREMISE NOT FOUND",
    title: "Lost in the Dialectic",
    subtitle: "The argument path or debate chamber you are looking for does not exist or has already concluded.",
    returnHome: "Return to Arena Home",
    startDebate: "Launch New Debate",
    viewHistory: "View Debate History"
  },

  // Error Page / Boundary
  errorPage: {
    badge: "500 / CHAMBER DISRUPTION",
    title: "Chamber Disruption Detected",
    subtitle: "The debate engine encountered an unexpected runtime anomaly. Your local session state has been preserved.",
    reloadChamber: "Reload Chamber",
    returnHome: "Return to Home",
    resetSession: "Reset Session",
    diagnosticDetails: "Technical Diagnostics",
    copyError: "Copy Diagnostic Log",
    copied: "Copied to Clipboard"
  }
};
