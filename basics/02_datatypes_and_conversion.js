// conversion to Number

let score1 = "33"                       
let score2 = "33sve"            
let score3 = undefined          
let score4 = null           
let score5 = true           
let score6 = false          

let new_num1 = Number(score1)          //   "33" => 33     
let new_num2 = Number(score2)          //   "33sve" => NaN (Not a Number) 
let new_num3 = Number(score3)          //   undefined => NaN (Not a Number) 
let new_num4 = Number(score4)          //   null => 0 
let new_num5 = Number(score5)          //   true => 1 
let new_num6 = Number(score6)          //   false => 0 

// console.log(new_num1)
// console.log(new_num2)
// console.log(new_num3)
// console.log(new_num4)
// console.log(new_num5)
// console.log(new_num6)

// conversion to Boolean

let is_loggedin = 1                        
let bool_logged = Boolean(is_loggedin)      // 1 => true and 0 => false
let str = "" // empty string                // empty strings converts to false
let str1 = "not an empty string"            // non empty strings converts to true
let bool_str = Boolean(str)
let bool_str1 = Boolean(str1)

// console.log(bool_logged)
// console.log(bool_str)
// console.log(bool_str1)

// conversion to string

let num = 33
let str_num = String(33)

console.log(str_num)
console.log(typeof str_num)
