document.addEventListener("DOMContentLoaded", loadTableData);

// Popup functionality
function showPopup(title, message) {
    document.getElementById('popupTitle').textContent = title;
    document.getElementById('popupMessage').textContent = message;
    document.getElementById('popupModal').style.display = 'block';
    document.getElementById('overlay').style.display = 'block';
}

function hidePopup() {
    document.getElementById('popupModal').style.display = 'none';
    document.getElementById('overlay').style.display = 'none';
}

// Close popup when clicking close button or OK button
document.addEventListener("DOMContentLoaded", function() {
    document.querySelector('.close-btn').addEventListener('click', hidePopup);
    document.getElementById('popupOkBtn').addEventListener('click', hidePopup);
    
    // Close popup when clicking overlay
    document.getElementById('overlay').addEventListener('click', hidePopup);
});

document.getElementById("userForm").addEventListener("submit", function(event) {
    event.preventDefault(); // Form submit hone se rokna
    
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value;
    let number = document.getElementById("number").value;

    let nameError = document.getElementById("nameError");
    let emailError = document.getElementById("emailError");

    nameError.textContent = "";
    emailError.textContent = "";

    let isValid = true;

    // **1. Name Validation (Only alphabets, min 3 characters)**
    let nameRegex = /^[A-Za-z\s]{3,}$/;
    if (!nameRegex.test(name)) {
        nameError.textContent = "Invalid name (Min 3 letters, only alphabets)";
        isValid = false;
    }

    // **2. Email Validation (Standard email format)**
    let emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(email)) {
        emailError.textContent = "Invalid email format";
        isValid = false;
    }

    // **3. Check for Duplicate Data (Name, Email, and Number)**
    if (isValid) {
        let users = JSON.parse(localStorage.getItem("users")) || [];
        
        // Check for duplicate name
        let isNameDuplicate = users.some(user => user.name.toLowerCase() === name.toLowerCase());
        if (isNameDuplicate) {
            showPopup("Duplicate Name", "This name is already registered. Please use a different name.");
            return;
        }
        
        // Check for duplicate email
        let isEmailDuplicate = users.some(user => user.email.toLowerCase() === email.toLowerCase());
        if (isEmailDuplicate) {
            showPopup("Duplicate Email", "This email address is already registered. Please use a different email.");
            return;
        }
        
        // Check for duplicate number
        let isNumberDuplicate = users.some(user => user.number === number);
        if (isNumberDuplicate) {
            showPopup("Duplicate Number", "This phone number is already registered. Please use a different number.");
            return;
        }
    }

    // **Save Data to Local Storage if Valid**
    if (isValid) {
        let users = JSON.parse(localStorage.getItem("users")) || [];
        users.push({ name, email, password, number });
        localStorage.setItem("users", JSON.stringify(users));
        
        showPopup("Success", "Form submitted successfully!");
        document.getElementById("userForm").reset();
        loadTableData();
    }
});

function loadTableData() {
    let users = JSON.parse(localStorage.getItem("users")) || [];
    let tableBody = document.querySelector("#dataTable tbody");
    tableBody.innerHTML = ""; // Table ko clear karna

    users.forEach((user, index) => {
        let row = document.createElement("tr");
        row.innerHTML = `
            <td>${user.name}</td>
            <td>${user.email}</td>
            <td class="password-cell" onclick="togglePassword(${index})" style="cursor: pointer;" title="Click to show/hide password">
                <span class="password-display" id="password-${index}">${'*'.repeat(user.password.length)}</span>
                <span class="password-actual" id="actual-${index}" style="display: none;">${user.password}</span>
            </td>
            <td>${user.number}</td>
            <td><button class="delete-btn" onclick="deleteUser(${index})">Delete</button></td>
        `;
        tableBody.appendChild(row);
    });
}

// Function to toggle password visibility
function togglePassword(index) {
    const passwordDisplay = document.getElementById(`password-${index}`);
    const passwordActual = document.getElementById(`actual-${index}`);
    
    if (passwordDisplay.style.display !== 'none') {
        // Show actual password
        passwordDisplay.style.display = 'none';
        passwordActual.style.display = 'inline';
        passwordActual.style.color = '#4CAF50';
        passwordActual.style.fontWeight = 'bold';
    } else {
        // Hide actual password, show asterisks
        passwordActual.style.display = 'none';
        passwordDisplay.style.display = 'inline';
    }
}

function deleteUser(index) {
    let users = JSON.parse(localStorage.getItem("users")) || [];
    users.splice(index, 1); // User ko list se hatao
    localStorage.setItem("users", JSON.stringify(users));
    loadTableData(); // Table ko update karo
}
