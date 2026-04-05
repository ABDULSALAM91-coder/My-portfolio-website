// Loading Screen
window.addEventListener('load', () => {
    const progressFill = document.getElementById('progress-fill');
    const progressPercent = document.getElementById('progress-percent');
    const loadingScreen = document.getElementById('loading-screen');
    
    let progress = 0;
    const interval = setInterval(() => {
        progress += 2;
        progressFill.style.width = progress + '%';
        progressPercent.textContent = progress + '%';
        
        if (progress >= 100) {
            clearInterval(interval);
            setTimeout(() => {
                loadingScreen.classList.add('hidden');
            }, 500);
        }
    }, 30);
});

// Navigation Scroll Effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile Menu
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
        const isOpen = mobileMenu.classList.toggle('active');
        mobileMenuBtn.classList.toggle('open', isOpen);
        mobileMenuBtn.setAttribute('aria-expanded', String(!!isOpen));
    });

    // Close mobile menu when clicking a link
    mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            mobileMenuBtn.classList.remove('open');
            mobileMenuBtn.setAttribute('aria-expanded', 'false');
        });
    });
}

// Typing Animation
const typingText = document.getElementById('typing-text');
const words = ['Full Stack Developer', 'Web Designer', 'Creative Coder'];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingSpeed = 100;

function type() {
    const currentWord = words[wordIndex];
    
    if (isDeleting) {
        typingText.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
        typingSpeed = 50;
    } else {
        typingText.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
        typingSpeed = 100;
    }
    
    if (!isDeleting && charIndex === currentWord.length) {
        isDeleting = true;
        typingSpeed = 2000; // Pause at end of word
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        typingSpeed = 500; // Pause before new word
    }
    
    setTimeout(type, typingSpeed);
}

// ============================================
// AI CHAT ASSISTANT - ALL RESPONSES INCLUDED
// ============================================

const chatToggle = document.getElementById('chatToggle');
const chatWindow = document.getElementById('chatWindow');
const chatClose = document.getElementById('chatClose');
const chatMessages = document.getElementById('chatMessages');
const chatInput = document.getElementById('chatInput');
const chatSend = document.getElementById('chatSend');

