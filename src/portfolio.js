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
    "Machine Learning Engineer focused on training, evaluating, and improving production computer vision models. Most recently at Flock Safety, I owned the training data and evaluation for plate reading and state prediction in a nationwide license plate recognition model across two production releases, and built the image search, evaluation, and label-quality systems behind it. Most of my work is figuring out why a model fails, then getting it the right data and proving the fix holds up. On the side I research why detectors fail on new data, using fossils in ground-penetrating radar and museum photos (two sole-author papers now under review), which is the closest I have gotten to the dinosaurs that got me into science in the first place. I'm currently looking for my next ML engineering role in computer vision, multimodal, or edge ML, remote or in the Twin Cities.",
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
    "PRODUCTION COMPUTER VISION, AND RESEARCH THAT REPORTS WHAT ACTUALLY HAPPENED",
  skills: [
    "Ship and validate production model releases, from controlled experiments through testing release candidates on live production data",
    "Mine hard examples with embedding search: start from a failure, find thousands of similar production images, and turn them into training data",
    "Build label-quality systems: confident-learning scoring, data checks inside training pipelines, and review tools with versioned commits and rollback",
    "Use foundation models and LLMs as independent annotators, with consensus rules and audited precision gates before any bulk change",
    "Root-cause failures at production scale, separating data, evaluation, pipeline, and model problems",
    "Implement methods from papers from scratch and test them against reference implementations before trusting them",
    "Run independent research end to end: falsifiable hypotheses, physics or zero-parameter baselines, and every number reproducible from committed artifacts"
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
      skillName: "JavaScript",
      fontAwesomeClassname: "fab fa-js"
    },
    {
      skillName: "java",
      fontAwesomeClassname: "fab fa-java"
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
      skillName: "mySQL",
      customIcon: "src/logos/mysql.svg"
    },
    {
      skillName: "postgreSQL",
      customIcon: "src/logos/postgresql.svg"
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
      skillName: "C",
      fontAwesomeClassname: "fas fa-code"
    },
    {
      skillName: "pandas",
      customIcon: "src/logos/pandas.svg"
    },
    {
      skillName: "Cplusplus",
      customIcon: "src/logos/cplusplus.svg"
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
      desc: "Pursuing my M.S. in CS at Georgia Tech one course at a time, specializing in Machine Learning.",
      descBullets: [
        "Completed: Deep Learning, Reinforcement Learning, Machine Learning, Machine Learning for Trading, and AI Ethics.",
        "Coursework has been heavy on empirical evaluation: bias-variance analysis, learning curves, and model diagnostics across trees, ensembles, neural networks, and dimensionality reduction.",
        "The Deep Learning course produced the multi-agent transformer project below, which I have since taken well past what the class required."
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
        "Coursework in Machine Learning Fundamentals, Deep Learning, Statistical Computing, and Regression Analysis.",
        "Computational linear algebra and programming for large-scale data analysis."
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
        "Built a CLIP ViT image search pipeline for hard-example mining: it starts from a plate or vehicle the model got wrong, searches up to 500K production images for similar ones, refines the results over a few rounds, and drops near-duplicates to collect about 2K varied examples (lighting, occlusion, angle, characters) for labeling.",
        "Used it to fix recurring errors in plate state, plate reading, plate type, and vehicle make, raising accuracy on those cases from about 0.2 F1 to 0.99. The team ran it weekly for customer issues and to get ahead of new ones, and it became a standalone internal service.",
        "Built a label-quality platform for 5 license plate prediction tasks: automated mislabel detection (confident learning) over 4M labels, data checks, and a review app with version history and rollback. Shipped 50,000+ label corrections in a production model release.",
        "Re-checked past label fixes with newer models, reverted the ones that didn't hold up, and set the accuracy bar all large label changes must now pass.",
        "Raised the share of readable plates from a plate-recovery filter from under 5% to over 90% by redesigning its confidence thresholds across four controlled experiments; the change shipped to production.",
        "Caught a spike in missed plates while testing a release candidate on millions of live production predictions, and traced it to a frame synchronization bug before release.",
        "Diagnosed why the model misread plates with vertically stacked characters across more than 12M production reads: low image resolution.",
        "Traced a vehicle model accuracy drop to a bug in how training checkpoints were selected and fixed it; caught test images leaking into training that were inflating vehicle accuracy.",
        "Implemented 12 published methods from scratch (confident learning, conformal prediction, influence functions, TracIn, AUM, PCGrad) and checked each against reference implementations.",
        "Built an automated relabeling pipeline where Claude (as an image labeler) and three vision foundation models (Meta Perception Encoder, SigLIP 2, SigLIP) must agree; found about 80,000 wrong labels at 89% precision in testing, approved for rollout.",
        "Exported models to ONNX for edge devices and tested quantization. Every release was checked on live production traffic before shipping: identical outputs between runtimes, no added latency, accuracy gains on the targeted plates and vehicles, and no drop on random plates.",
        "Presented and taught papers at our team paper reviews, including Confident Learning, GEN3C, MMFlash, TCP4D, and SAM 3D, and built an internal course on confident learning.",
        "Reviewed teammates' pull requests daily and worked closely with the annotation and platform teams."
      ]
    },
    {
      role: "Jr. Data Scientist",
      company: "Marani Health",
      companylogo: require("./assets/images/marani.png"),
      date: "May 2024 - June 2025",
      desc: "Sole data scientist at the company, leading all data science and AI development for a HIPAA-compliant maternal health platform.",
      descBullets: [
        "Owned the entire data science and AI function: data infrastructure, clinical trial analysis, model development, and LLM fine-tuning for patient-facing features.",
        "Built and maintained the data lake and ingestion pipelines that consolidated fragmented clinical and device data into a single analysis-ready source.",
        "Produced regulatory-grade statistical reporting for clinical trial research, replacing manual assembly of fragmented datasets.",
        "Built and fine-tuned LLM-powered clinical copilots integrated with SQL pipelines and prompt engineering workflows, cutting provider review time for patient summaries and survey insights.",
        "Built scalable EHR data pipelines using JSON, HL7, and FHIR in Mirth Connect, and deployed HIPAA-compliant LLM APIs on AWS with FastAPI, Celery, and a custom QUEST evaluation framework."
      ]
    },
    {
      role: "Data Science Intern",
      company: "Marani Health",
      companylogo: require("./assets/images/marani.png"),
      date: "May 2023 - May 2024",
      desc: "Applied deep learning and MLOps to maternal and fetal health monitoring. Built cloud infrastructure and data pipelines supporting distributed research teams.",
      descBullets: [
        "Improved predictive accuracy in maternal and fetal heartbeat monitoring by applying EC57 research standards to deep learning architectures in Python and PyTorch.",
        "Designed and deployed a cloud-based AWS platform (EC2, S3, Lambda) that supported distributed labeling teams and improved labeling throughput.",
        "Shortened model retraining cycles by implementing MLOps practices, dataset versioning, and experiment tracking.",
        "Collaborated with clinicians, engineers, and product managers to translate medical research into deployable models."
      ]
    },
    {
      role: "Modeling and Simulation Intern",
      company: "Donaldson Inc.",
      companylogo: require("./assets/images/donaldson.jpg"),
      date: "January 2022 - August 2022",
      desc: "Machine learning and data engineering for manufacturing intelligence at a global filtration company, focused on sustainability and operational efficiency.",
      descBullets: [
        "Enabled real-time anomaly detection in manufacturing by porting a research-based Isolation Forest implementation from R to Python and integrating it into factory telemetry monitoring.",
        "Identified operational inefficiencies with KMeans clustering and deep neural networks in support of the company's carbon reduction goals.",
        "Contributed to a Snowflake-based ETL pipeline processing millions of manufacturing sensor records daily.",
        "Delivered energy consumption analytics with SQL, Pandas, and Seaborn that showed leadership where the savings actually were."
      ]
    },
    {
      role: "Freelance Machine Learning Engineer",
      company: "i4Score",
      companylogo: require("./assets/images/i4.png"),
      date: "January 2022 - May 2022",
      desc: "Freelance project for the founder: scored Michigan tech companies on business viability so local investors could triage which ones to look at.",
      descBullets: [
        "Built a Scrapy-based web scraping pipeline collecting structured profiles for 2,000+ Michigan tech companies.",
        "Engineered a regex and Pandas preprocessing pipeline that improved feature quality for downstream models.",
        "Designed and fine-tuned a BERT + LSTM hybrid NLP model in PyTorch for business viability prediction.",
        "Automated evaluation workflows for hundreds of regional startups, speeding up market readiness assessments for local investors."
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
  subtitle: "EVERY NUMBER HERE REPRODUCES FROM COMMITTED CODE",
  projects: [
    {
      title:
        "Does CLIP Hard-Example Mining Beat Random Labeling? A Pre-Registered Public Replication",
      date: "Dec 2026",
      association: "Independent",
      description:
        "A from-scratch, public version of the CLIP hard-example mining pipeline I built in production, with nothing taken from the production system. Search an unlabeled pool for images that look like a model's failures, label those, and compare against random and uncertainty sampling at the same label budget. VMMRdb, 100 vehicle classes, 60,000 images; seven strategies, 5 seeds, five full runs, every decision rule written down before its run. Mining beats random on the failing classes in all five runs and beats CLIP's text side alone, but it wins mostly by spending more labels there, the other 80 classes lose about 2 points, and the pre-registered guardrail fails every time. Its edge over uncertainty sampling held in 3 of 5 runs and was not significant with ResNet-50. Along the way I found same-listing photos straddling test and pool and added grouped splits to rule that out. On a second dataset, Stanford Cars (196 classes), mining beat random and uncertainty by about 10 points on the 40 failing classes, with all 5 seeds positive, but it could not be told apart from CLIP's text side alone, and the guardrail failed again. Code and results are archived on Zenodo (DOI 10.5281/zenodo.24983331). The variant that did best is packaged as clip-failure-search, with a CLI, an in-browser demo and a FiftyOne plugin.",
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
      association: "Georgia Institute of Technology",
      description:
        "Whether a multi-agent spatio-temporal transformer can predict which receiver will be most open at the throw better than straight-line physics. It cannot, and establishing that was the work. A 1.3M-parameter model with spatial attention across players and temporal attention across frames, self-supervised trajectory pretraining, then a fine-tuned openness head. It reaches statistical parity with zero-parameter constant-velocity extrapolation and never beats it, at any forecast horizon tested. The original course version reported 82-84%; validity work dissolved that into three failures that never crashed, and all three are now CI regression tests verified to fail when the bug is reintroduced.",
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
      title:
        "Empirical Evaluation of Supervised and Unsupervised Learning Systems",
      date: "Aug 2025 - Dec 2025",
      association: "Georgia Institute of Technology",
      description:
        "Controlled experiments on how classical ML systems behave under realistic data conditions. Implemented and analyzed decision trees, ensemble methods, neural networks, K-Means, GMMs, PCA, ICA, and Random Projections. The focus was reproducibility, bias-variance analysis, and understanding failure modes rather than chasing a single metric.",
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
      association: "Georgia Institute of Technology",
      description:
        "ML systems that learn trading strategies from historical market data, across six subprojects covering constraint-based portfolio optimization, reinforcement learning agents (Q-Learning, policy gradient), and custom market simulators for strategy evaluation.",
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
        "Built FeatureComb, a feature engineering framework that auto-generates two-way and three-way categorical interactions to capture relationships standard encoding misses, wrapped in a custom XGBoost pipeline with stratified cross-validation and hyperparameter tuning.",
      tags: [
        "XGBoost",
        "Feature Engineering",
        "ML Pipelines",
        "Cross Validation",
        "Model Optimization"
      ],
      icon: "fas fa-layer-group"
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
        "When a vision model works, has it learned the object, or the setting the data was captured in? That gap, called domain shift, is why models that look great in testing break in production. I study it on fossils across two kinds of data: simulated ground-penetrating radar, where I control every variable, and real museum photos, where I don't. Every experiment's hypothesis and pass/fail rule is written down before it runs, and I report the results that go against me. Both studies are now written up and under review: the radar paper at the Journal of Applied Geophysics, the museum photo paper at Palaeontologia Electronica.",
      phases: [
        {
          title: "Controlled Synthetic Benchmark",
          description:
            "800 B-scans simulated with gprMax in two host media, sweeping the target's reflection coefficient from void-like to bone-like while holding geometry fixed, so every condition pairs exactly. A control of equal strength and opposite sign isolates polarity from contrast. A fidelity gate checks the simulations against published fossil GPR before any detector sees them."
        },
        {
          title: "Physics Baseline Before Deep Learning",
          description:
            "A Ricker-pulse matched filter with zero learned parameters that reads reflection polarity from normalized cross-correlation. It classifies all four conditions correctly and groups the anti-bone control with the void exactly as the mechanism predicts. If a CNN cannot beat this, the extra complexity has not earned its place."
        },
        {
          title: "What the Detector Actually Learns",
          description:
            "I trained 225 detectors (YOLOv8n and RT-DETR-l, geometry-grouped 5-fold cross-validation, 5 seeds). A detector trained on voids still finds dense targets in the right place, losing only 0.10 average precision when a hit just has to land on the target's column, but it loses 0.76 at IoU 0.5: a dense target focuses energy onto its base like a lens, so its strongest echo comes from the bottom, and that's what the detector boxes. My original hypothesis was that the flipped polarity causes the failure. It doesn't: the equal-strength, opposite-sign control differs by only 0.02, a detector trained with the sign removed fails the same way, and so does one tested under 3D models of two commercial antennas. I also caught near-duplicate scenes leaking between my own train and test folds, regrouped them, and retrained everything; two conclusions changed and I report the corrected ones. On published fossil radargrams the detector doesn't find bone, so the real-data question is still open."
        },
        {
          title: "Museum Shortcut in Foundation Model Embeddings",
          description:
            "Fourteen pre-registered experiments on openly licensed (CC0 and CC BY 4.0) fossil photos from six museums on GBIF. A linear probe on frozen DINOv2 and SigLIP 2 embeddings loses 0.29 and 0.32 balanced accuracy on a museum it has never seen. The museum stays readable inside a single genus (47 genera) and, where it can be tested, a single species, so it isn't just which taxa a museum holds. The background alone keeps all of the museum signal, a cutout of the fossil on white keeps 83 to 86% of it, and a convex hull of the outline keeps 84 to 86%: most of it is gross shape. Four experiments failed their own quality gates and are reported as failed. Anyone training on museum photos should hold out whole museums when testing."
        }
      ],
      researchQuestions: [
        "Does a void-trained subsurface detector fail on fossil-like targets because reflection polarity inverts? (Tested: no. It fails on echo geometry.)",
        "Can physics-grounded synthetic bone data plus polarity-aware adaptation measurably close that gap?",
        "Does any of it transfer to real fossil GPR, and if not, is the negative result itself the contribution?",
        "On real photos, do foundation models recognize the fossil or the museum that photographed it? (Tested: the museum. It survives cutting out the background and lives mostly in outline shape.)"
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
            "Museum photo paper, Figure 2. One genus, Triarthrus, four specimens each from two museums drawn at random: full photo, cutout and outline only. Across all six museums, the outline alone carries most of the museum signal. CC0 photos via GBIF."
        }
      ],
      motivation:
        "Dinosaurs got me into science before anything else did. This sits right where machine learning meets paleontology, and I would rather find out honestly whether ML can help paleontologists than assume it can."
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
      title: "Deep Neural Networks with PyTorch, IBM",
      subtitle:
        "Certification in building and training deep neural networks with PyTorch, covering CNNs, transfer learning, and model optimization.",
      image: require("./assets/images/pytorch_cert.png"),
      imageAlt: "PyTorch Certification",
      footerLink: []
    },
    {
      title: "Machine Learning in Python, DataCamp",
      subtitle:
        "ML certification covering supervised and unsupervised learning, model evaluation, and scikit-learn.",
      image: require("./assets/images/datacamp_logo.png"),
      imageAlt: "DataCamp Logo",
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
    "I write up what I'm learning, mostly responsible AI and machine learning, usually before I have it fully figured out.",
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
