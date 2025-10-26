let bookmarks = JSON.parse(localStorage.getItem("bookmarks")) || [];

function displayBookmarks() {
  const tbody = document.getElementById("tableBody");
  tbody.innerHTML = "";

  bookmarks.forEach((bookmark, index) => {
    tbody.innerHTML += `
      <tr>
        <td>${index + 1}</td>
        <td>${bookmark.name}</td>
        <td>
          <button class="visit-btn" onclick="visitBookmark('${bookmark.url}')">
            <i class="fa-solid fa-eye"></i> Visit
          </button>
        </td>
        <td>
          <button class="delete-btn" onclick="deleteBookmark(${index})">
            <i class="fa-solid fa-trash"></i> Delete
          </button>
        </td>
      </tr>
    `;
  });
}

function isValidURL(url) {
  const pattern = /^(https?:\/\/)([\w\-]+\.)+[\w\-]{2,}(\/.*)?$/;
  return pattern.test(url);
}

function addBookmark() {
  const nameInput = document.getElementById("bookmarkName");
  const urlInput = document.getElementById("bookmarkURL");

  const name = nameInput.value.trim();
  const url = urlInput.value.trim();

  if (name.length < 3) {
    nameInput.style.borderColor = "red";
    alert("⚠️ Site name must be at least 3 characters.");
    return;
  }

  if (!isValidURL(url)) {
    urlInput.style.borderColor = "red";
    alert("⚠️ Please enter a valid URL starting with http or https.");
    return;
  }

  bookmarks.push({ name, url });
  localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
  displayBookmarks();

  nameInput.value = "";
  urlInput.value = "";
  resetInputs();
}

function visitBookmark(url) {
  window.open(url, "_blank");
}

function deleteBookmark(index) {
  bookmarks.splice(index, 1);
  localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
  displayBookmarks();
}

function resetInputs() {
  document.querySelectorAll("input").forEach(input => {
    input.style.borderColor = "#ccc";
  });
  document.querySelectorAll(".icon").forEach(icon => {
    icon.style.display = "none";
  });
}
const nameInput = document.getElementById("bookmarkName");
const urlInput = document.getElementById("bookmarkURL");
const nameIcon = document.getElementById("nameIcon");
const urlIcon = document.getElementById("urlIcon");

nameInput.addEventListener("input", () => {
  const len = nameInput.value.trim().length;
  if (len < 3) {
    nameInput.style.borderColor = "red";
    nameIcon.className = "fa-solid fa-circle-xmark icon";
    nameIcon.style.color = "red";
    nameIcon.style.display = "block";
  } else {
    nameInput.style.borderColor = "green";
    nameIcon.className = "fa-solid fa-circle-check icon";
    nameIcon.style.color = "green";
    nameIcon.style.display = "block";
  }
});

urlInput.addEventListener("input", () => {
  const url = urlInput.value.trim();
  if (!isValidURL(url)) {
    urlInput.style.borderColor = "red";
    urlIcon.className = "fa-solid fa-circle-xmark icon";
    urlIcon.style.color = "red";
    urlIcon.style.display = "block";
  } else {
    urlInput.style.borderColor = "green";
    urlIcon.className = "fa-solid fa-circle-check icon";
    urlIcon.style.color = "green";
    urlIcon.style.display = "block";
  }
});

document.getElementById("submitBtn").addEventListener("click", addBookmark);

displayBookmarks();
