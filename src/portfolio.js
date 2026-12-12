/* All site copy lives here. Colors are in _globalColor.scss. */

import splashAnimation from "./assets/lottie/splashAnimation"; // Rename to your file name for custom animation

// Splash Screen

const splashScreen = {
  enabled: true, // set false to disable splash screen
  animation: splashAnimation,
  duration: 1000 // Long enough to register, short enough not to gate the page
};

// Summary And Greeting Section

const illustration = {
  animated: true // Set to false to use static SVG
};

const greeting = {
  username: "Michael Ramirez",
  title: "Hi y'all, I'm Michael!",
  subTitle:
    "I'm a machine learning engineer working on computer vision. I find out why a model fails, get it the right data, and prove the fix holds up. At Flock Safety I owned the training data and evaluation for plate reading in a nationwide license plate recognition model. On the side I research why detectors break on new data, using fossils, with two sole-author papers under review. I'm looking for my next role in computer vision, multimodal or edge ML, remote or in the Twin Cities.",
  resumeLink: "./resume.pdf", // Set to empty to hide the button
  displayGreeting: true // Set false to hide this section, defaults to true
};

// Social Media Links

const socialMediaLinks = {
  github: "https://github.com/BattleTaco",
  linkedin: "https://www.linkedin.com/in/michael-ramirez-ml/",
  orcid: "https://orcid.org/0009-0009-6923-1062",
  gmail: "galvis14306@gmail.com",
  medium: "https://medium.com/@Michael_Ram",
  stackoverflow: "https://stackoverflow.com/users/13587150/battletaco",
  kaggle: "https://www.kaggle.com/battletaco",
  // To customize icons and social links, tweak src/components/SocialMedia
  display: true // Set true to display this section, defaults to false
};

// Skills Section

