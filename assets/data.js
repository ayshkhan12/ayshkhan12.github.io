/* ==========================================================
   Site content. Edit this file to update projects, experience
   and skills. Every page is rendered from here.
   ========================================================== */

window.SITE = {
  "profile": {
    "name": "Muhammad Aysh Khan",
    "short": "Aysh Khan",
    "location": "Hull",
    "emailUser": "ayshkhan12122",
    "emailDomain": "gmail.com",
    "github": "https://github.com/ayshkhan12",
    "linkedin": "https://www.linkedin.com/in/ayshkhan12",
    "headline": "Computer Science Graduate, First Class Honours, University of Hull"
  },
  "categories": [
    {
      "id": "all",
      "label": "Everything"
    },
    {
      "id": "ai",
      "label": "AI & ML"
    },
    {
      "id": "web",
      "label": "Web & apps"
    },
    {
      "id": "sys",
      "label": "Systems & security"
    },
    {
      "id": "data",
      "label": "Data"
    }
  ],
  "now": [
    {
      "label": "Digital Intern, Newby Leisure",
      "project": "newby",
      "stage": 2
    },
    {
      "label": "Halal Finder",
      "project": "halal",
      "stage": 1
    },
    {
      "label": "Conscious Instinct Agent",
      "project": "conscious",
      "stage": 1
    },
    {
      "label": "Courier cooperative website",
      "project": "coop",
      "stage": 0
    }
  ],
  "projects": [
    {
      "id": "newby",
      "title": "Digital tools at Newby Leisure",
      "year": "2026, ongoing",
      "status": "ongoing",
      "cats": [
        "web",
        "data"
      ],
      "summary": "As a Digital Intern, I build small internal tools that replace paper, retyping and manual filing for a small team.",
      "tags": [
        "Python",
        "Flask",
        "Excel",
        "VBA",
        "Microsoft 365"
      ],
      "problem": "Everyday jobs relied on separate spreadsheets, paper and email, which meant time spent searching, copying and retyping.",
      "built": [
        "One <b>linked Excel workbook</b> that brings separate spreadsheets together, with checks against the original data and a live dashboard for handing work over.",
        "An <b>Outlook macro in VBA</b> that saves order documents from incoming emails into the right shared folder and numbers them.",
        "A <b>Python script</b> that pulls measurements and quantities out of old spreadsheets into one standard template.",
        "A <b>Flask web app</b> that creates branded PDF quotes from a product catalogue.",
        "A <b>prototype</b> that turns photos of handwritten instructions into formatted spreadsheets."
      ],
      "results": [
        "The script removes the retyping, and the quote app replaces a manual design process.",
        "The dashboard is used to manage handover across the team."
      ],
      "learned": "Tools get used when they fit how people already work. I match the templates and folders the team knows, and write plain instructions so nobody needs me there to use them.",
      "links": [],
      "privateNote": "Internal company work, so the code, data and screenshots stay private.",
      "line": "Swapping paper and retyping for simple tools.",
      "brief": {
        "problem": "Everyday jobs relied on separate spreadsheets, paper and email.",
        "built": "A linked workbook, an Outlook macro and small Python apps.",
        "result": "Less retyping, and one dashboard for handing work over."
      }
    },
    {
      "id": "conscious",
      "title": "Conscious Instinct Agent",
      "year": "2026, ongoing",
      "status": "ongoing",
      "cats": [
        "ai"
      ],
      "summary": "A deep RL agent whose behaviour comes from competing instincts (hunger, fear, curiosity and fatigue), tied together by a “global workspace” inspired by theories of consciousness.",
      "tags": [
        "Python",
        "PyTorch",
        "Gymnasium",
        "ONNX",
        "Unity",
        "C#"
      ],
      "problem": "My honours project showed that layered instincts produce richer behaviour than a single goal, but tabular Q learning can’t scale. I wanted an agent that keeps a model of itself and its world, remembers good and bad experiences, and decides which instinct gets the spotlight at each moment.",
      "built": [
        "A <b>self model</b>: drives, position, last action, coverage and (from V7) remembered food and safe zone directions.",
        "An <b>RSSM world model</b> (GRU 256 + 32 dim latent) that predicts what happens next, plus a curiosity bonus for surprises.",
        "<b>Episodic memory</b> of 3,000 experiences, recalled by similarity and tagged with how good or bad they felt.",
        "A <b>global workspace</b>: 8 streams (senses, world model, memory, self and four instincts) compete through attention, and the winner is broadcast to every decision maker.",
        "<b>Four dueling DQNs</b> (hunger, survival, exploration, energy) arbitrated by urgency, with a crisis override.",
        "A one graph <b>ONNX export</b> of the whole brain, with a parity check, so V7 runs live inside Unity."
      ],
      "results": [
        "V6: <b>+249</b> average reward, 21% better than V5.",
        "V7: +248 reward with fewer danger hits than the V2 baseline. Best episode <b>+401 with zero hits</b>, trained 1.77× faster.",
        "Every run has an “aha” moment around episodes 250 to 300 that predicts convergence."
      ],
      "learned": "Failures taught me the most. V3’s LSTM Q networks hit a backprop through time bottleneck and crashed to −4,500, and V4 had a checkpoint bug. Since then I use feed forward Q nets, save memory with every checkpoint, and pick checkpoints by evaluation score, not training average.",
      "links": [],
      "privateNote": "Code is private for now, but I’m happy to demo it live.",
      "widget": "conscious",
      "line": "An AI creature run by hunger, fear and curiosity.",
      "brief": {
        "problem": "One goal isn’t enough to make an agent behave like an animal.",
        "built": "Four instincts that compete for attention, plus memory and a world model.",
        "result": "Version 6 scored 249, up from 181. The V7 brain runs live in Unity."
      }
    },
    {
      "id": "coop",
      "title": "Courier cooperative website",
      "year": "2026",
      "status": "in progress",
      "cats": [
        "web"
      ],
      "summary": "A website for a worker owned bike repair and cargo bike courier cooperative in Hull, with repair booking and a live estimate, a courier quote tool and clear pricing.",
      "tags": [
        "HTML",
        "CSS",
        "JavaScript",
        "UX"
      ],
      "problem": "A small local business doing good work with no website at all. Customers couldn’t check prices, book a repair or arrange a delivery online.",
      "built": [
        "A one page site styled from the cooperative’s own business card: warm, hand made and not a template.",
        "Repair booking: pick what’s wrong with your bike, see a running estimate, send the request.",
        "A courier section for sending things across Hull, a prices section and a “come and say hello” section.",
        "Light and fast: a single file with no framework, built mobile first."
      ],
      "results": [
        "The prototype is ready to show the owners. Next: confirm their details, then add a booking inbox, calendar and payments."
      ],
      "learned": "Designing for a real business means designing for its customers first: phones, clear prices and as few steps as possible.",
      "links": [],
      "privateNote": "Client preview available on request.",
      "widget": "coop",
      "line": "Bike repairs and deliveries, bookable online.",
      "brief": {
        "problem": "A good local business with no website.",
        "built": "One page with repair booking, delivery quotes and prices.",
        "result": "A prototype is ready to show the owners."
      }
    },
    {
      "id": "adam",
      "title": "Project Adam",
      "year": "2025/26",
      "status": "shipped",
      "cats": [
        "ai"
      ],
      "summary": "My BSc honours project. I trained three instinct agents (hunger, exploration, survival) with tabular Q learning in custom Gymnasium worlds, then combined them into one multi instinct agent.",
      "tags": [
        "Python",
        "Gymnasium",
        "NumPy",
        "Q learning"
      ],
      "problem": "Animals don’t optimise one objective. Hunger, curiosity and self preservation compete all the time. Does layering instinct rewards give an RL agent better, more realistic behaviour than one unified goal?",
      "built": [
        "Three custom <b>Gymnasium</b> environments, one per instinct, plus a shared 10×10 world.",
        "<b>Tabular Q learning</b> with exponential ε-decay, 2,000 episodes per configuration.",
        "A <b>relative, direction based state encoding</b> that cut the hunger agent’s state space from 4,474 to 392 keys. That was the difference between converging and not.",
        "A <b>multi instinct agent</b> that combines all three rewards through weighted scalarisation."
      ],
      "results": [
        "The hunger specialist reached a <b>77%</b> food collection success rate.",
        "The exploration specialist covered <b>36 to 49%</b> of the grid in testing.",
        "Only the combined agent ever met the composite survival goal, a behaviour no single instinct produced on its own."
      ],
      "learned": "Good training numbers can lie. My hunger agent looked great on paper while behaving badly because of a hidden reward bug. I found it by testing one assumption at a time, and now I always watch the agent, not just the curve.",
      "links": [
        {
          "label": "Try it in the Lab",
          "url": "lab.html#qlab"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/ayshkhan12/Project-Adam"
        }
      ],
      "widget": "adam",
      "line": "Making an agent’s world 11 times simpler to learn.",
      "brief": {
        "problem": "Does an agent behave better with several instincts than with one goal?",
        "built": "Hunger, exploration and survival agents, then one that combines all three.",
        "result": "Only the combined agent met the full survival goal."
      }
    },
    {
      "id": "secure-api",
      "title": "Secure REST API",
      "year": "2026",
      "status": "shipped",
      "cats": [
        "sys",
        "web"
      ],
      "summary": "An ASP.NET Core Web API with custom authentication, API keys, role based access and real cryptography: RSA 2048 key exchange, hybrid RSA + AES encryption and digital signatures.",
      "tags": [
        "C#",
        ".NET 8",
        "ASP.NET Core",
        "EF Core",
        "Cryptography"
      ],
      "problem": "Build a distributed service that only the right people can use, and prove that what they receive really came from the server.",
      "built": [
        "Custom <b>authentication and authorisation middleware</b>: API keys mapped to users, with User and Admin roles.",
        "Endpoints for user management, SHA 1/SHA 256 hashing, publishing the server’s RSA public key and signing messages.",
        "An admin only endpoint that accepts <b>hybrid encrypted</b> requests: the AES key travels encrypted with the server’s RSA key, and the data travels encrypted with AES.",
        "Central error handling middleware, request logging through EF Core migrations, and a C# console client to drive it all."
      ],
      "results": [
        "A working client/server pair covering authentication, authorisation, hashing, signatures and hybrid encryption end to end."
      ],
      "learned": "Security is mostly careful plumbing. Middleware order, consistent error responses and never trusting input matter as much as the maths.",
      "links": [
        {
          "label": "GitHub",
          "url": "https://github.com/ayshkhan12/DistSysACW"
        }
      ],
      "widget": "crypto",
      "line": "Messages only the right person can read.",
      "brief": {
        "problem": "A service has to know who is asking, and prove who is answering.",
        "built": "API keys, user roles, RSA and AES encryption, and digital signatures.",
        "result": "A working client and server that use all of it."
      }
    },
    {
      "id": "nlp",
      "title": "Spotting fake news",
      "year": "2026",
      "status": "shipped",
      "cats": [
        "ai",
        "data"
      ],
      "summary": "I fine tuned DistilBERT against classic baselines on 12,836 political statements from the LIAR dataset, with an ablation to see what fine tuning really adds.",
      "tags": [
        "Python",
        "PyTorch",
        "Transformers",
        "scikit-learn"
      ],
      "problem": "Fact checkers can’t keep up with misinformation. Can a compact transformer beat simple word count models at spotting false political claims?",
      "built": [
        "Three baselines: majority class, TF IDF + Naive Bayes and TF IDF + Logistic Regression.",
        "Fine tuned <b>DistilBERT</b> with warm up, linear decay and gradient clipping, keeping the checkpoint with the best validation macro F1.",
        "An <b>ablation</b> with frozen DistilBERT embeddings + logistic regression to isolate the value of fine tuning."
      ],
      "results": [
        "Fine tuned DistilBERT scored the best macro F1 (<b>0.618</b>), 58% above the majority baseline.",
        "Frozen embeddings only reached 0.472, so the gains come from fine tuning itself."
      ],
      "learned": "Accuracy can fool you: predicting “false” every time already scores 64% here. Choosing macro F1 as the main metric was the most important decision in the project.",
      "links": [
        {
          "label": "GitHub",
          "url": "https://github.com/ayshkhan12/nlp-fake-news-classification"
        }
      ],
      "widget": "nlp",
      "line": "A small transformer against simple word counting.",
      "brief": {
        "problem": "Fact checkers can’t keep up with false claims.",
        "built": "DistilBERT, fine tuned and tested on the LIAR dataset of 12,836 statements.",
        "result": "A macro F1 of 0.62. Always guessing “false” gets 0.39."
      }
    },
    {
      "id": "mnist",
      "title": "Reading three digits at once",
      "year": "2025/26",
      "status": "shipped",
      "cats": [
        "ai"
      ],
      "summary": "Classifying 84×84 images of three handwritten digits (up to 1,000 possible labels) and pushing full sequence accuracy from 82.6% to 99.1%.",
      "tags": [
        "Python",
        "PyTorch",
        "torchvision",
        "scikit-learn"
      ],
      "problem": "Normal MNIST has 10 classes. Triple MNIST has up to 1,000, and many combinations never appear in training, so a model has to understand digits instead of memorising labels.",
      "built": [
        "Exploratory analysis: perfectly balanced classes, 640/160/200 labels across splits, 360 combinations missing entirely.",
        "Baselines (including a decision tree) and a monolithic CNN.",
        "An <b>image splitting</b> approach that reads each digit separately, then a <b>multi task CNN</b> with one head per digit."
      ],
      "results": [
        "82.64% → 94.28% (split images) → <b>99.10%</b> (multi task CNN), with per digit accuracy above 99.6%."
      ],
      "learned": "Structure beats size. Bigger, regularised networks made things worse. Reframing the problem around the three digits made everything better.",
      "links": [],
      "privateNote": "Report and notebook available on request.",
      "widget": "mnist",
      "line": "From 17 mistakes in 100 to just 1.",
      "brief": {
        "problem": "Three handwritten digits make up to 1,000 possible answers.",
        "built": "Three models, each fitted more closely to how the digits are laid out.",
        "result": "99.1% of sequences read correctly, up from 82.6%."
      }
    },
    {
      "id": "codegen",
      "title": "Pseudocode to Python",
      "year": "2026",
      "status": "shipped",
      "cats": [
        "ai"
      ],
      "summary": "I evaluated a 220M parameter code model at turning plain English pseudocode into working Python, using prompt engineering, LoRA fine tuning and a live Gradio demo.",
      "tags": [
        "Python",
        "Hugging Face",
        "PEFT / LoRA",
        "Gradio"
      ],
      "problem": "Pseudocode is clear to people but useless to a compiler. How far can a small, open model close that gap, and what actually helps?",
      "built": [
        "Automated evaluation: syntax validity, Pass@1, CodeBLEU and BERTScore.",
        "Five prompting strategies compared side by side.",
        "<b>LoRA fine tuning</b> with Hugging Face PEFT on a small custom dataset.",
        "A <b>Gradio app</b> to try every strategy live, plus an ethics review with a risk mitigation table."
      ],
      "results": [
        "Explicit constraints took syntax validity from 66.7% to <b>100%</b> by patching the model’s known failure modes.",
        "Few shot prompting failed completely: a 220M model is too small for in context learning.",
        "LoRA on just 24 examples didn’t help (Pass@1 16.7%), a lesson in how much data fine tuning needs."
      ],
      "learned": "With small models, prompts that remove ambiguity beat clever prompts. And fine tuning is only as good as the data behind it.",
      "links": [],
      "privateNote": "Notebook and demo available on request.",
      "widget": "codegen",
      "line": "Clear rules beat clever prompts.",
      "brief": {
        "problem": "Can a small AI model turn plain English steps into code?",
        "built": "Five prompt styles and a fine tuned version, tested side by side.",
        "result": "Clear rules made every answer valid Python. Correct answers stayed at 2 in 6."
      }
    },
    {
      "id": "human-world",
      "title": "Human Agent World",
      "year": "2026",
      "status": "ongoing",
      "cats": [
        "ai"
      ],
      "summary": "A 3D Unity world where an agent with human like needs learns to forage purely by trial and error, with 16 copies training in parallel.",
      "tags": [
        "Unity 6",
        "C#",
        "ML Agents",
        "PPO",
        "Python"
      ],
      "problem": "Grid worlds are great for research, but a robot lives in continuous 3D space. I wanted to see the same instinct ideas emerge in a physics world.",
      "built": [
        "A scene builder that generates a 4×4 grid of training arenas from code: walls, food, obstacles and a lethal danger zone.",
        "Rewards for eating, penalties for bumping and starving, death inside the danger radius and a small survival bonus.",
        "Ray cast perception, a <b>curiosity</b> module for intrinsic reward, and a <b>curriculum</b> that grows from 2 to 10 obstacles as the agent improves.",
        "A second scene that runs my V7 PyTorch brain (exported to ONNX) on Unity’s inference engine."
      ],
      "results": [
        "Designed for distinct learning stages: random spinning → wall avoidance → chasing food → respecting the danger zone → efficient foraging loops. Training is ongoing."
      ],
      "learned": "Environment design is half of RL. Curriculum and reward shaping shape the final behaviour more than any network tweak.",
      "links": [],
      "privateNote": "Private while in development.",
      "line": "16 agents learning to find food in 3D.",
      "brief": {
        "problem": "Grid worlds are simple. Robots live in 3D.",
        "built": "A Unity world with food, walls, danger and 16 training arenas.",
        "result": "Training is ongoing."
      }
    },
    {
      "id": "campus-map",
      "title": "Campus map",
      "year": "2025",
      "status": "shipped",
      "cats": [
        "web"
      ],
      "summary": "A Blazor web app to help new students and visitors find their way around the University of Hull, built in a Scrum team.",
      "tags": [
        "C#",
        "Blazor",
        "SignalR",
        "EF Core",
        "SQLite",
        "SVG"
      ],
      "problem": "New students get lost. The university needed a friendlier way to find buildings and rooms than a static PDF.",
      "built": [
        "Interactive <b>SVG floor plans</b> you can click through.",
        "A <b>SignalR</b> hub for live map updates.",
        "User accounts and profiles with EF Core + SQLite, and a personal schedule page.",
        "Sprints planned on a Trello Kanban board, with reviews and merges on GitHub."
      ],
      "results": [
        "A working prototype with accounts, schedules and live updates, delivered across sprints."
      ],
      "learned": "Teamwork means merge conflicts, compromises and clear tickets. A shared Kanban board saved us more time than any library.",
      "links": [
        {
          "label": "GitHub",
          "url": "https://github.com/ayshkhan12/InteractiveMap"
        },
        {
          "label": "Map app",
          "url": "https://github.com/ayshkhan12/InteractiveMapApp"
        }
      ],
      "line": "Helping new students find their way.",
      "brief": {
        "problem": "New students get lost on campus.",
        "built": "Clickable floor plans, accounts and a personal schedule.",
        "result": "A working prototype, built in a Scrum team."
      }
    },
    {
      "id": "halal",
      "title": "Halal Finder",
      "year": "2026",
      "status": "in progress",
      "cats": [
        "web"
      ],
      "summary": "A cross platform mobile app for finding certified halal restaurants, butchers and grocers nearby, and checking whether a packaged product has a current halal certificate.",
      "tags": [
        "TypeScript",
        "React Native",
        "Expo",
        "Express",
        "SQLite"
      ],
      "problem": "Finding food you can trust is harder than it should be when you’re new to a city. I wanted one place to search by location and certification, and to see whether a certificate is actually still valid.",
      "built": [
        "A <b>React Native app</b> (Expo, TypeScript, Expo Router) that runs on iOS, Android and the web from one codebase.",
        "Explore and map views: places sorted by distance, live search and filters, and map pins that show certificate status by shape and colour.",
        "<b>Live certificate checks</b>: every listing links to its certifier, certificate number and expiry date, and is marked certified, expiring soon or expired.",
        "A <b>barcode scanner</b> for packaged products, with dietary filters and nearest stockists.",
        "A <b>REST API</b> in Express 5 with SQLite, JWT sign in and automated tests. Saved items work without an account and sync once you sign in."
      ],
      "results": [
        "The first version runs on phones and the web. It started in March 2026 as a vanilla JS website, which I kept in the repo for reference."
      ],
      "learned": "Trust is the product. Showing who certified a place and when the certificate runs out matters more than any other feature. I also built it to WCAG 2.2 AA so everyone can use it.",
      "links": [
        {
          "label": "GitHub",
          "url": "https://github.com/ayshkhan12/halal-finder"
        }
      ],
      "line": "Find halal food, and check the certificate is valid.",
      "brief": {
        "problem": "It’s hard to tell which halal certificates are still valid.",
        "built": "One app for iOS, Android and web, with a map and barcode scanner.",
        "result": "The first version runs on phones and the web."
      }
    },
    {
      "id": "lighthr",
      "title": "Fair HR analytics",
      "year": "2025",
      "status": "shipped",
      "cats": [
        "data",
        "ai"
      ],
      "summary": "I analysed an HR dataset with clustering, association rules and classifiers, then asked why the models decide what they do and whether they’re fair.",
      "tags": [
        "Python",
        "scikit-learn",
        "XGBoost",
        "SHAP",
        "LIME",
        "Fairlearn"
      ],
      "built": [
        "<b>K medoids clustering</b>, checked with silhouette scores, to find groups of employees.",
        "<b>Apriori association rules</b> to surface patterns.",
        "Decision tree, random forest and XGBoost classifiers.",
        "<b>SHAP</b> and <b>LIME</b> explanations, plus <b>Fairlearn</b> checks for demographic parity and equalised odds."
      ],
      "learned": "A model isn’t done when it’s accurate. It’s done when you can explain it and show it treats people fairly.",
      "links": [],
      "privateNote": "Notebook available on request.",
      "line": "Is the model fair, and can it explain itself?",
      "brief": {
        "problem": "A model can be accurate and still treat people unfairly.",
        "built": "Employee groups and predictions, then explanations and fairness checks.",
        "result": "Models that can be explained, and checked for bias."
      }
    },
    {
      "id": "engagement",
      "title": "Engagement monitor",
      "year": "2024/25",
      "status": "shipped",
      "cats": [
        "web",
        "sys"
      ],
      "summary": "A C# console app for students, personal supervisors and senior tutors to track progress and wellbeing and book meetings.",
      "tags": [
        "C#",
        ".NET",
        "JSON",
        "UML"
      ],
      "problem": "Without one place to track student wellbeing, people slip through the cracks. Each role needed its own view of the same data.",
      "built": [
        "Three roles with their own menus: <b>students</b> report progress and book meetings, <b>supervisors</b> review their students, and <b>senior tutors</b> oversee everyone.",
        "JSON persistence for students, supervisors, tutors and meetings.",
        "Use case and activity diagrams drawn up before writing code."
      ],
      "learned": "Designing the roles and data first made the code much simpler.",
      "links": [
        {
          "label": "GitHub",
          "url": "https://github.com/ayshkhan12/DDD_IP"
        }
      ],
      "widget": "terminal",
      "line": "One place to track student wellbeing.",
      "brief": {
        "problem": "Students, supervisors and tutors each need a different view.",
        "built": "A C# app with a menu for each role and shared records.",
        "result": "Students report progress and book meetings. Staff see how they are doing."
      }
    },
    {
      "id": "netdb",
      "title": "Networked database",
      "year": "2025",
      "status": "shipped",
      "cats": [
        "sys",
        "data"
      ],
      "summary": "A MySQL backed networked database system with a C# client application, built for the Databases & Networks module.",
      "tags": [
        "C#",
        "MySQL",
        "SQL",
        "Networking"
      ],
      "built": [
        "Relational schema design in MySQL.",
        "A C# client that talks to the database over the network."
      ],
      "links": [],
      "line": "A C# app talking to a shared database.",
      "brief": {
        "problem": "Data has to be reachable from other computers.",
        "built": "A MySQL database and a C# client that connects over the network.",
        "result": "Built for my Databases and Networks module."
      }
    },
    {
      "id": "rota",
      "title": "Shift rota tool",
      "year": "2025/26",
      "status": "in use",
      "cats": [
        "web"
      ],
      "summary": "I built this on my own initiative at work to help automate shift scheduling for my colleagues and make planning easier for the team.",
      "tags": [
        "Automation",
        "Internal tool"
      ],
      "learned": "The most useful software is often small and close to the people who use it.",
      "links": [],
      "line": "Shift planning, partly automated.",
      "brief": {
        "problem": "Planning shifts by hand takes time.",
        "built": "A small tool that helps automate the rota.",
        "result": "Easier planning for the team."
      }
    }
  ],
  "home": {
    "featured": [
      "conscious",
      "halal",
      "mnist",
      "newby"
    ]
  },
  "experience": [
    {
      "role": "Digital Intern",
      "org": "Newby Leisure",
      "place": "Grimsby",
      "dates": "Nov 2026 to present",
      "type": "Internship",
      "points": [
        "Help a small team move from paper and scattered spreadsheets to simple digital tools.",
        "Brought separate spreadsheets together into one linked Excel workbook, with data checks and a live dashboard for handover.",
        "Built an Outlook macro in VBA that files order documents from incoming emails, and Python tools that create PDF quotes and remove manual data entry.",
        "Support colleagues with Microsoft 365, SharePoint and OneDrive, and write clear instructions anyone can follow.",
        "See <a href=\"project.html?p=newby\">what I built</a>."
      ],
      "from": "2026-11",
      "to": null
    },
    {
      "role": "Retail Assistant",
      "org": "SPAR, Hull University Students’ Union",
      "place": "Hull",
      "dates": "Sept 2025 to Dec 2026",
      "type": "Part time",
      "points": [
        "First point of contact for customers at tills and self checkout, sorting out payment and till issues calmly at peak times.",
        "Restocked shelves and managed stock rotation to store standards.",
        "Built a shift rota tool on my own initiative to help automate scheduling for colleagues."
      ],
      "from": "2025-09",
      "to": "2026-12"
    },
    {
      "role": "Team Member",
      "org": "The Salad Project",
      "place": "London",
      "dates": "May 2025 to Sept 2025",
      "type": "Part time",
      "points": [
        "Employee of the Month, and offered a supervisor role.",
        "Helped customers build meals around taste, provenance and dietary needs in a fast paced kitchen."
      ],
      "from": "2025-05",
      "to": "2025-09"
    },
    {
      "role": "Team Lead, Employer’s Challenge",
      "org": "R Evolution and University of Hull",
      "place": "Hull",
      "dates": "Mar 2025 to Apr 2025",
      "points": [
        "Led a cross functional team researching barriers to cycling in Withernsea: ran meetings, delegated tasks and proposed community solutions."
      ],
      "from": "2025-03",
      "to": "2025-04"
    },
    {
      "role": "Server",
      "org": "S&S Hospitality",
      "place": "Hong Kong",
      "dates": "Jan 2024 to Aug 2024",
      "type": "Full time",
      "points": [
        "Customer service, inventory control and stock replenishment under strict food safety standards."
      ],
      "from": "2024-01",
      "to": "2024-08"
    },
    {
      "role": "Assistant Supervisor",
      "org": "Regal Hotels International (Vivace)",
      "place": "Hong Kong",
      "dates": "Nov 2023 to Dec 2023",
      "type": "Full time",
      "points": [
        "Guided guests through the menu and ran the al fresco grill section of a busy Mediterranean restaurant."
      ],
      "from": "2023-11",
      "to": "2023-12"
    },
    {
      "role": "English Tutor",
      "org": "Be With You Programme and Hong Kong England Education Centre",
      "place": "Hong Kong",
      "dates": "Sept 2022 to Oct 2023",
      "type": "Part time",
      "points": [
        "Taught primary and secondary pupils, including English enhancement courses for pupils with special educational needs, and wrote DSE intensive course materials."
      ],
      "from": "2022-09",
      "to": "2023-10",
      "short": "Be With You Programme"
    }
  ],
  "education": [
    {
      "school": "University of Hull",
      "award": "BSc (Hons) Computer Science, First Class Honours",
      "dates": "Sept 2024 to July 2026",
      "note": "Databases and Networks, Artificial Intelligence, Machine Learning, Natural Language Processing, Design Develop Deploy, UX and UI.",
      "from": "2024-09",
      "to": "2026-07"
    },
    {
      "school": "UOW College Hong Kong",
      "award": "Associate of Engineering",
      "dates": "Aug 2021 to July 2024",
      "note": "Object Oriented Programming, Data Structures and Algorithms, Networking, Electronic Devices and Circuits. Class Programme Representative.",
      "from": "2021-08",
      "to": "2024-07"
    }
  ],
  "skillGroups": [
    {
      "name": "Languages",
      "items": [
        "C#",
        "Python",
        "TypeScript",
        "JavaScript",
        "SQL",
        "HTML and CSS",
        "VBA"
      ]
    },
    {
      "name": "Frameworks",
      "items": [
        "ASP.NET Core",
        "Entity Framework Core",
        "Blazor",
        "React Native (Expo)",
        "Node.js and Express",
        "Flask",
        "REST APIs"
      ]
    },
    {
      "name": "AI and ML",
      "items": [
        "PyTorch",
        "Hugging Face and PEFT (LoRA)",
        "scikit-learn",
        "XGBoost",
        "Reinforcement learning",
        "SHAP, LIME and Fairlearn",
        "Unity ML Agents"
      ]
    },
    {
      "name": "Data",
      "items": [
        "MySQL",
        "SQLite"
      ]
    },
    {
      "name": "IT and tools",
      "items": [
        "Windows and macOS support",
        "Microsoft 365, SharePoint and OneDrive",
        "Excel automation",
        "Networking (TCP/IP)",
        "Git and GitHub",
        "Agile (Scrum, Kanban)",
        "Technical writing"
      ]
    }
  ],
  "awards": [
    "Employee of the Month, The Salad Project",
    "Hull Employability Award for STEM",
    "Venn Challenge winner, AI programming",
    "Team Lead, Employer’s Challenge",
    "President, South Asian Society"
  ],
  "languages": [
    {
      "name": "English",
      "level": "IELTS 8.5"
    },
    {
      "name": "Urdu",
      "level": "Native"
    },
    {
      "name": "French",
      "level": "Intermediate"
    },
    {
      "name": "Hindi",
      "level": "Conversational"
    },
    {
      "name": "Punjabi",
      "level": "Conversational"
    }
  ],
  "stages": [
    "Building",
    "Working",
    "In use"
  ],
  "skillMap": [
    {
      "name": "Python",
      "projects": [
        "newby",
        "conscious",
        "adam",
        "nlp",
        "mnist",
        "codegen",
        "human-world",
        "lighthr"
      ]
    },
    {
      "name": "C# and .NET",
      "projects": [
        "secure-api",
        "campus-map",
        "engagement",
        "netdb",
        "conscious",
        "human-world"
      ]
    },
    {
      "name": "Databases",
      "projects": [
        "secure-api",
        "campus-map",
        "halal",
        "netdb"
      ]
    },
    {
      "name": "PyTorch",
      "projects": [
        "conscious",
        "nlp",
        "mnist"
      ]
    },
    {
      "name": "Reinforcement learning",
      "projects": [
        "conscious",
        "adam",
        "human-world"
      ]
    },
    {
      "name": "JavaScript and TypeScript",
      "projects": [
        "halal",
        "coop"
      ]
    },
    {
      "name": "Unity",
      "projects": [
        "conscious",
        "human-world"
      ]
    },
    {
      "name": "Excel and VBA",
      "projects": [
        "newby"
      ]
    }
  ]
};
