async function pulldata() {
  try {
    let awaiting = await fetch("https://jsonplaceholder.typicode.com/todos");
    let data = await awaiting.json();
    injuction(data);
    boxcheck(data);
    counter(data);
    console.log(data);
  } catch (error) {
    console.log(error);
  }
}

function injuction(data) {
  data.forEach((item) => {
    let html = `  <div class="row">
        <div
          class="col m-4"
          bor
          style="
            border: 1px solid rgb(170, 170, 170);
            box-shadow: 6px 6px 6px rgba(0, 0, 0, 0.25);
          "
        >
          <div>
            <p style="display: inline-block">Task NO:</p>
            <p class="fw-bold" style="display: inline-block">${item.id}</p>
          </div>
          <div class="d-flex align-items-center">
            <input
              type="checkbox"
              class="form-check-input"
              id="box-${item.id}"
              style="border: 2px black solid; height: 25px; width: 25px"
            />
            <p class="m-0 fw-bold fs-3 ms-4">${item.title}</p>
          </div>
        </div>
      </div>`;

    let container1 = document.getElementById("container1");
    container1.innerHTML += html;
  });
}
pulldata();

function boxcheck(data) {
  data.forEach((element) => {
    let allbox = document.getElementById(`box-${element.id}`);
    if (element.completed) {
      allbox.checked = true;
    }
  });
}

function counter(data) {
  let count = 0;
  new Promise((resolve, reject) => {
    data.forEach((element) => {
      let allbox = document.getElementById(`box-${element.id}`);
      allbox.addEventListener("change", () => {
        if (allbox.checked) {
          count++;
        }
        console.log(count);

        if (count === 5) {
          resolve("Congrats. 5 Tasks have been Successfully Completed ");
        }
      });
    });
  }).then((msg) => alert(msg));
}
