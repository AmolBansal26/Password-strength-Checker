

function validatePass(){
  let pass = document.getElementById("password").value
//   console.log(pass)
let strengthBar = document.getElementById('bar'); 
let value=0;
//  case 1 : numeric
    let pattern = /[0-9]/
    let result = pattern.test(pass);
    // console.log(result);
  if(result){ value +=25}
//    console.log(value);

    // case 2: Capital Letters
    let pattern2 = /[A-Z]/
    let result2 = pattern2.test(pass);
    // console.log(result2);
   if(result2){ value +=25}
//    console.log(value);


    // case 3: String of length 6 or more
if(pass.length >= 6) {
    value += 25;
  }
 

    // case 4 : special characters ( using not case where it doenot include 0-9 or A-Z or a-z)
let pattern4 = /[^0-9a-zA-Z]/;
  let result4 = pattern4.test(pass);
  if(result4) { value += 25; }
//   console.log(value);


  
//   strengthBar.style.width = value + "%";
  
   if(value === 0 && pass.length < 6) {
    strengthBar.style.width = "2%";
    strengthBar.style.backgroundColor = "red";
  } else {
    strengthBar.style.width = value + "%";
  }

  if ( value== 25 ){strengthBar.style.backgroundColor = "yellow";}
  else if ( value== 50 ){strengthBar.style.backgroundColor = "rgba(255, 191, 0, 0.38)";}
  else if ( value== 75 ){strengthBar.style.backgroundColor = "orange";}
  else if ( value== 100 ){strengthBar.style.backgroundColor = "green";}

}