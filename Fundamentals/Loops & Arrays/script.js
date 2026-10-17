const output = document.querySelector(".output");
output.textContent = "";


let i = 10;

 while (i >= 0)
 {
    const para = document.createElement('p');
    if (i === 10)
    {
        para.textContent = "CountDown 10";
    } else if(i === 0) 
    {
        para.textContent = "Blast Off";
    } else 
    {
        para.textContent = i;
    }
    output.appendChild(para);
  i--;
 }

const peoples = [
  "Chris",
  "Anne",
  "Colin",
  "Terri",
  "Phil",
  "Lola",
  "Sam",
  "Kay",
  "Bruce",
];

const admitted = document.querySelector(".admitted");
const refused = document.querySelector(".refused");
admitted.textContent = "Admit: ";
refused.textContent = "Refuse: ";

// loop starts here
for(const people of peoples)
{
    

    if(people == "Phil")
    {
        refused.textContent += people + ", ";
    } else if(people == "Lola")
    {
        refused.textContent += people + ".";
    } 
     else 
    {
        admitted.textContent += people + ", ";
    }
}

// refused.textContent += ...;
// admitted.textContent += ...;
