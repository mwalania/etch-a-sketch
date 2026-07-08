const container = document.querySelector('.container');
const gridChoice = document.querySelector('.grid-choice');

// gridChoice.addEventListener('click', createGrids);

function createGrids(size){
  // const size = parseInt(prompt('Enter your desired grid size \n Between 1-100.'));
  // if(size < 1 || size > 100){
  //   container.style.alignItems = "center";
  //   container.style.justifyContent = "center";
  //   container.textContent = "Size must be between 1 and 100.";
  //   return;
  // }
  container.textContent = "";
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
      grid.addEventListener('mouseenter', () => {
        grid.style.backgroundColor = "grey";
      });

      row.appendChild(grid);
    }
    container.appendChild(row);
  }

}
createGrids(16);

gridChoice.addEventListener('click', () => {
  const userChoice = parseInt(prompt('Enter your size choice:\n Between 1 and 100.'));

  if(userChoice >=1 && userChoice <= 100){
    createGrids(userChoice);
  }else{
    container.style.justifyContent = "center";
    container.style.alignItems = "center";
    container.textContent = "Grids should be between 1 and 100!"
  }
})