// let a = 50;
// let b = 80;

// if(a > b){
//     console.log(' a is klergest num');
    
// }
// else{
//     console.log('b is a lergest num');
// };
// let a = 0;
// if (a > 0) {
//     console.log( `${a} is positivve number`);
    
// }
// else if(a == 0){
//     console.log(`${a}  ia a newtrial num`);
    
// }
// else{
//     console.log(` ${a} is a negative number`);
    
// }

// function userResult(UserName, mark) {
    
// if (mark >= 80 && mark <=100) {
//     console.log(`${UserName} have got A+`);  
// }else if(mark >=70 && mark <=79){
//     console.log(`${UserName} have got A`);
    
// }else if(mark >=60 && mark <=69){
//     console.log(`${UserName} have got A-`);
    
// }else if(mark >=50 && mark <=59){
//     console.log(`${UserName} have got B`);
    
// }else {
//     console.log(`${UserName} have got f+`);
    
// }
// }
// userResult('Sajib','70')

// function bill(mainCourse, drinks, desert, perFrdBil) {
//     let totalcost = mainCourse + drinks + desert ;
//     let perpersoncost = totalcost / perFrdBil ;
//     console.log(`per person cost ${perpersoncost} taka`);
    
    
// }
// bill(4000,  200, 400, 4);


let onbtn = document.querySelector('.onbtn');
let bulb = document.querySelector('.bulb');
let offBtn = document.querySelector('.offBtn');



function trunonLigth() {
    bulb. src="./on ligth.jpg" 
}
function trunofLigth() {
    bulb. src="./off ligth.jpg" 
}

onbtn.addEventListener("click",trunonLigth);
offBtn.addEventListener("click",trunofLigth);