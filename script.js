/**
 * Name: Thomas John Martin
 * Date: 6/8/2026
 * Desc: Form submission tracking, error checking, and dynamic generation of a table.
 */

const form = document.getElementById('multiplicationForm');
const tableContainer = document.getElementById('table-container');
const errorContainer = document.getElementById('error-message');

function formSubmit(event) {
    event.preventDefault(); // Prevents the browser from reloading the page
    
    // Clear previous results and errors
    tableContainer.innerHTML = '';
    errorContainer.classList.add('d-none');
    errorContainer.textContent = '';

    // Extract values and convert to numbers
    const minCol = Number(document.getElementById('minColValue').value);
    const maxCol = Number(document.getElementById('maxColValue').value);
    const minRow = Number(document.getElementById('minRowValue').value);
    const maxRow = Number(document.getElementById('maxRowValue').value);

    // Error Checks
    if (minCol < -50 || maxCol > 50 || minRow < -50 || maxRow > 50) {
        errorContainer.textContent = "Error: Input values must be between -50 and 50.";
        errorContainer.classList.remove('d-none');
        return;
    } else if (minCol > maxCol) {
        errorContainer.textContent = "Error: Minimum Column Value cannot be greater than Maximum Column Value.";
        errorContainer.classList.remove('d-none');
        return;
    } else if (minRow > maxRow) {
        errorContainer.textContent = "Error: Minimum Row Value cannot be greater than Maximum Row Value.";
        errorContainer.classList.remove('d-none');
        return;
    }

    // Creates Table
    const table = document.createElement('table');
    table.className = "table table-striped table-bordered table-hover m-0";

    // Creates Header Row
    const thead = document.createElement('thead');
    thead.className = "table-dark text-center";
    const headerRow = document.createElement('tr');
    
    // Corner Cell
    const blankCorner = document.createElement('th');
    headerRow.appendChild(blankCorner);

    // Insert top coloum numbers
    for (let c = minCol; c <= maxCol; c++) {
        const th = document.createElement('th');
        th.textContent = c;
        headerRow.appendChild(th);
    }
    thead.appendChild(headerRow);
    table.appendChild(thead);

    // Creates table body
    const tbody = document.createElement('tbody');
    tbody.className = "text-center align-middle";

    for (let r = minRow; r <= maxRow; r++) {
        const row = document.createElement('tr');

        // First cell stylomg
        const rowHeader = document.createElement('th');
        rowHeader.className = "table-dark";
        rowHeader.textContent = r;
        row.appendChild(rowHeader);

        // Adds values
        for (let c = minCol; c <= maxCol; c++) {
            const td = document.createElement('td');
            td.textContent = r * c;
            row.appendChild(td);
        }
        tbody.appendChild(row);
    }
    
    table.appendChild(tbody);
    
    // Output the generated table onto the placeholder div
    tableContainer.appendChild(table);
}

form.addEventListener('submit', formSubmit);