const skillsSection = {
  title: "What I Do",
  subTitle:
    "PRODUCTION COMPUTER VISION, FIXED THROUGH THE DATA AND THE EVALUATION",
  skills: [
    "Root-cause model failures at production scale: data, evaluation, pipeline or model",
    "Mine hard examples with embedding search and turn them into training data",
    "Build label-quality systems: mislabel detection, data checks, and review tools with rollback",
    "Test release candidates on live production traffic before they ship",
    "Run research end to end: hypotheses written down first, simple baselines, results anyone can reproduce"
  ],

  /* Make Sure to include correct Font Awesome Classname to view your icon
https://fontawesome.com/icons?d=gallery */

  softwareSkills: [
    {
      skillName: "python",
      fontAwesomeClassname: "fab fa-python"
    },
    {
      skillName: "pytorch",
      customIcon: "src/logos/pytorch.svg"
    },
    {
      skillName: "R",
      fontAwesomeClassname: "fab fa-r-project"
    },
    {
      skillName: "git",
      fontAwesomeClassname: "fab fa-git"
    },
    {
      skillName: "linux",
      fontAwesomeClassname: "fab fa-linux"
    },
    {
      skillName: "SQL",
      fontAwesomeClassname: "fas fa-database"
    },
    {
      skillName: "aws",
      fontAwesomeClassname: "fab fa-aws"
    },
    {
      skillName: "docker",
      fontAwesomeClassname: "fab fa-docker"
    },
    {
      skillName: "pandas",
      customIcon: "src/logos/pandas.svg"
    },
    {
      skillName: "FastAPI",
      customIcon: "src/logos/fastapi.svg"
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Education Section

const educationInfo = {
  display: true, // Set false to hide this section, defaults to true
  schools: [
    {
      schoolName: "Georgia Institute of Technology",
      logo: require("./assets/images/Georgia-Tech-Logo-PNG-Picture1.png"),
      subHeader:
        "Master of Science in Computer Science, Machine Learning Specialization",
      duration: "January 2025 - Expected May 2028",
      desc: "Part time, one course at a time, specializing in machine learning.",
      descBullets: [
        "Completed: Deep Learning, Machine Learning, Reinforcement Learning, Machine Learning for Trading, and AI Ethics. Computer Vision is finished, with the final grade pending. Next up: Natural Language Processing.",
        "The NFL transformer project below started in Deep Learning; our team kept working on it well after the class ended."
      ]
    },
    {
      schoolName: "University of Minnesota - Twin Cities",
      logo: require("./assets/images/m2.avif"),
      subHeader: "Bachelor of Arts in Computer Science",
      duration: "September 2020 - May 2024",
      desc: "Studied AI, machine learning, and deep learning, and got my first real research experience in surgical computer vision.",
      descBullets: [
        "Dean's List: Fall 2020, Spring 2021, Spring 2022, Spring 2024.",
        "Contributed to a four-person research project on segmentation for robotic-assisted laparoscopic surgery, prototyping contour-matching analysis in OpenCV.",
        "Coursework in Machine Learning Fundamentals, Deep Learning, Statistical Computing, and Regression Analysis."
      ]
    }
  ]
};

// Your top proficient stacks/tech experience

const techStack = {
  viewSkillBars: false, // Self-rated percentage bars read as noise to engineers. Results below do the talking.
  experience: [],
  displayCodersrank: false // Set to true if you're displaying Codersrank badges
};

// Work experience section

const workExperiences = {
  display: true, //Set it to true to show workExperiences Section
  experience: [
    {
      role: "Machine Learning Engineer, Multimodal ML",
      company: "Flock Safety",
      companylogo: require("./assets/images/flocksafety.png"),
      date: "October 2025 - December 2026",
      desc: "Training data and evaluation for Flock's production license plate and vehicle recognition models, used nationwide.",
      descBullets: [
        "Owned training data, retraining, and evaluation for plate reading (OCR) and state classification across two production model releases; credited in 14 company release notes for fixes in 19 states.",
        "Built a CLIP image search pipeline for hard-example mining. It starts from a plate or vehicle the model got wrong, searches up to 500K production images for similar ones, and collects about 2K varied examples to label. It took recurring errors in plate state, plate reading, plate type, and vehicle make from about 0.2 F1 to 0.99, and the team ran it weekly until it became a standalone internal service.",
        "Built a label-quality platform for 5 license plate prediction tasks: mislabel detection (confident learning) over 4M labels, data checks, and a review app with version history and rollback. Shipped 50,000+ label corrections in a production release, then re-checked past fixes with newer models, reverted the ones that failed, and set the accuracy bar large label changes must now pass.",
        "Raised the share of readable plates from a plate-recovery filter from 4.5% to 91.8% by redesigning its confidence thresholds over four controlled experiments; the change shipped to production.",
        "Caught a sharp rise in missed plates while testing a release candidate on tens of millions of live predictions, and traced it to a frame sync bug before release.",
        "Traced a vehicle accuracy drop to a bug in how training checkpoints were selected, and caught test images leaking into training that inflated vehicle accuracy by about 4 points.",
        "Built a relabeling pipeline where Claude (as an image labeler) and three vision foundation models (Meta Perception Encoder, SigLIP 2, SigLIP) must agree; it found about 80,000 wrong labels at 89% precision in testing and was approved for rollout.",
        "Implemented 12 published methods from scratch (confident learning, conformal prediction, influence functions, TracIn, AUM, PCGrad) and checked each against reference code. Proposed WiSE-FT weight interpolation, which cut version-to-version prediction flips from 3.7% to 2.0%.",
        "Exported models to ONNX for edge devices and tested quantization. Taught papers at team reviews (Confident Learning, GEN3C, SAM 3D and others) and built an internal course on confident learning."
      ]
    },
    {
      role: "Jr. Data Scientist",
      company: "Marani Health",
      companylogo: require("./assets/images/marani.png"),
      date: "May 2024 - June 2025",
      desc: "Sole data scientist for a HIPAA-compliant maternal health platform.",
      descBullets: [
        "Built the data lake, ingestion, and HL7/FHIR EHR pipelines (Mirth Connect) that brought clinical and device data into one place.",
        "Fine-tuned and deployed LLM clinical copilots on AWS with FastAPI and Celery, with a custom evaluation framework, for patient summaries and survey insights.",
        "Ran the clinical trial statistics in R."
      ]
    },
    {
      role: "Data Science Intern",
      company: "Marani Health",
      companylogo: require("./assets/images/marani.png"),
      date: "May 2023 - May 2024",
      desc: "Deep learning for maternal and fetal heart rate monitoring.",
      descBullets: [
        "Trained PyTorch models for maternal and fetal heartbeat monitoring and evaluated them to the EC57 standard.",
        "Built an AWS labeling platform (EC2, S3, Lambda) for distributed labeling teams.",
        "Added dataset versioning and experiment tracking to shorten retraining cycles."
      ]
    },
    {
      role: "Modeling and Simulation Intern",
      company: "Donaldson Inc.",
      companylogo: require("./assets/images/donaldson.jpg"),
      date: "January 2022 - August 2022",
      desc: "Machine learning and data engineering for manufacturing at a global filtration company.",
      descBullets: [
        "Ported an Isolation Forest anomaly detector from R to Python and wired it into factory telemetry monitoring.",
        "Clustered plant energy and sensor data with KMeans to show where the savings were, for the company's carbon reduction goals.",
        "Contributed to a Snowflake ETL pipeline processing millions of sensor records a day."
      ]
    },
    {
      role: "Freelance Machine Learning Engineer",
      company: "i4Score",
      companylogo: require("./assets/images/i4.png"),
      date: "January 2022 - May 2022",
      desc: "Freelance project for the founder: scored Michigan tech companies on business viability so local investors could triage which ones to look at.",
      descBullets: [
        "Scraped structured profiles for 2,000+ Michigan tech companies with Scrapy and cleaned them with regex and pandas.",
        "Fine-tuned a BERT + LSTM model in PyTorch to score business viability, so investors could decide which companies to look at first."
      ]
    }
  ]
};

// Pinned GitHub repos, fetched at build time by fetch.js.
const openSource = {
  showGithubProfile: "true", // Set true or false to show Contact profile using Github, defaults to true
  display: true // Set false to hide this section, defaults to true
};

// Completed Projects Section

const completedProjects = {
  title: "Projects",
  subtitle: "LINKED PROJECTS REPRODUCE FROM THEIR PUBLIC CODE",
  projects: [
    {
      title:
        "Does CLIP Hard-Example Mining Beat Random Labeling? A Pre-Registered Public Replication",
      date: "Dec 2026",
      association: "Independent",
      description:
        "A from-scratch public rebuild of the CLIP hard-example mining I ran in production, using nothing from the production system. Take a model's failures, search an unlabeled pool for look-alikes, label those, and compare against random and uncertainty sampling at the same label budget. Six pre-registered runs on two datasets (VMMRdb and Stanford Cars), 5 seeds each. Mining lifts the failing classes 2 to 10 points over random, mostly by spending more labels there, and the other classes pay about 2 points. That broke the guardrail I set in advance, in every run. The best variant is now clip-failure-search, with a CLI, a browser demo and a FiftyOne plugin.",
      tags: [
        "CLIP",
        "Active Learning",
        "Hard-Example Mining",
        "Pre-Registration",
        "Bootstrap CIs"
      ],
      icon: "fas fa-magnifying-glass",
      link: "https://github.com/BattleTaco/clip-hard-example-mining",
      linkLabel: "Code, plan and every result",
      demoLink: "https://huggingface.co/spaces/battletaco/clip-failure-search",
      demoLabel: "Try it in your browser",
      chart: {
        type: "bars",
        title:
          "CLIP mining vs each baseline, accuracy on the 20 failing classes (VMMRdb, strongest leakage control)",
        caption:
          "Paired differences in points at the final round, 5 seeds. The other 80 classes lose 1.8 points against random, so it is not a free win.",
        unit: " pts",
        series: [
          {label: "vs random", value: 4.9, highlight: true},
          {label: "vs uncertainty", value: 2.9},
          {label: "vs CLIP text-only", value: 2.4}
        ]
      }
    },
    {
      title:
        "Predicting Receiver Openness at the Throw: A Multi-Agent Spatio-Temporal Transformer",
      date: "Jan 2026 - Aug 2026",
      association: "Georgia Tech, with Arjun Ganesh and Riyam Zaman",
      description:
        "Can a transformer predict which receiver will be most open at the throw better than straight-line physics? A 1.3M-parameter model with attention across players and across frames, pretrained on trajectories, then fine-tuned. The class version reported 82 to 84%. I audited the pipeline and found a labeling flaw that made the task trivial and three silent measurement bugs, each now a CI test. Fixed, the model ties zero-parameter constant-velocity extrapolation and never beats it at any horizon we tested. Showing that was the work.",
      tags: [
        "Transformers",
        "PyTorch",
        "Self-Supervised Pretraining",
        "Statistical Testing",
        "Reproducibility"
      ],
      icon: "fas fa-diagram-project",
      link: "https://github.com/BattleTaco/nfl-receiver-openness",
      linkLabel: "Code and every reported number",
      chart: {
        type: "bars",
        title: "Top-1 accuracy, held-out weeks 17-18",
        caption:
          "Paired McNemar test cannot separate the transformer from physics (p = 0.54). Three seeds, scored once on untouched data.",
        max: 100,
        unit: "%",
        series: [
          {label: "Constant velocity (0 params)", value: 79.3, highlight: true},
          {label: "Transformer (1.3M params)", value: 78.2},
          {label: "MLP baseline", value: 74.9},
          {label: "Static geometry floor", value: 70.3}
        ]
      }
    },
    {
      title: "Supervised and Unsupervised Learning Experiments",
      date: "Aug 2025 - Dec 2025",
      association: "Georgia Tech course project",
      description:
        "Implemented and compared decision trees, ensembles, neural networks, K-Means, GMMs, PCA, ICA and random projections, with bias-variance and learning-curve analysis instead of one headline metric.",
      tags: [
        "Supervised Learning",
        "Unsupervised Learning",
        "Dimensionality Reduction",
        "Experimental Design",
        "Model Diagnostics"
      ],
      icon: "fas fa-microscope"
    },
    {
      title: "Reinforcement Learning for Stock Trading",
      date: "May 2025 - Aug 2025",
      association: "Georgia Tech course project",
      description:
        "Six assignments: portfolio optimization under constraints, Q-learning trading agents, and a market simulator to evaluate the strategies.",
      tags: [
        "Reinforcement Learning",
        "Q-Learning",
        "Portfolio Optimization",
        "Market Simulation",
        "Time-Series Analysis"
      ],
      icon: "fas fa-chart-line"
    },
    {
      title: "Feature Engineering for Tabular Competition Modeling",
      date: "Jul 2025 - Aug 2025",
      association: "Independent",
      description:
        "Built FeatureComb, which generates two-way and three-way categorical interactions that standard encoding misses, inside an XGBoost pipeline with stratified cross-validation. It scored 0.967 on Kaggle Playground Series S5E8.",
      tags: [
        "XGBoost",
        "Feature Engineering",
        "ML Pipelines",
        "Cross Validation",
        "Model Optimization"
      ],
      icon: "fas fa-layer-group",
      link: "https://medium.com/@Michael_Ram/back-to-kaggle-how-i-hit-0-967-3b079ed8b81e",
      linkLabel: "Write-up"
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Active Research Section

const researchProjects = {
  title: "Research",
  subtitle: "INDEPENDENT RESEARCH, HYPOTHESES WRITTEN DOWN BEFORE THE RESULTS",
  projects: [
    {
      title:
        "Why Detectors Fail on New Data: Fossils in Radar and Museum Photos",
      date: "March 2026 - Present",
      status: "Two papers under review",
      association: "Independent Research, sole author",
      overview:
        "When a vision model works, has it learned the object or the place the data came from? I study that on fossils with two kinds of data: simulated ground-penetrating radar, where I control every variable, and real museum photos, where I don't. Each experiment's hypothesis and pass/fail rule is written down before it runs, and I report the results that go against me. Both studies are written up and under review.",
      phases: [
        {
          title: "Controlled Synthetic Benchmark",
          description:
            "800 radar scans simulated with gprMax in two host materials, sweeping the target from void-like to bone-like with the geometry held fixed, plus a control of equal strength and opposite sign. The simulations had to match published fossil radar before any detector saw them."
        },
        {
          title: "Physics Baseline Before Deep Learning",
          description:
            "A matched filter with zero learned parameters reads the sign of the reflection and classifies all four conditions correctly. A detector has to beat that to earn its complexity."
        },
        {
          title: "What the Detector Actually Learns",
          description:
            "225 detectors (YOLOv8n and RT-DETR-l, 5 seeds). Trained on voids, they still find dense targets, losing only 0.10 average precision when a hit just has to land on the target's column, but they lose 0.76 at IoU 0.5. A dense target focuses energy onto its base like a lens, and the detector boxes that echo. I expected the flipped polarity to be the cause. It isn't: the opposite-sign control moves only 0.02. I also found scenes leaking between my own folds, regrouped and retrained everything, and two conclusions changed. On published fossil radargrams the detector doesn't find bone yet."
        },
        {
          title: "Museum Shortcut in Foundation Model Embeddings",
          description:
            "14 pre-registered experiments on openly licensed fossil photos from six museums. Linear probes on frozen DINOv2 and SigLIP 2 lose 0.29 and 0.32 balanced accuracy on a museum they haven't seen. The museum is still readable within a single genus, and a cutout of the fossil on white keeps 83 to 86% of the signal, mostly in the outline. Four experiments failed their own quality gates and are reported as failed. If you train on museum photos, hold out whole museums when you test."
        }
      ],
      researchQuestions: [
        "Does a void-trained radar detector fail on bone because the reflection flips sign? (Tested: no. It boxes the wrong echo.)",
        "Does any of it hold on real fossil radar? (Open: none of the published field scans I could test has bone denser than its host.)",
        "Do foundation models recognize the fossil or the museum that photographed it? (Tested: largely the museum, and it survives cutting out the background.)"
      ],
      tags: [
        "Computer Vision",
        "Signal Processing",
        "gprMax",
        "YOLOv8",
        "RT-DETR",
        "DINOv2",
        "SigLIP 2",
        "Physics Baselines",
        "Domain Shift",
        "Paleontology"
      ],
      icon: "fas fa-bone",
      githubLink: "https://github.com/BattleTaco/paleo-gpr-ml",
      chart: {
        type: "bars",
        title:
          "Average precision a void-trained detector loses against a dense-trained one",
        caption:
          "It finds the target (small loss when a hit only has to land on its column) but boxes the wrong echo (large loss at IoU 0.5). The equal-strength, opposite-sign control barely moves, so polarity is not the cause. Synthetic gprMax data, 225 detectors, 95% CIs in the paper.",
        max: 1,
        series: [
          {label: "Loss at IoU 0.5", value: 0.76, highlight: true},
          {label: "Loss at column hit", value: 0.1},
          {label: "Sign control (opposite sign)", value: 0.02}
        ]
      },
      figures: [
        {
          src: require("./assets/images/paleo_radar.jpg"),
          alt: "Simulated radar scans from a void-like to a bone-like target, with apex traces and the reflection sign across all geometry cells",
          caption:
            "Radar paper, Figure 1. Simulated B-scans from void-like (left) to bone-like (right), with the geometric label box in green. The dense target's strongest echo sits at its base, below the box. All radar results are synthetic."
        },
        {
          src: require("./assets/images/paleo_museum.jpg"),
          alt: "Eight Triarthrus trilobite specimens from two museums, shown as full photo, cutout and outline",
          caption:
            "Museum photo study. One genus, Triarthrus, four specimens each from two museums drawn at random: full photo, cutout and outline only. Across all six museums, the outline alone carries most of the museum signal. CC0 photos via GBIF."
        }
      ],
      motivation:
        "Dinosaurs got me into science before anything else did. I would rather find out honestly whether ML can help paleontologists than assume it can."
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Some big projects you have worked on

const bigProjects = {
  title: "Big Projects",
  subtitle: "",
  projects: [],
  display: false // Set false to hide this section, defaults to true
};

// Achievement Section
// Include certificates, talks etc

const achievementSection = {
  title: "Certifications & Honors",
  subtitle: "Certifications and academic recognition.",

  achievementsCards: [
    {
      title: "Fundamentals of Deep Learning, NVIDIA",
      subtitle:
        "Hands-on deep learning certification covering neural network architectures, training techniques, and GPU-accelerated computing.",
      image: require("./assets/images/nvidia_logo.png"),
      imageAlt: "NVIDIA Logo",
      footerLink: []
    },
    {
      title: "Dean's List, University of Minnesota",
      subtitle:
        "Made the Dean's List four semesters: Fall 2020, Spring 2021, Spring 2022, and Spring 2024.",
      image: require("./assets/images/m2.avif"),
      imageAlt: "University of Minnesota Logo",
      footerLink: []
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Blogs Section

const blogSection = {
  title: "Blogs",
  subtitle:
    "Notes on what I'm learning, mostly machine learning and responsible AI.",
  displayMediumBlogs: "false", // Set true to display fetched medium blogs instead of hardcoded ones
  blogs: [
    {
      url: "https://medium.com/@Michael_Ram/my-first-foray-into-kaggles-store-sales-forecasting-25e2d2edf366",
      title: "My First Foray into Kaggle's Store Sales Forecasting",
      description:
        "Time-series forecasting across thousands of product families in the Favorita store sales competition, and where a tidy problem statement stops being tidy."
    },
    {
      url: "https://medium.com/@Michael_Ram/back-to-kaggle-how-i-hit-0-967-3b079ed8b81e",
      title: "Back to Kaggle: How I Hit 0.967",
      description:
        "Back on Kaggle with one rule: ship something clean, reproducible, and correct. Careful preprocessing and XGBoost, no leakage, 0.967 on Playground Series S5E8."
    },
    {
      url: "https://medium.com/@Michael_Ram/ethics-in-ai-2-the-nightmare-of-predictive-ai-f7d0fd484d38",
      title: "Ethics in AI #2 - The Nightmare of Predictive AI",
      description:
        "Humans have always wanted to predict the future. What goes wrong when we point predictive AI at people and treat the output as fact."
    },
    {
      url: "https://medium.com/@Michael_Ram/cracking-the-code-how-resnet-revolutionized-deep-learning-4d250f4afec8",
      title: "How ResNet Changed Deep Learning",
      description:
        "Why stacking more layers stopped making networks better, and how residual connections fixed it. A walk through the ResNet paper."
    },
    {
      url: "https://medium.com/@Michael_Ram/ethics-in-ai-1-6bccc89006c6",
      title: "Ethics in AI #1",
      description:
        "A first pass at why AI needs ethical oversight, working through biased policing and data collection as the concrete cases."
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Talks Sections

const talkSection = {
  title: "TALKS",
  subtitle: "TALKS AND PRESENTATIONS",

  talks: [],
  display: false // Set false to hide this section, defaults to true
};

// Podcast Section

const podcastSection = {
  title: "Podcast",
  subtitle: "",

  // Add an embed link here if this section is ever turned on.
  podcast: [],
  display: false // Set false to hide this section, defaults to true
};

// Resume Section
const resumeSection = {
  title: "Resume",
  subtitle: "Feel free to download my resume",
  display: true // Set false to hide this section, defaults to true
};

const contactInfo = {
  title: "Contact Me",
  subtitle:
    "If you want to talk about ML, or you think I got something on this site wrong, email me.",
  // Phone deliberately left out: this page is public and indexed, and a tel:
  // link is trivially harvested. Email and LinkedIn are the way in.
  number: "",
  email_address: "galvis14306@gmail.com"
};

// Twitter Section

const twitterDetails = {
  userName: "",
  display: false // Set true to display this section, defaults to false
};

const isHireable = true; // Set false if you are not looking for a job. Also isHireable will be display as Open for opportunities: Yes/No in the GitHub footer

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  openSource,
  completedProjects,
  researchProjects,
  bigProjects,
  achievementSection,
  blogSection,
  talkSection,
  podcastSection,
  contactInfo,
  twitterDetails,
  isHireable,
  resumeSection
};
