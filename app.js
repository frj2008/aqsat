document.body.onload = ()=>{
  const imarge = document.getElementsByClassName("imarge")[0];
  const alertEl = document.getElementsByClassName("alert")[0];
  
  if(!localStorage.getItem("open")){
    imarge.classList.remove("none");
    alertEl.classList.remove("drop");
  
    setTimeout(()=>{
      imarge.classList.add("none");
      alertEl.classList.add("drop");
    },8000);
  }
  
  localStorage.setItem("open", "true");
  
};

const wordLogo = document.querySelector('.titAqsat h2 span');
const amount = document.getElementById("amount");
const batch = document.getElementById("batch");
const inpAmount = document.querySelector('#amount input');
const inpBatch = document.querySelector('#batch input');
const pMonth = document.getElementById("pMonth");
const btnCalc = document.getElementById('btnCalc');

const h3Amount = document.getElementsByClassName("conAmount")[0].firstElementChild;
const h3Batch = document.getElementsByClassName("conBatch")[0].firstElementChild;

let valMonth;

btnCalc.addEventListener("click",
  () => {
    var elementsIsClass = [
        pMonth,
        amount,
        batch,
        h3Amount,
        h3Batch,
        wordLogo
      ];
    
    if(inpAmount.value > 0 && inpBatch.value > 0){
      valMonth = Math.ceil(inpAmount.value / inpBatch.value);
      
      pMonth.classList.remove("none");
      pMonth.innerHTML = valMonth + " " + "شهر";
      
      inpAmount.value = "";
      inpBatch.value = "";
      
      btnCalc.classList.add("clickBtn");
      btnCalc.style.backgroundColor = "#006622";
      
      elementsIsClass.forEach((element)=>{
        element.classList.add("true");
      });
      
      setTimeout( ()=>{
        pMonth.classList.add("none");
        
        elementsIsClass.forEach((element)=>{
          element.classList.remove("true");
        });
        
        btnCalc.classList.remove("clickBtn");
        btnCalc.style.backgroundColor = "#000";
      } , 7000);
    }else{
      inpAmount.value = "";
      inpBatch.value = "";
      
      btnCalc.innerHTML = "أكتب المبلغ والدفعة";
      pMonth.innerHTML = "قم بكتابة المبلغ";
      pMonth.classList.remove("none");
      
      btnCalc.classList.add("clickBtn");
      btnCalc.style.backgroundColor = "#662200";
      
      elementsIsClass.forEach((element)=>{
        element.classList.add("false");
      });
      
      setTimeout(()=>{
        btnCalc.innerHTML = "حساب عدد الأشهر";
        pMonth.classList.add("none");
        
        btnCalc.classList.remove("clickBtn");
        btnCalc.style.backgroundColor = "#000";
        
        elementsIsClass.forEach((element)=>{
          element.classList.remove("false");
        });
        
      },1500);
    }
  }
);
