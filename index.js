let contactName = document.getElementById('contactNameInput');
let contactSurname = document.getElementById('contactSurnameInput');
let contactPhone = document.getElementById('contactPhoneInput');
let contactEmail = document.getElementById('contactEmailInput');
let addContactBtn = document.getElementById('addContactBtn');
let contactList = document.getElementById('contactList');
let id = 0;
let contactId = 0;
addContactBtn.addEventListener('click', event => {
  event.preventDefault();
  if (contactName.value && contactSurname.value && contactPhone.value && contactEmail.value) {
    contactList.innerHTML += `<li data-id="${id}">
    <p>Name:${contactName.value}</p>
    <p>Surname:${contactSurname.value}</p>
    <p>Phone Number:${contactPhone.value}</p>
    <p>Email:${contactEmail.value}</p>
    <button class="delete">X</button>
    </li>`;
      let contact = { name: contactName.value, surname: contactSurname.value, phone: contactPhone.value, email: contactEmail.value };
      localStorage.setItem(`contact${contactId}`, JSON.stringify(contact));
      contactId++;
      id++;
      contactName.value = '';
      contactSurname.value = '';
      contactPhone.value = '';
      contactEmail.value = '';
  }
});
contactList.addEventListener('click', event => {
  event.preventDefault();
  if (event.target.closest('button')) {
      let li = event.target.closest('li');
      li.remove()
    let id = li.dataset.id;
      localStorage.removeItem(`contact${id}`);
  }
});