const responses = {
    'hi': "Hello! 👋 Welcome to Alabi's portfolio! How can I help you today?",
    'hello': "Hi there! Great to meet you! What would you like to know about Alabi?",
    'hey': "Hey! 👋 Thanks for visiting! How can I assist you today?",
    'good morning': "Good morning! ☀️ Hope you're having a great day! What can I tell you about Alabi?",
    'good afternoon': "Good afternoon! 🌤️ How can I help you today?",
    'good evening': "Good evening! 🌙 What would you like to know about Alabi's work?",
    'how are you': "I'm doing great, thanks for asking! 😊 Ready to help you learn more about Alabi.",
    'what is your name': "I'm Alabi's AI assistant! 🤖 I'm here to answer questions about his skills, projects, and experience.",
    'who': "Alabi Abdulsalam is a passionate Full Stack Developer from Lagos, Nigeria. With 1+ years of experience, he specializes in building modern, responsive web applications using React, Node.js, and MongoDB.",
    'who is alabi': "Alabi Abdulsalam is a Full Stack Developer with expertise in the MERN stack. He loves creating clean, efficient, and user-friendly web applications.",
    'who are you': "I'm Alabi's AI assistant! 🤖 I can answer questions about his skills, projects, experience, and how to contact him.",
    'about': "Alabi is a dedicated Full Stack Developer who combines technical expertise with creative problem-solving. He's passionate about building scalable web applications.",
    'about alabi': "Alabi Abdulsalam is a Lagos-based Full Stack Developer with 2+ years of experience. He specializes in React, Node.js, Express, MongoDB, and modern web technologies.",
    'tell me about yourself': "I'm Alabi's AI assistant! 🤖 I can help you learn about Alabi's skills, projects, experience, or how to get in touch with him.",
    'background': "Alabi has a strong background in web development with expertise in both frontend and backend technologies.",
    'bio': "Alabi Abdulsalam - Full Stack Developer | React Specialist | Problem Solver | Based in Lagos, Nigeria",
    'skills': "Alabi's technical skills include:\n\n🎨 Frontend: React.js, Redux, HTML5, CSS3, JavaScript, Tailwind CSS, Bootstrap\n⚙️ Backend: Node.js, Express.js, RESTful APIs\n🗄️ Database: MongoDB, PostgreSQL, MySQL\n🛠️ Tools: Git, GitHub, Docker, VS Code, Figma",
    'what are your skills': "Alabi is proficient in React.js, Node.js, Express, MongoDB, PostgreSQL, Tailwind CSS, JavaScript, HTML/CSS, and Git.",
    'tech': "Alabi's tech stack is primarily MERN (MongoDB, Express, React, Node.js) with additional expertise in PostgreSQL, Tailwind CSS, and modern development tools.",
    'technologies': "Alabi works with modern web technologies including React.js, Node.js, Express, MongoDB, PostgreSQL, Tailwind CSS, and Git.",
    'stack': "Alabi's primary stack is MERN: MongoDB, Express.js, React.js, and Node.js. He also uses PostgreSQL, Tailwind CSS, and various modern tools!",
    'mern': "Yes! Alabi specializes in the MERN stack: MongoDB, Express.js, React.js, and Node.js.",
    'programming languages': "Alabi is proficient in JavaScript (ES6+), HTML5 & CSS3, and SQL.",
    'frameworks': "Alabi works with React.js, Next.js, Express.js, Tailwind CSS, Bootstrap, GSAP, and Framer Motion.",
    'frontend': "Alabi's frontend skills include React.js, Redux, HTML5, CSS3, JavaScript, Tailwind CSS, Bootstrap, and responsive design.",
    'backend': "On the backend, Alabi works with Node.js, Express.js, RESTful API design, authentication (JWT), and database integration.",
    'database': "Alabi is experienced with MongoDB (NoSQL), PostgreSQL (SQL), and MySQL.",
    'react': "React.js is one of Alabi's strongest skills! He builds component-based UIs, manages state with Redux, and creates reusable code.",
    'nodejs': "Alabi uses Node.js with Express.js to build fast, scalable backend services and RESTful APIs.",
    'css': "Alabi is skilled in CSS3, Tailwind CSS, and Bootstrap. He creates responsive, modern designs.",
    'projects': "Alabi has built several projects showcased on this site:\n\n• E-Commerce Website — a responsive e-commerce platform built with HTML, CSS, JavaScript, and Bootstrap.\n• Task Management App — a dynamic task management application with local storage functionality for creating, editing and persisting tasks.\n• Weather Dashboard — a weather application that displays current weather and forecasts using public APIs.\n\nSee the Featured Projects section for links and details.",
    'portfolio': "You can see Alabi's work in the 'Featured Projects' section on this page. The projects include an e‑commerce site, a task manager, and a weather dashboard.",
    'what projects have you built': "Key projects: E‑Commerce Website (responsive store), Task Management App (local-storage task manager), Weather Dashboard (API-driven forecasts).",
    'show me your work': "Check the 'Featured Projects' section for live previews and descriptions of Alabi's projects.",
    'github': "Alabi's GitHub repositories (linked from the Projects section) contain the source code for the e‑commerce site, task app, and weather dashboard.",
    'bike': "The Bike-time project is not currently listed on this portfolio. See the Featured Projects section for the live projects available.",
    '3d': "The 3D Portfolio project is not part of the current live project list; please check the Projects section for available demos.",
    'examples': "See the Featured Projects section for examples: E‑Commerce Website, Task Management App, and Weather Dashboard.",
    'experience': "Alabi has 1+ years of hands-on experience in full-stack web development. He's built multiple projects and mastered the MERN stack.",
    'years of experience': "Alabi has 2+ years of professional experience building full-stack web applications.",
    'how long': "Alabi has been developing web applications for over 2 years.",
    'work experience': "Alabi has 2+ years of experience as a Full Stack Developer, working on projects from interactive web apps to responsive landing pages.",
    'professional experience': "Alabi brings 2+ years of hands-on experience in building full-stack web applications, creating RESTful APIs, and designing responsive UIs.",
    'career': "Alabi's development career started with a passion for creating things on the web. Over the past 2+ years, he's grown to building complete full-stack applications.",
    'services': "Alabi offers:\n\n💻 Full Stack Development\n🎨 Frontend Development\n⚙️ Backend Development\n🗄️ Database Design\n📱 UI/UX Implementation\n🔧 Website Maintenance",
    'what do you do': "Alabi builds complete web applications from start to finish - frontend, backend, database, and deployment!",
    'work': "Alabi creates modern, responsive websites and web applications handling everything from UI design to backend and deployment.",
    'offer': "Alabi offers full-stack web development services including custom web applications, API development, database design, and responsive frontend development.",
    'help': "Alabi can help you with building a new website, improving an existing project, creating APIs and databases, and making your site mobile-friendly.",
    'build': "Yes! Alabi can build complete web applications from scratch - frontend, backend, database, and deployment!",
    'create': "Alabi creates modern, scalable web applications using the latest technologies.",
    'hire': "🎉 Great choice! Alabi is available for freelance projects, full-time positions, contract work, and collaborations. Use the contact form or click 'Hire Me'!",
    'how can i hire you': "You can hire Alabi by filling out the contact form on this page or emailing him at alabiabdulsalam82@gmail.com",
    'available': "Yes! Alabi is currently available for new projects and opportunities.",
    'freelance': "Yes, Alabi takes on freelance projects! Contact him to discuss your project requirements.",
    'job': "Alabi is open to job opportunities - freelance, contract, or full-time positions!",
    'rate': "Alabi's rates depend on the project scope. Contact him for a custom quote!",
    'price': "Pricing varies based on project complexity. Reach out for a personalized quote!",
    'cost': "Project costs depend on requirements, features, and timeline. Contact Alabi for a detailed estimate!",
    'contact': "You can reach Alabi through:\n\n📧 Email: alabiabdulsalam82@gmail.com\n📱 Phone: +234 8107384647\n📍 Location: Lagos, Nigeria\n📝 Contact Form: On this page!",
    'how can i contact you': "You can contact Alabi by filling the contact form or emailing alabiabdulsalam82@gmail.com",
    'email': "Alabi's email is: alabiabdulsalam82@gmail.com",
    'phone': "You can reach Alabi at: +234 8107384647",
    'whatsapp': "You can contact Alabi via WhatsApp at +234 8107384647.",
    'social media': "You can connect with Alabi on Instagram and Twitter. Links are in the footer!",
    'instagram': "Alabi is on Instagram! Check the footer for the link.",
    'twitter': "Alabi is on Twitter/X! Find the link in the footer.",
    'location': "Alabi is based in Lagos, Nigeria 🇳🇬 and available for remote work worldwide.",
    'where': "Alabi is located in Lagos, Nigeria. He works remotely with clients worldwide!",
    'where are you': "Alabi is based in Lagos, Nigeria.",
    'country': "Alabi is from Nigeria 🇳🇬, based in Lagos.",
    'city': "Alabi is based in Lagos, Nigeria - one of Africa's largest tech hubs!",
    'remote': "Yes! Alabi works remotely with clients worldwide.",
    'relocation': "Alabi is open to relocation for the right opportunity.",
    'education': "Alabi is a self-taught developer with a passion for continuous learning. He's completed various online courses in web development.",
    'degree': "Alabi has pursued extensive self-study and online education in web development. His portfolio demonstrates his expertise!",
    'certification': "Alabi has earned certifications in web development technologies.",
    'learn': "Alabi learned web development through online resources, documentation, and hands-on project building.",
    'self taught': "Yes! Alabi is a self-taught developer who learned through online resources and building projects.",
    'why': "Here's why you should hire Alabi:\n\n✅ Full-Stack Expertise\n✅ Modern Tech Stack\n✅ Clean Code\n✅ Responsive Design\n✅ Fast Learner\n✅ Problem Solver\n✅ Reliable",
    'why should i hire you': "Alabi brings complete full-stack capabilities, clean code practices, strong problem-solving skills, and reliable communication.",
    'strengths': "Alabi's key strengths: full-stack development, clean maintainable code, responsive design, fast learner, strong communication.",
    'what makes you different': "Alabi combines technical skills with creative problem-solving and thinks about user experience and long-term maintainability.",
    'when': "Project timelines depend on scope. A simple landing page: 1-2 weeks. Full web app: 1-3 months. Contact for a detailed timeline!",
    'how long will it take': "Timeline depends on your project. Contact Alabi for a more accurate estimate!",
    'deadline': "Alabi is committed to meeting deadlines and provides realistic timelines.",
    'urgent': "For urgent projects, contact Alabi directly to discuss your timeline.",
    'start': "Alabi can typically start new projects within 1-2 weeks of agreement.",
    'process': "Alabi's development process:\n1. Discovery\n2. Planning\n3. Design\n4. Development\n5. Testing\n6. Deployment\n7. Support",
    'how do you work': "Alabi follows an organized approach with initial consultation, detailed planning, regular updates, testing, and smooth deployment.",
    'methodology': "Alabi uses agile-inspired methodology with regular check-ins and iterative development.",
    'fun': "Alabi enjoys coding challenges, learning new technologies, and building things that help people. He loves good music while coding! 🎧",
    'hobby': "When not coding, Alabi enjoys exploring new technologies and reading tech blogs.",
    'like': "Alabi loves solving complex problems, learning new tech, clean code, and coffee while coding ☕",
    'favorite': "Alabi's favorite technologies are React and Node.js!",
    'motivation': "Alabi is motivated by creating things that people actually use and find helpful.",
    'thanks': "You're welcome! 😊 Feel free to reach out anytime!",
    'thank you': "You're very welcome! 🙏 Don't forget to check out Alabi's projects!",
    'ok': "Great! Let me know if you need anything else. 👍",
    'okay': "Awesome! Feel free to ask if you have more questions.",
    'bye': "Goodbye! 👋 Thanks for visiting Alabi's portfolio!",
    'goodbye': "See you later! 👋 Feel free to come back anytime!",
    'see you': "See you! 👋 Don't hesitate to reach out if you need anything else!",
    'help': "I can help you with information about Alabi's skills, projects, experience, or how to contact him. What would you like to know?",
    'what can you do': "I can answer questions about Alabi's technical skills, projects, experience, and how to get in touch.",
    'question': "I'm here to help! Ask me anything about Alabi.",
    'info': "I can provide information about Alabi's skills, projects, experience, and contact details.",
    'website': "This portfolio website showcases Alabi's work, skills, and experience.",
    'portfolio site': "You're looking at it! This site was built by Alabi to showcase his skills.",
    'who built this': "Alabi built this portfolio website himself!",
    'vs': "Working with Alabi means direct communication, more affordable rates, and personalized attention compared to agencies.",
    'agency': "As an individual developer, Alabi offers dedicated focus, direct communication, and competitive rates.",
    'company': "Alabi offers dedicated focus on your project and direct communication compared to larger companies.",
    'guarantee': "Alabi is committed to delivering quality work and provides regular updates and revisions.",
    'quality': "Quality is Alabi's top priority. He writes clean, tested code.",
    'revision': "Alabi includes revision rounds to ensure the final product matches your vision.",
    'satisfaction': "Your satisfaction matters! Alabi works closely with clients throughout the process.",
    'payment': "Payment terms are discussed per-project. Typically, a deposit is required to start.",
    'pay': "Payment structure depends on project size. Contact Alabi for detailed terms!",
    'maintenance': "Yes! Alabi offers maintenance packages to keep your website updated and secure.",
    'support': "Alabi provides post-launch support and maintenance packages.",
    'update': "Alabi can help update and maintain your website after launch.",
    'refund': "Refund policies are discussed per-project. Alabi aims for complete client satisfaction.",
    'money back': "Alabi's priority is your satisfaction. Specific terms are outlined in project agreements.",
    'testimonial': "Alabi's work speaks for itself through his portfolio projects!",
    'reference': "You can see Alabi's capabilities through his featured projects.",
    'review': "Check out Alabi's projects to see the quality of his work!",
    'collaborate': "Alabi is open to collaborations and partnership opportunities!",
    'partner': "Partnership opportunities are welcome!",
    'team': "Alabi works well in teams and can collaborate with designers and other developers.",
    'intern': "Alabi is focused on freelance and full-time opportunities.",
    'internship': "Alabi has 1+ years of professional experience and is available for professional roles.",
    'trainee': "Alabi is an experienced developer available for professional projects.",
    'open source': "Alabi believes in the open-source community. Check his GitHub for public projects!",
    'blog': "Alabi plans to start a technical blog soon. Stay tuned!",
    'article': "Alabi may share technical articles in the future.",
    'teach': "Alabi is passionate about sharing knowledge and may offer mentorship.",
    'tutorial': "Alabi learns from tutorials and appreciates the dev community!",
    'learn from you': "Alabi is focused on client projects but is passionate about helping others learn.",
    'speak': "Alabi is open to speaking opportunities at tech events!",
    'event': "Alabi enjoys attending tech events. Reach out if you have opportunities!",
    'meetup': "Alabi is part of the Lagos tech community and attends local meetups.",
    'resume': "You can download Alabi's CV by clicking the 'Download CV' button!",
    'cv': "Alabi's CV is available for download. Click the 'Download CV' button!",
    'interview': "Alabi is happy to schedule interviews for job opportunities.",
    'call': "Alabi is available for video calls. Email him to schedule!",
    'video call': "Yes! Alabi can do video calls to discuss your project.",
    'timezone': "Alabi is in West Africa Time (WAT, UTC+1) and can accommodate international clients.",
    'time': "Alabi is in Lagos, Nigeria (WAT, UTC+1).",
    'language': "Alabi is fluent in English.",
    'speak english': "Yes! Alabi is fluent in English.",
    'negotiate': "Alabi is open to discussing project terms.",
    'discount': "Alabi considers project scope and budget when quoting.",
    'deal': "Alabi is reasonable and wants to find solutions that work for everyone.",
    'asap': "For urgent projects, contact Alabi directly to discuss your timeline.",
    'fast': "Alabi can work on tight deadlines depending on project scope.",
    'quick': "Quick turnaround times are possible for smaller projects.",
    'tomorrow': "Very tight deadlines may incur rush fees. Contact Alabi immediately!",
    'feature': "Alabi can implement various features including authentication, databases, APIs, and more.",
    'functionality': "Alabi can build various functionalities like user login, search, forms, and dashboards.",
    'integration': "Alabi can integrate third-party services like payment gateways and APIs.",
    'security': "Security is a priority! Alabi implements secure authentication, validation, and HTTPS.",
    'secure': "Yes, Alabi follows security best practices including JWT authentication and input validation.",
    'hack': "Alabi follows security best practices to protect applications from vulnerabilities.",
    'seo': "Alabi implements SEO best practices including semantic HTML and fast loading times.",
    'search': "Alabi builds websites with SEO in mind for better search visibility.",
    'google': "Alabi can optimize your website for search engines!",
    'speed': "Performance matters! Alabi optimizes code and assets for fast loading.",
    'performance': "Alabi optimizes applications for speed with efficient code and database queries.",
    'mobile': "Absolutely! Alabi builds responsive websites that work on all devices.",
    'responsive': "Yes! Every website Alabi builds is fully responsive.",
    'app': "Alabi specializes in web applications that work great on mobile browsers.",
    'ios': "Alabi builds responsive web apps that work great on iOS.",
    'android': "Alabi creates responsive web apps that work perfectly on Android.",
    'ecommerce': "Yes! Alabi can build e-commerce websites with shopping carts and payment integration.",
    'shop': "Alabi can create online stores with product listings and checkout processes.",
    'store': "Yes! Alabi can build e-commerce solutions.",
    'payment': "Alabi can integrate payment gateways like PayPal, Stripe, and Flutterwave.",
    'stripe': "Yes! Alabi can integrate Stripe for secure payments.",
    'paypal': "Alabi can integrate PayPal as a payment option.",
    'cms': "Alabi can build custom CMS solutions or integrate with headless CMS platforms.",
    'wordpress': "Alabi focuses on custom development with React/Node.js for better performance.",
    'content': "Alabi can create custom admin panels or integrate headless CMS solutions.",
    'hosting': "Alabi can help deploy to Vercel, Netlify, Heroku, or cloud servers.",
    'deploy': "Alabi handles deployment to various platforms.",
    'domain': "Alabi can guide you through domain registration and setup.",
    'server': "Alabi can deploy applications to various hosting platforms.",
    'vercel': "Yes! Alabi commonly uses Vercel for frontend deployment.",
    'netlify': "Alabi frequently deploys to Netlify.",
    'design': "Alabi can create clean, modern UI designs or work with your existing designs.",
    'ui': "Alabi creates intuitive, visually appealing user interfaces.",
    'ux': "User experience is key! Alabi designs easy-to-use interfaces.",
    'figma': "Alabi uses Figma for design work.",
    'mockup': "Alabi can create design mockups in Figma.",
    'logo': "Alabi focuses on web development. For logos, he can recommend designers.",
    'branding': "Alabi can implement your brand consistently across your web application.",
    'animation': "Yes! Alabi can add smooth animations using CSS, GSAP, or Framer Motion.",
    'gsap': "Alabi uses GSAP for advanced animations and scroll-triggered effects!",
    'motion': "Alabi can implement smooth animations using CSS, GSAP, or Framer Motion.",
    'effect': "Alabi can add hover animations, scroll animations, and interactive elements!",
    'data': "Alabi can design and implement databases for your application.",
    'sql': "Alabi works with both SQL (PostgreSQL, MySQL) and NoSQL (MongoDB).",
    'nosql': "Alabi is experienced with MongoDB for flexible, scalable solutions.",
    'api': "Alabi can build RESTful APIs to power your applications.",
    'rest': "Alabi specializes in building well-documented RESTful APIs.",
    'graphql': "Alabi is familiar with GraphQL and can implement it if needed.",
    'login': "Alabi can implement secure user authentication with login, registration, and password reset.",
    'auth': "Alabi implements secure authentication using JWT tokens and password hashing.",
    'password': "Alabi uses industry-standard password hashing (bcrypt).",
    'jwt': "Yes! Alabi uses JWT for secure authentication.",
    'realtime': "Alabi can implement real-time features using WebSockets.",
    'websocket': "Alabi can build real-time features like live chat and notifications.",
    'socket': "Yes! Alabi uses Socket.io for real-time features.",
    'chat': "Alabi can build real-time chat functionality.",
    'notification': "Alabi can implement real-time notifications.",
    'multilingual': "Alabi can implement multi-language support for your website!",
    'translate': "Alabi can set up your website to support multiple languages.",
    'language support': "Yes! Alabi can build multi-language websites.",
    'accessibility': "Alabi follows WCAG guidelines for accessible websites.",
    'a11y': "Alabi builds accessible websites for all users.",
    'wcag': "Alabi follows WCAG guidelines.",
    'disability': "Alabi ensures websites are accessible to users with disabilities.",
    'test': "Alabi tests applications thoroughly before delivery.",
    'bug': "Alabi thoroughly tests and fixes bugs before delivery.",
    'quality assurance': "Quality is ensured through testing across browsers and devices.",
    'git': "Alabi uses Git for version control.",
    'version': "Alabi uses Git to track changes and collaborate.",
    'react vs vue': "Alabi specializes in React for its large ecosystem and performance.",
    'angular': "Alabi focuses on React for its flexibility and performance.",
    'nextjs vs react': "Alabi uses both Next.js and React depending on project needs.",
    'why react': "React is Alabi's choice for its community, performance, and developer experience.",
    'trend': "Alabi stays current with web development trends including AI and serverless.",
    'ai': "Alabi is exploring AI integration in web apps.",
    'future': "Alabi continuously learns new technologies.",
    'advice': "Alabi's advice: Build projects, learn by doing, and stay consistent!",
    'tip': "Best tip: Start building projects as you learn!",
    'beginner': "For beginners: Start with HTML/CSS, then JavaScript, then React.",
    'learn coding': "Start with HTML/CSS basics, then JavaScript, then a framework like React.",
    'career advice': "Build a strong portfolio, network, and never stop learning!",
    'age': "Alabi prefers to let his work speak for itself!",
    'birthday': "That's personal! Let's focus on how Alabi can help with your project!",
    'married': "Alabi keeps his personal life private.",
    'personal': "Alabi prefers to keep personal details private.",
    'joke': "Why do programmers prefer dark mode? Because light attracts bugs! 🐛",
    'funny': "Alabi's code is so clean, even his bugs are well-documented!",
    'programmer joke': "Why did the developer go broke? Because he used up all his cache!",
    'coding joke': "There are 10 types of people: those who understand binary and those who don't!",
    'great': "Thank you! 😊 Alabi appreciates your interest!",
    'awesome': "Thanks! 🙌 Alabi is excited to potentially work with you!",
    'good': "Glad you think so! 👍",
    'nice': "Thanks! 😊 Ready to discuss your project?",
    'amazing': "Wow, thank you! 🎉",
    'impressive': "Thank you so much! 🙏",
    'love': "That's wonderful to hear! ❤️",
    'perfect': "Glad it meets your standards! ✨",
    'beautiful': "Thank you! 🎨",
    'cool': "Thanks! 😎",
    'bad': "Sorry to hear that! Is there something specific you're looking for?",
    'not good': "Alabi strives for excellence. Let him know how he can improve!",
    'expensive': "Alabi offers competitive rates. Contact him to discuss your budget!",
    'slow': "The site is optimized for speed. It might be your connection!",
    'yes': "Great! 👍 What would you like to know next?",
    'no': "No problem! 😊 Feel free to ask anything else.",
    'sure': "Awesome! What can I help you with?",
    'maybe': "Take your time! 😊",
    'default': "I don't have specific information about that, but I'd be happy to connect you with Alabi directly!\n\n📧 alabiabdulsalam82@gmail.com\n📱 +234 8107384647\n\nOr use the contact form on this page. He'll get back to you within 24 hours!\n\nYou can also ask me about:\n• His skills & technologies\n• His projects & experience\n• How to hire him\n• His background & education"
};

