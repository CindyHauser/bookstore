console.table(books);

function init() {
    getFromLocalStorage();
    renderBooks();
}

function renderBooks() {
    let showAllBooks = document.getElementById('allBooks');
    showAllBooks.innerHTML = "";
    for (let index = 0; index < books.length; index++) {
        showAllBooks.innerHTML += seeBooksTemplate(index);
    }
    saveToLocalStorage();
}

function likeButtonFillOrNot(index) {

    if (books[index].liked == true) {
        return `
        <img onclick="checkLike(${index})" class="like_button" src="./img/heart-fill.svg" alt="gefülltes Herz">`;
    } else {
        return `
        <img onclick="checkLike(${index})" class="like_button" src="./img/heart-empty.svg" alt="leeres Herz">`;
    };
}

// function checkLike(index) {
//     let showLikes = document.getElementById(`actualLikes-${index}`);
//     let book = books[index];

//     if (book.liked == true) {
//         book.likes -= 1;
//         showLikes.innerHTML = `Likes: ${book.likes}`;
//         book.liked = false;
//         renderBooks();
//     } else {
//         book.likes += 1;
//         showLikes.innerHTML = `Likes: ${book.likes}`;
//         book.liked = true;
//         renderBooks();
//     };
// }

function checkLike(index) {
    let showLikes = document.getElementById(`actualLikes-${index}`);
    let book = books[index];

    if (book.liked == true) {
        book.likes -= 1;
        showLikes.innerHTML = `${likeButtonFillOrNot(index)} ${book.likes}`;
        book.liked = false;
        renderBooks();
    } else {
        book.likes += 1;
        showLikes.innerHTML = `${likeButtonFillOrNot(index)} ${book.likes}`;
        book.liked = true;
        renderBooks();
    };
}

function sendComment(index) {
    let inputCommentRef = document.getElementById(`inputComment-${index}`); //man kann den HTML-Text aus den Templates nehmen, andere Variante: ("inputComment-" + index)
    let inputCommentRefValue = inputCommentRef.value;

    if (inputCommentRefValue != "") {
        books[index].comments.unshift({
            name: "Gast",
            comment: inputCommentRefValue
        })
        inputCommentRef.value = "";
    };
    saveToLocalStorage();
    renderBooks();
}

function saveToLocalStorage() {
    localStorage.setItem("books", JSON.stringify(books));
}

function getFromLocalStorage() {
    let bookStorage = JSON.parse(localStorage.getItem("books"));
    if (bookStorage != null) {
        books = bookStorage;
    };
}

