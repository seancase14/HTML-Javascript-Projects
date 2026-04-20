function getBooks() {
    // Assign input value to title
    let title = document.getElementById('book-title').value;

    // Replace spaces with '+'
    title = title.split(" ").join("+");
    console.log(`${title}`);

    // Show loading, hide table
    document.getElementById('results').style.display = 'none';
    document.getElementById('loading').style.display = 'block';

    // Call API
    fetch(`https://openlibrary.org/search.json?title=${title}`)
    .then((res) => res.json())
    .then(resultJson => {
        document.getElementById('loading').style.display = 'none';

        // Create element for table body and clear the table before populating
        const table_body = document.getElementById('results-body');
        table_body.innerHTML = '';

        // Loop through each book
        resultJson.docs.forEach(book => {
            // Create row element
            const row = document.createElement('tr');

            // Create title element
            const title_cell = document.createElement('td');
            title_cell.textContent = book.title;
            
            // Create author element
            const author_cell = document.createElement('td');
            author_cell.textContent = book.author_name;

            // Add title and author to table
            row.appendChild(title_cell);
            row.appendChild(author_cell);
            table_body.appendChild(row);

        })
        // Show results 
        document.getElementById('results').style.display = 'table';
    })

}