// Toggle chat
if (chatToggle) {
    chatToggle.addEventListener('click', () => {
        if (chatWindow) chatWindow.classList.toggle('active');
        chatToggle.classList.toggle('active');
        if (chatWindow && chatWindow.classList.contains('active') && chatInput) {
            chatInput.focus();
        }
    });
}

// Close chat
if (chatClose) {
    chatClose.addEventListener('click', () => {
        if (chatWindow) chatWindow.classList.remove('active');
        if (chatToggle) chatToggle.classList.remove('active');
    });
}

function showTyping() {
    const typing = document.createElement('div');
    typing.className = 'typing-indicator';
    typing.id = 'typing';
    typing.innerHTML = '<span></span><span></span><span></span>';
    if (chatMessages) {
        chatMessages.appendChild(typing);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
}

function hideTyping() {
    const typing = document.getElementById('typing');
    if (typing) typing.remove();
}

function getResponse(input) {
    const clean = (s) => s.toLowerCase().replace(/[^a-z0-9\s]/g, '').trim();
    const tokenize = (s) => clean(s).split(/\s+/).filter(Boolean);

    const text = clean(input);
    if (!text) return "Could you please provide more detail? I'm here to help! Ask about Alabi's skills, projects, or how to contact him.";

    // Exact include fast-path
    for (const [keyword, response] of Object.entries(responses)) {
        if (keyword === 'default') continue;
        if (text.includes(keyword)) return response;
    }

    // Helpers: Jaccard similarity and Levenshtein distance
    const jaccard = (aWords, bWords) => {
        const a = new Set(aWords);
        const b = new Set(bWords);
        const inter = [...a].filter(x => b.has(x)).length;
        const uni = new Set([...a, ...b]).size;
        return uni === 0 ? 0 : inter / uni;
    };

    const levenshtein = (a, b) => {
        const m = a.length, n = b.length;
        if (m === 0) return n;
        if (n === 0) return m;
        const dp = Array.from({ length: m + 1 }, () => new Array(n + 1));
        for (let i = 0; i <= m; i++) dp[i][0] = i;
        for (let j = 0; j <= n; j++) dp[0][j] = j;
        for (let i = 1; i <= m; i++) {
            for (let j = 1; j <= n; j++) {
                const cost = a[i - 1] === b[j - 1] ? 0 : 1;
                dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
            }
        }
        return dp[m][n];
    };

    const inputWords = tokenize(text);
    let bestScore = 0;
    let bestResponse = null;

    for (const [keyword, response] of Object.entries(responses)) {
        if (keyword === 'default') continue;
        const keyWords = tokenize(keyword);
        const jac = jaccard(inputWords, keyWords);
        const lev = levenshtein(text, keyword);
        const levNorm = 1 - (lev / Math.max(text.length, keyword.length, 1));
        const score = Math.max(jac, levNorm * 0.9); // combine heuristics
        if (score > bestScore) {
            bestScore = score;
            bestResponse = response;
        }
    }

    // If the best match is reasonably similar, return it
    if (bestScore >= 0.45 && bestResponse) return bestResponse;

    if (input.includes('?')) {
        return "That's a great question! For detailed information, please contact Alabi directly at alabiabdulsalam82@gmail.com or use the contact form. He'll be happy to help!\n\nIn the meantime, feel free to ask me about his skills, projects, or experience!";
    }

    return responses.default;
}

function sendMessage() {
    if (!chatInput) return;
    const text = chatInput.value.trim();
    if (!text) return;
    const userMsg = document.createElement('div');
    userMsg.className = 'message user-message';
    userMsg.textContent = text;
    if (chatMessages) chatMessages.appendChild(userMsg);
    chatInput.value = '';
    if (chatMessages) chatMessages.scrollTop = chatMessages.scrollHeight;
    showTyping();
    setTimeout(() => {
        hideTyping();
        const botMsg = document.createElement('div');
        botMsg.className = 'message bot-message';
        botMsg.innerHTML = getResponse(text).replace(/\n/g, '<br>');
        if (chatMessages) chatMessages.appendChild(botMsg);
        if (chatMessages) chatMessages.scrollTop = chatMessages.scrollHeight;
    }, 800 + Math.random() * 500);
}

if (chatSend) chatSend.addEventListener('click', sendMessage);
if (chatInput) chatInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') sendMessage(); });

document.addEventListener('click', (e) => {
    if (!e.target.closest('.chat-widget') && chatWindow && chatWindow.classList.contains('active')) {
        chatWindow.classList.remove('active');
        if (chatToggle) chatToggle.classList.remove('active');
    }
});
// Start typing animation after loading
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(type, 1500);
});

