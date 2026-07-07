const container = document.querySelector('.container');

function createGrids(size){
  for(let i=0; i<size; i++){
    const row = document.createElement('div');
    row.className = "row";
    row.style.display = "flex";
    row.style.flexDirection = "row";
    for(let j=0; j<size; j++){
      const grid = document.createElement('div');
      grid.style.border = "0.5px solid black";
      grid.className="grid";
      // grid.style.backgroundColor = "white";
      grid.style.width = 700/size;
      grid.style.height =450/size;
      row.appendChild(grid);
    }
    container.appendChild(row);
  }

}
createGrids(2)