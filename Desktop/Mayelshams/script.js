// Shared navigation

const navigation = `
  <header>
    <div class="container">
      <nav>
        <a href="index.html" class="logo">May <span>ElShams</span></a>

        <ul class="nav-links">
          <li><a href="index.html">Home</a></li>
          <li><a href="audiobooks.html">Audiobooks</a></li>
          <li><a href="music.html">Music</a></li>
          <li><a href="film.html">Film</a></li>
          <li><a href="advertising.html">Advertising</a></li>
          <li><a href="index.html#experience">Experience</a></li>
        </ul>

        <a href="index.html#contact" class="nav-contact">Let's talk</a>
      </nav>
    </div>
  </header>
`;


// Shared timeline template for projects that use the same stages.
// A stage only appears on the site once its description is filled in.
// To give one project its own timeline, copy this list into that project.

const timelineTemplate = [
  {
    title: "Project Brief",
    description: "" // Describe the initial brief, the client's vision, the goals and what the project required.
  },
  {
    title: "Research & Inspiration",
    description: "" // Explain your research, musical references, mood boards, instruments and creative inspiration.
  },
  {
    title: "Composition",
    description: "" // Describe how you developed the melodies, harmonies, themes and main musical ideas.
  },
  {
    title: "Production & Recording",
    description: "" // Add details about arrangement, recording, sound design, musicians and production.
  },
  {
    title: "Mixing & Mastering",
    description: "" // Explain how you refined the sound and prepared the final mix.
  },
  {
    title: "Final Delivery",
    description: "" // Describe the final revisions, delivery format and completed result.
  }
];


// Each project can have its own timeline

const projects = {

  audiobooks: [
    {
      category: "Audiobook · Macedonian Arts Council · 2026",
      title: "The Magic Snowman",
      description: `The 1987 story, remade for listening.<br>Sound design and production by May ElShams.`,

      // Small player beside the text, because the video is a still picture
      compact: true,

      media: `
        <div class="embed-container video-embed">
          <iframe
            src="https://www.youtube-nocookie.com/embed/ap5mraNm-DU"
            title="The Magic Snowman audiobook"
            loading="lazy"
            allow="encrypted-media; fullscreen; picture-in-picture"
            referrerpolicy="strict-origin-when-cross-origin"
            allowfullscreen>
          </iframe>
        </div>
      `,

      timeline: [
        {
          title: "Story & Brief",
          description: "" // Describe the book, its themes, the intended audience and the initial creative brief.
        },
        {
          title: "Musical Direction",
          description: "" // Explain how you chose the mood, instruments and musical atmosphere to support the story.
        },
        {
          title: "Composition",
          description: "" // Describe the creation of the audiobook's musical themes, introduction and transitions.
        },
        {
          title: "Production",
          description: "" // Add details about recording, editing, arranging and producing the music.
        },
        {
          title: "Final Delivery",
          description: "" // Describe the completed audio and how it was delivered.
        }
      ]
    }
  ],


  music: [
    {
      category: "Electronic Egyptian fusion",
      title: "Momken Bokra",
      description: `Falling, stalling and losing your place.<br>Written and produced by May ElShams.`,

      media: `
        <div class="embed-container spotify-embed">
          <iframe
            src="https://open.spotify.com/embed/album/3BRvLgOw7OjrrX9nCoyRUG?utm_source=generator"
            title="Momken Bokra on Spotify"
            loading="lazy"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture">
          </iframe>
        </div>
      `,

      timeline: timelineTemplate
    },

    {
      category: "Original release",
      title: "Cyclamen",
      description: `Betrayal, and someone slowly fading away.<br>Written and produced by May ElShams.`,

      media: `
        <div class="embed-container spotify-embed">
          <iframe
            src="https://open.spotify.com/embed/album/57lMoXEgA6oTzzCQcxEohS?utm_source=generator"
            title="Cyclamen on Spotify"
            loading="lazy"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture">
          </iframe>
        </div>
      `,

      timeline: timelineTemplate
    }
  ],


  film: [
    {
      category: "Trailer rescore",
      title: "The Batman",
      description: `<strong>Trailer Cue: Dark Suspense.</strong> Tension-driven music with careful pacing, featuring low strings, subtle percussion, and eerie textures to heighten suspense and emotional tension.`,

      media: `
        <div class="embed-container video-embed">
          <iframe
            src="https://www.youtube-nocookie.com/embed/N0PbmuwyxQ4"
            title="The Batman trailer, rescored"
            loading="lazy"
            referrerpolicy="strict-origin-when-cross-origin"
            allowfullscreen>
          </iframe>
        </div>
      `,

      timeline: timelineTemplate
    },

    {
      category: "Trailer rescore",
      title: "1917",
      description: `<strong>Trailer Cue: Urgency &amp; Momentum.</strong> Rhythmic score supporting continuous motion and intensity, featuring driving percussion, fast string motifs, and a sense of relentless forward motion.`,

      media: `
        <div class="embed-container video-embed">
          <iframe
            src="https://www.youtube-nocookie.com/embed/i8xAoPokhYY"
            title="1917 trailer, rescored"
            loading="lazy"
            referrerpolicy="strict-origin-when-cross-origin"
            allowfullscreen>
          </iframe>
        </div>
      `,

      timeline: timelineTemplate
    }
  ],


  advertising: []

};


