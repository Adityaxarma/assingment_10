let movies = [];
const input = document.getElementById("movieInput");
const list = document.getElementById("list");
const count = document.getElementById("count");

document.getElementById("addBtn").onclick = () => {
  const name = input.value.trim();
  if (!name) return;
  movies.push(name);
  input.value = "";
  showList();
};

document.getElementById("clearBtn").onclick = () => {
  movies = [];
  showList();
};

function showList() {
  list.innerHTML = "";
  movies.forEach((m, i) => {
    const li = document.createElement("li");
    li.textContent = m;
    li.onclick = () => { movies.splice(i,1); showList(); };
    list.appendChild(li);
  });
  count.textContent = movies.length;
}
