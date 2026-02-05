const bars = document.getElementById("bars");
const nav = document.querySelector(".nav");

bars.addEventListener("click", function () {
  nav.classList.toggle("activeNav");
});

// Add/remove the 'scrolled' class based on scroll position
window.addEventListener('scroll', () => {
  const element = document.querySelector('.header');
  if (window.scrollY > 0) {
    element.classList.add('scrolled');
  } else {
    element.classList.remove('scrolled');
  }
});

// Or using data attribute
window.addEventListener('scroll', () => {
  const element = document.querySelector('.header');
  element.setAttribute('data-scrolled', window.scrollY > 0);
});

const projects = [
  {
    id: 1,
    name: "ModernUI Dashboard",
    image: "img/laptop1.png",
    note: "A fully responsive admin dashboard with dark/light mode, data visualization and advanced UI components",
  },
  {
    id: 2,
    name: "TravelVista App",
    image: "img/laptop2.png",
    note: "A fully responsive admin dashboard with dark/light mode, data visualization and advanced UI components",
  },
  {
    id: 3,
    name: "PortfolioX Builder",
    image: "img/laptop3.png",
    note: "A fully responsive admin dashboard with dark/light mode, data visualization and advanced UI components",
  },
  {
    id: 3,
    name: "PortfolioX Builder",
    image: "img/laptop3.png",
    note: "A fully responsive admin dashboard with dark/light mode, data visualization and advanced UI components",
  },
];

const container2 = document.querySelector(".container2");

function displayProducts() {
  container2.innerHTML = projects
    .map(
      (project) =>
        `<div class="box1">
          <img src="${project.image}" />
          <h3>${project.name}</h3>
          <p>
            ${project.note}
          </p>
          <a href="#">live Demo</a>
          <a href="#" id="viewCode">View code</a>
        </div>
        `
    )
    .join("");
}

displayProducts();

const clouds = [
  {
    id: 1,
    tagCloud: "HTML",
  },
  {
    id: 2,
    tagCloud: "CSS",
  },
  {
    id: 3,
    tagCloud: "JavaScript",
  },
  {
    id: 3,
    tagCloud: "BootStrap",
  },
  {
    id: 4,
    tagCloud: "ReactJS",
  },
];
const cloudContainer = document.querySelector(".cloudBox");

function displayClouds() {
  cloudContainer.innerHTML = clouds
    .map(
      (cloud) =>
        `
        <span class="tag-cloud">${cloud.tagCloud}</span>
        `
    )
    .join("");
}

displayClouds();

const skills = [
  {
    id: 1,
    code: "HTML",
    percentage: "95%",
  },
  {
    id: 2,
    code: "CSS",
    percentage: "90%",
  },
  {
    id: 3,
    code: "JavaScript",
    percentage: "80%",
  },
  {
    id: 4,
    code: "ReactJS",
    percentage: "70%",
  },
];

const skillBox = document.querySelector(".skill");
function displaySkills() {
  skillBox.innerHTML = skills
    .map(
      (skill) =>
        ` <div id="word">
              <p>${skill.code}</p>
              <p id="per">${skill.percentage}</p>
            </div>
            <div id="myProgress">
              <div id="myBar" style="width: ${skill.percentage}"></div>
            </div>
        `
    )
    .join("");
}
displaySkills();

const addSkills = [
  {
    id: 1,
    code: "BootStrap",
    percentage: "95%",
  },
  {
    id: 2,
    code: "Responsive Design",
    percentage: "90%",
  },
];

const addtional = document.querySelector(".additional");
function displayAddedSkills() {
  addtional.innerHTML = addSkills
    .map(
      (addSkill) =>
        ` <div id="word">
              <p>${addSkill.code}</p>
              <p id="per">${addSkill.percentage}</p>
            </div>
            <div id="myProgress">
              <div id="myBar" style="width: ${addSkill.percentage}"></div>
            </div>
        `
    )
    .join("");
}
displayAddedSkills();

const form = document.getElementById("form");
form.addEventListener("submit", (e) => {
  e.preventDefault();
});

scrollToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
};
const scrollToTopBtn = document.getElementById("scrollToTopBtn");
scrollToTopBtn.addEventListener("click", scrollToTop);

//form success
async function handleSubmit(event) {
  event.preventDefault();
  var status = document.getElementById("status");
  var data = new FormData(event.target);
  fetch(event.target.action, {
    method: form.method,
    body: data,
    headers: {
      Accept: "application/json",
    },
  })
    .then((response) => {
      if (response.ok) {
        status.classList.add("success");
        status.innerHTML = "Thanks for your submission!";
        form.reset();
      } else {
        response.json().then((data) => {
          if (Object.hasOwn(data, "errors")) {
            status.innerHTML = data["errors"]
              .map((error) => error["message"])
              .join(", ");
          } else {
            status.classList.add("error");
            status.innerHTML = "Oops! There was a problem submitting your form";
          }
        });
      }
    })
    .catch((error) => {
      status.innerHTML = "Oops! There was a problem submitting your form";
    });
}
form.addEventListener("submit", handleSubmit);
