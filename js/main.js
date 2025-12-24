let bookmarksList = [];
const bookmarksTable = document.querySelector("tbody");
const submitBtn = document.querySelector(".submit-btn");
const websiteName = document.querySelector("#websiteName");
const websiteUrl = document.querySelector("#websiteUrl");
let validBookmarks = ``;

if (localStorage.getItem("ourBookmarks") !== null) {
  bookmarksList = JSON.parse(localStorage.getItem("ourBookmarks"));
  displayBookmarks();
}

websiteName.addEventListener("input", function () {
  const websiteNameRegex = /^[A-Za-z0-9]{3,}$/;
  validateInput(websiteName, websiteNameRegex);
});

websiteUrl.addEventListener("input", function () {
  const websiteUrlRegex =
    /^(https?|ftp):\/\/((localhost|(\d{1,3}\.){3}\d{1,3}|\[[a-fA-F0-9:]+\]|([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}))(:(\d{1,5}))?(\/[^\s]*)?$/i;
  validateInput(websiteUrl, websiteUrlRegex);
});

function validateInput(input, regex) {
  let inputRegex = regex;
  if (inputRegex.test(input.value)) {
    input.classList.add("is-valid");
    input.classList.remove("is-invalid");
  } else {
    input.classList.add("is-invalid");
    input.classList.remove("is-valid");
  }
}

function isValidUrl(url) {
  if (
    websiteName.classList.contains("is-valid") &&
    websiteUrl.classList.contains("is-valid")
  ) {
    let enteredUrl = new URL(url);
    let bookmark = {
      bookmarkName: websiteName.value,
      bookmarkUrl: enteredUrl.href,
    };
    bookmarksList.push(bookmark);
    localStorage.setItem("ourBookmarks", JSON.stringify(bookmarksList));
    for (let i = bookmarksList.length - 1; i < bookmarksList.length; i++) {
      validBookmarks += `
                        <tr>
                            <td>${i + 1}</td>
                            <td>${bookmarksList[i].bookmarkName}</td>
                            <td>
                              <a href="${
                                bookmarksList[i].bookmarkUrl
                              }" target="_blank" class="btn visit-btn">
                                <i class="fa-solid fa-eye me-1"></i>Visit
                              </a>
                            </td>
                            <td>
                              <button onclick="deleteBookmark(${i})" type="button" class="btn btn-danger delete-btn">
                                <i class="fa-solid fa-trash-can me-1"></i>Delete
                              </button>
                            </td>
                        </tr>
                     `;
    }
    bookmarksTable.innerHTML = validBookmarks;
    websiteName.value = null;
    websiteUrl.value = null;
    websiteName.classList.remove("is-valid");
    websiteUrl.classList.remove("is-valid");
  } else {
    const myModal = new bootstrap.Modal("#errorModal");
    myModal.show();
  }
}

function displayBookmarks() {
  for (let i = 0; i < bookmarksList.length; i++) {
    validBookmarks += `
                        <tr>
                            <td>${i + 1}</td>
                            <td>${bookmarksList[i].bookmarkName}</td>
                            <td>
                              <a href="${
                                bookmarksList[i].bookmarkUrl
                              }" target="_blank" class="btn visit-btn">
                                <i class="fa-solid fa-eye me-1"></i>Visit
                              </a>
                            </td>
                            <td>
                              <button onclick="deleteBookmark(${i})" type="button" class="btn btn-danger delete-btn">
                                <i class="fa-solid fa-trash-can me-1"></i>Delete
                              </button>
                            </td>
                        </tr>
                     `;
  }
  bookmarksTable.innerHTML = validBookmarks;
}

function deleteBookmark(id) {
  bookmarksList.splice(id, 1);
  localStorage.setItem("ourBookmarks", JSON.stringify(bookmarksList));
  validBookmarks = ``;
  displayBookmarks();
}

submitBtn.addEventListener("click", function () {
  isValidUrl(websiteUrl.value);
});
