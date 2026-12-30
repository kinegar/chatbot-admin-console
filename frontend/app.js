const links = document.querySelectorAll('.sidebar a');
const sections = document.querySelectorAll('.content section');

function removeActiveFromEveryLink() {
    links.forEach(link => {
        link.classList.remove("active");
    });
}

function removeActiveFromEverySection() {
    sections.forEach(section => {
        section.classList.remove("active");
    });
}


links.forEach(link => {
    link.addEventListener('click', (event) => {
        event.preventDefault();

        const target = link.dataset.target;
        console.log(target);

        removeActiveFromEveryLink();
        removeActiveFromEverySection();
        link.classList.add("active");
        document.getElementById(target).classList.add("active");
    });
});