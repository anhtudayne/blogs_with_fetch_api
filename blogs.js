console.log("vovantu");

const fetchBlogs = async () => {
  const response = await fetch("http://localhost:8000/blogs");
  const data = await response.json();
  console.log("data", data);

  // Render data to table
  const tbody = document.querySelector("#blogs tbody");
  // render động
  if (data && data.length > 0) {
    data.forEach((data) => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
                <td>${data.id}</td>
                <td>${data.title}</td>
                <td>${data.author}</td>
                <td>${data.content}</td>
                <button
                data-id="${data.id}"
                class="btnDelete">
                Xoá</button></td>
            `;
      tbody.appendChild(tr);
    });
  }
};
// fetch là bất đồng bộ thế nên cần dùng then mới có dữ liệu để nút xoá
fetchBlogs().then(() => {
  HandleDeleteBlog();
});

const HandleAddNewBlog = () => {
  const title = document.querySelector("#title");
  const author = document.querySelector("#author");
  const content = document.querySelector("#content");
  const btnAdd = document.querySelector("#saveBlog");
  btnAdd.addEventListener("click", async () => {
    // call api để thêm mới blog
    const newBlog = {
      title: title.value,
      author: author.value,
      content: content.value,
    };
    const response = await fetch("http://localhost:8000/blogs", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newBlog),
    });
    if (response.ok) {
      console.log("Thêm mới blog thành công");
    }
    const data = await response.json();

    // Render data to table
    const tbody = document.querySelector("#blogs tbody");
    // render động

    const tr = document.createElement("tr");
    tr.innerHTML = `
            <td>${data.id}</td>
            <td>${data.title}</td>
            <td>${data.author}</td>
            <td>${data.content}</td>
            <button
            data-id="${data.id}"f
            class="btnDelete">
            Xoá</button></td>
        `;
    tbody.appendChild(tr);
  });
};

HandleAddNewBlog();

// xoá blog

const HandleDeleteBlog = () => {
  const btnDeleteList = document.querySelectorAll(".btnDelete");
  btnDeleteList.forEach((btnDelete) => {
    btnDelete.addEventListener("click", async (event) => {
      const id = event.target.getAttribute("data-id");
      alert("Xoá blog có id: " + id);

      const response = await fetch(`http://localhost:8000/blogs/${id}`, {
        method: "DELETE",
      });
      if (response.ok) {
        console.log("Xoá blog thành công");
        const data = await response.json();
        console.log("data", data);
        // Xoá thẻ tr khỏi bảng
        const tr = event.target.closest("tr");
        tr.remove();
      }
    });
  });
};
