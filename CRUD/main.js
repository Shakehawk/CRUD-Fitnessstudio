const listGroup = document.getElementById('list-group')
const urlAPI = 'https://jsonplaceholder.typicode.com/users'
let users = [];
async function loadUsers(){
    const response = await fetch(urlAPI)
    return response.json();
}

/* fetch(urlAPI).then(response => response.json())
.then((data) => data.forEach(element => {
    let listItem = document.createElement('li')
    listItem.setAttribute('class', 'list-item')
    listItem.innerHTML = `ID: ${element.id} Name: ${element.name} Username: ${element.username}
    <button class="btn btn-danger" onclick="deleteUser(${element.id})">Löschen
    <button class="btn btn-info">Bearbeiten`
    listGroup.appendChild(listItem)
})); */

function renderUsersList(){
    users.forEach(element =>{
        let listItem = document.createElement("li");
        listItem.setAttribute("class", "list-item");
            listItem.setAttribute("class", "list-item")
    listItem.innerHTML = `ID: ${element.id} Name: ${element.name}
    <button class="btn btn-danger" onclick="deleteUser(${element.id})">Löschen</button>
    <button class="btn btn-info" onclick="findUpdateUser(${element.id})">Bearbeiten</button>`;
    listGroup.appendChild(listItem);
        
    });
}

async function init() {
    if (!loadUsersFromLocal()) {
        users = await loadUsers();
        saveUsersToLocal();
    }
    renderUsersList();
}


function deleteUser(id) {
    if(confirm("Möchtest du das Mitglied wirklich Löschen?")) {
    const deletedUser = users.find((user) => user.id === id);
    users = users.filter(user => user.id !== deletedUser.id);
    listGroup.innerHTML = "";
    renderUsersList();
 }
}


function addMember(event) {
    event.preventDefault();
    const newNameInputfieldValue = document.getElementById(
        "new-member-name-field"
    ).value;

    const newMember = {
        id: users.length +1,
        name: newNameInputfieldValue,
    };
    users.push(newMember);
    listGroup.innerHTML =""
    renderUsersList();
}
    

function findUpdateUser(id) {
    const updateSection = document.getElementById("update-section");
    updateSection.classList.remove("d-none");

    const user = users.find(user => user.id === id);

    document.getElementById("id-field").value = user.id;
    document.getElementById("name-field").value = user.name || "";
    document.getElementById("username-field").value = user.username || "";
    document.getElementById("email-field").value = user.email || "";
    document.getElementById("phone-field").value = user.phone || "";
    document.getElementById("website-field").value = user.website || "";

    updateSection.scrollIntoView({ behavior: "smooth" });
}


function updateUser(event) {
    event.preventDefault();

    const id = +document.getElementById("id-field").value;

    users = users.map(user => {
        if (user.id === id) {
            return {
                ...user,
                name: document.getElementById("name-field").value,
                username: document.getElementById("username-field").value,
                email: document.getElementById("email-field").value,
                phone: document.getElementById("phone-field").value,
                website: document.getElementById("website-field").value,
            };
        }
        return user;
    });

    cancelEdit();
    renderUsersList();
}

function cancelEdit() {
    document.getElementById("update-section").classList.add("d-none");

    [
        "id-field",
        "name-field",
        "username-field",
        "email-field",
        "phone-field",
        "website-field"
    ].forEach(id => document.getElementById(id).value = "");
}

function saveUsersToLocal() {
    localStorage.setItem("users", JSON.stringify(users));
}

function loadUsersFromLocal() {
    const savedUsers = localStorage.getItem("users");
    if (savedUsers) {
        users = JSON.parse(savedUsers);
        return true;
    }
    return false;
}


function exportUsersAsJSON() {
    const dataStr = JSON.stringify(users, null, 2); 
    const blob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "users.json";
    a.click();

    URL.revokeObjectURL(url);
}





init();
