# Derrick Mugisha – Portfolio V1

[![Live Site](https://res.cloudinary.com/dvl1iht4u/image/upload/v1752015956/Screenshot_2025-07-09_010404_sqcu7s.png)](https://derrickmugisha.vercel.app)
[![GitHub Repo](https://img.shields.io/badge/GitHub-Repo-black?style=for-the-badge&logo=github)](https://github.com/Derrick-MUGISHA/portfolio-V1)

> A modern, fully responsive portfolio website built with **Next.js**, **TypeScript**, and **Tailwind CSS**.  
> Showcasing my projects, skills, and professional experience as a full-stack developer.

---

## 🌐 Live Demo

🔗 **Visit here**: [https://derrickmugisha.vercel.app](https://derrickmugisha.vercel.app)

---

## 🖼️ Screenshots

### 🏠 Home Page

![Home Page](https://res.cloudinary.com/dvl1iht4u/image/upload/v1752015956/Screenshot_2025-07-09_010404_sqcu7s.png)

### 📂 Projects Section

![Projects](./public/screenshots/projects.png)

### 📱 Responsive Design

![Mobile View](./public/screenshots/mobile.png)

> 📸 _All screenshots are located in the `/public/screenshots` folder._

---

## 🚀 Tech Stack

- **Framework**: [Next.js](https://nextjs.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Package Manager**: [PNPM](https://pnpm.io/)
- **Deployment**: [Vercel](https://vercel.com/)
- **Version Control**: Git + GitHub

---

## 📁 Folder Structure

```

portfolio-site/
├── app/                  # Next.js App Router structure
├── components/           # Reusable UI components
├── hooks/                # Custom React hooks
├── lib/                  # Utility functions
├── public/               # Static assets (images, screenshots, etc.)
│   └── screenshots/      # 📸 UI preview images
├── styles/               # Global CSS and Tailwind configurations
├── types/                # TypeScript types
├── .env                  # Environment variables
├── package.json          # Project config and dependencies
└── tailwind.config.mts    # Tailwind configuration

```

---

## 🧰 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Derrick-MUGISHA/portfolio-V1.git
cd portfolio-V1
```

### 2. Install dependencies

```bash
pnpm install
```

### 3. Run the development server

```bash
pnpm dev
```

Visit `http://localhost:3000` to view it in the browser.

### Run with Docker

The image uses Next.js standalone output: a small Node server with only the files it needs, running as a non-root user. Values are read from `.env`, which is never copied into the image.

```bash
# production build, served on http://localhost:3000
docker compose up --build -d

# use another port
APP_PORT=8080 docker compose up --build -d

# development with hot reload on http://localhost:3001
docker compose --profile dev watch
```

Stop everything with `docker compose --profile dev down`.

---

## 📜 Scripts

| Command      | Description               |
| ------------ | ------------------------- |
| `pnpm dev`   | Start development server  |
| `pnpm build` | Build for production      |
| `pnpm start` | Run production server     |
| `pnpm lint`  | Lint codebase (if set up) |

---

## 🔐 Security

For any security-related issues, please refer to [`SECURITY.md`](./SECURITY.md).

---

## 📄 License

This project is licensed under the **MIT License**. See the [`LICENSE`](./LICENSE) file for more information.

---

## 🙋‍♂️ About Me

I'm **Derrick Mugisha**, a passionate software engineer focused on building clean, fast, and accessible web applications.

- 💼 Portfolio: [derrickmugisha.vercel.app](https://derrickmugisha.vercel.app)
- 🐙 GitHub: [@Derrick-MUGISHA](https://github.com/Derrick-MUGISHA)
- 📫 Email: `derrickmugisha169@gmail.com`

---

## ✨ Contributions

Pull requests, suggestions, or improvements are welcome! Feel free to fork and contribute.

### **How to Use This on GitHub:**

1. **Upload Screenshots**:  
   Add your screenshots (e.g., `home.png`, `projects.png`, `mobile.png`) to the `public/screenshots/` directory in your repo.

2. **Replace Placeholder Paths**:  
   Ensure that the image paths like `./public/screenshots/home.png` correspond to the location where you've uploaded your screenshots.

3. **Commit Changes**:  
   After adding the screenshots and updating the README file, run the following commands to commit and push your changes:

```bash
   git add .
   git commit -m "Add updated README with screenshots"
   git push origin master
```
