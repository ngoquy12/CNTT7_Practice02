const mockdata = [
  {
    id: 1,
    fullName: "Nguyễn Văn A",
    email: "nva@gmail.com",
    salary: 100000,
    dateBirth: "12/12/2000",
    status: "ACTIVE",
  },
  {
    id: 2,
    fullName: "Lê Văn B",
    email: "lvb@gmail.com",
    salary: 200000,
    dateBirth: "13/01/2000",
    status: "INACTIVE",
  },
];

// Lưu danh sách users lên local
// localStorage.setItem("employees", JSON.stringify(mockdata));

// Lấy dữ liệu từ localStorage + Chuyển đổi từ JSON sang JS
const employees = JSON.parse(localStorage.getItem("employees")) || [];

console.log(
  "danh sách các id: ",
  employees.map((element) => element.id),
);

// Danh sách id của employees
const idList = employees.map((element) => element.id);

console.log("Id lớn nhất: ", Math.max(...idList));

// Cờ xác định xem sửa hay thêm
let indexEdit = null;

// Truy xuất phần tử trong DOM
const tbodyElement = document.querySelector("#tbody");
const btnAddElement = document.querySelector("#btn-add");
const formElement = document.querySelector("#form");
const btnCloseElement = document.querySelector("#btn-close");
const fullNameInput = document.querySelector("#fullName");
const dateBirthInput = document.querySelector("#dateBirth");
const emailInput = document.querySelector("#email");
const salaryInput = document.querySelector("#salary");
const btnSubmitElement = document.querySelector("#btn-submit");
const statusSelect = document.querySelector("#status");
const inputSearch = document.querySelector("#input-search");

// Lắng nghe sự kiện khi nhấn nút Thêm mới
btnAddElement.addEventListener("click", () => {
  // Cập nhật style cho form
  formElement.style.display = "block";
});

// Lắng nghe sự kiện khi nhấn nút Hủy
btnCloseElement.addEventListener("click", () => {
  // Cập nhật style cho form
  formElement.style.display = "none";
});

// 1. Chức năng hiển thị danh sách nhân sự
const renderEmployees = () => {
  if (Array.isArray(employees)) {
    let employeeHtml = "";

    employees.forEach((element, index) => {
      // Fill dữ liệu của mảng vào trong chuỗi HTML (<tr></tr>)
      employeeHtml += `
        <tr>
          <td>${element.id}</td>
          <td>${element.fullName}</td>
          <td>${element.dateBirth}</td>
          <td>${element.email}</td>
          <td>${element.salary}</td>
          <td>${element.status === "ACTIVE" ? "Đang hoạt động" : "Ngừng hoạt động"}</td>
          <td>
            <button onclick="handleEdit(${index})">Sửa</button>
            <button onclick="handleDelete(${index})">Xóa</button>
          </td>
        </tr>
     `;
    });

    // Gán chuỗi HTML chứa dữ liệu vào trong tbody
    tbodyElement.innerHTML = employeeHtml;
  }
};

const validateEmail = (email) => {
  return String(email)
    .toLowerCase()
    .match(
      /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
    );
};

// 2. Chức năng thêm mới nhân sự
formElement.addEventListener("submit", (event) => {
  // Ngăn chặn hành vi load lại trang
  event.preventDefault();

  // 1. Lấy dữ liệu từ Form và tiến hành validate dữ liệu
  if (!fullNameInput.value) {
    alert("Họ và tên không được để trống");
    return;
  }

  if (!dateBirthInput.value) {
    alert("Ngày sinh không được để trống");
    return;
  }

  if (!emailInput.value) {
    alert("Email không được để trống");
    return;
  } else {
    // Kiểm tra định dạng
    if (validateEmail(emailInput.value) === null) {
      alert("Email không được đúng định dạng");
      return;
    }
  }

  if (!salaryInput.value) {
    alert("Lương không được để trống");
    return;
  } else {
    if (salaryInput.value < 0) {
      alert("Lương không được bé hơn 0");
      return;
    }
  }

  // 2. Gom các dữ liệu trong Form thành 1 đối tượng
  const employeeData = {
    id:
      indexEdit || indexEdit === 0
        ? employees[indexEdit].id
        : employees.length + 1,
    fullName: fullNameInput.value,
    email: emailInput.value,
    salary: salaryInput.value,
    dateBirth: dateBirthInput.value,
    status: statusSelect.value,
  };

  if (indexEdit || indexEdit === 0) {
    // Tiến hành cập nhật
    employees[indexEdit] = employeeData;
  } else {
    // 3. Thêm phần tử lên đầu mảng (unshift)
    employees.unshift(employeeData);
  }

  // 4. Lưu dữ liệu của mảng lên local
  localStorage.setItem("employees", JSON.stringify(employees));

  // 5. Reder lại danh sách
  renderEmployees();

  // 6. Đóng và reset Form
  formElement.style.display = "none";

  formElement.reset();

  btnSubmitElement.textContent = "Thêm";
});

// 3. Chức năng xóa nhân sự
const handleDelete = (index) => {
  // Mở modal xác nhận xóa
  const isConfirm = confirm(
    `Bạn có chắc chắn muốn xóa nhân viên ${employees[index].fullName}?`,
  );

  // Kiểm tra điều kiện
  if (isConfirm) {
    // Xóa phần tử khỏi mảng thông phương thức splice
    employees.splice(index, 1);

    // Lưu dữ liệu mới lên local
    localStorage.setItem("employees", JSON.stringify(employees));

    // Render lại dữ liệu mới nhất
    renderEmployees();
  }
};

// 4. Chức năng sửa nhân sự
const handleEdit = (index) => {
  // Cập nhật lại flag
  indexEdit = index;

  // Hiển thị Form
  formElement.style.display = "block";

  // Fill dữ liệu vào trong form
  fullNameInput.value = employees[index].fullName;
  dateBirthInput.value = employees[index].dateBirth;
  emailInput.value = employees[index].email;
  salaryInput.value = employees[index].salary;
  statusSelect.value = employees[index].status;

  // Đổi title nút Thêm thành cập nhật
  btnSubmitElement.textContent = "Cập nhật";
};

// 5. Chức năng tìm kiếm
inputSearch.addEventListener("input", (event) => {
  const resultSearch = employees.filter((element) => {
    return element.fullName
      .toUpperCase()
      .includes(event.target.value.toUpperCase());
  });

  console.log("resultSearch: ", resultSearch);
});

renderEmployees();
