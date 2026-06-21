/**
 * readmeGenerator.js
 * Pure function that builds a complete professional README.md
 * from form data. Handles all empty/partial inputs gracefully.
 */

const LICENSE_BADGES = {
  MIT: '[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)',
  Apache: '[![License](https://img.shields.io/badge/License-Apache%202.0-blue.svg)](https://opensource.org/licenses/Apache-2.0)',
  GPL: '[![License: GPL v3](https://img.shields.io/badge/License-GPLv3-blue.svg)](https://www.gnu.org/licenses/gpl-3.0)',
  BSD: '[![License](https://img.shields.io/badge/License-BSD%203--Clause-blue.svg)](https://opensource.org/licenses/BSD-3-Clause)',
  ISC: '[![License: ISC](https://img.shields.io/badge/License-ISC-blue.svg)](https://opensource.org/licenses/ISC)',
  None: '',
};

const PROJECT_TYPE_FOLDER_STRUCTURES = {
  React: `\`\`\`
├── public/
├── src/
│   ├── components/
│   ├── hooks/
│   ├── pages/
│   ├── styles/
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
\`\`\``,
  Vite: `\`\`\`
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
\`\`\``,
  MERN: `\`\`\`
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── App.jsx
│   └── package.json
├── server/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   └── index.js
└── package.json
\`\`\``,
  'Next.js': `\`\`\`
├── app/
│   ├── layout.jsx
│   ├── page.jsx
│   └── globals.css
├── components/
├── public/
├── next.config.js
└── package.json
\`\`\``,
  'Node.js': `\`\`\`
├── src/
│   ├── controllers/
│   ├── middleware/
│   ├── routes/
│   └── index.js
├── .env.example
├── package.json
└── README.md
\`\`\``,
  Python: `\`\`\`
├── src/
│   ├── __init__.py
│   └── main.py
├── tests/
│   └── test_main.py
├── requirements.txt
├── setup.py
└── README.md
\`\`\``,
  Java: `\`\`\`
├── src/
│   └── main/
│       └── java/
│           └── com/example/
│               └── Main.java
├── pom.xml
└── README.md
\`\`\``,
  'Spring Boot': `\`\`\`
├── src/
│   ├── main/
│   │   ├── java/com/example/
│   │   │   ├── controller/
│   │   │   ├── service/
│   │   │   ├── repository/
│   │   │   └── Application.java
│   │   └── resources/
│   │       └── application.properties
│   └── test/
├── pom.xml
└── README.md
\`\`\``,
  'Full Stack': `\`\`\`
├── frontend/
│   ├── src/
│   └── package.json
├── backend/
│   ├── src/
│   └── package.json
├── docker-compose.yml
└── README.md
\`\`\``,
  Other: `\`\`\`
├── src/
├── tests/
├── docs/
└── README.md
\`\`\``,
};

const PROJECT_TYPE_BADGES = {
  React: '![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)',
  Vite: '![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)',
  MERN: '![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white) ![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white) ![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB) ![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white)',
  'Next.js': '![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=next.js&logoColor=white)',
  'Node.js': '![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white)',
  Python: '![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white)',
  Java: '![Java](https://img.shields.io/badge/Java-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white)',
  'Spring Boot': '![Spring Boot](https://img.shields.io/badge/Spring_Boot-6DB33F?style=for-the-badge&logo=spring-boot&logoColor=white)',
  'Full Stack': '![Full Stack](https://img.shields.io/badge/Full_Stack-0D1117?style=for-the-badge)',
  Other: '',
};

/**
 * Safely trims a string or returns empty string
 * @param {any} val
 * @returns {string}
 */
function safe(val) {
  if (val === null || val === undefined) return '';
  return String(val).trim();
}

/**
 * Splits a comma/newline separated string into a clean list
 * @param {string} val
 * @returns {string[]}
 */
function splitList(val) {
  if (!val) return [];
  return val
    .split(/[\n,]+/)
    .map((s) => s.trim())
    .filter(Boolean);
}

/**
 * Generates a complete, professional README.md markdown string.
 * @param {Object} formData - The form values
 * @param {string} projectType - Selected project type
 * @returns {string} Complete markdown content
 */
