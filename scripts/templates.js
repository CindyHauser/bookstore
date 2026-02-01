
function seeBooksTemplate(index) {
    return `
            <div class = "book_window">
             <h2><strong>${books[index].name}</strong></h2>
             <img class="book_picture" src="./img/book.svg" alt="Bild von einem Buch">

             <article class="price_and_like">
                 <h3>Preis: ${books[index].price} €</h3>
                 <div>
                     <p id="actualLikes-${index}">${likeButtonFillOrNot(index)} ${books[index].likes}</p>
                 
                 </div>
              </article>

            <article class="table_style">
            <table>
                <tr>
                    <td>Author:  </td>
                    <td>${books[index].author}</td>
                </tr>
                <tr>
                    <td>Erscheinungsjahr:  </td>
                    <td>${books[index].publishedYear}</td>
                </tr>
                <tr>
                    <td>Genre:  </td>
                    <td>${books[index].genre}</td>
                </tr>
            </table>
            </article>
          
             <h3>Kommentare:</h3>
              <div class="makeItScroll">
               
                 ${renderComments(index)}

              </div>
              <article class="btn_push_comments">
                <input id="inputComment-${index}" class="inputCommentUser" type="text" placeholder="Schreibe dein Kommentar..." required>
                <button class="send_btn" onclick="sendComment(${index})">Send</button>
             </article>
           </div>`;
}

function renderComments(index) {
    let showhtml = "";
    
    for (let indexComment = 0; indexComment < books[index].comments.length; indexComment++) {
        showhtml += `
    <p>${books[index].comments[indexComment].name}: ${books[index].comments[indexComment].comment}</p>`
    };
    return showhtml;
}