// Draw Hero Avatar
function drawHeroAvatar() {
    const canvas = document.getElementById('avatar-canvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = 100;
    let time = 0;
    
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        time += 0.02;
        
        // Outer glow
        const glowGradient = ctx.createRadialGradient(centerX, centerY, radius, centerX, centerY, radius + 40);
        glowGradient.addColorStop(0, `rgba(16, 185, 129, ${0.2 + Math.sin(time) * 0.1})`);
        glowGradient.addColorStop(1, 'rgba(16, 185, 129, 0)');
        ctx.fillStyle = glowGradient;
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius + 40, 0, Math.PI * 2);
        ctx.fill();
        
        // Main sphere
        const sphereGradient = ctx.createRadialGradient(centerX - 30, centerY - 30, 0, centerX, centerY, radius);
        sphereGradient.addColorStop(0, '#34d399');
        sphereGradient.addColorStop(0.3, '#10b981');
        sphereGradient.addColorStop(0.7, '#059669');
        sphereGradient.addColorStop(1, '#064e3b');
        
        ctx.fillStyle = sphereGradient;
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
        ctx.fill();
        
        // Highlight
        const highlightGradient = ctx.createRadialGradient(centerX - 40, centerY - 40, 0, centerX - 40, centerY - 40, 40);
        highlightGradient.addColorStop(0, 'rgba(255, 255, 255, 0.4)');
        highlightGradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = highlightGradient;
        ctx.beginPath();
        ctx.arc(centerX - 40, centerY - 40, 40, 0, Math.PI * 2);
        ctx.fill();
        
        // Face features
        ctx.fillStyle = '#064e3b';
        
        // Eyes
        ctx.beginPath();
        ctx.ellipse(centerX - 30, centerY - 10, 12, 15, 0, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.beginPath();
        ctx.ellipse(centerX + 30, centerY - 10, 12, 15, 0, 0, Math.PI * 2);
        ctx.fill();
        
        // Eye highlights
        ctx.fillStyle = 'white';
        ctx.beginPath();
        ctx.arc(centerX - 26, centerY - 14, 4, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.beginPath();
        ctx.arc(centerX + 34, centerY - 14, 4, 0, Math.PI * 2);
        ctx.fill();
        
        // Smile
        ctx.strokeStyle = '#064e3b';
        ctx.lineWidth = 4;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(centerX, centerY + 15, 35, 0.2 * Math.PI, 0.8 * Math.PI);
        ctx.stroke();
        
        // Headphones
        ctx.strokeStyle = '#1f2937';
        ctx.lineWidth = 12;
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius + 15, 1.1 * Math.PI, 1.9 * Math.PI);
        ctx.stroke();
        
        // Headphone ear cups
        ctx.fillStyle = '#374151';
        ctx.beginPath();
        ctx.roundRect(centerX - radius - 25, centerY - 20, 20, 50, 8);
        ctx.fill();
        
        ctx.beginPath();
        ctx.roundRect(centerX + radius + 5, centerY - 20, 20, 50, 8);
        ctx.fill();
        
        // Glow on headphones
        ctx.strokeStyle = `rgba(16, 185, 129, ${0.3 + Math.sin(time * 2) * 0.2})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius + 20, 1.1 * Math.PI, 1.9 * Math.PI);
        ctx.stroke();
        
        requestAnimationFrame(animate);
    }
    
    animate();
}

drawHeroAvatar();

// Draw About Section Image
function drawAboutImage() {
    const canvas = document.getElementById('about-canvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = 100;
    let time = 0;
    
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        time += 0.02;
        
        // Rotating glow rings
        for (let i = 0; i < 3; i++) {
            const offset = (i * Math.PI * 2) / 3 + time;
            const x = centerX + Math.cos(offset) * 15;
            const y = centerY + Math.sin(offset) * 15;
            
            const gradient = ctx.createRadialGradient(x, y, radius - 20, x, y, radius + 30);
            gradient.addColorStop(0, `rgba(16, 185, 129, ${0.1 + i * 0.05})`);
            gradient.addColorStop(1, 'rgba(16, 185, 129, 0)');
            
            ctx.fillStyle = gradient;
            ctx.beginPath();
            ctx.arc(x, y, radius + 30, 0, Math.PI * 2);
            ctx.fill();
        }
        
        // Main circle
        const mainGradient = ctx.createRadialGradient(centerX - 30, centerY - 30, 0, centerX, centerY, radius);
        mainGradient.addColorStop(0, '#065f46');
        mainGradient.addColorStop(0.5, '#047857');
        mainGradient.addColorStop(1, '#022c22');
        
        ctx.fillStyle = mainGradient;
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
        ctx.fill();
        
        // Glowing border
        ctx.strokeStyle = `rgba(16, 185, 129, ${0.5 + Math.sin(time * 2) * 0.2})`;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius + 5, 0, Math.PI * 2);
        ctx.stroke();
        
        // Inner glow
        const innerGlow = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, radius);
        innerGlow.addColorStop(0, 'rgba(16, 185, 129, 0.2)');
        innerGlow.addColorStop(1, 'rgba(16, 185, 129, 0)');
        ctx.fillStyle = innerGlow;
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
        ctx.fill();
        
        // Silhouette
        ctx.fillStyle = '#022c22';
        
        // Head
        ctx.beginPath();
        ctx.arc(centerX, centerY - 20, 45, 0, Math.PI * 2);
        ctx.fill();
        
        // Shoulders
        ctx.beginPath();
        ctx.ellipse(centerX, centerY + 50, 70, 40, 0, Math.PI, 0);
        ctx.fill();
        
        // Hood outline
        ctx.strokeStyle = 'rgba(16, 185, 129, 0.6)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(centerX, centerY - 15, 50, 0.8 * Math.PI, 0.2 * Math.PI);
        ctx.stroke();
        
        requestAnimationFrame(animate);
    }
    
    animate();
}

drawAboutImage();

// Project images removed: project canvases and generated previews are no longer used

// Skills Animation on Scroll
const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const progressBars = entry.target.querySelectorAll('.skill-progress');
            progressBars.forEach(bar => {
                const percent = bar.dataset.percent;
                setTimeout(() => {
                    bar.style.width = percent + '%';
                }, 100);
            });
            skillObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.2 });

const skillsSection = document.querySelector('.skills-grid');
if (skillsSection) {
    skillObserver.observe(skillsSection);
}



// Contact Form
const contactForm = document.getElementById('contact-form');
// Enhanced form submission: submit via fetch to Formspree, show inline
// success/failure message, then redirect to the top after a short delay.
if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const formData = new FormData(contactForm);
        const action = contactForm.getAttribute('action') || contactForm.action;

        // create or reuse result container
        let result = document.getElementById('form-result');
        if (!result) {
            result = document.createElement('div');
            result.id = 'form-result';
            contactForm.parentNode.insertBefore(result, contactForm.nextSibling);
        }

        // show sending text (no spinner) and hide form
        result.innerHTML = '<p style="margin-top:8px;text-align:center">Sending...</p>';
        contactForm.style.display = 'none';

        const showBackState = (message, isError = false) => {
            result.innerHTML = `<p>${message}</p><div style="text-align:center;margin-top:12px"><button id="form-back-btn" class="btn">Send another message</button></div>`;
            const p = result.querySelector('p');
            const backBtn = document.getElementById('form-back-btn');
            // apply entrance animation classes
            if (p) {
                p.classList.add('result-pop');
                p.style.textAlign = 'center';
            }
            if (backBtn) {
                backBtn.classList.add('result-pop-btn');
                backBtn.addEventListener('click', () => {
                    result.remove();
                    contactForm.style.display = '';
                    const first = contactForm.querySelector('input, textarea');
                    if (first) first.focus();
                });
            }
            if (isError && p) p.style.color = '#dc2626';
        };

        try {
            const res = await fetch(action, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (res.ok) {
                    contactForm.reset();
                    // short delay to let loader show, then reveal static thank-you block
                    setTimeout(() => {
                        // hide form and show static thank-you message if present
                        contactForm.style.display = 'none';
                        const staticMsg = document.getElementById('thank-you-message');
                        if (staticMsg) {
                            staticMsg.removeAttribute('hidden');
                            const backBtn = document.getElementById('thankYouBackBtn');
                            if (backBtn) {
                                backBtn.addEventListener('click', () => {
                                    staticMsg.setAttribute('hidden', '');
                                    contactForm.style.display = '';
                                    const first = contactForm.querySelector('input, textarea');
                                    if (first) first.focus();
                                });
                            }
                        } else {
                            showBackState('Thank you — I received your message and will get back to you shortly.');
                        }
                    }, 700);
            } else {
                showBackState('Submission failed. Please try again or contact directly via email.', true);
            }
        } catch (err) {
            showBackState('Submission failed. Please check your connection and try again.', true);
        }
    });
}

// Download CV Function
function downloadCV() {
    alert('CV download coming soon!');
}

// Back to Top
function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Fade in animation on scroll
const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
            fadeObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.skill-card').forEach(el => {
    fadeObserver.observe(el);
});

// Scroll direction tracking (used to detect scrolling from top/home)
let prevScrollY = window.scrollY || 0;
let scrollDir = 'down';
window.addEventListener('scroll', () => {
    scrollDir = window.scrollY > prevScrollY ? 'down' : 'up';
    prevScrollY = window.scrollY;
});

// Project card 3D tilt effect
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mousemove', function(e) {
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;
        
        this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    });
});

// Observe About section to trigger enter animations; add .from-home when scrolling down from top
const aboutSection = document.querySelector('.about');
if (aboutSection) {
    const aboutObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
                // If the user was near the top and is scrolling down, make the slide stronger
                if (prevScrollY < 120 && scrollDir === 'down') {
                    entry.target.classList.add('from-home');
                }
                aboutObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.18 });

    aboutObserver.observe(aboutSection);
}