export function generateReadme(formData, projectType) {
  const name = safe(formData.projectName) || 'My Awesome Project';
  const description = safe(formData.description) || 'A well-crafted software project.';
  const techStack = safe(formData.techStack);
  const featuresRaw = safe(formData.features);
  const installCmd = safe(formData.installCommand) || 'npm install';
  const usageInstructions = safe(formData.usageInstructions);
  const authorName = safe(formData.authorName) || 'Author';
  const githubUrl = safe(formData.githubUrl);
  const license = safe(formData.license) || 'MIT';
  const type = safe(projectType) || 'Other';

  const features = splitList(featuresRaw);
  const techStackItems = splitList(techStack);

  const licenseBadge = LICENSE_BADGES[license] || '';
  const typeBadge = PROJECT_TYPE_BADGES[type] || '';
  const folderStructure = PROJECT_TYPE_FOLDER_STRUCTURES[type] || PROJECT_TYPE_FOLDER_STRUCTURES.Other;

  // Build features section
  const featuresSection =
    features.length > 0
      ? features.map((f) => `- ✅ ${f}`).join('\n')
      : '- ✅ Core functionality implemented\n- ✅ Clean and maintainable codebase\n- ✅ Responsive design';

  // Build tech stack section
  const techStackSection =
    techStackItems.length > 0
      ? techStackItems.map((t) => `- **${t}**`).join('\n')
      : `- **${type}**\n- See package.json for full dependencies`;

  // Build usage section
  const usageSection = usageInstructions
    ? usageInstructions
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean)
        .join('\n')
    : `# Run the development server\n${getRunCommand(type)}\n\n# Build for production\n${getBuildCommand(type)}`;

  // Build GitHub profile link
  const githubProfileLink = githubUrl
    ? `[${authorName}](${githubUrl})`
    : authorName;

  const repoLink = githubUrl ? `\n\nProject Link: [${githubUrl}](${githubUrl})` : '';

  // Build contributing section based on whether we have a GitHub URL
  const contributingSection = githubUrl
    ? `Contributions are always welcome! Here's how to get started:

1. Fork the project
2. Create your feature branch (\`git checkout -b feature/AmazingFeature\`)
3. Commit your changes (\`git commit -m 'Add some AmazingFeature'\`)
4. Push to the branch (\`git push origin feature/AmazingFeature\`)
5. Open a Pull Request at [${githubUrl}](${githubUrl})`
    : `Contributions are always welcome! Here's how to get started:

1. Fork the project
2. Create your feature branch (\`git checkout -b feature/AmazingFeature\`)
3. Commit your changes (\`git commit -m 'Add some AmazingFeature'\`)
4. Push to the branch (\`git push origin feature/AmazingFeature\`)
5. Open a Pull Request`;

  const badges = [typeBadge, licenseBadge].filter(Boolean).join(' ');

  return `# ${name}

${badges ? badges + '\n' : ''}
> ${description}

## 📋 Table of Contents

- [About](#about)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Installation](#installation)
- [Usage](#usage)
- [Project Structure](#project-structure)
- [Contributing](#contributing)
- [License](#license)
- [Author](#author)

---

## 📖 About

${description}

This project was built to solve real-world challenges with a clean, efficient, and maintainable codebase. It follows best practices and is designed with scalability in mind.

---

## ✨ Features

${featuresSection}

---

## 🛠️ Tech Stack

${techStackSection}

---

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed on your system:

${getPrerequisites(type)}

### Installation

1. **Clone the repository**

\`\`\`bash
git clone ${githubUrl || `https://github.com/username/${name.toLowerCase().replace(/\s+/g, '-')}`}
cd ${name.toLowerCase().replace(/\s+/g, '-')}
\`\`\`

2. **Install dependencies**

\`\`\`bash
${installCmd}
\`\`\`

3. **Configure environment** *(if applicable)*

\`\`\`bash
cp .env.example .env
# Edit .env with your configuration
\`\`\`

---

## 💻 Usage

\`\`\`bash
${usageSection}
\`\`\`

---

## 📁 Project Structure

${folderStructure}

---

## 🤝 Contributing

${contributingSection}

Please read our [Contributing Guidelines](CONTRIBUTING.md) before submitting a pull request.

---

## 📄 License

This project is licensed under the **${license} License**.${licenseBadge ? '\n\n' + licenseBadge : ''}

See the [LICENSE](LICENSE) file for details.

---

## 👤 Author

**${authorName}**${repoLink}

${githubUrl ? `- GitHub: [@${authorName.replace(/\s+/g, '')}](${githubUrl})` : `- GitHub: @${authorName.replace(/\s+/g, '')}`}

---

## ⭐ Show Your Support

Give a ⭐ if this project helped you!

---

*Generated with [AI README Pro](https://github.com) — Professional README Generator*
`;
}

/**
 * Returns install prerequisites based on project type
 */
function getPrerequisites(type) {
  const prereqs = {
    React: '- [Node.js](https://nodejs.org/) (v16 or higher)\n- npm or yarn',
    Vite: '- [Node.js](https://nodejs.org/) (v16 or higher)\n- npm or yarn',
    MERN: '- [Node.js](https://nodejs.org/) (v16 or higher)\n- [MongoDB](https://www.mongodb.com/) (local or Atlas)\n- npm or yarn',
    'Next.js': '- [Node.js](https://nodejs.org/) (v18 or higher)\n- npm or yarn',
    'Node.js': '- [Node.js](https://nodejs.org/) (v16 or higher)\n- npm or yarn',
    Python: '- [Python](https://www.python.org/) (v3.8 or higher)\n- pip',
    Java: '- [Java](https://www.java.com/) (JDK 11 or higher)\n- Maven or Gradle',
    'Spring Boot': '- [Java](https://www.java.com/) (JDK 17 or higher)\n- [Maven](https://maven.apache.org/) or [Gradle](https://gradle.org/)',
    'Full Stack': '- [Node.js](https://nodejs.org/) (v16 or higher)\n- [Docker](https://www.docker.com/) (optional)\n- npm or yarn',
    Other: '- Check the documentation for prerequisites',
  };
  return prereqs[type] || prereqs.Other;
}

/**
 * Returns a run command based on project type
 */
function getRunCommand(type) {
  const cmds = {
    React: 'npm run dev',
    Vite: 'npm run dev',
    MERN: 'npm run dev',
    'Next.js': 'npm run dev',
    'Node.js': 'npm start',
    Python: 'python src/main.py',
    Java: 'mvn spring-boot:run',
    'Spring Boot': 'mvn spring-boot:run',
    'Full Stack': 'npm run dev',
    Other: 'npm start',
  };
  return cmds[type] || cmds.Other;
}

/**
 * Returns a build command based on project type
 */
function getBuildCommand(type) {
  const cmds = {
    React: 'npm run build',
    Vite: 'npm run build',
    MERN: 'npm run build',
    'Next.js': 'npm run build',
    'Node.js': 'npm run build',
    Python: 'pip install -r requirements.txt',
    Java: 'mvn package',
    'Spring Boot': 'mvn package -DskipTests',
    'Full Stack': 'npm run build',
    Other: 'npm run build',
  };
  return cmds[type] || cmds.Other;
}
