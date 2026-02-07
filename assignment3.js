
// -------------------------------------Problem 01--------------------------------------

function newPrice(currentPrice, discount) {
  if (typeof currentPrice !== "number" || typeof discount !== "number" || discount < 0) {
    return "Invalid";
  }
  const totalDiscountPrice = currentPrice - (currentPrice * discount) / 100;
  const finalTotalDiscountPrice = totalDiscountPrice.toFixed(3);
  return finalTotalDiscountPrice;
}

// -------------------------------------Problem 02--------------------------------------


function validOtp(otp) {
  if (typeof otp !== "string") {
    return "Invalid";
  } else if (otp.length !== 8 || otp.startsWith("ph-") === false) {
    return false;
  } else {
    return true;
  }
}


// -------------------------------------Problem 03--------------------------------------



function finalScore (omr) {
    const right = omr.right;
    const wrong = omr.wrong;
    const skip = omr.skip;
    const total = right + wrong + skip;
    if(total !== 100 || typeof omr !== 'object'){
        return 'Invalid';
    }


    const rightMarksPoint = 1;
    const wrongMarksPoint = -0.5;
    
    const rightMarks = right * rightMarksPoint;
    const wrongMarks = wrong * wrongMarksPoint;

    const totalMarks = rightMarks + wrongMarks;
    const roundedTotalMarks = Math.round(totalMarks);
    return roundedTotalMarks;
}



// -------------------------------------Problem 04--------------------------------------

function gonoVote(array) {
  if (Array.isArray(array) === false) {
    return "Invalid";
  }

  let ha = 0;
  let na = 0;

  for (const number of array) {
    if (number === "ha") {
      ha++;
    } 
    else if(number === 'na'){
        na++;
    }
  }


  if(ha>na){
    return true;
  }
  else if(na>ha){
    return false;
  }
  else{
    return 'equal'
  }
    
}

// -------------------------------------Problem 05--------------------------------------

function analyzeText(str) {
  if (typeof str !== "string" || str.trim().length===0) {
    return "Invalid";
  }

  const arr = str.split(" ");

  let longWords = arr[0];

  for (const number of arr) {
    if (number.length > longWords.length) {
      longWords = number;
    }
  }

  const token = arr.join('');
  const tokenLength = token.length;
  

  return{
    longwords : longWords,
    token  : tokenLength,
  }
}