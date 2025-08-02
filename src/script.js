const tbody = document.querySelector("tbody");
const modal = document.querySelector(".modal");
const modalUpd = document.querySelector(".modal-upd");
const modalCreate = document.querySelector(".modal-create");

async function getUsers(page) {
  const res = await fetch(
    `http://localhost:3000/users?_page=${page ? page : 1}&_per_page=10`
  );
  return res.json();
}

async function render(page = 1) {
  const { data, prev, next, last } = await getUsers(page);
  if (data) {
    tbody.innerHTML = "";
    data.forEach((user) => {
      const newTR = document.createElement("tr");
      newTR.innerHTML = `
          <td>${user.id}</td>
          <td>${user.first_name}</td>
          <td>${user.email}</td>
          <td>${user.gender}</td>
          <td>
            <button onclick="openModal(${user.id})" class="option_btn">
              <svg fill="gray" width="25px" height="25px" viewBox="0 0 32 32" version="1.1"
                xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M28.106 19.944h-0.85c-0.069-0.019-0.131-0.050-0.2-0.063-1.788-0.275-3.2-1.762-3.319-3.506-0.137-1.95 0.975-3.6 2.787-4.137 0.238-0.069 0.488-0.119 0.731-0.181h0.85c0.056 0.019 0.106 0.050 0.169 0.056 1.65 0.269 2.906 1.456 3.262 3.081 0.025 0.125 0.063 0.25 0.094 0.375v0.85c-0.019 0.056-0.050 0.113-0.056 0.169-0.262 1.625-1.419 2.863-3.025 3.238-0.156 0.038-0.3 0.081-0.444 0.119zM4.081 12.056l0.85 0c0.069 0.019 0.131 0.050 0.2 0.056 1.8 0.281 3.206 1.775 3.319 3.537 0.125 1.944-1 3.588-2.819 4.119-0.231 0.069-0.469 0.119-0.7 0.175h-0.85c-0.056-0.019-0.106-0.050-0.162-0.063-1.625-0.3-2.688-1.244-3.194-2.819-0.069-0.206-0.106-0.425-0.162-0.637v-0.85c0.019-0.056 0.050-0.113 0.056-0.169 0.269-1.631 1.419-2.863 3.025-3.238 0.15-0.037 0.294-0.075 0.437-0.113zM15.669 12.056h0.85c0.069 0.019 0.131 0.050 0.2 0.063 1.794 0.281 3.238 1.831 3.313 3.581 0.087 1.969-1.1 3.637-2.931 4.106-0.194 0.050-0.387 0.094-0.581 0.137h-0.85c-0.069-0.019-0.131-0.050-0.2-0.063-1.794-0.275-3.238-1.831-3.319-3.581-0.094-1.969 1.1-3.637 2.931-4.106 0.2-0.050 0.394-0.094 0.588-0.137z">
                </path>
              </svg>
            </button>
          </td>
    `;
      tbody.appendChild(newTR);
    });
    renderPagination(prev, next, last);
  }
}

function renderPagination(prev, next, last) {
  const pagination = document.querySelector(".pagination");

  pagination.innerHTML = `
  <button onclick="render(${prev})" ${prev ? "" : "disabled"} class="prev">
      <svg fill="#000000" height="20px" width="20px" version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg"
        xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 24 24" xml:space="preserve">
        <path d="M18,3v18L5,12L18,3z M8.5,12l7.5,5V7L8.5,12z" />
      </svg>
    </button>
    <p class="page">${next === null ? last : next - 1}</p>
    <button onclick="render(${next})" ${next ? "" : "disabled"} class="next">
      <svg fill="#000000" width="20px" height="20px" viewBox="0 0 24 24" id="next" data-name="Line Color"
        xmlns="http://www.w3.org/2000/svg" class="icon line-color">
        <path id="primary" d="M17,12,5,21V3Z"
          style="fill: none; stroke: rgb(0, 0, 0); stroke-linecap: round; stroke-linejoin: round; stroke-width: 2;">
        </path>
      </svg>
    </button>
  `;
}

function openModal(id) {
  if (!id) return;

  modal.classList.remove("hidden");
  const updateBtn = document.querySelector(".update_btn");
  const deleteBtn = document.querySelector(".delete_btn");

  updateBtn.addEventListener("click", () => {
    updModalOpen(id);
  });
  deleteBtn.addEventListener("click", async () => {
    await fetch(`http://localhost:3000/users/${id}`, {
      method: "DELETE",
    });
    closeModal();
    render();
  });
}

function updModalOpen(id) {
  closeModal();
  modalUpd.classList.remove("hidden");
  const input = document.querySelector(".name_input");
  const buttonUpdate = document.querySelector(".submit_btn");

  buttonUpdate.addEventListener("click", async () => {
    await fetch(`http://localhost:3000/users/${id}`, {
      method: "PATCH",
      body: JSON.stringify({ first_name: input.value }),
    });
    updModalClose();
    render();
  });
}

function openModalCreate() {
  modalCreate.classList.remove("hidden");
  const nameInput = document.querySelector(".firstName_input");
  const emailInput = document.querySelector(".email_input");
  const gender = document.querySelector("#gender");
  const button = document.querySelector(".create_btn_submit");
  button.addEventListener("click", async () => {
    await fetch("http://localhost:3000/users", {
      method: "POST",
      body: JSON.stringify({
        first_name: nameInput.value,
        email: emailInput.value,
        gender: gender.value,
      }),
    });
    closeModalCreate();
    render();
  });
}

function closeModalCreate() {
  modalCreate.classList.add("hidden");
}

function updModalClose() {
  modalUpd.classList.add("hidden");
}

function closeModal() {
  modal.classList.add("hidden");
}

render();