// Build the expandable timeline for each project

function createTimeline(stages, projectIndex) {

  stages = (stages || []).filter(stage => stage.description);

  if (stages.length === 0) return "";

  return `
    <div class="timeline-section">

      <h3 class="timeline-heading">Behind the Project</h3>

      <p class="timeline-intro">
        Explore the creative journey behind this project.
        Select a stage to read more.
      </p>

      ${stages.map((stage, index) => {

        const id = `timeline-${projectIndex}-${index}`;

        return `
          <div class="timeline-item">

            <button
              class="timeline-toggle"
              type="button"
              aria-expanded="false"
              aria-controls="${id}">

              <span class="timeline-label">

                <span class="stage-number">
                  ${String(index + 1).padStart(2, "0")}
                </span>

                <span class="stage-title">
                  ${stage.title}
                </span>

              </span>

              <span class="timeline-arrow" aria-hidden="true">⌄</span>

            </button>

            <div class="timeline-content" id="${id}" hidden>
              <p>${stage.description}</p>

              ${stage.image ? `
                <img
                  src="${stage.image}"
                  alt="${stage.title}"
                  loading="lazy">
              ` : ""}

            </div>

          </div>
        `;

      }).join("")}

    </div>
  `;
}


// Render projects on their category pages

function renderProjects() {

  const projectContainer = document.querySelector("#project-list");

  if (!projectContainer) return;

  const category = document.body.dataset.page;
  const categoryProjects = projects[category] || [];

  if (categoryProjects.length === 0) {

    projectContainer.innerHTML = `
      <div class="empty-state">
        <h2>Nothing here yet.</h2>
        <p><a href="index.html#contact">Yours could be first.</a></p>
      </div>
    `;

    return;
  }

  projectContainer.innerHTML = categoryProjects.map((project, index) => `

    <article class="project${project.compact ? " project-compact" : ""}">

      ${project.media ? `<div class="project-media">${project.media}</div>` : ""}

      <div class="project-info">

        <p class="project-category">${project.category}</p>

        <h2>${project.title}</h2>

        <p>${project.description}</p>

      </div>

      ${createTimeline(project.timeline || timelineTemplate, index)}

    </article>

  `).join("");

}


// Expand or collapse a timeline stage

document.addEventListener("click", function(event) {

  const button = event.target.closest(".timeline-toggle");

  if (!button) return;

  const contentId = button.getAttribute("aria-controls");
  const content = document.getElementById(contentId);

  if (!content) return;

  const isExpanded = button.getAttribute("aria-expanded") === "true";

  button.setAttribute("aria-expanded", String(!isExpanded));

  content.hidden = isExpanded;

});


// Insert shared navigation and render the page

document.addEventListener("DOMContentLoaded", function() {

  const headerPlaceholder = document.querySelector("#site-header");

  if (headerPlaceholder) {

    headerPlaceholder.innerHTML = navigation;

    const currentPage = document.body.dataset.page;

    document.querySelectorAll(".nav-links a").forEach(link => {

      const fileName = link.getAttribute("href").split("#")[0];

      if (fileName === `${currentPage}.html`) {
        link.classList.add("active");
      }

    });

  }

  renderProjects();

});