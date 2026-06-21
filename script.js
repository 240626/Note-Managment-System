const titleInput = document.getElementById('note-title');
const contentInput = document.getElementById('note-content');
const saveBtn = document.getElementById('save-btn');
const notesList = document.getElementById('notes-list');

let notes = JSON.parse(localStorage.getItem('my_notes')) || [];
let editIndex = null;

function displayNotes() {
    notesList.innerHTML = "";
    notes.forEach((note, index) => {
        const card = document.createElement('div');
        card.classList.add('note-card');
        card.innerHTML = `
            <div>
                <h3>${note.title}</h3>
                <p>${note.content}</p>
            </div>
            <div class="note-actions">
                <button class="edit-btn" onclick="editNote(${index})">Edit</button>
                <button class="delete-btn" onclick="deleteNote(${index})">Delete</button>
            </div>
        `;
        notesList.appendChild(card);
    });
}

saveBtn.addEventListener('click', () => {
    const title = titleInput.value.trim();
    const content = contentInput.value.trim();

    if (!title || !content) {
        alert("Please fill in both fields!");
        return;
    }

    const noteData = { title, content };

    if (editIndex === null) {
        notes.push(noteData);
    } else {
        notes[editIndex] = noteData;
        editIndex = null;
        saveBtn.textContent = "Add Note";
        saveBtn.style.backgroundColor = "#4cd137";
    }

    localStorage.setItem('my_notes', JSON.stringify(notes));
    titleInput.value = "";
    contentInput.value = "";
    displayNotes();
});

function deleteNote(index) {
    notes.splice(index, 1);
    localStorage.setItem('my_notes', JSON.stringify(notes));
    displayNotes();
}

function editNote(index) {
    titleInput.value = notes[index].title;
    contentInput.value = notes[index].content;
    editIndex = index;
    saveBtn.textContent = "Update Note";
    saveBtn.style.backgroundColor = "#00a8ff";
}

displayNotes();