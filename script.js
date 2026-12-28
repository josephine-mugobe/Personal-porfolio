
// SELECT NAVIGATION LINKS AND CONTENT SECTIONS

const navLinks = document.querySelectorAll(".navigation a");

const sections = document.querySelectorAll(
    ".content section"
);


// OBSERVE THE SECTIONS WHILE SCROLLING

const activeObserver = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            // Remove active class from all links
            navLinks.forEach((link) => {
                link.classList.remove("active");
            });

            // Find the navigation link for the visible section
            const activeLink = document.querySelector(
                `.navigation a[href="#${entry.target.id}"]`
            );

            // Highlight the corresponding link
            if (activeLink) {
                activeLink.classList.add("active");
            }
        }

    });

}, {
    rootMargin: "-20% 0px -65% 0px"
});


// OBSERVE EACH SECTION

sections.forEach((section) => {
    activeObserver.observe(section);
});


// ENABLE REVEAL ANIMATIONS

document.body.classList.add("js-enabled");

const revealObserver = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            entry.target.classList.add("is-visible");

            // Stop observing once the section appears
            revealObserver.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.15
});


// OBSERVE ALL CONTENT SECTIONS

sections.forEach((section) => {
    revealObserver.observe(section);
});


// PROJECT VIDEO CONTROLS

const projectVideos = document.querySelectorAll(
  "#projects video"
);

projectVideos.forEach((video) => {
  video.addEventListener("play", () => {
    projectVideos.forEach((otherVideo) => {
      if (otherVideo !== video) {
        otherVideo.pause();
      }
    });
  });
});
