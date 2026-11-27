<div align="center">

# 🎓 Greenfield Institute

### A modern, responsive college website built with HTML, CSS & JavaScript

<p>
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript" />
  <img src="https://img.shields.io/badge/Responsive-Design-2ea44f?style=for-the-badge" alt="Responsive design" />
</p>

*A front-end website concept for a fictional technology institute, designed to present its courses, campus, student life and contact information in one place.*

</div>

---

## ✨ About the Project

**Greenfield Institute** is a multi-page college website developed as a web-development project. It gives visitors a simple way to explore the institute, browse academic programmes, learn about campus facilities and clubs, and view contact information.

The project uses core web technologies—no frontend framework or package installation is required.

## 🚀 Features

| Feature | What it does |
|:--|:--|
| 🏠 **Home** | Introduces the institute, highlights announcements and presents a sample admission process. |
| 🏛️ **About** | Shares the institute's story, vision, mission, values and departments. |
| 📚 **Courses** | Displays academic programmes and a sample Information Technology semester plan. |
| 🔎 **Course search** | Filters the displayed course cards as the visitor types. |
| 🌳 **Campus life** | Showcases facilities, student clubs and yearly events. |
| ✉️ **Contact** | Provides contact information, FAQs and a demo enquiry form. |
| 📱 **Responsive navigation** | Uses a collapsible navigation menu on smaller screens. |

## 🧰 Built With

- **HTML5** — semantic page structure and content
- **CSS3** — styling, layouts, cards and responsive behaviour
- **Vanilla JavaScript** — mobile navigation, course filtering and demo form interaction

## 📁 Project Structure

```text
college-site/
├── index.html       # Home page
├── about.html       # About the institute
├── courses.html     # Academic programmes and course search
├── campus.html      # Campus facilities, clubs and events
├── contact.html     # Contact details, FAQs and demo form
├── style.css        # Shared styling and responsive layout
├── script.js        # Interactive functionality
└── README.md        # Project documentation
```

## ⚡ Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Edge or Safari)
- [Python](https://www.python.org/) is optional; it is only needed for the local-server method below

### Run the project

**Option 1 — Open directly**

1. Download or clone this repository.
2. Open the project folder.
3. Double-click `index.html` or open it in your browser.

**Option 2 — Run a local server**

From the project directory, run:

```bash
python -m http.server 8000
```

Open **http://localhost:8000** in your browser.

## ⚙️ How It Works

<details>
<summary><strong>📱 Responsive navigation</strong></summary>

All five pages share the same navigation structure and load the common stylesheet and JavaScript file. At viewport widths of 700px or less, the menu button toggles the navigation links.

</details>

<details>
<summary><strong>🔎 Course search</strong></summary>

The search field on `courses.html` filters the course cards already present on the page by matching the visitor's input against their text.

</details>

<details>
<summary><strong>✉️ Enquiry form</strong></summary>

The contact form uses browser-native required-field validation. Its JavaScript handler prevents a normal submission, displays a demo confirmation message and resets the form.

</details>

## 🌐 Deployment

This is a static website and can be hosted on a static web host or a configured web server. The project content refers to Apache on Amazon EC2 as a possible hosting environment; however, this repository does **not** include EC2 provisioning, Apache configuration or automated deployment scripts.

## ⚠️ Current Limitations

- Greenfield Institute and the programmes, facilities, events and announcements shown are fictional sample content.
- The enquiry form is a **front-end demonstration**; it does not send or store submissions.
- There is no database, authentication system, content-management system or backend API.
- Course search filters only the cards loaded on the page; it does not search a remote database.

## 🔮 Future Improvements

- [ ] Connect the enquiry form to a backend and database.
- [ ] Add server-based form submission and response handling.
- [ ] Create detailed pages for individual programmes.
- [ ] Improve accessibility with further keyboard and screen-reader testing.
- [ ] Add automated tests and a deployment workflow.

## 👨‍💻 Author

**Tanishq Sharma**  
B.Tech — Computer Science & Engineering (CC + AI)

---

<div align="center">

**If you found this project useful, consider giving the repository a ⭐**

<sub>Made as a student web-development project · Greenfield Institute is a fictional institution.</sub>

</div>
