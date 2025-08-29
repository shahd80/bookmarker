const bookmarkNameInput = document.getElementById("bookmarkName");
const websiteUrlInput = document.getElementById("websiteUrl");

const dataList = [];

function addWebsite() {
  if (validateName() && validateUrl()) {
    var Website = {
      name: bookmarkNameInput.value,
      Url: websiteUrlInput.value,
    };
    dataList.push(Website);
    displayData();
    clearData();
  } else {
    showErrorAlert();
  }
}

function clearData() {
  bookmarkNameInput.value = "";
  websiteUrlInput.value = "";
  bookmarkNameInput.classList.remove("is-valid", "is-invalid");
  websiteUrlInput.classList.remove("is-valid", "is-invalid");
}

function displayData() {
  let box = "";
  for (let i = 0; i < dataList.length; i++) {
    box += `
      <tr>
        <td>${i + 1}</td>
        <td>${dataList[i].name}</td>
        <td>
          <a href="${dataList[i].Url}" target="_blank" class="btn btn-visit ">
            <span class="icon-bg visit-bg"><i class="fa-solid fa-eye"></i></span>
            <span class="btn-label">Visit</span>
          </a>
        </td>
        <td>
          <button class="btn btn-delete" onclick="deleteWebsite(${i})">
            <span class="icon-bg delete-bg"><i class="fa-solid fa-trash-can"></i></span>
            <span class="btn-label">Delete</span>
          </button>
        </td>
      </tr>
    `;
  }
  document.getElementById("table-data").innerHTML = box;
}

function deleteWebsite(index) {
  dataList.splice(index, 1);
  displayData();
}

function validateName() {
  var regex = /^[A-Za-z0-9\s\-_.]{3,30}$/;
  if (regex.test(bookmarkNameInput.value)) {
    bookmarkNameInput.classList.remove("is-invalid");
    bookmarkNameInput.classList.add("is-valid");
    return true;
  } else {
    bookmarkNameInput.classList.remove("is-valid");
    bookmarkNameInput.classList.add("is-invalid");
    return false;
  }
}
bookmarkNameInput.addEventListener("input", validateName);

function validateUrl() {
  var regex =
    /^(https?:\/\/)(www\.)?[-a-zA-Z0-9@:%._+~#=]{1,256}\.[a-zA-Z]{2,6}\b([-a-zA-Z0-9@:%_+.~#?&//=]*)$/;
  if (regex.test(websiteUrlInput.value)) {
    websiteUrlInput.classList.remove("is-invalid");
    websiteUrlInput.classList.add("is-valid");
    return true;
  } else {
    websiteUrlInput.classList.remove("is-valid");
    websiteUrlInput.classList.add("is-invalid");
    return false;
  }
}
websiteUrlInput.addEventListener("input", validateUrl);

function showErrorAlert() {
  const template = document.getElementById("error-template").innerHTML;

  Swal.fire({
    html: template,
    showConfirmButton: false,
    showCloseButton: true,
    width: 500,
  });
}
