let body = document.querySelector("body");
let pre = document.querySelector(".preview-btn");


// add more items function
let add = document.querySelector(".add-items");

add.addEventListener("click", () => {
    let items = document.querySelector(".invoice-items-container");
    const box = document.createElement("div");
    box.className = "input-box";
    box.innerHTML = `
            <div class="items-container">
                <div class="item-field row">
                    <label>Capacity</label>
                    <input type="text" class="cap" placeholder="Capacity">
                </div>
                <div class="item-field row">
                    <label>Type</label>
                    <input type="text" class="type" placeholder="Type">
                </div>
                <div class="delete-items">X</div>
            </div>
                    `;
    items.appendChild(box);
});

// remove function
document.querySelector(".invoice-items-container").addEventListener("click", (e) => {
    if (e.target.classList.contains("delete-items")) {
        e.target.closest(".items-container").remove();
    }
});


// localStorage
function goToPreview() {
    let items = [];

    document.querySelectorAll(".items-container").forEach(row => {
        let cap = row.querySelector(".cap")?.value.trim();
        let type = row.querySelector(".type")?.value.trim();

        if (cap || type) {
            items.push({ cap, type });
        }
    });

    const invoiceData = {
        name: document.querySelector(".name")?.value || "",
        cEmail: document.querySelector(".cEmail")?.value || "",
        address: document.querySelector(".address")?.value || "",
        order: document.querySelector("select[name='order']")?.value || "",
        date: document.querySelector(".date")?.value || "",
        oDate: document.querySelector(".oDate")?.value || "",
        cDate: document.querySelector(".cDate")?.value || "",
        items
    };

    localStorage.setItem("invoiceData", JSON.stringify(invoiceData));
    window.location.href = "preview-gen.html";
}

