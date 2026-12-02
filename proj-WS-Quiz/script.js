

// 1. Search and filter categories
function filterCategories() {

    let search = document.getElementById("categorySearch")
        .value.toLowerCase().trim();

    let selected = categorySelect.value;

    let message = document.getElementById("filterMessage");

    categorySelect.innerHTML = "";

    for (let i = 0; i < categories.length; i++) {

        let category = categories[i];

        if (category.name.toLowerCase().includes(search)) {

            let option = document.createElement("option");

            option.value = category.id;
            option.textContent = category.name;

            categorySelect.appendChild(option);

            if (category.id === selected) {
                option.selected = true;
            }

        }

    }

    if (categorySelect.options.length === 0) {

        message.textContent = "No matching categories.";

        categorySelect.disabled = true;

        document.getElementById("startButton").disabled = true;

    } else {

        message.textContent =
            categorySelect.options.length + " categories found";

        categorySelect.disabled = false;

        document.getElementById("startButton").disabled = false;

    }

}
