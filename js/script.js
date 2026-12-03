/* --- dark mode toggle (now using class only) --- */
const toggleBtn = document.getElementById('darkToggle');

toggleBtn.addEventListener('click', () => {
    // just flip the class on body
    document.body.classList.toggle('dark-mode');

    // update button text
    if (document.body.classList.contains('dark-mode')) {
        toggleBtn.textContent = 'Light Mode';
    } else {
        toggleBtn.textContent = 'Dark Mode';
    }
});


/* --- form handling (same logic, just cleaned notes) --- */

// get form + output area
const myForm = document.getElementById('projectForm');
const displayArea = document.getElementById('formDataOutput');

// Build a line with a bold label without treating user input as HTML.
function addLine(parent, label, value) {
    const p = document.createElement("p");
    const strong = document.createElement("strong");
    strong.textContent = label + ":";
    p.appendChild(strong);
    p.appendChild(document.createTextNode(" " + value));
    parent.appendChild(p);
}

// only run form logic if the form exists (so index/gallery don't error)
if (myForm) {

    myForm.addEventListener('submit', function (event) {
        event.preventDefault(); // stop refresh

        // collect inputs
        const name = document.getElementById('userName').value;
        const email = document.getElementById('userEmail').value;
        const date = document.getElementById('userDate').value;
        const experience = document.getElementById('userExperience').value;
        const updates = document.getElementById('userUpdates').checked ? "Yes" : "No";

        // clear old output and write the submitted values as text, not HTML
        displayArea.textContent = "";
        addLine(displayArea, "Name", name);
        addLine(displayArea, "Email", email);
        addLine(displayArea, "Birthday", date);
        addLine(displayArea, "Experience", experience + " years");
        addLine(displayArea, "Newsletter", updates);

        // reset form
        myForm.reset();
    });
}