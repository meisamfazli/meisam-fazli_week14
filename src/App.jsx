import { useState } from "react";
import "./App.css";

function App() {
  const [contacts, setContacts] = useState([
    {
      id: 1,
      name: "میثم فضلی",
      email: "meisam.fazli@gmail.com",
      job: "",
      mobile: "",
    },
    {
      id: 2,
      name: "امیر یزدی",
      email: "amir.yazdi@gmail.com",
      job: "",
      mobile: "",
    },
    {
      id: 3,
      name: "محسن غفاری",
      email: "mohsen.ghaffari@gmail.com",
      job: "",
      mobile: "",
    },
    {
      id: 4,
      name: "علی کریمی",
      email: "ali.karimi@gmail.com",
      job: "",
      mobile: "",
    },
    {
      id: 5,
      name: "بابک احمدی",
      email: "babak.ahmadi@gmail.com",
      job: "",
      mobile: "",
    },
    {
      id: 6,
      name: "کیوان مرادی",
      email: "keivan.moradi@gmail.com",
      job: "",
      mobile: "",
    },
    {
      id: 7,
      name: "میلاد اعظمی",
      email: "milad.azami@gmail.com",
      job: "",
      mobile: "",
    },
    {
      id: 1,
      name: "میثم فضلی",
      email: "meisam.fazli@gmail.com",
      job: "",
      mobile: "",
    },
    {
      id: 2,
      name: "امیر یزدی",
      email: "amir.yazdi@gmail.com",
      job: "",
      mobile: "",
    },
    {
      id: 3,
      name: "محسن غفاری",
      email: "mohsen.ghaffari@gmail.com",
      job: "",
      mobile: "",
    },
    {
      id: 4,
      name: "علی کریمی",
      email: "ali.karimi@gmail.com",
      job: "",
      mobile: "",
    },
    {
      id: 5,
      name: "بابک احمدی",
      email: "babak.ahmadi@gmail.com",
      job: "",
      mobile: "",
    },
    {
      id: 6,
      name: "کیوان مرادی",
      email: "keivan.moradi@gmail.com",
      job: "",
      mobile: "",
    },
    {
      id: 7,
      name: "میلاد اعظمی",
      email: "milad.azami@gmail.com",
      job: "",
      mobile: "",
    },
  ]);

  const [search, setSearch] = useState("");

  const [showForm, setShowForm] = useState(false);

  const [selectedContact, setSelectedContact] = useState(null);

  const [showMenuModal, setShowMenuModal] = useState(false);

  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const [showEditModal, setShowEditModal] = useState(false);

  const [message, setMessage] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [job, setJob] = useState("");
  const [mobile, setMobile] = useState("");

  const [isEditing, setIsEditing] = useState(false);

  const [isSelectMode, setIsSelectMode] = useState(false);

  const [selectedContacts, setSelectedContacts] = useState([]);
 
  const [showMultiDeleteModal, setShowMultiDeleteModal] = useState(false);

  const showMessage = (text) => {
    setMessage(text);

    setTimeout(() => {
      setMessage("");
    }, 3000);
  };


  const persianTextRegex = /^[\u0600-\u06FF\s]+$/;

  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  const mobileRegex = /^09[0-9]{9}$/;

  const validateForm = () => {
    if (name.trim() === "") {
      showMessage("لطفاً نام را وارد کنید");
      return false;
    }

    if (!persianTextRegex.test(name.trim())) {
      showMessage("نام فقط باید فارسی باشد");
      return false;
    }

    if (email.trim() === "") {
      showMessage("لطفاً ایمیل را وارد کنید");
      return false;
    }

    if (!emailRegex.test(email.trim())) {
      showMessage("فرمت ایمیل صحیح نیست");
      return false;
    }

    if (job.trim() !== "" && !persianTextRegex.test(job.trim())) {
      showMessage("شغل فقط باید فارسی باشد");
      return false;
    }

    if (mobile.trim() === "") {
      showMessage("لطفاً شماره همراه را وارد کنید");
      return false;
    }

    if (!mobileRegex.test(mobile.trim())) {
      showMessage("شماره همراه باید 11 رقم باشد و با 09 شروع شود");
      return false;
    }

    return true;
  };

  const openMenu = (contact) => {
    setSelectedContact(contact);
    setShowMenuModal(true);
  };

  const openAddForm = () => {
    setName("");
    setEmail("");
    setJob("");
    setMobile("");

    setSelectedContact(null);
    setIsEditing(false);
    setShowForm(true);
  };

  const openEditForm = () => {
    setName(selectedContact.name);
    setEmail(selectedContact.email);
    setJob(selectedContact.job);
    setMobile(selectedContact.mobile);

    setIsEditing(true);

    setShowMenuModal(false);
    setShowForm(true);
  };

  const addContact = () => {
    if (!validateForm()) {
      return;
    }

    const newContact = {
      id: Date.now(),
      name: name.trim(),
      email: email.trim(),
      job: job.trim(),
      mobile: mobile.trim(),
    };

    setContacts([...contacts, newContact]);

    setShowForm(false);

    setName("");
    setEmail("");
    setJob("");
    setMobile("");

    showMessage("مخاطب با موفقیت اضافه شد");
  };

  const deleteContact = () => {
    const newContacts = contacts.filter(
      (contact) => contact.id !== selectedContact.id,
    );

    setContacts(newContacts);

    setShowDeleteModal(false);
    setSelectedContact(null);

    showMessage("مخاطب با موفقیت حذف شد");
  };

  const updateContact = () => {
    if (!validateForm()) {
      return;
    }

    const newContacts = contacts.map((contact) => {
      if (contact.id === selectedContact.id) {
        return {
          ...contact,
          name: name.trim(),
          email: email.trim(),
          job: job.trim(),
          mobile: mobile.trim(),
        };
      }

      return contact;
    });

    setContacts(newContacts);

    setShowEditModal(false);
    setShowForm(false);
    setSelectedContact(null);

    setName("");
    setEmail("");
    setJob("");
    setMobile("");

    setIsEditing(false);

    showMessage("تغییرات با موفقیت انجام شد");
  };

  const startSelectMode = () => {
    setIsSelectMode(true);
    setSelectedContacts([]);
  };

  const cancelSelectMode = () => {
    setIsSelectMode(false);
    setSelectedContacts([]);
  };

  const selectContact = (id) => {
    if (selectedContacts.includes(id)) {
      setSelectedContacts(
        selectedContacts.filter((contactId) => contactId !== id),
      );
    } else {
      setSelectedContacts([...selectedContacts, id]);
    }
  };

  const deleteMultipleContacts = () => {
    const newContacts = contacts.filter(
      (contact) => !selectedContacts.includes(contact.id),
    );

    setContacts(newContacts);

    setSelectedContacts([]);

    setIsSelectMode(false);

    setShowMultiDeleteModal(false);

    showMessage("مخاطبین انتخاب شده حذف شدند");
  };

  const normalizeText = (text) => {
    return text
      .toLowerCase()
      .replace(/ي/g, "ی")
      .replace(/ى/g, "ی")
      .replace(/ك/g, "ک");
  };

  const filteredContacts = contacts.filter((contact) => {
    const searchText = normalizeText(search);

    const contactName = normalizeText(contact.name);
    const contactEmail = normalizeText(contact.email);
    const contactJob = normalizeText(contact.job);
    const contactMobile = normalizeText(contact.mobile);

    return (
      contactName.includes(searchText) ||
      contactEmail.includes(searchText) ||
      contactJob.includes(searchText) ||
      contactMobile.includes(searchText)
    );
  });

  return (
    <div className="container">


      {message && <div className="message">{message}</div>}


      {!showForm && (
        <div>
      

          <div className="top">
            {!isSelectMode ? (
              <>
                <button className="circle-button" onClick={openAddForm}>
                  +
                </button>

                <button className="circle-button" onClick={startSelectMode}>
                  ✓
                </button>
              </>
            ) : (
              <>
                <button className="circle-button" onClick={cancelSelectMode}>
                  ×
                </button>

                <button
                  className="delete-selected-button"
                  onClick={() => {
                    if (selectedContacts.length > 0) {
                      setShowMultiDeleteModal(true);
                    }
                  }}
                >
                  حذف
                </button>

                <span className="selected-text">
                  {selectedContacts.length} مخاطب انتخاب شده
                </span>
              </>
            )}

            <input
              type="text"
              placeholder="جستجو در مخاطبین:"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="contacts">
            {filteredContacts.length > 0 ? (
              filteredContacts.map((contact) => (
                <div
                  className={
                    selectedContacts.includes(contact.id)
                      ? "contact selected-contact"
                      : "contact"
                  }
                  key={contact.id}
                >

                  {isSelectMode && (
                    <div className="select-box">
                      <input
                        type="checkbox"
                        checked={selectedContacts.includes(contact.id)}
                        onChange={() => selectContact(contact.id)}
                      />
                    </div>
                  )}

                  <div className="contact-name">{contact.name}</div>

                  <div className="contact-email">{contact.email}</div>


                  {!isSelectMode && (
                    <div className="contact-options">
                      <button
                        className="dots"
                        onClick={() => openMenu(contact)}
                      >
                        ...
                      </button>
                    </div>
                  )}
                </div>
              ))
            ) : (
              <div className="no-result">مخاطبی پیدا نشد</div>
            )}
          </div>
        </div>
      )}

      {showForm && (
        <div className="form">
          <button
            className="back-button"
            onClick={() => {
              setShowForm(false);
              setSelectedContact(null);
              setIsEditing(false);
            }}
          >
            ↩
          </button>

          <div className="form-row">
            <label>نام و نام خانوادگی:</label>

            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="form-row">
            <label>ایمیل:</label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="form-row">
            <label>شغل:</label>

            <input
              type="text"
              value={job}
              onChange={(e) => setJob(e.target.value)}
            />
          </div>

          <div className="form-row">
            <label>تلفن همراه:</label>

            <input
              type="text"
              maxLength="11"
              value={mobile}
              onChange={(e) => {
                const value = e.target.value.replace(/\D/g, "");
                setMobile(value);
              }}
            />
          </div>

          {isEditing ? (
            <button
              className="submit-button"
              onClick={() => setShowEditModal(true)}
            >
              اعمال تغییرات
            </button>
          ) : (
            <button className="submit-button" onClick={addContact}>
              ذخیره مخاطب
            </button>
          )}
        </div>
      )}


      {showMenuModal && (
        <div className="modal-background">
          <div className="menu-modal">
            <button className="edit-button" onClick={openEditForm}>
              ویرایش
            </button>

            <button
              className="delete-button"
              onClick={() => {
                setShowMenuModal(false);
                setShowDeleteModal(true);
              }}
            >
              حذف
            </button>
          </div>
        </div>
      )}


      {showDeleteModal && (
        <div className="modal-background">
          <div className="confirm-modal">
            <p>شما در حال حذف یکی از مخاطبین هستید!</p>

            <p>آیا اطمینان دارید؟</p>

            <div className="modal-buttons">
              <button className="confirm-delete" onClick={deleteContact}>
                حذف
              </button>

              <button
                className="cancel-button"
                onClick={() => {
                  setShowDeleteModal(false);
                }}
              >
                انصراف
              </button>
            </div>
          </div>
        </div>
      )}


      {showEditModal && (
        <div className="modal-background">
          <div className="confirm-modal">
            <p>شما در حال تغییر اطلاعات این مخاطب هستید!</p>

            <p>آیا اطمینان دارید؟</p>

            <div className="modal-buttons">
              <button className="confirm-edit" onClick={updateContact}>
                اعمال تغییرات
              </button>

              <button
                className="cancel-button"
                onClick={() => {
                  setShowEditModal(false);
                }}
              >
                انصراف
              </button>
            </div>
          </div>
        </div>
      )}


      {showMultiDeleteModal && (
        <div className="modal-background">
          <div className="confirm-modal">
            <p>شما در حال حذف {selectedContacts.length} مخاطب هستید!</p>

            <p>آیا اطمینان دارید؟</p>

            <div className="modal-buttons">
              <button
                className="confirm-delete"
                onClick={deleteMultipleContacts}
              >
                حذف
              </button>

              <button
                className="cancel-button"
                onClick={() => {
                  setShowMultiDeleteModal(false);
                }}
              >
                انصراف
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
